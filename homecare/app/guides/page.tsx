import Link from "next/link";
import { breadcrumbs, JsonLd } from "@/components/json-ld";
import { PublicPage } from "@/components/site-chrome";
import { ButtonLink } from "@/components/ui";
import { Icon } from "@/components/icons";
import { guides } from "@/lib/guides";
import { pageMeta, SITE_URL } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Appliance repair and maintenance guides | Repair Tracker",
  description: "Plain-English guides for washing machines, fridges, air conditioners, fans and water pumps: likely causes, safe checks, parts to match and when to call a technician.",
  path: "/guides",
});

const tools = [
  { href: "/maintenance-schedule", title: "Free maintenance schedule generator", text: "Pick your appliances, then print the schedule or add it to your calendar." },
  { href: "/appliance-maintenance-log", title: "Free printable maintenance log", text: "One sheet per appliance, on paper or as a spreadsheet." },
];

const groups = [
  { kind: "fix", title: "Something is wrong", text: "Find the likely cause and the checks that are safe to do yourself." },
  { kind: "care", title: "Keep it running", text: "How often to clean and service each appliance." },
  { kind: "know", title: "Good to know", text: "Parts, power and protection." },
] as const;

export default function GuidesPage() {
  return (
    <PublicPage>
      <JsonLd data={{
        "@context": "https://schema.org",
        "@graph": [
          breadcrumbs({ name: "Guides", path: "/guides" }),
          {
            "@type": "CollectionPage", name: "Appliance repair and maintenance guides", url: `${SITE_URL}/guides`, inLanguage: "en", isPartOf: { "@id": `${SITE_URL}/#website` },
            mainEntity: { "@type": "ItemList", itemListElement: guides.map((g, i) => ({ "@type": "ListItem", position: i + 1, name: g.title, url: `${SITE_URL}/guides/${g.slug}` })) },
          },
        ],
      }} />
      <div className="mx-auto max-w-6xl px-6 pb-20 pt-8">
        <h1 className="text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">Appliance repair and maintenance guides</h1>
        <p className="mt-3 max-w-2xl text-lg text-slate-600">Plain-English help for the appliances every home depends on. Every guide lists its sources and says clearly when to call a technician.</p>
        <ul className="mt-8 grid gap-4 sm:grid-cols-2">
          {tools.map((t) => (
            <li key={t.href} className="relative rounded-xl border border-brand-200 bg-brand-50 p-5 transition hover:shadow-sm">
              <h2 className="font-semibold text-slate-900"><Link href={t.href} className="after:absolute after:inset-0">{t.title}</Link></h2>
              <p className="mt-1 text-sm text-slate-600">{t.text}</p>
            </li>
          ))}
        </ul>
        {groups.map((g) => {
          const list = guides.filter((x) => x.kind === g.kind);
          return list.length > 0 && (
            <section key={g.kind} className="mt-12">
              <h2 className="text-xl font-semibold text-slate-900">{g.title}</h2>
              <p className="mt-1 text-slate-600">{g.text}</p>
              <ul className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {list.map((x) => (
                  <li key={x.slug} className="relative rounded-xl border border-slate-200 p-5 transition hover:border-brand-200 hover:shadow-sm">
                    <h3 className="font-semibold text-slate-900"><Link href={`/guides/${x.slug}`} className="after:absolute after:inset-0">{x.title}</Link></h3>
                    <p className="mt-2 text-sm text-slate-600">{x.description}</p>
                  </li>
                ))}
              </ul>
            </section>
          );
        })}
        <div className="mt-14 rounded-xl bg-brand-50 p-6">
          <h2 className="font-semibold text-slate-900">Can&apos;t find your problem?</h2>
          <p className="mt-1 text-slate-600">Describe it to the free AI assistant. No account needed.</p>
          <ButtonLink href="/ai?tab=repair" className="mt-4"><Icon name="sparkles" className="size-4" />Get free AI help</ButtonLink>
        </div>
      </div>
    </PublicPage>
  );
}
