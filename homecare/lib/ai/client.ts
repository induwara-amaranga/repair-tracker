import "server-only";
import Anthropic from "@anthropic-ai/sdk";

export const AI_MODEL = "claude-haiku-5-5";

/** False until ANTHROPIC_API_KEY is set: AI features then fall back (templates / "unavailable"). */
export const aiConfigured = () => !!process.env.ANTHROPIC_API_KEY;

let client: Anthropic | null = null;
/** Created on first use so a missing key never breaks the rest of the app. Retries 2x by default. */
export function anthropic() {
  client ??= new Anthropic({ timeout: 60_000 });
  return client;
}

// Per-user caps make the worst-case bill predictable (guide 10.9.4)
export const AI_LIMITS = {
  schedulePerDay: 20,
  taskGuidesPerDay: 30, // only new guides count: cached ones are free
  chatsPerDay: 5,
  messagesPerConversation: 10,
  messagesPerDay: 40,
  // Without an account. Counted per network address, which mobile users may share, so not too tight.
  guestSchedulesPerDay: 10,
  guestMessagesPerDay: 20,
  guestBudgetShare: 0.5, // guests can't use up the budget of signed-in users
  guestReserveUsd: 0.005, // held per request until the real cost is known
  dailyBudgetUsd: Number(process.env.AI_DAILY_BUDGET_USD ?? 2), // whole app, kill switch
};
