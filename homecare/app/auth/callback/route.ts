import { NextResponse, type NextRequest } from "next/server";
import { supabaseServer } from "@/lib/supabase/server";
import { ensureHome, safeNext } from "@/lib/home";

// Magic-link (and OAuth) landing: swap the one-time code for a session cookie.
export async function GET(request: NextRequest) {
  const url = request.nextUrl;
  const code = url.searchParams.get("code");
  const next = safeNext(url.searchParams.get("next"));

  if (code) {
    const db = await supabaseServer();
    const { data, error } = await db.auth.exchangeCodeForSession(code);
    if (!error && data.user) {
      await ensureHome(db, data.user.id);
      return NextResponse.redirect(new URL(next, url.origin));
    }
  }
  const err = url.searchParams.get("error_description") ?? "That sign-in link is invalid or has expired. Please request a new one.";
  return NextResponse.redirect(new URL(`/login?error=${encodeURIComponent(err)}`, url.origin));
}
