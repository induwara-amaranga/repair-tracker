import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";
import { PROTECTED } from "@/lib/routes";

// Pages in PROTECTED need an account. Everything else is public here; API routes check auth themselves.

export async function proxy(request: NextRequest) {
  let response = NextResponse.next({ request });

  // Refresh the Supabase session cookie on every request (guide 10.1).
  const supabase = createServerClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!, {
    cookies: {
      getAll: () => request.cookies.getAll(),
      setAll: (list) => {
        list.forEach(({ name, value }) => request.cookies.set(name, value));
        response = NextResponse.next({ request });
        list.forEach(({ name, value, options }) => response.cookies.set(name, value, options));
      },
    },
  });
  const { data } = await supabase.auth.getClaims();
  const signedIn = !!data?.claims?.sub;

  const path = request.nextUrl.pathname;
  if (!signedIn && PROTECTED.some((p) => path === p || path.startsWith(p + "/"))) {
    const url = request.nextUrl.clone();
    url.pathname = "/login";
    url.search = `?next=${encodeURIComponent(path + request.nextUrl.search)}`;
    return NextResponse.redirect(url);
  }
  // Signed-in users skip the landing page and sign-in form
  if (signedIn && (path === "/" || path === "/login")) {
    const url = request.nextUrl.clone();
    url.pathname = "/dashboard";
    url.search = "";
    return NextResponse.redirect(url);
  }
  return response;
}

export const config = {
  // Public pages (guides, legal) and crawler files skip this: no session lookup, straight from the CDN
  matcher: ["/((?!_next/static|_next/image|favicon.ico|robots.txt|sitemap.xml|guides|maintenance-schedule|appliance-maintenance-log|about|privacy|terms|api/|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico|csv)$).*)"],
};
