"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { getSession, isUuid } from "@/lib/data";
import { categoryLabels, DISTRICTS } from "@/lib/categories";
import { addDays, todayIso } from "@/lib/format";
import {
  type ActionState, checkFiles, dbError, files, firstError, optDate, optMoney, str, uploadAttachments,
} from "./shared";

const norm = (s: string) => s.toUpperCase().replace(/[^A-Z0-9]/g, "");

// ---------------------------------------------------------------- appliances
const ApplianceInput = z.object({
  category: z.string().refine((c) => c in categoryLabels, "Pick an appliance type"),
  room: z.string().max(60).optional(),
  brand: z.string().max(60).optional(),
  model_number: z.string().max(60).optional(),
  nickname: z.string().max(80).optional(),
  serial_number: z.string().max(80).optional(),
  purchase_date: optDate,
  purchase_price_lkr: optMoney,
  warranty_until: optDate,
  notes: z.string().max(1000).optional(),
});

export async function createAppliance(_: ActionState, fd: FormData): Promise<ActionState> {
  const parsed = ApplianceInput.safeParse({
    category: str(fd, "category"), room: str(fd, "room"), brand: str(fd, "brand"), model_number: str(fd, "model_number"),
    nickname: str(fd, "nickname"), serial_number: str(fd, "serial_number"), purchase_date: str(fd, "purchase_date"),
    purchase_price_lkr: str(fd, "purchase_price_lkr"), warranty_until: str(fd, "warranty_until"), notes: str(fd, "notes"),
  });
  if (!parsed.success) return { error: firstError(parsed.error) };
  const photos = files(fd, "photos");
  const fileError = checkFiles(photos);
  if (fileError) return { error: fileError };

  const { db, user, home } = await getSession();
  const v = parsed.data;

  // Room: reuse by name, or create
  let roomId: string | null = null;
  if (v.room) {
    const { data: rooms } = await db.from("rooms").select("id, name").eq("home_id", home.id);
    roomId = rooms?.find((r) => r.name.toLowerCase() === v.room!.toLowerCase())?.id ?? null;
    if (!roomId) {
      const { data: room, error } = await db.from("rooms").insert({ home_id: home.id, name: v.room }).select("id").single();
      if (error) return { error: dbError(error) };
      roomId = room.id;
    }
  }

  // Link to the catalogue when this brand + model is known; otherwise suggest it for review
  let modelId: string | null = null;
  if (v.brand && v.model_number) {
    const { data: found } = await db.from("appliance_models").select("id, brand, status")
      .eq("model_norm", norm(v.model_number)).ilike("brand", v.brand);
    modelId = found?.find((m) => m.status === "approved")?.id ?? null;
    if (!found?.length) {
      // Best effort: a pending submission an admin can approve and fill in later
      await db.from("appliance_models").insert({
        brand: v.brand, model_number: v.model_number, category: v.category, status: "pending", submitted_by: user.id,
      });
    }
  }

  const { data: a, error } = await db.from("appliances").insert({
    home_id: home.id, room_id: roomId, appliance_model_id: modelId, category: v.category,
    brand: v.brand ?? null, model_number: v.model_number ?? null, serial_number: v.serial_number ?? null,
    nickname: v.nickname ?? null, purchase_date: v.purchase_date ?? null, purchase_price_lkr: v.purchase_price_lkr ?? null,
    warranty_until: v.warranty_until ?? null, notes: v.notes ?? null,
  }).select("id").single();
  if (error) return { error: dbError(error, "Could not save the appliance.") };

  if (photos.length) await uploadAttachments(db, "appliance-photos", home.id, "appliance", a.id, photos, "label");

  revalidatePath("/", "layout");
  redirect(`/appliances/${a.id}?new=1`);
}

export async function archiveAppliance(applianceId: string) {
  if (!isUuid(applianceId)) return;
  const { db } = await getSession();
  await db.from("appliances").update({ archived: true }).eq("id", applianceId);
  revalidatePath("/", "layout");
  redirect("/appliances");
}

