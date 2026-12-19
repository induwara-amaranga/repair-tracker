import "server-only";
import type { SupabaseClient } from "@supabase/supabase-js";

/** Make sure the signed-in user belongs to a home; create "My home" on first sign-in. Returns the home id. */
export async function ensureHome(db: SupabaseClient, userId: string): Promise<string | null> {
  const { data: m } = await db.from("home_members").select("home_id").eq("user_id", userId).limit(1).maybeSingle();
  if (m) return m.home_id as string;
  const { data, error } = await db.rpc("create_home", { p_name: "My home", p_city: null, p_district: null });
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
