"use server";
// Part requests (users), supplier portal (shop owners) and moderation (admins).

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { getSession, isUuid, requireAdmin } from "@/lib/data";
import { supabaseAdmin } from "@/lib/supabase/admin";
import { shopTypeLabels } from "@/lib/categories";
import { isCountry, isCurrency } from "@/lib/locale";
import { type ActionState, amount, checkFiles, dbError, files, firstError, str } from "./shared";

// ---------------------------------------------------------------- part requests
const RequestInput = z.object({
  description: z.string().min(5, "Describe the part, including brand and model").max(500),
  area: z.string().min(2, "Enter your town or area").max(120),
  country: z.string().refine(isCountry, "Pick your country"),
});

export async function createPartRequest(_: ActionState, fd: FormData): Promise<ActionState> {
  const parsed = RequestInput.safeParse({
    description: str(fd, "description") ?? "", area: str(fd, "area") ?? "", country: str(fd, "country") ?? "",
  });
  if (!parsed.success) return { error: firstError(parsed.error) };
  const photos = files(fd, "photo");
  const fileError = checkFiles(photos, 1);
  if (fileError) return { error: fileError };

  const { db, user, home } = await getSession();
  // Photos live under the user's home folder so the storage policy applies
  let photoPath: string | null = null;
  if (photos[0]) {
    const f = photos[0];
    const path = `${home.id}/requests/${Date.now()}-${f.name.replace(/[^A-Za-z0-9._-]/g, "_").slice(-80)}`;
    const { error } = await db.storage.from("appliance-photos").upload(path, f, { contentType: f.type });
    if (!error) photoPath = `appliance-photos/${path}`;
  }
  const v = parsed.data;
  // The home's place only helps if the request is for the same country. Every shop owner can read it, so round to about 11 km.
  const at = v.country === home.country ? home.location : null;
  const { error } = await db.from("part_requests").insert({
    user_id: user.id, description: v.description, district: v.area, country: v.country, photo_path: photoPath,
    lat: at ? Number(at[0].toFixed(1)) : null, lng: at ? Number(at[1].toFixed(1)) : null,
  });
  if (error) return { error: dbError(error, "Could not post the request.") };
  revalidatePath("/requests");
  return { ok: "Request posted. Shops in your country can now reply." };
}

export async function setPartRequestStatus(id: string, status: "found" | "closed" | "open"): Promise<ActionState> {
  if (!isUuid(id)) return { error: "Request not found." };
  const { db } = await getSession();
  const { error } = await db.from("part_requests").update({ status }).eq("id", id);
  if (error) return { error: dbError(error) };
  revalidatePath("/requests");
  return { ok: "Updated" };
}

// ---------------------------------------------------------------- supplier portal
const ShopInput = z.object({
  name: z.string().min(2, "Enter the shop name").max(100),
  types: z.array(z.string().refine((t) => t in shopTypeLabels)).min(1, "Pick at least one shop type"),
  phone: z.string().max(25).regex(/^\+?(?:[ ()./-]*\d){6,15}$/, "Enter a valid phone number"),
  whatsapp: z.string().regex(/^[1-9]\d{7,14}$/, "Enter the WhatsApp number with its country code, like +44 7700 900123").optional(),
  address: z.string().min(5, "Enter the shop address").max(200),
  area: z.string({ error: "Enter the shop's town or area" }).min(2, "Enter the shop's town or area").max(120),
  country: z.string({ error: "Pick the shop's country" }).refine(isCountry, "Pick the shop's country"),
  currency: z.string({ error: "Pick the currency of your prices" }).refine(isCurrency, "Pick the currency of your prices"),
  lat: z.string({ error: "Tap the map to place the pin on your shop" }).transform(Number).pipe(z.number().min(-90).max(90)),
  lng: z.string({ error: "Tap the map to place the pin on your shop" }).transform(Number).pipe(z.number().min(-180).max(180)),
  opening_hours: z.string().max(100).optional(),
});

export async function registerShop(_: ActionState, fd: FormData): Promise<ActionState> {
  const parsed = ShopInput.safeParse({
    name: str(fd, "name"), types: fd.getAll("types"), phone: str(fd, "phone"), whatsapp: str(fd, "whatsapp")?.replace(/\D/g, "").replace(/^00/, ""),
    address: str(fd, "address"), area: str(fd, "area"), country: str(fd, "country"), currency: str(fd, "currency"), lat: str(fd, "lat"), lng: str(fd, "lng"),
    opening_hours: str(fd, "opening_hours"),
  });
  if (!parsed.success) return { error: firstError(parsed.error) };
  const { db, user } = await getSession();
  const { data: existing } = await db.from("suppliers").select("id").eq("owner_id", user.id).limit(1).maybeSingle();
  if (existing) return { error: "You already have a shop." };
  const v = parsed.data;
  const { error } = await db.from("suppliers").insert({
    owner_id: user.id, name: v.name, types: v.types, phone: v.phone, whatsapp: v.whatsapp ?? null, address: v.address,
    district: v.area, country: v.country, currency: v.currency, location: `SRID=4326;POINT(${v.lng} ${v.lat})`, opening_hours: v.opening_hours ?? null, verified: false,
  });
  if (error) return { error: dbError(error, "Could not register the shop.") };
  revalidatePath("/supplier");
  return { ok: "Shop registered. An admin will verify it by phone." };
}

