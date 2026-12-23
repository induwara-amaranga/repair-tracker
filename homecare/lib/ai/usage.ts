import "server-only";
import type Anthropic from "@anthropic-ai/sdk";
import { supabaseAdmin } from "@/lib/supabase/admin";
import { AI_LIMITS } from "./client";

export type AiFeature = "schedule" | "troubleshoot" | "task_guide";

// Claude Haiku 5.5, USD per token (prompts ≤ 100K tokens). Cache reads ≈ 0.1× input; writes 1.25× (5 min) or 2× (1 h).
const PRICE = { input: 0.1e-6, output: 0.5e-6, cacheRead: 0.01e-6, write5m: 0.125e-6, write1h: 0.2e-6 };

/** Token counts and price of one response. */
function measure(u: Anthropic.Usage) {
  const cacheRead = u.cache_read_input_tokens ?? 0;
  const cacheWrite = u.cache_creation_input_tokens ?? 0;
  const write1h = u.cache_creation?.ephemeral_1h_input_tokens ?? 0;
  const write5m = Math.max(0, cacheWrite - write1h);
  const cost = u.input_tokens * PRICE.input + u.output_tokens * PRICE.output
    + cacheRead * PRICE.cacheRead + write5m * PRICE.write5m + write1h * PRICE.write1h;
  return { cacheRead, cacheWrite, cost };
}
export const costUsd = (u: Anthropic.Usage) => measure(u).cost;

export async function recordUsage(userId: string, feature: AiFeature, u: Anthropic.Usage) {
  const { cacheRead, cacheWrite, cost } = measure(u);
  const { error } = await supabaseAdmin().from("ai_usage").insert({
    user_id: userId, feature, input_tokens: u.input_tokens, output_tokens: u.output_tokens,
    cache_read_tokens: cacheRead, cache_write_tokens: cacheWrite, cost_usd: cost,
  });
  if (error) console.error("recordUsage failed", error);
}

/** Why the AI can't be used now. `limit`: this person used up their free requests (offer the Pro waitlist). */
export type AiBlocked = { reason: string; limit: boolean };

/** Returns why this user may not call the AI now, or null. */
export async function aiBlockedReason(userId: string, feature: AiFeature, opts: { newChat?: boolean } = {}): Promise<AiBlocked | null> {
  const db = supabaseAdmin();

  const { data: spent } = await db.rpc("ai_cost_today");
  if (Number(spent ?? 0) >= AI_LIMITS.dailyBudgetUsd) return { reason: "The AI assistant is resting for today. Please try again tomorrow.", limit: false };

  const since = new Date();
  since.setUTCHours(0, 0, 0, 0); // one worldwide day, so changing time zone does not reset the limit
  const sinceIso = since.toISOString();

  if (feature === "troubleshoot" && opts.newChat) {
    const { count: chats } = await db.from("ai_conversations").select("*", { count: "exact", head: true })
      .eq("user_id", userId).gte("created_at", sinceIso);
    if ((chats ?? 0) >= AI_LIMITS.chatsPerDay)
      return { reason: `You've started ${AI_LIMITS.chatsPerDay} free repair chats today, the daily limit. You can keep going in today's chats, and the limit resets tomorrow.`, limit: true };
  }

  const { count } = await db.from("ai_usage").select("*", { count: "exact", head: true })
    .eq("user_id", userId).eq("feature", feature).gte("created_at", sinceIso);
  const limit = { schedule: AI_LIMITS.schedulePerDay, troubleshoot: AI_LIMITS.messagesPerDay, task_guide: AI_LIMITS.taskGuidesPerDay }[feature];
  return (count ?? 0) >= limit ? { reason: `You've reached today's limit of ${limit} free AI requests. It resets tomorrow.`, limit: true } : null;
}

/** New chats the user can still start today (for the "x of 5" hint). */
export async function chatsLeftToday(userId: string) {
  const since = new Date();
  since.setUTCHours(0, 0, 0, 0);
  const { count } = await supabaseAdmin().from("ai_conversations").select("*", { count: "exact", head: true })
    .eq("user_id", userId).gte("created_at", since.toISOString());
  return Math.max(0, AI_LIMITS.chatsPerDay - (count ?? 0));
}
