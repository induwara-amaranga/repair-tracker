import "server-only";
import type { SupabaseClient } from "@supabase/supabase-js";
import { z } from "zod";

export type ActionState = { error?: string; ok?: string } | null;

const MAX_BYTES = 5 * 1024 * 1024;
const ALLOWED = ["image/jpeg", "image/png", "image/webp", "image/heic", "application/pdf"];

/** FormData value → trimmed string, or undefined when empty. */
export const str = (fd: FormData, key: string) => {
  const v = fd.get(key);
  return typeof v === "string" && v.trim() ? v.trim() : undefined;
};

export const optDate = z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Use a valid date").optional();
/** The database stores amounts up to 10 digits before the decimal point (some currencies need them all). */
export const amount = z.number().min(0, "Amounts can't be negative").max(9_999_999_999, "That amount is too large");
export const optMoney = z.coerce.number().pipe(amount).optional();

export function firstError(e: z.ZodError) {
  return e.issues[0]?.message ?? "Please check the form.";
}

/** Files from a form input, ignoring the empty entry browsers send when nothing is picked. */
export function files(fd: FormData, key: string) {
  return fd.getAll(key).filter((f): f is File => f instanceof File && f.size > 0);
}

export function checkFiles(list: File[], max = 5) {
  if (list.length > max) return `Attach at most ${max} files.`;
  for (const f of list) {
    if (f.size > MAX_BYTES) return `${f.name} is larger than 5 MB.`;
    if (!ALLOWED.includes(f.type)) return `${f.name}: only JPG, PNG, WebP, HEIC or PDF files are allowed.`;
  }
  return null;
}

/** Upload to a private bucket under {home_id}/{entity_id}/ and record it in `attachments`. */
export async function uploadAttachments(
  db: SupabaseClient, bucket: "appliance-photos" | "receipts", homeId: string,
  entityType: "appliance" | "repair" | "maintenance_log", entityId: string,
  list: File[], kind: "photo" | "label" | "receipt" | "manual" | "warranty",
) {
  for (const f of list) {
    const safe = f.name.replace(/[^A-Za-z0-9._-]/g, "_").slice(-80);
    const path = `${homeId}/${entityId}/${Date.now()}-${safe}`;
    const { error } = await db.storage.from(bucket).upload(path, f, { contentType: f.type, upsert: false });
    if (error) {
      console.error("upload failed", error);
      continue;
    }
    await db.from("attachments").insert({ home_id: homeId, entity_type: entityType, entity_id: entityId, storage_path: `${bucket}/${path}`, kind });
  }
}

/** Turn a Postgres/Supabase error into a message a user can act on. */
export function dbError(e: { message?: string; code?: string } | null | undefined, fallback = "Something went wrong. Please try again.") {
  if (!e) return fallback;
  if (e.code === "P0001" && e.message) return e.message; // our own raised messages
  if (e.code === "42501") return "You don't have permission to do that.";
  console.error(e);
  return fallback;
}
