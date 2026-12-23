// Header and footer of the public pages (landing, guides, about, legal).
import Link from "next/link";
import type { ReactNode } from "react";
import { guides } from "@/lib/guides";
import { Icon } from "./icons";
import { ButtonLink } from "./ui";

export function SiteHeader() {
  return (
    <header className="print:hidden mx-auto flex w-full max-w-6xl items-center justify-between gap-3 px-6 py-5">
      <Link href="/" className="flex items-center gap-2 whitespace-nowrap font-semibold text-slate-900">
        <span className="grid size-8 place-items-center rounded-lg bg-brand-600 text-white"><Icon name="wrench" className="size-4.5" /></span>
        Repair Tracker
      </Link>
      <nav aria-label="Main" className="flex items-center gap-1 sm:gap-2">
        <ButtonLink href="/guides" variant="ghost">Guides</ButtonLink>
        <span className="hidden sm:block"><ButtonLink href="/ai" variant="ghost">Free AI help</ButtonLink></span>
        <ButtonLink href="/login" className="whitespace-nowrap">Sign in</ButtonLink>
      </nav>
    </header>
  );
}

export function SiteFooter() {
  const link = "hover:text-slate-900 hover:underline";
  return (
    <footer className="print:hidden border-t border-slate-200 bg-slate-50">
      <div className="mx-auto max-w-6xl px-6 py-10 text-sm text-slate-600">
        <div className="grid gap-8 sm:grid-cols-[2fr_1fr]">
          <nav aria-label="Repair guides">
            <p className="font-semibold text-slate-900">Repair guides</p>
            <ul className="mt-3 grid gap-2 sm:grid-cols-2">
              {guides.map((g) => <li key={g.slug}><Link href={`/guides/${g.slug}`} className={link}>{g.short}</Link></li>)}
            </ul>
          </nav>
          <nav aria-label="Site">
            <p className="font-semibold text-slate-900">Repair Tracker</p>
            <ul className="mt-3 space-y-2">
              <li><Link href="/ai" className={link}>Free AI repair help</Link></li>
              <li><Link href="/maintenance-schedule" className={link}>Maintenance schedule generator</Link></li>
              <li><Link href="/appliance-maintenance-log" className={link}>Printable maintenance log</Link></li>
              <li><Link href="/guides" className={link}>All guides</Link></li>
              <li><Link href="/about" className={link}>About</Link></li>
              <li><Link href="/privacy" className={link}>Privacy</Link></li>
              <li><Link href="/terms" className={link}>Terms</Link></li>
            </ul>
          </nav>
        </div>
        <p className="mt-8 border-t border-slate-200 pt-6 text-slate-500">© 2026 Repair Tracker · Repair information is guidance only. Verify ratings and fit before buying.</p>
      </div>
    </footer>
  );
}

export function PublicPage({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col bg-white">
      <SiteHeader />
      <main className="flex-1">{children}</main>
      <SiteFooter />
    </div>
  );
}

/** Simple text page. */
export function Prose({ title, updated, children }: { title: string; updated?: string; children: ReactNode }) {
  return (
    <PublicPage>
      <article className="mx-auto max-w-3xl px-6 pb-20 pt-8 leading-relaxed text-slate-700 [&_a]:text-brand-700 [&_a]:underline [&_h2]:mt-8 [&_h2]:text-xl [&_h2]:font-semibold [&_h2]:text-slate-900 [&_li]:mt-1.5 [&_p]:mt-3 [&_ul]:mt-3 [&_ul]:list-disc [&_ul]:pl-5">
        <h1 className="text-3xl font-semibold tracking-tight text-slate-900">{title}</h1>
        {updated && <p className="text-sm text-slate-500">Last updated {updated}</p>}
        {children}
      </article>
    </PublicPage>
  );
}
