import "server-only";
import { createHmac, timingSafeEqual } from "node:crypto";
import { headers } from "next/headers";
import type Anthropic from "@anthropic-ai/sdk";
import { supabaseAdmin } from "@/lib/supabase/admin";
import { GUEST_RESULT_DAYS, type GuestAppliance } from "@/lib/guest";
import { AI_LIMITS } from "./client";
import { type AiBlocked, costUsd } from "./usage";

// AI for visitors who are not signed in: limits per network address, and signed chats kept in the browser.
const sign = (purpose: string, text: string) =>
  createHmac("sha256", process.env.SUPABASE_SERVICE_ROLE_KEY!).update(`repair-tracker:${purpose}:v1:${text}`).digest("base64url");

/** IPv6 users control a whole /64, so count that as one visitor. */
function network(ip: string) {
  if (!ip.includes(":") || ip.includes(".")) return ip;
  const [head, tail] = ip.split("::");
  const h = head ? head.split(":") : [];
  const t = tail ? tail.split(":") : [];
  const full = tail === undefined ? h : [...h, ...Array(Math.max(0, 8 - h.length - t.length)).fill("0"), ...t];
  return full.slice(0, 4).map((x) => parseInt(x || "0", 16).toString(16)).join(":");
}

/** A hash that identifies this visitor for today only. */
export async function visitorKey() {
  const h = await headers(); // Vercel sets these itself, so visitors can't fake them
  const ip = h.get("x-real-ip") ?? h.get("x-forwarded-for")?.split(",")[0].trim() ?? "unknown";
  return sign("visitor", `${new Date().toISOString().slice(0, 10)}|${network(ip)}`);
}

/** Reserve one AI request for this visitor. Any failure blocks: without the check there is no spending limit. */
export async function startGuestAi(feature: "schedule" | "troubleshoot"): Promise<{ id: number } | { blocked: AiBlocked }> {
  const { data, error } = await supabaseAdmin().rpc("start_guest_ai", {
    p_key: await visitorKey(),
    p_feature: feature,
    p_limit: feature === "schedule" ? AI_LIMITS.guestSchedulesPerDay : AI_LIMITS.guestMessagesPerDay,
    p_guest_budget: AI_LIMITS.dailyBudgetUsd * AI_LIMITS.guestBudgetShare,
    p_total_budget: AI_LIMITS.dailyBudgetUsd,
    p_reserve: AI_LIMITS.guestReserveUsd,
  });
  const id = Number(data);
  if (error || !Number.isInteger(id) || id === 0) {
    console.error("start_guest_ai failed", error);
    return { blocked: { reason: "The AI assistant isn't available without an account right now. Please sign in to use it.", limit: false } };
  }
  if (id === -1) return { blocked: { reason: "You've reached today's free limit for using the AI without an account.", limit: true } };
  if (id < 0) return { blocked: { reason: "The free AI is busy today. Sign in to keep going, or try again tomorrow.", limit: false } };
  return { id };
}

/** Replace the reserved amount with the real cost. */
export async function finishGuestAi(id: number, usage: Anthropic.Usage) {
  const { error } = await supabaseAdmin().from("ai_guest_usage").update({ cost_usd: costUsd(usage) }).eq("id", id);
  if (error) console.error("finishGuestAi failed", error);
}

// ---------- Chats: held by the browser, signed so the assistant's answers can't be made up or edited ----------
export type GuestChat = { appliance: GuestAppliance; messages: Anthropic.MessageParam[]; at: number };

export function sealGuestChat(chat: Omit<GuestChat, "at">) {
  const body = Buffer.from(JSON.stringify({ ...chat, at: Date.now() })).toString("base64url");
  return `${body}.${sign("chat", body)}`;
}

export function openGuestChat(token: string): GuestChat | null {
  const [body, mac, extra] = token.split(".");
  if (!body || !mac || extra !== undefined) return null;
  const want = Buffer.from(sign("chat", body));
  const got = Buffer.from(mac);
  if (want.length !== got.length || !timingSafeEqual(want, got)) return null;
  const chat = JSON.parse(Buffer.from(body, "base64url").toString("utf8")) as GuestChat;
  return Date.now() - chat.at < GUEST_RESULT_DAYS * 864e5 ? chat : null;
}
