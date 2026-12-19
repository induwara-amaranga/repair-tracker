import "server-only";
// Server-side data access. Every query runs as the signed-in user, so RLS decides what is visible.
// `cache` de-duplicates calls within one request (layout + page share the result).
import { cache } from "react";
import { redirect } from "next/navigation";
import { supabaseServer } from "./supabase/server";
import { supabaseAdmin } from "./supabase/admin";
import { ensureHome } from "./home";
import { categoryLabel } from "./categories";
import type {
  Appliance, ApplianceModel, Compatibility, Component, ComponentCategory, Home, MaintenanceLog,
  MaintenanceTask, PartRequest, Repair, Supplier, SupplierListing,
} from "./types";

/* eslint-disable @typescript-eslint/no-explicit-any */
type Row = Record<string, any>;
const num = (v: unknown) => (v === null || v === undefined ? null : Number(v));

// ---------------------------------------------------------------- session
export type Profile = { fullName: string | null; phone: string | null; district: string | null; role: "user" | "supplier" | "admin"; emailReminders: boolean };

export const getSession = cache(async () => {
  const db = await supabaseServer();
  const { data: { user } } = await db.auth.getUser();
  if (!user) redirect("/login");

  const homeId = await ensureHome(db, user.id);
  if (!homeId) throw new Error("Could not set up your home. Please try again.");
  const [{ data: p }, { data: h }] = await Promise.all([
    db.from("profiles").select("full_name, phone, district, role, email_reminders").eq("id", user.id).single(),
    db.from("homes").select("id, name, city, district").eq("id", homeId).single(),
  ]);
  const profile: Profile = {
    fullName: p?.full_name ?? null, phone: p?.phone ?? null, district: p?.district ?? null,
    role: p?.role ?? "user", emailReminders: p?.email_reminders ?? true,
  };
  const home: Home = { id: homeId, name: h?.name ?? "My home", city: h?.city ?? "", district: h?.district ?? "" };
  const displayName = profile.fullName || user.email?.split("@")[0] || "there";
  return { db, user, profile, home, displayName };
});

export async function requireAdmin() {
  const s = await getSession();
  if (s.profile.role !== "admin") redirect("/dashboard");
  return s;
}

// ---------------------------------------------------------------- home data
const mapAppliance = (r: Row): Appliance => ({
  id: r.id, homeId: r.home_id, room: r.rooms?.name ?? "", category: r.category,
  brand: r.brand ?? "", modelNumber: r.model_number ?? "",
  nickname: r.nickname || [r.brand, categoryLabel(r.category)].filter(Boolean).join(" "),
  purchaseDate: r.purchase_date, purchasePriceLkr: num(r.purchase_price_lkr), warrantyUntil: r.warranty_until,
  applianceModelId: r.appliance_model_id, serialNumber: r.serial_number, notes: r.notes,
});
const mapTask = (r: Row): MaintenanceTask => ({
  id: r.id, applianceId: r.appliance_id, title: r.title, intervalDays: r.interval_days, nextDueOn: r.next_due_on, assignedTo: null,
});
const mapLog = (r: Row): MaintenanceLog & { applianceId: string | null } => ({
  id: r.id, taskId: r.task_id, doneOn: r.done_on, costLkr: num(r.cost_lkr) ?? 0, notes: r.notes ?? undefined,
  applianceId: r.maintenance_tasks?.appliance_id ?? null,
});
const mapRepair = (r: Row): Repair & { supplierName: string | null } => ({
  id: r.id, applianceId: r.appliance_id, problem: r.problem, partDescription: r.part_description, componentId: r.component_id,
  repairedBy: r.repaired_by ?? "other", technicianName: r.technician_name, supplierId: r.supplier_id,
  partsCostLkr: num(r.parts_cost_lkr) ?? 0, labourCostLkr: num(r.labour_cost_lkr) ?? 0, repairedOn: r.repaired_on,
  warrantyUntil: r.warranty_until, outcome: r.outcome ?? "fixed", supplierName: r.suppliers?.name ?? null,
});

export type HomeData = Awaited<ReturnType<typeof getHomeData>>;

export const getHomeData = cache(async () => {
  const { db, home } = await getSession();
  const [a, t, l, r] = await Promise.all([
    db.from("appliances").select("*, rooms(name)").eq("home_id", home.id).eq("archived", false).order("created_at"),
    db.from("maintenance_tasks").select("*").eq("home_id", home.id).eq("active", true).order("next_due_on"),
    db.from("maintenance_logs").select("*, maintenance_tasks(appliance_id)").eq("home_id", home.id).order("done_on", { ascending: false }),
    db.from("repairs").select("*, suppliers(name)").eq("home_id", home.id).order("repaired_on", { ascending: false }),
  ]);
  for (const res of [a, t, l, r]) if (res.error) throw res.error;
  const appliances = (a.data ?? []).map(mapAppliance);
  const ids = new Set(appliances.map((x) => x.id));
  return {
    appliances,
    // Tasks for archived appliances are hidden with them
    tasks: (t.data ?? []).map(mapTask).filter((x) => !x.applianceId || ids.has(x.applianceId)),
    logs: (l.data ?? []).map(mapLog),
    repairs: (r.data ?? []).map(mapRepair),
  };
});

