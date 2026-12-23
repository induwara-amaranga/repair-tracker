import type { Metadata } from "next";
import { Suspense } from "react";
import { AppShell } from "@/components/app-shell";
import { noIndex } from "@/lib/seo";
import { UserCard, UserCardSkeleton } from "@/components/user-card";

export const metadata: Metadata = { robots: noIndex }; // private pages; /ai overrides this

// Every page in here reads the signed-in user's data, so pages stream in behind one boundary.
export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <AppShell user={<Suspense fallback={<UserCardSkeleton />}><UserCard /></Suspense>}>
      <Suspense fallback={<PageSkeleton />}>{children}</Suspense>
    </AppShell>
  );
}

function PageSkeleton() {
  return (
    <div aria-busy="true" className="space-y-6">
      <div className="h-8 w-56 animate-pulse rounded-lg bg-slate-200" />
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {[0, 1, 2, 3].map((i) => <div key={i} className="h-28 animate-pulse rounded-xl bg-slate-100" />)}
      </div>
      <div className="h-72 animate-pulse rounded-xl bg-slate-100" />
    </div>
  );
}