async function myShopId() {
  const { db, user } = await getSession();
  const { data } = await db.from("suppliers").select("id").eq("owner_id", user.id).limit(1).maybeSingle();
  return { db, shopId: data?.id as string | undefined };
}

const ListingInput = z.object({
  componentId: z.string().uuid().nullable(),
  freeText: z.string().trim().max(200).nullable(),
  price: amount.nullable(),
  stockStatus: z.enum(["in_stock", "low_stock", "call_to_confirm", "out_of_stock"]),
}).refine((x) => x.componentId || x.freeText, "Pick a catalogue part or describe it");

export async function addListing(input: z.input<typeof ListingInput>): Promise<ActionState> {
  const parsed = ListingInput.safeParse(input);
  if (!parsed.success) return { error: firstError(parsed.error) };
  const { db, shopId } = await myShopId();
  if (!shopId) return { error: "Register your shop first." };
  const v = parsed.data;
  const { error } = await db.from("supplier_listings").insert({
    supplier_id: shopId, component_id: v.componentId, free_text: v.componentId ? null : v.freeText,
    price_lkr: v.price, stock_status: v.stockStatus,
  });
  if (error) return { error: dbError(error) };
  revalidatePath("/supplier");
  return { ok: "Part added" };
}

const ListingPatch = z.object({
  id: z.string().uuid(),
  price: amount.nullable().optional(),
  stockStatus: z.enum(["in_stock", "low_stock", "call_to_confirm", "out_of_stock"]).optional(),
});

export async function updateListing(input: z.input<typeof ListingPatch>): Promise<ActionState & { updatedAt?: string }> {
  const parsed = ListingPatch.safeParse(input);
  if (!parsed.success) return { error: firstError(parsed.error) };
  const { db } = await getSession();
  const patch: Record<string, unknown> = {};
  if (parsed.data.price !== undefined) patch.price_lkr = parsed.data.price;
  if (parsed.data.stockStatus) patch.stock_status = parsed.data.stockStatus;
  const { data, error } = await db.from("supplier_listings").update(patch).eq("id", parsed.data.id).select("updated_at").single();
  if (error) return { error: dbError(error) };
  revalidatePath("/supplier");
  return { ok: "Saved", updatedAt: data.updated_at };
}

export async function deleteListing(id: string): Promise<ActionState> {
  if (!isUuid(id)) return { error: "Not found" };
  const { db } = await getSession();
  const { error } = await db.from("supplier_listings").delete().eq("id", id);
  if (error) return { error: dbError(error) };
  revalidatePath("/supplier");
  return { ok: "Removed" };
}

const ResponseInput = z.object({
  requestId: z.string().uuid(),
  price: amount.nullable(),
  message: z.string().trim().min(2, "Add a short message").max(300),
});

export async function respondToRequest(input: z.input<typeof ResponseInput>): Promise<ActionState> {
  const parsed = ResponseInput.safeParse(input);
  if (!parsed.success) return { error: firstError(parsed.error) };
  const { db, shopId } = await myShopId();
  if (!shopId) return { error: "Register your shop first." };
  const { error } = await db.from("part_request_responses").insert({
    request_id: parsed.data.requestId, supplier_id: shopId, price_lkr: parsed.data.price, message: parsed.data.message,
  });
  if (error) return { error: dbError(error, "Could not send the reply.") };
  revalidatePath("/supplier");
  return { ok: "Reply sent" };
}

// ---------------------------------------------------------------- admin moderation
const Moderate = z.object({
  queue: z.enum(["models", "parts", "compat", "shops", "ai"]),
  id: z.string().min(1).max(200),
  decision: z.enum(["approve", "reject"]),
});

export async function moderate(input: z.input<typeof Moderate>): Promise<ActionState> {
  const parsed = Moderate.safeParse(input);
  if (!parsed.success) return { error: firstError(parsed.error) };
  const { db, user } = await requireAdmin();
  const { queue, id, decision } = parsed.data;
  const status = decision === "approve" ? "approved" : "rejected";

  let error: { message?: string; code?: string } | null = null;
  if (queue === "models") ({ error } = await db.from("appliance_models").update({ status }).eq("id", id));
  if (queue === "parts") ({ error } = await db.from("components").update({ status }).eq("id", id));
  if (queue === "compat") ({ error } = await db.from("part_compatibility")
    .update({ status, verified_by: user.id, verified_at: new Date().toISOString() }).eq("id", id));
  // "verified" is not user-writable, so shops go through the service role after the admin check above
  if (queue === "shops") ({ error } = decision === "approve"
    ? await supabaseAdmin().from("suppliers").update({ verified: true }).eq("id", id)
    : await supabaseAdmin().from("suppliers").delete().eq("id", id));
  // AI schedules: keep (mark reviewed) or delete so the next user triggers a fresh one
  if (queue === "ai") ({ error } = decision === "approve"
    ? await supabaseAdmin().from("ai_schedule_cache").update({ reviewed: true }).eq("key", id)
    : await supabaseAdmin().from("ai_schedule_cache").delete().eq("key", id));

  if (error) return { error: dbError(error) };
  revalidatePath("/admin");
  return { ok: status };
}