export async function getAppliance(id: string) {
  const { db } = await getSession();
  if (!isUuid(id)) return null;
  const { data } = await db.from("appliances").select("*, rooms(name)").eq("id", id).maybeSingle();
  return data ? mapAppliance(data) : null;
}

export async function getRooms() {
  const { db, home } = await getSession();
  const { data } = await db.from("rooms").select("id, name").eq("home_id", home.id).order("name");
  return (data ?? []) as { id: string; name: string }[];
}

// ---------------------------------------------------------------- catalogue
const mapComponent = (r: Row): Component & { status: string } => ({
  id: r.id, categoryId: r.category_id, name: r.name, manufacturer: r.manufacturer, partNumber: r.part_number,
  specs: r.specs ?? {}, isGeneric: r.is_generic, status: r.status,
});

export const getCatalogue = cache(async () => {
  const { db } = await getSession();
  const [cats, comps, models, compat] = await Promise.all([
    db.from("component_categories").select("id, name, safety_level, verify_checklist").order("name"),
    db.from("components").select("*").eq("status", "approved").order("name"),
    db.from("appliance_models").select("*, model_components(component_id)").eq("status", "approved").order("brand"),
    db.from("part_compatibility").select("component_id, substitute_id, match_type, evidence_note").eq("status", "approved"),
  ]);
  const categories: ComponentCategory[] = (cats.data ?? []).map((c) => ({
    id: c.id, name: c.name, safetyLevel: c.safety_level, verifyChecklist: c.verify_checklist ?? [],
  }));
  const components = (comps.data ?? []).map(mapComponent);
  const applianceModels: ApplianceModel[] = (models.data ?? []).map((m: Row) => ({
    id: m.id, brand: m.brand, modelNumber: m.model_number, category: m.category, manualUrl: m.manual_url,
    componentIds: (m.model_components ?? []).map((x: Row) => x.component_id),
  }));
  const compatibility: Compatibility[] = (compat.data ?? []).map((x: Row) => ({
    componentId: x.component_id, substituteId: x.substitute_id, matchType: x.match_type, evidenceNote: x.evidence_note ?? "",
  }));
  return { categories, components, applianceModels, compatibility };
});

export async function getComponentById(id: string) {
  const { db } = await getSession();
  if (!isUuid(id)) return null;
  const { data } = await db.from("components").select("*").eq("id", id).maybeSingle();
  return data ? mapComponent(data) : null;
}

// ---------------------------------------------------------------- suppliers
const mapSupplier = (s: Row): Supplier => ({
  id: s.id, ownerId: s.owner_id, name: s.name, types: s.types ?? [], phone: s.phone ?? "", whatsapp: s.whatsapp ?? "",
  address: s.address ?? "", district: s.district ?? "", lat: Number(s.lat), lng: Number(s.lng),
  openingHours: s.opening_hours ?? "", verified: s.verified,
});
const mapListing = (l: Row): SupplierListing => ({
  id: l.id, supplierId: l.supplier_id, componentId: l.component_id, freeText: l.free_text,
  priceLkr: num(l.price_lkr), stockStatus: l.stock_status, updatedAt: l.updated_at,
});

const SUPPLIER_COLS = "id, owner_id, name, types, phone, whatsapp, address, district, lat, lng, opening_hours, verified";

export const getSuppliers = cache(async () => {
  const { db } = await getSession();
  const [s, l] = await Promise.all([
    db.from("suppliers_view").select(SUPPLIER_COLS).order("name"),
    db.from("supplier_listings").select("*"),
  ]);
  return { suppliers: (s.data ?? []).map(mapSupplier), listings: (l.data ?? []).map(mapListing) };
});

// ---------------------------------------------------------------- part requests
export async function getMyPartRequests(): Promise<PartRequest[]> {
  const { db, user } = await getSession();
  const { data } = await db.from("part_requests")
    .select("id, description, district, status, created_at, part_request_responses(supplier_id, price_lkr, message, suppliers(name, whatsapp))")
    .eq("user_id", user.id).order("created_at", { ascending: false });
  return (data ?? []).map((r: Row) => ({
    id: r.id, description: r.description, district: r.district, status: r.status, createdAt: r.created_at,
    responses: (r.part_request_responses ?? []).map((x: Row) => ({
      supplierId: x.supplier_id, supplierName: x.suppliers?.name ?? "A shop", whatsapp: x.suppliers?.whatsapp ?? "",
      priceLkr: num(x.price_lkr), message: x.message ?? "",
    })),
  }));
}

