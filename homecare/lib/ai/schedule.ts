import "server-only";
import { z } from "zod";
import { zodOutputFormat } from "@anthropic-ai/sdk/helpers/zod";
import { AI_MODEL, aiConfigured, anthropic } from "./client";
import { type AiBlocked, aiBlockedReason, recordUsage } from "./usage";
import { finishGuestAi, startGuestAi } from "./guest";
import { SCHEDULE_SYSTEM } from "./prompts";
import { supabaseAdmin } from "@/lib/supabase/admin";

// AI schedule suggestions (guide 10.9.5): cache → per-user limits → Claude → templates as fallback.
const TaskSchema = z.object({
  title: z.string(),
  interval_days: z.number(),
  instructions: z.string(),
  performed_by: z.enum(["owner", "technician"]),
  safety_note: z.string().nullable(),
  reason: z.string(),
});
const ScheduleSchema = z.object({ tasks: z.array(TaskSchema), general_note: z.string() });

export type SuggestedTask = z.infer<typeof TaskSchema>;
export type ScheduleResult = { source: "cache" | "ai" | "templates"; tasks: SuggestedTask[]; note?: string; limit?: boolean };
type ApplianceIn = { category: string; brand: string | null; model_number: string | null };

const norm = (s: string) => s.toUpperCase().replace(/[^A-Z0-9]/g, "");
const clamp = (n: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, Math.round(n)));

async function templateResult(category: string, blocked?: AiBlocked): Promise<ScheduleResult> {
  const { data } = await supabaseAdmin().from("maintenance_templates")
    .select("title, interval_days, instructions").eq("category", category);
  return {
    source: "templates", note: blocked?.reason, limit: blocked?.limit,
    tasks: (data ?? []).map((t) => ({
      title: t.title, interval_days: t.interval_days, instructions: t.instructions ?? "",
      performed_by: /technician|professional/i.test(`${t.title} ${t.instructions}`) ? "technician" : "owner",
      safety_note: null, reason: "Standard suggestion for this type of appliance.",
    })),
  };
}

/** `userId` is null for visitors who are not signed in. */
export async function getScheduleSuggestions(userId: string | null, a: ApplianceIn): Promise<ScheduleResult> {
  const db = supabaseAdmin();
  const key = [a.category, norm(a.brand ?? ""), norm(a.model_number ?? "")].join("|");

  // Reuse: the same category + brand + model generated before is free for every later user
  const { data: cached } = await db.from("ai_schedule_cache").select("tasks, note").eq("key", key).maybeSingle();
  if (cached) return { source: "cache", tasks: cached.tasks as SuggestedTask[], note: cached.note ?? undefined };

  if (!aiConfigured()) return templateResult(a.category);

  let guestUsageId = 0;
  if (userId) {
    const blocked = await aiBlockedReason(userId, "schedule");
    if (blocked) return templateResult(a.category, blocked);
  } else {
    const guest = await startGuestAi("schedule");
    if ("blocked" in guest) return templateResult(a.category, guest.blocked);
    guestUsageId = guest.id;
  }

  try {
    const response = await anthropic().messages.parse({
      model: AI_MODEL,
      max_tokens: 4000, // room for thinking + the JSON
      system: SCHEDULE_SYSTEM,
      output_config: { effort: "low", format: zodOutputFormat(ScheduleSchema) },
      messages: [{
        role: "user",
        content: `Appliance category: ${a.category}\nBrand: ${a.brand ?? "unknown"}\nModel number: ${a.model_number ?? "unknown"}`,
      }],
    });
    if (userId) await recordUsage(userId, "schedule", response.usage);
    else await finishGuestAi(guestUsageId, response.usage);
    if (response.stop_reason !== "end_turn" || !response.parsed_output) return templateResult(a.category);

    const tasks = response.parsed_output.tasks.slice(0, 8).map((t) => ({ ...t, interval_days: clamp(t.interval_days, 7, 1095) }));
    const note = response.parsed_output.general_note;
    await db.from("ai_schedule_cache").upsert({ key, category: a.category, tasks, note, model: AI_MODEL, reviewed: false });
    return { source: "ai", tasks, note };
  } catch (err) {
    console.error("schedule AI failed", err); // includes "spend limit reached"
    return templateResult(a.category);
  }
}