// ---------------------------------------------------------------- maintenance
const CompleteInput = z.object({
  taskId: z.string().uuid(),
  doneOn: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Pick a date"),
  costLkr: z.number().min(0).max(100_000_000),
  notes: z.string().max(500).optional(),
});

export async function completeTask(input: z.input<typeof CompleteInput>): Promise<ActionState & { nextDueOn?: string }> {
  const parsed = CompleteInput.safeParse(input);
  if (!parsed.success) return { error: firstError(parsed.error) };
  const v = parsed.data;
  if (v.doneOn > todayIso()) return { error: "The date can't be in the future." };

  const { db, user } = await getSession();
  const { data: task } = await db.from("maintenance_tasks").select("home_id, interval_days").eq("id", v.taskId).single();
  if (!task) return { error: "Task not found." };
  const { error } = await db.from("maintenance_logs").insert({
    task_id: v.taskId, home_id: task.home_id, done_on: v.doneOn, done_by: user.id, cost_lkr: v.costLkr, notes: v.notes ?? null,
  }); // trigger rolls next_due_on forward
  if (error) return { error: dbError(error) };
  revalidatePath("/", "layout");
  // One-off tasks are closed by the trigger: no next due date
  return { ok: "Saved", nextDueOn: task.interval_days ? addDays(v.doneOn, task.interval_days) : undefined };
}

const NewTaskInput = z.object({
  applianceId: z.string().uuid("Pick an appliance"),
  title: z.string().trim().min(2, "Describe the task").max(120),
  dueOn: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Pick a date"),
  intervalDays: z.number().int().min(1, "Repeat every 1 day or more").max(1095, "Repeat at most every 3 years").nullable(),
});

/** A task the user schedules by hand: one-off (intervalDays null) or repeating. */
export async function addTask(input: z.input<typeof NewTaskInput>): Promise<ActionState> {
  const parsed = NewTaskInput.safeParse(input);
  if (!parsed.success) return { error: firstError(parsed.error) };
  const v = parsed.data;
  if (v.dueOn < addDays(todayIso(), -365)) return { error: "Pick a date within the last year or in the future." };
  const { db } = await getSession();
  // RLS: returns nothing unless the user is a member of this appliance's home
  const { data: a } = await db.from("appliances").select("home_id").eq("id", v.applianceId).single();
  if (!a) return { error: "Appliance not found." };
  const { error } = await db.from("maintenance_tasks").insert({
    home_id: a.home_id, appliance_id: v.applianceId, title: v.title, interval_days: v.intervalDays, next_due_on: v.dueOn,
  });
  if (error) return { error: dbError(error) };
  revalidatePath("/", "layout");
  return { ok: "Task scheduled" };
}

const TasksInput = z.object({
  applianceId: z.string().uuid(),
  tasks: z.array(z.object({
    title: z.string().trim().min(1).max(120),
    intervalDays: z.number().int().min(7, "Intervals must be at least 7 days").max(1095, "Intervals must be at most 3 years"),
  })).min(1).max(12),
});

/** Save the AI / template suggestions the user ticked (guide 10.9.5 acceptSuggestedTasks). */
export async function addTasks(input: z.input<typeof TasksInput>): Promise<ActionState> {
  const parsed = TasksInput.safeParse(input);
  if (!parsed.success) return { error: firstError(parsed.error) };
  const { db } = await getSession();
  const { data: a } = await db.from("appliances").select("home_id").eq("id", parsed.data.applianceId).single();
  if (!a) return { error: "Appliance not found." };
  const today = todayIso();
  const { error } = await db.from("maintenance_tasks").insert(parsed.data.tasks.map((t) => ({
    home_id: a.home_id, appliance_id: parsed.data.applianceId, title: t.title, interval_days: t.intervalDays,
    next_due_on: addDays(today, t.intervalDays),
  })));
  if (error) return { error: dbError(error) };
  revalidatePath("/", "layout");
  return { ok: `${parsed.data.tasks.length} tasks added` };
}

