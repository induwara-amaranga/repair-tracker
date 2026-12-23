import Link from "next/link";
import { JsonLd } from "@/components/json-ld";
import { SiteFooter, SiteHeader } from "@/components/site-chrome";
import { guides } from "@/lib/guides";
import { pageMeta, SITE_NAME, SITE_URL } from "@/lib/seo";
import { ButtonLink, Card } from "@/components/ui";
import { HeroSlider } from "@/components/hero-slider";
import { WorkflowSection } from "@/components/workflow";
import { Icon, type IconName } from "@/components/icons";

const steps: { icon: IconName; title: string; text: string }[] = [
  { icon: "appliance", title: "Register your appliances", text: "Rooms, model numbers, warranties and photos of rating labels, all in one place." },
  { icon: "calendar", title: "Stay on top of maintenance", text: "Recurring tasks with email reminders, shared with your family." },
  { icon: "search", title: "Find the right part", text: "Look up a model, see its components and which replacements actually fit." },
  { icon: "map", title: "Buy it nearby", text: "See prices and stock from shops that have joined in your area, and message them on WhatsApp." },
  { icon: "wrench", title: "Keep the history", text: "Every repair, part and cost, so you know when to replace instead of repair." },
  { icon: "sparkles", title: "Free AI repair help", text: "Describe the problem and get likely causes, safe checks and when to call a technician." },
];

export const metadata = pageMeta({
  title: "Free AI Appliance Repair Help & Tracker | Repair Tracker",
  description: "Describe a broken appliance and get likely causes and safe checks, free and without an account. Then plan maintenance, find parts and track what each repair costs.",
  path: "/",
});

export default function Landing() {
  return (
    <div className="bg-white">
      <JsonLd data={{
        "@context": "https://schema.org",
        "@graph": [
          { "@type": "Organization", "@id": `${SITE_URL}/#organization`, name: SITE_NAME, url: SITE_URL, logo: `${SITE_URL}/apple-icon.png` },
          { "@type": "WebSite", "@id": `${SITE_URL}/#website`, name: SITE_NAME, url: SITE_URL, inLanguage: "en", publisher: { "@id": `${SITE_URL}/#organization` } },
        ],
      }} />
      <SiteHeader />

      <HeroSlider />
      <WorkflowSection />

      {/* Guides */}
      <section aria-labelledby="guides-title" className="mx-auto max-w-6xl px-6 pb-20">
        <h2 id="guides-title" className="text-2xl font-semibold tracking-tight text-slate-900">Popular repair guides</h2>
        <p className="mt-2 max-w-2xl text-slate-600">Likely causes, safe checks and when to call a technician. Every guide lists its sources.</p>
        <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {guides.filter((g) => g.kind === "fix").slice(0, 9).map((g) => (
            <li key={g.slug}>
              <Link href={`/guides/${g.slug}`} className="flex h-full items-center justify-between gap-3 rounded-xl border border-slate-200 p-4 font-medium text-slate-900 transition hover:border-brand-200 hover:bg-brand-50">
                {g.short}<Icon name="arrowRight" className="size-4 shrink-0 text-brand-600" />
              </Link>
            </li>
          ))}
        </ul>
        <Link href="/guides" className="mt-6 inline-flex items-center gap-1 font-medium text-brand-700 hover:underline">See all guides <Icon name="arrowRight" className="size-4" /></Link>
      </section>

      {/* Features */}
      <section className="border-t border-slate-100 bg-slate-50">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <h2 className="text-2xl font-semibold tracking-tight text-slate-900">Everything your home needs, connected</h2>
          <p className="mt-2 max-w-2xl text-slate-600">Most apps stop at reminders. Repair Tracker keeps your appliances, tasks, parts and costs together.</p>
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

      <SiteFooter />
    </div>
  );
}
