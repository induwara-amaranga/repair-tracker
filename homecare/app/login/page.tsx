import Link from "next/link";
import type { Metadata } from "next";
import { Suspense } from "react";
import { Card } from "@/components/ui";
import { Icon } from "@/components/icons";
import { noIndex } from "@/lib/seo";
import { LoginForm } from "./login-form";

export const metadata: Metadata = { title: "Sign in", robots: noIndex };

export default function LoginPage() {
  return (
    <div className="grid min-h-screen place-items-center bg-gradient-to-b from-brand-50 to-slate-50 px-4">
      <div className="w-full max-w-sm">
        <Link href="/" className="mx-auto mb-8 flex w-fit items-center gap-2 font-semibold text-slate-900">
          <span className="grid size-9 place-items-center rounded-lg bg-brand-600 text-white"><Icon name="wrench" /></span>
          Repair Tracker
        </Link>
        <Card className="p-6">
          <Suspense fallback={<div className="h-48 animate-pulse rounded-lg bg-slate-50" />}>
            <LoginForm />
          </Suspense>
        </Card>
        <p className="mt-6 text-center text-xs text-slate-500">By continuing you agree to the <Link href="/terms" className="underline">Terms</Link> and <Link href="/privacy" className="underline">Privacy Policy</Link>.</p>
      </div>
    </div>
  );
}