// ---------------------------------------------------------------- supplier portal
export async function getMyShop() {
  const { db, user } = await getSession();
  const { data: s } = await db.from("suppliers_view").select(SUPPLIER_COLS).eq("owner_id", user.id).limit(1).maybeSingle();
  if (!s) return null;
  const shop = mapSupplier(s);
  const [l, reqs, mine] = await Promise.all([
    db.from("supplier_listings").select("*, components(name, part_number)").eq("supplier_id", shop.id).order("updated_at", { ascending: false }),
    db.from("part_requests").select("id, description, district, created_at, part_request_responses(count)")
      .eq("status", "open").eq("district", shop.district).order("created_at", { ascending: false }).limit(30),
    db.from("part_request_responses").select("request_id").eq("supplier_id", shop.id),
  ]);
  const answered = new Set((mine.data ?? []).map((x) => x.request_id));
  return {
    shop,
    listings: (l.data ?? []).map((x: Row) => ({ ...mapListing(x), name: x.components?.name ?? x.free_text ?? "Part", partNumber: x.components?.part_number ?? null })),
    requests: (reqs.data ?? []).map((r: Row) => ({
      id: r.id, description: r.description, createdAt: r.created_at,
      replies: r.part_request_responses?.[0]?.count ?? 0, answered: answered.has(r.id),
    })),
  };
}

// ---------------------------------------------------------------- admin
export async function getAdminData() {
  const { db } = await requireAdmin();
  const admin = supabaseAdmin(); // AI tables are service-role only
  const since7 = new Date(Date.now() - 7 * 864e5).toISOString();
  const [models, comps, compat, shops, ai, spentToday, usage7, fb] = await Promise.all([
    db.from("appliance_models").select("id, brand, model_number, category, submitted_by").eq("status", "pending").limit(50),
    db.from("components").select("id, name, part_number, category_id").eq("status", "pending").limit(50),
    db.from("part_compatibility").select("id, match_type, evidence_url, evidence_note, original:components!part_compatibility_component_id_fkey(name), substitute:components!part_compatibility_substitute_id_fkey(name)").eq("status", "pending").limit(50),
    db.from("suppliers").select("id, name, phone, district").eq("verified", false).limit(50),
    admin.from("ai_schedule_cache").select("key, tasks, model, created_at").eq("reviewed", false).order("created_at").limit(50),
    admin.rpc("ai_cost_today"),
    admin.from("ai_usage").select("cost_usd").gte("created_at", since7),
    admin.from("ai_messages").select("feedback").not("feedback", "is", null).gte("created_at", since7),
  ]);
  const spent7 = (usage7.data ?? []).reduce((a, x) => a + Number(x.cost_usd), 0);
  const votes = fb.data ?? [];
  const up = votes.filter((v) => v.feedback === 1).length;
  return {
    stats: {
      spentToday: Number(spentToday.data ?? 0), spent7, budget: Number(process.env.AI_DAILY_BUDGET_USD ?? 2),
      calls7: usage7.data?.length ?? 0, thumbsUp: votes.length ? Math.round((up / votes.length) * 100) : null, votes: votes.length,
    },
    queues: {
      models: (models.data ?? []).map((m) => ({ id: m.id, title: `${m.brand} ${m.model_number}`, meta: categoryLabel(m.category) })),
      parts: (comps.data ?? []).map((c) => ({ id: c.id, title: c.name, meta: [c.part_number, c.category_id].filter(Boolean).join(" · ") })),
      compat: (compat.data ?? []).map((c: Row) => ({
        id: c.id, title: `${c.substitute?.name ?? "?"} → replaces ${c.original?.name ?? "?"}`,
        meta: c.evidence_url ? `Evidence: ${c.evidence_url}` : c.evidence_note ? `Note: ${c.evidence_note}` : "Evidence: none provided",
        matchType: c.match_type,
      })),
      shops: (shops.data ?? []).map((s) => ({ id: s.id, title: s.name, meta: [s.district, s.phone].filter(Boolean).join(" · ") })),
      ai: (ai.data ?? []).map((a: Row) => ({
        id: a.key, title: a.key, meta: `${(a.tasks as unknown[]).length} tasks · generated by ${a.model} · not reviewed`,
      })),
    },
  };
}

// ---------------------------------------------------------------- AI chats
export async function getLatestConversation(applianceId: string) {
  const { db } = await getSession();
  const { data: conv } = await db.from("ai_conversations").select("id, created_at")
    .eq("appliance_id", applianceId).order("created_at", { ascending: false }).limit(1).maybeSingle();
  if (!conv) return null;
  // Only continue today's chat; older ones start fresh
  if (Date.now() - new Date(conv.created_at).getTime() > 864e5) return null;
  const { data: rows } = await db.from("ai_messages").select("id, role, content, feedback").eq("conversation_id", conv.id).order("id");
  const turns = (rows ?? []).map((r: Row) => ({
    id: r.id as number, role: r.role as "user" | "assistant", feedback: r.feedback as number | null,
    text: (r.content as Row[])
      .filter((b) => b.type === "text" && !String(b.text).startsWith("<appliance_context>"))
      .map((b) => b.text).join(""),
  }));
  return { id: conv.id as string, turns };
}

export function isUuid(s: string) {
  return /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(s);
}
