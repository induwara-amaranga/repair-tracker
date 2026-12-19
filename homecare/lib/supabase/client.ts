import { createBrowserClient } from "@supabase/ssr";

/** Supabase client for Client Components (sign-in only; data goes through server code). */
export const supabaseBrowser = () =>
  createBrowserClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!);
