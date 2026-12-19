import "server-only";
import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";
import { io } from "next/cache";

/** Supabase client for Server Components, Server Actions and Route Handlers. Runs as the signed-in user, so RLS applies. */
export async function supabaseServer() {
  const store = await cookies();
  // supabase-js reads the clock (Date.now) while loading the session: mark this as request-time IO
  // so Cache Components never tries to capture it in a prerender.
  await io();
  return createServerClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!, {
    cookies: {
      getAll: () => store.getAll(),
      setAll: (list) => {
        try {
          list.forEach(({ name, value, options }) => store.set(name, value, options));
        } catch {
          // Called from a Server Component: cookies are read-only there. The proxy refreshes the session instead.
        }
      },
    },
  });
}
