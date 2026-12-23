"use client";

// Shown when someone reaches the free AI limit.
import { useState, useTransition } from "react";
import { joinProWaitlist } from "@/lib/actions/waitlist";
import { Icon } from "./icons";
import { Button, ButtonLink, Input } from "./ui";

export function ProWaitlist({ source, signedIn }: { source: "schedule" | "troubleshoot" | "task_guide"; signedIn: boolean }) {
  const [email, setEmail] = useState("");
  const [joined, setJoined] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [busy, startJoin] = useTransition();

  function join(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    startJoin(async () => {
      const res = await joinProWaitlist({ source, ...(signedIn ? {} : { email }) });
      if ("error" in res) setError(res.error);
      else setJoined(true);
    });
  }

  return (
    <section aria-label="Pro waitlist" className="rounded-xl border border-violet-200 bg-violet-50 p-5">
      {joined ? (
        <p role="status" className="flex items-center gap-2 text-sm font-medium text-violet-900">
          <Icon name="check" className="size-4" />You&apos;re on the Pro waitlist. We&apos;ll email you when it&apos;s ready.
        </p>
      ) : (
        <>
          <h3 className="font-semibold text-slate-900">Need more AI help? Join the Pro waitlist</h3>
          <p className="mt-1 text-sm text-slate-600">
            You&apos;ve used today&apos;s free AI requests. We&apos;re planning a Pro plan with higher limits. Join and we&apos;ll email you when it&apos;s ready. No payment now.
          </p>
          <form onSubmit={join} className="mt-4 flex flex-wrap gap-2">
            {!signedIn && (
              <Input type="email" required maxLength={254} autoComplete="email" placeholder="you@example.com" aria-label="Email"
                value={email} onChange={(e) => setEmail(e.target.value)} className="w-64 max-w-full flex-1" />
            )}
            <Button type="submit" disabled={busy}>{busy ? "Joining…" : "Join the waitlist"}</Button>
          </form>
          {error && <p role="alert" className="mt-2 text-sm text-red-700">{error}</p>}
          <p className="mt-3 text-xs text-slate-500">
            {signedIn ? "We'll use your account's email, only for news about Pro." : "We'll use your email only for news about Pro."} Your free requests come back tomorrow.
          </p>
          {!signedIn && (
            <p className="mt-3 border-t border-violet-200 pt-3 text-sm text-slate-600">
              Want to keep going today? A free account has its own daily limit.{" "}
              <ButtonLink href="/login?next=/ai" variant="secondary" className="ml-1 py-1">Sign in free</ButtonLink>
            </p>
          )}
        </>
      )}
    </section>
  );
}
