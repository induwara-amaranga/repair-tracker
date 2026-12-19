import type Anthropic from "@anthropic-ai/sdk";
import { z } from "zod";
import { supabaseServer } from "@/lib/supabase/server";
import { AI_LIMITS, AI_MODEL, aiConfigured, anthropic } from "@/lib/ai/client";
import { aiBlockedReason, recordUsage } from "@/lib/ai/usage";
import { buildApplianceContext } from "@/lib/ai/context";
import { TROUBLESHOOT_SYSTEM } from "@/lib/ai/prompts";

// AI repair troubleshooting chat (guide 10.9.6). Streams plain text; the last line after
// a \u001e separator carries {"messageId": n} so the browser can attach thumbs up/down.
export const maxDuration = 60;

const Body = z.object({
  applianceId: z.string().uuid(),
  conversationId: z.string().uuid().nullable(),
  message: z.string().trim().min(2).max(2000),
});

const REFUSAL_TEXT =
  "\n\nI can't help with that request. If this involves a safety risk, switch the appliance off at the mains and contact a qualified technician.";
const SEP = "\u001e";

export async function POST(req: Request) {
  const parsed = Body.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return new Response("Invalid request", { status: 400 });
  const { applianceId, message } = parsed.data;
  let conversationId = parsed.data.conversationId;

  const db = await supabaseServer();
  const { data: { user } } = await db.auth.getUser();
  if (!user) return new Response("Please sign in again.", { status: 401 });

  if (!aiConfigured()) return new Response("The AI assistant isn't switched on yet. Please try again later.", { status: 503 });

  const blocked = await aiBlockedReason(user.id, "troubleshoot", { newChat: !conversationId });
  if (blocked) return new Response(blocked, { status: 429 });

  // History (RLS: only members of the home can read it)
  let history: Anthropic.MessageParam[] = [];
  if (conversationId) {
    const { data: rows, error } = await db.from("ai_messages").select("role, content").eq("conversation_id", conversationId).order("id");
    if (error) return new Response("Conversation not found", { status: 404 });
    if ((rows?.length ?? 0) >= AI_LIMITS.messagesPerConversation * 2)
      return new Response("This chat is long. Please start a new one.", { status: 429 });
    history = (rows ?? []).map((r) => ({ role: r.role, content: r.content }));
  }

  // First saved turn: create the conversation if needed and attach the appliance context
  let userContent: Anthropic.TextBlockParam[] = [{ type: "text", text: message }];
  if (history.length === 0) {
    const ctx = await buildApplianceContext(db, applianceId);
    if (!ctx) return new Response("Appliance not found", { status: 404 });
    if (!conversationId) {
      const { data: conv, error } = await db.from("ai_conversations")
        .insert({ home_id: ctx.homeId, appliance_id: applianceId, user_id: user.id, title: message.slice(0, 80) })
        .select("id").single();
      if (error || !conv) return new Response("Could not start chat", { status: 500 });
      conversationId = conv.id;
    }
    userContent = [{ type: "text", text: ctx.text }, { type: "text", text: message }];
  }

  const stream = anthropic().messages.stream({
    model: AI_MODEL,
    max_tokens: 8000,
    output_config: { effort: "medium" },
    // The system prompt is identical for every user: one 1-hour cache entry shared by all chats
    system: [{ type: "text", text: TROUBLESHOOT_SYSTEM, cache_control: { type: "ephemeral", ttl: "1h" } }],
    // ...and the growing history of this chat is cached for 5 minutes between messages
    cache_control: { type: "ephemeral" },
    messages: [...history, { role: "user", content: userContent }],
  });

  const enc = new TextEncoder();
  const body = new ReadableStream<Uint8Array>({
    async start(controller) {
      stream.on("text", (delta) => controller.enqueue(enc.encode(delta)));
      try {
        const final = await stream.finalMessage();
        await recordUsage(user.id, "troubleshoot", final.usage);
        if (final.stop_reason === "refusal") {
          controller.enqueue(enc.encode(REFUSAL_TEXT)); // not saved: the user can rephrase
        } else {
          if (final.stop_reason === "max_tokens")
            controller.enqueue(enc.encode("\n\n_(The answer was cut short. Ask me to continue.)_"));
          // Append-only: save exactly what was sent and received, in order
          await db.from("ai_messages").insert({ conversation_id: conversationId, role: "user", content: userContent });
          const { data: saved } = await db.from("ai_messages")
            .insert({ conversation_id: conversationId, role: "assistant", content: final.content }).select("id").single();
          if (saved) controller.enqueue(enc.encode(`${SEP}${JSON.stringify({ messageId: saved.id })}`));
        }
      } catch (err) {
        console.error("troubleshoot AI failed", err);
        controller.enqueue(enc.encode("\n\nSorry, the assistant is unavailable right now. Please try again in a minute."));
      } finally {
        controller.close();
      }
    },
    cancel() {
      stream.abort();
    },
  });

  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8", "X-Conversation-Id": conversationId!, "Cache-Control": "no-store" },
  });
}
