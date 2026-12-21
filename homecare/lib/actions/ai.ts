"use server";

import { z } from "zod";
import { getSession } from "@/lib/data";
import { getScheduleSuggestions, type ScheduleResult } from "@/lib/ai/schedule";
import { generateTaskGuide, TaskGuideSchema, type TaskGuide } from "@/lib/ai/task-guide";
import { todayIso } from "@/lib/format";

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

export type TaskGuideResult = { guide: TaskGuide; underWarranty: boolean } | { error: string };

/** Tools, instruments, parts and who should do a task. Made once per task, then read from the task. */
export async function getTaskGuide(taskId: string): Promise<TaskGuideResult> {
  if (!z.string().uuid().safeParse(taskId).success) return { error: "Task not found." };
  const { db, user } = await getSession();
  // RLS: returns nothing unless the user is a member of this task's home
  const { data: t } = await db.from("maintenance_tasks")
    .select("title, guide, appliances(category, brand, model_number, warranty_until)").eq("id", taskId).single();
  const a = t?.appliances as unknown as { category: string; brand: string | null; model_number: string | null; warranty_until: string | null } | null;
  if (!t || !a) return { error: "Task not found." };
  const underWarranty = !!a.warranty_until && a.warranty_until >= todayIso();

  const saved = TaskGuideSchema.safeParse(t.guide);
  if (saved.success) return { guide: saved.data, underWarranty };

  const res = await generateTaskGuide(user.id, { title: t.title, category: a.category, brand: a.brand, model_number: a.model_number });
  if ("error" in res) return res;
  await db.from("maintenance_tasks").update({ guide: res.guide }).eq("id", taskId);
  return { guide: res.guide, underWarranty };
}
