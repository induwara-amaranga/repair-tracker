"use client";

import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { Button, Field, Input, Notice } from "@/components/ui";
import { Icon } from "@/components/icons";
import { supabaseBrowser } from "@/lib/supabase/client";

export function LoginForm() {
  const params = useSearchParams();
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(params.get("error"));

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError(null);
    const next = params.get("next") ?? "/dashboard";
    const { error } = await supabaseBrowser().auth.signInWithOtp({
      email: email.trim(),
      options: { emailRedirectTo: `${window.location.origin}/auth/callback?next=${encodeURIComponent(next)}` },
    });
    setBusy(false);
    if (error) setError(error.status === 429 ? "Too many sign-in emails. Please wait a minute and try again." : error.message);
    else setSent(true);
  }

  if (sent) {
    return (
      <div className="text-center">
        <span className="mx-auto grid size-12 place-items-center rounded-full bg-brand-50 text-brand-700"><Icon name="check" /></span>
        <h1 className="mt-4 text-lg font-semibold text-slate-900">Check your email</h1>
        <p className="mt-1 text-sm text-slate-500">
          We sent a sign-in link to <span className="font-medium text-slate-700">{email}</span>. Open it in this browser.
        </p>
        <Button variant="ghost" className="mt-6 w-full" onClick={() => setSent(false)}>Use a different email</Button>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="space-y-4">
      <div>
        <h1 className="text-lg font-semibold text-slate-900">Sign in or create an account</h1>
        <p className="mt-1 text-sm text-slate-500">We&apos;ll email you a magic link. No password needed.</p>
      </div>
      {error && <Notice tone="red">{error}</Notice>}
      <Field label="Email">
        <Input type="email" required autoComplete="email" placeholder="you@example.com" value={email} onChange={(e) => setEmail(e.target.value)} />
      </Field>
      <Button type="submit" className="w-full" disabled={busy}>{busy ? "Sending…" : "Email me a sign-in link"}</Button>
    </form>
  );
}