export async function deleteTask(taskId: string): Promise<ActionState> {
  if (!isUuid(taskId)) return { error: "Task not found." };
  const { db } = await getSession();
  const { error } = await db.from("maintenance_tasks").update({ active: false }).eq("id", taskId);
  if (error) return { error: dbError(error) };
  revalidatePath("/", "layout");
  return { ok: "Removed" };
}

// ---------------------------------------------------------------- repairs
const RepairInput = z.object({
  appliance_id: z.string().uuid("Pick an appliance"),
  repaired_on: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Pick the repair date"),
  problem: z.string().min(2, "Describe what was wrong").max(500),
  part_description: z.string().max(200).optional(),
  supplier_id: z.string().uuid().optional(),
  repaired_by: z.enum(["self", "technician", "service_center", "other"]),
  technician_name: z.string().max(100).optional(),
  parts_cost_lkr: optMoney,
  labour_cost_lkr: optMoney,
  warranty_until: optDate,
  outcome: z.enum(["fixed", "partially_fixed", "not_fixed"]),
  notes: z.string().max(1000).optional(),
});

export async function createRepair(_: ActionState, fd: FormData): Promise<ActionState> {
  const keys = Object.keys(RepairInput.shape) as (keyof typeof RepairInput.shape)[];
  const parsed = RepairInput.safeParse(Object.fromEntries(keys.map((k) => [k, str(fd, k)])));
  if (!parsed.success) return { error: firstError(parsed.error) };
  if (parsed.data.repaired_on > todayIso()) return { error: "The repair date can't be in the future." };
  const receipts = files(fd, "receipts");
  const fileError = checkFiles(receipts);
  if (fileError) return { error: fileError };

  const { db } = await getSession();
  const v = parsed.data;
  const { data: a } = await db.from("appliances").select("home_id").eq("id", v.appliance_id).single();
  if (!a) return { error: "Appliance not found." };

  const { data: r, error } = await db.from("repairs").insert({
    home_id: a.home_id, appliance_id: v.appliance_id, problem: v.problem, part_description: v.part_description ?? null,
    supplier_id: v.supplier_id ?? null, repaired_by: v.repaired_by, technician_name: v.technician_name ?? null,
    parts_cost_lkr: v.parts_cost_lkr ?? 0, labour_cost_lkr: v.labour_cost_lkr ?? 0, repaired_on: v.repaired_on,
    warranty_until: v.warranty_until ?? null, outcome: v.outcome, notes: v.notes ?? null,
  }).select("id").single();
  if (error) return { error: dbError(error, "Could not save the repair.") };

  if (receipts.length) await uploadAttachments(db, "receipts", a.home_id, "repair", r.id, receipts, "receipt");

  revalidatePath("/", "layout");
  redirect("/repairs");
}

// ---------------------------------------------------------------- settings
const SettingsInput = z.object({
  full_name: z.string().max(80).optional(),
  phone: z.string().max(20).optional(),
  district: z.string().refine((d) => DISTRICTS.includes(d), "Pick a district").optional(),
  email_reminders: z.boolean(),
  home_name: z.string().min(1, "Give your home a name").max(60),
  city: z.string().max(60).optional(),
});

export async function updateSettings(_: ActionState, fd: FormData): Promise<ActionState> {
  const parsed = SettingsInput.safeParse({
    full_name: str(fd, "full_name"), phone: str(fd, "phone"), district: str(fd, "district"),
    email_reminders: fd.get("email_reminders") === "on", home_name: str(fd, "home_name") ?? "", city: str(fd, "city"),
  });
  if (!parsed.success) return { error: firstError(parsed.error) };
  const { db, user, home } = await getSession();
  const v = parsed.data;
  const [p, h] = await Promise.all([
    db.from("profiles").update({ full_name: v.full_name ?? null, phone: v.phone ?? null, district: v.district ?? null, email_reminders: v.email_reminders }).eq("id", user.id),
    db.from("homes").update({ name: v.home_name, city: v.city ?? null, district: v.district ?? null }).eq("id", home.id),
  ]);
  if (p.error || h.error) return { error: dbError(p.error ?? h.error) };
  revalidatePath("/", "layout");
  return { ok: "Settings saved." };
}
