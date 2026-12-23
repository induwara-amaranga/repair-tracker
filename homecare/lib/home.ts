import "server-only";
import { headers } from "next/headers";
import type { SupabaseClient } from "@supabase/supabase-js";
import { currencyFor, isCountry, isTimeZone } from "./locale";

/** Country and time zone of the visitor's network, added by Vercel. A first guess the user can change in Settings. */
async function visitorPlace() {
  const h = await headers();
  const country = h.get("x-vercel-ip-country"), timeZone = h.get("x-vercel-ip-timezone");
  return { country: isCountry(country) ? country : null, timeZone: isTimeZone(timeZone) ? timeZone : null };
}

/** Rough position of the visitor's network (city level), used to centre maps. Not stored. */
export async function visitorPosition(): Promise<[number, number] | null> {
  const h = await headers();
  const lat = Number.parseFloat(h.get("x-vercel-ip-latitude") ?? ""), lng = Number.parseFloat(h.get("x-vercel-ip-longitude") ?? "");
  return Number.isFinite(lat) && Number.isFinite(lng) ? [lat, lng] : null;
}

/** Make sure the signed-in user belongs to a home; create "My home" on first sign-in. Returns the home id. */
export async function ensureHome(db: SupabaseClient, userId: string): Promise<string | null> {
  const { data: m } = await db.from("home_members").select("home_id").eq("user_id", userId).limit(1).maybeSingle();
  if (m) return m.home_id as string;
  const { country, timeZone } = await visitorPlace();
  const { data, error } = await db.rpc("create_home", {
    p_name: "My home", p_country: country, p_currency: currencyFor(country), p_time_zone: timeZone,
  });
  if (error) {
    console.error("create_home failed", error);
    return null;
  }
  return data as string;
}

/** Only allow redirects within this site. */
export function safeNext(next: string | null | undefined) {
  return next && next.startsWith("/") && !next.startsWith("//") ? next : "/dashboard";
}
