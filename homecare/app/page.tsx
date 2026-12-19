import Link from "next/link";
import { Badge, ButtonLink, Card } from "@/components/ui";
import { Icon, type IconName } from "@/components/icons";
import { CompatibilityBadge, VerifiedBadge } from "@/components/domain";

const steps: { icon: IconName; title: string; text: string }[] = [
  { icon: "appliance", title: "Register your appliances", text: "Rooms, model numbers, warranties and photos of rating labels, all in one place." },
  { icon: "calendar", title: "Stay on top of maintenance", text: "Recurring tasks with email reminders, shared with your family." },
  { icon: "search", title: "Find the right part", text: "Look up a model, see its components and which replacements actually fit." },
  { icon: "map", title: "Buy it nearby", text: "Shops near you with prices, stock status and one-tap WhatsApp." },
  { icon: "wrench", title: "Keep the history", text: "Every repair, part and rupee spent, so you know when to replace instead of repair." },
  { icon: "sparkles", title: "AI repair help", text: "Describe the problem and get likely causes, safe checks and when to call a technician." },
];

export default function Landing() {
  return (
    <div className="bg-white">
      <header className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
        <Link href="/" className="flex items-center gap-2 font-semibold text-slate-900">
          <span className="grid size-8 place-items-center rounded-lg bg-brand-600 text-white"><Icon name="wrench" className="size-4.5" /></span>
          Repair Tracker
        </Link>
        <div className="flex items-center gap-2">
          <ButtonLink href="/login" variant="ghost">Sign in</ButtonLink>
          <ButtonLink href="/login">Get started</ButtonLink>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-brand-50 via-white to-white" />
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 pb-20 pt-12 lg:grid-cols-2 lg:pt-20">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full bg-white px-3 py-1 text-xs font-medium text-brand-800 ring-1 ring-brand-200">
              Now in Kandy · free during the pilot
            </p>
            <h1 className="mt-5 text-4xl font-semibold tracking-tight text-slate-900 sm:text-5xl">
              Something broke? Find the right part and a shop that has it.
            </h1>
            <p className="mt-5 max-w-xl text-lg text-slate-600">
              Repair Tracker helps you maintain, repair and understand everything in your home, from a monthly AC filter clean to the exact capacitor your washing machine needs.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href="/login" className="px-5 py-2.5">Create your free account <Icon name="arrowRight" className="size-4" /></ButtonLink>
              <ButtonLink href="/parts" variant="secondary" className="px-5 py-2.5">Search parts</ButtonLink>
            </div>
          </div>

          {/* Product preview */}
          <Card className="p-5 shadow-lg shadow-slate-200/60">
            <p className="text-xs font-medium uppercase tracking-wide text-slate-400">Example · Replacement for</p>
            <p className="mt-1 font-semibold text-slate-900">Run capacitor 35 µF 450 VAC · LG T2108VSAM</p>
            <div className="mt-4 space-y-3">
              {[
                { name: "Example shop A", km: "0.4 km", price: "LKR 1,850", badge: "verified_compatible" as const, updated: "Updated 2 days ago" },
                { name: "Example shop B", km: "3.8 km", price: "LKR 1,700", badge: "verified_compatible" as const, updated: "Updated today" },
                { name: "Example shop C", km: "0.6 km", price: "LKR 4,500", badge: "exact" as const, updated: "Updated yesterday" },
              ].map((r) => (
                <div key={r.name} className="flex items-center justify-between gap-3 rounded-lg border border-slate-200 p-3">
                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium text-slate-900">{r.name}</p>
                    <div className="mt-1 flex flex-wrap items-center gap-1.5 text-xs text-slate-500">
                      <span>{r.km}</span><CompatibilityBadge type={r.badge} />
                    </div>
                  </div>
                  <div className="flex flex-col items-end gap-1">
                    <span className="text-sm font-semibold text-slate-900 tabular-nums">{r.price}</span>
                    <span className="inline-flex flex-col items-end gap-0.5"><Badge tone="green">In stock</Badge><span className="text-[11px] text-slate-500">{r.updated}</span></span>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-4 flex items-center gap-2 text-xs text-slate-500"><VerifiedBadge /> Shops update their own listings. Always confirm before you travel.</div>
          </Card>
        </div>
      </section>

      {/* Features */}
      <section className="border-t border-slate-100 bg-slate-50">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <h2 className="text-2xl font-semibold tracking-tight text-slate-900">From maintenance to repair, connected</h2>
          <p className="mt-2 max-w-2xl text-slate-600">Most apps stop at reminders. Repair Tracker follows the whole journey: something breaks, you identify the part, find a seller, fix it and record it.</p>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {steps.map((s) => (
              <Card key={s.title} className="p-5">
                <span className="inline-grid size-10 place-items-center rounded-lg bg-brand-50 text-brand-700"><Icon name={s.icon} /></span>
                <h3 className="mt-4 font-semibold text-slate-900">{s.title}</h3>
                <p className="mt-1 text-sm text-slate-600">{s.text}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* For shops */}
      <section className="mx-auto max-w-6xl px-6 py-20">
        <Card className="flex flex-col items-start justify-between gap-6 bg-gradient-to-r from-brand-700 to-brand-600 p-8 text-white sm:flex-row sm:items-center">
          <div>
            <h2 className="text-xl font-semibold">Own a parts or electronics shop?</h2>
            <p className="mt-1 text-brand-100">List your fast-moving parts for free and get customers who already know exactly what they need.</p>
          </div>
          <ButtonLink href="/supplier" variant="secondary">Open the supplier portal</ButtonLink>
        </Card>
      </section>

      <footer className="border-t border-slate-100">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-6 py-6 text-sm text-slate-500">
          <p>© 2026 Repair Tracker · Repair information is guidance only. Verify ratings and fit before buying.</p>
          <div className="flex gap-4"><a href="#" className="hover:text-slate-800">Privacy</a><a href="#" className="hover:text-slate-800">Terms</a></div>
        </div>
      </footer>
    </div>
  );
}
