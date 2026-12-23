"use server";

import { z } from "zod";
import { getUser } from "@/lib/data";
import { visitorKey } from "@/lib/ai/guest";
import { supabaseAdmin } from "@/lib/supabase/admin";

const Input = z.object({
  email: z.string().trim().toLowerCase().max(254).pipe(z.email("Enter a valid email address")).optional(),
  source: z.enum(["schedule", "troubleshoot", "task_guide"]),
});

/** Add someone to the Pro waitlist. Signed-in users join with their account's email. */
export async function joinProWaitlist(input: z.input<typeof Input>): Promise<{ ok: true } | { error: string }> {
  const parsed = Input.safeParse(input);
  if (!parsed.success) return { error: parsed.error.issues[0]?.message ?? "Please check your email address." };
  const user = await getUser();
  const email = user?.email ?? parsed.data.email;
  if (!email) return { error: "Enter your email address" };

  const { data, error } = await supabaseAdmin().rpc("join_pro_waitlist", {
    p_email: email, p_user: user?.id ?? null, p_source: parsed.data.source, p_key: await visitorKey(), p_limit: 5,
  });
  if (error) {
    console.error("join_pro_waitlist failed", error);
    return { error: "Couldn't add you to the waitlist. Please try again in a minute." };
  }
  return data ? { ok: true } : { error: "Too many sign-ups from this connection today. Please try again tomorrow." };
}
