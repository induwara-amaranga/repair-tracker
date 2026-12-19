"use client";

import Link from "next/link";
import { useState } from "react";
import { Button, ButtonLink, Card, Field, Input } from "@/components/ui";
import { Icon } from "@/components/icons";

export default function LoginPage() {
  const [sent, setSent] = useState(false);
  const [email, setEmail] = useState("");

  return (
    <div className="grid min-h-screen place-items-center bg-gradient-to-b from-brand-50 to-slate-50 px-4">
      <div className="w-full max-w-sm">
        <Link href="/" className="mx-auto mb-8 flex w-fit items-center gap-2 font-semibold text-slate-900">
          <span className="grid size-9 place-items-center rounded-lg bg-brand-600 text-white"><Icon name="home" /></span>
          HomeCare
        </Link>
        <Card className="p-6">
          {sent ? (
            <div className="text-center">
              <span className="mx-auto grid size-12 place-items-center rounded-full bg-brand-50 text-brand-700"><Icon name="check" /></span>
              <h1 className="mt-4 text-lg font-semibold text-slate-900">Check your email</h1>
              <p className="mt-1 text-sm text-slate-500">We sent a sign-in link to <span className="font-medium text-slate-700">{email}</span>.</p>
              <ButtonLink href="/dashboard" className="mt-6 w-full">Continue to the demo</ButtonLink>
            </div>
          ) : (
            <form onSubmit={(e) => { e.preventDefault(); setSent(true); }} className="space-y-4">
              <div>
                <h1 className="text-lg font-semibold text-slate-900">Sign in or create an account</h1>
                <p className="mt-1 text-sm text-slate-500">We&apos;ll email you a magic link. No password needed.</p>
              </div>
              <Field label="Email">
                <Input type="email" required placeholder="you@example.com" value={email} onChange={(e) => setEmail(e.target.value)} />
              </Field>
              <Button type="submit" className="w-full">Email me a sign-in link</Button>
              <div className="relative py-1 text-center text-xs text-slate-400">
                <span className="relative z-10 bg-white px-2">or</span>
                <span className="absolute inset-x-0 top-1/2 h-px bg-slate-200" />
              </div>
              <Button type="button" variant="secondary" className="w-full" onClick={() => setSent(true)}>Continue with Google</Button>
            </form>
          )}
        </Card>
        <p className="mt-6 text-center text-xs text-slate-500">By continuing you agree to the Terms and Privacy Policy.</p>
      </div>
    </div>
  );
}
