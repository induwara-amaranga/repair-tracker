"use server";

import { z } from "zod";
import { getSession } from "@/lib/data";
import { getScheduleSuggestions, type ScheduleResult } from "@/lib/ai/schedule";

export async function suggestSchedule(applianceId: string): Promise<ScheduleResult | { error: string }> {
  if (!z.string().uuid().safeParse(applianceId).success) return { error: "Appliance not found." };
  const { db, user } = await getSession();
  // RLS: returns nothing unless the user is a member of this appliance's home
  const { data: a } = await db.from("appliances").select("category, brand, model_number").eq("id", applianceId).single();
  if (!a) return { error: "Appliance not found." };
  return getScheduleSuggestions(user.id, a);
}

/** Thumbs up / down on an assistant answer (column-limited update, guide 10.9.6). */
export async function rateAnswer(messageId: number, feedback: 1 | -1) {
  if (!Number.isInteger(messageId) || ![1, -1].includes(feedback)) return;
  const { db } = await getSession();
  await db.from("ai_messages").update({ feedback }).eq("id", messageId).eq("role", "assistant");
}
