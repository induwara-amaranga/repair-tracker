import "server-only";
import { z } from "zod";
import { zodOutputFormat } from "@anthropic-ai/sdk/helpers/zod";
import { AI_MODEL, aiConfigured, anthropic } from "./client";
import { aiBlockedReason, recordUsage } from "./usage";
import { TASK_GUIDE_SYSTEM } from "./prompts";
import { supabaseAdmin } from "@/lib/supabase/admin";

// "What you'll need" for a task: shared cache → per-user limits → Claude.
export const TaskGuideSchema = z.object({
  who: z.enum(["owner", "technician", "service_center"]),
  personnel: z.string(),
  personnel_tips: z.array(z.string()),
  tools: z.array(z.object({ name: z.string(), note: z.string().nullable() })),
  instruments: z.array(z.object({ name: z.string(), purpose: z.string(), owner_safe: z.boolean() })),
  parts: z.array(z.object({ name: z.string(), spec: z.string().nullable(), likely_needed: z.boolean() })),
  time_estimate: z.string(),
  safety_note: z.string().nullable(),
});
export type TaskGuide = z.infer<typeof TaskGuideSchema>;

type TaskIn = { title: string; category: string; brand: string | null; model_number: string | null };

const norm = (s: string) => s.toUpperCase().replace(/[^A-Z0-9]/g, "");
const cap = <T,>(xs: T[]) => xs.slice(0, 8);

/** Returns a guide, or an error message the user can read. */
export async function generateTaskGuide(userId: string, t: TaskIn): Promise<{ guide: TaskGuide } | { error: string; limit?: boolean }> {
  const db = supabaseAdmin();
  const key = [t.category, norm(t.brand ?? ""), norm(t.model_number ?? ""), t.title.toLowerCase().replace(/\s+/g, " ").trim()].join("|");

  const { data: cached } = await db.from("ai_task_guide_cache").select("guide").eq("key", key).maybeSingle();
  if (cached) {
    const ok = TaskGuideSchema.safeParse(cached.guide);
    if (ok.success) return { guide: ok.data };
  }

  if (!aiConfigured()) return { error: "The AI assistant isn't switched on yet, so this checklist can't be prepared." };
  const blocked = await aiBlockedReason(userId, "task_guide");
  if (blocked) return { error: blocked.reason, limit: blocked.limit };

  try {
    const response = await anthropic().messages.parse({
      model: AI_MODEL,
      max_tokens: 4000,
      system: TASK_GUIDE_SYSTEM,
      output_config: { effort: "low", format: zodOutputFormat(TaskGuideSchema) },
      messages: [{
        role: "user",
        content: `Appliance category: ${t.category}\nBrand: ${t.brand ?? "unknown"}\nModel number: ${t.model_number ?? "unknown"}\n<task_title>${t.title.replace(/[<>]/g, "")}</task_title>`,
      }],
    });
    await recordUsage(userId, "task_guide", response.usage);
    if (response.stop_reason !== "end_turn" || !response.parsed_output)
      return { error: "Couldn't prepare this checklist. Please try again." };

    const g = response.parsed_output;
    const guide: TaskGuide = {
      ...g, personnel_tips: g.personnel_tips.slice(0, 3),
      tools: cap(g.tools), instruments: cap(g.instruments), parts: cap(g.parts),
    };
    await db.from("ai_task_guide_cache").upsert({ key, category: t.category, title: t.title, guide, model: AI_MODEL });
    return { guide };
  } catch (err) {
    console.error("task guide AI failed", err);
    return { error: "The assistant is unavailable right now. Please try again in a minute." };
  }
}
