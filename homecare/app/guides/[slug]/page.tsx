import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { breadcrumbs, JsonLd } from "@/components/json-ld";
import { PublicPage } from "@/components/site-chrome";
import { Icon } from "@/components/icons";
import { Badge, ButtonLink } from "@/components/ui";
import { getGuide, guides } from "@/lib/guides";
import { formatDate } from "@/lib/format";
import { pageMeta, SITE_NAME, SITE_URL } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export const generateStaticParams = () => guides.map((g) => ({ slug: g.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const g = getGuide((await params).slug);
  if (!g) return {};
  return pageMeta({ title: g.seoTitle, description: g.description, path: `/guides/${g.slug}`, article: { modified: g.updated } });
}

/** Turns [1] into a link to the source list. */
function Cited({ children }: { children: string }) {
  return children.split(/(\[\d+\])/g).map((s, i): ReactNode => {
    const n = /^\[(\d+)\]$/.exec(s)?.[1];
    return n ? <sup key={i}><a href={`#source-${n}`} className="ml-0.5 text-brand-700 hover:underline" aria-label={`Source ${n}`}>[{n}]</a></sup> : s;
  });
}

const H2 = ({ id, children }: { id: string; children: ReactNode }) => (
  <h2 id={id} className="mt-12 scroll-mt-6 text-2xl font-semibold tracking-tight text-slate-900">{children}</h2>
);
const slugify = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

export default async function GuidePage({ params }: Props) {
  const g = getGuide((await params).slug);
  if (!g) notFound();
  const url = `${SITE_URL}/guides/${g.slug}`;
  const related = g.related.map(getGuide).filter((x) => x !== undefined);
  const aiHref = g.category ? `/ai?tab=${g.kind === "care" ? "schedule" : "repair"}&appliance=${g.category}` : "/ai?tab=repair";
  const toc = [
    g.causes && ["causes", "Likely causes"], g.checks && ["checks", "Safe checks to do first"],
    ...(g.sections ?? []).map((s) => [slugify(s.heading), s.heading]),
    g.parts && ["parts", "Parts that may be involved"], g.technician && ["technician", "When to call a technician"], g.faq && ["questions", "Common questions"],
  ].filter((x) => !!x) as [string, string][];

  return (
    <PublicPage>
      <JsonLd data={{
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "Article", "@id": `${url}#article`, headline: g.title, description: g.description, mainEntityOfPage: url, inLanguage: "en",
            image: `${SITE_URL}/social.png`, dateModified: g.updated, datePublished: g.updated,
            author: { "@type": "Organization", name: SITE_NAME, url: `${SITE_URL}/about` }, publisher: { "@id": `${SITE_URL}/#organization` },
          },
          breadcrumbs({ name: "Guides", path: "/guides" }, { name: g.short, path: `/guides/${g.slug}` }),
        ],
      }} />
      <article className="mx-auto max-w-3xl px-6 pb-20 pt-4 leading-relaxed text-slate-700">
        <nav aria-label="Breadcrumb" className="text-sm text-slate-500">
          <Link href="/" className="hover:underline">Home</Link> / <Link href="/guides" className="hover:underline">Guides</Link> / <span aria-current="page">{g.short}</span>
        </nav>
        <h1 className="mt-4 text-3xl font-semibold tracking-tight text-balance text-slate-900 sm:text-4xl">{g.title}</h1>
        <p className="mt-3 text-sm text-slate-500">By <Link href="/about" className="underline">Repair Tracker</Link> · Checked against its sources on <time dateTime={g.updated}>{formatDate(g.updated)}</time></p>

        <p className="mt-6 rounded-xl border border-brand-200 bg-brand-50 p-5 text-lg text-slate-800"><Cited>{g.answer}</Cited></p>

        {g.danger && (
          <div className="mt-6 rounded-xl border border-red-200 bg-red-50 p-5 text-red-900">
            <p className="flex items-center gap-2 font-semibold"><Icon name="alert" className="size-5" />Stop and get help first if</p>
            <ul className="mt-2 list-disc space-y-1 pl-6">{g.danger.map((d) => <li key={d}><Cited>{d}</Cited></li>)}</ul>
          </div>
        )}

        <nav aria-label="On this page" className="mt-6 text-sm">
          <p className="font-semibold text-slate-900">On this page</p>
          <ul className="mt-2 grid gap-1 sm:grid-cols-2">{toc.map(([id, label]) => <li key={id}><a href={`#${id}`} className="text-brand-700 hover:underline">{label}</a></li>)}</ul>
        </nav>

        {g.causes && <>
          <H2 id="causes">Likely causes</H2>
          <ol className="mt-4 space-y-3">
            {g.causes.map((c, i) => (
              <li key={c.name} className="rounded-lg border border-slate-200 p-4">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="font-semibold text-slate-900">{i + 1}. {c.name}</h3>
                  <Badge tone={c.who === "you" ? "green" : "red"}>{c.who === "you" ? "You can check this" : "Technician"}</Badge>
                </div>
                <p className="mt-1"><Cited>{c.why}</Cited></p>
              </li>
            ))}
          </ol>
        </>}

        {g.checks && <>
          <H2 id="checks">Safe checks to do first</H2>
          <ol className="mt-4 space-y-5">
            {g.checks.map((c, i) => (
              <li key={c.title} className="flex gap-4">
                <span className="grid size-8 shrink-0 place-items-center rounded-full bg-brand-600 text-sm font-semibold text-white">{i + 1}</span>
                <div><h3 className="font-semibold text-slate-900">{c.title}</h3><p className="mt-1"><Cited>{c.text}</Cited></p></div>
              </li>
            ))}
          </ol>
        </>}

        <aside className="mt-10 rounded-xl border border-violet-200 bg-violet-50 p-5">
          <p className="font-semibold text-slate-900">{g.kind === "care" ? "Get a schedule for your own model" : "Still not sure?"}</p>
          <p className="mt-1">{g.kind === "care" ? "The free AI assistant suggests tasks and how often to do them." : "Describe what is happening to the free AI assistant and get the likely causes for your appliance."} No account needed.</p>
          <ButtonLink href={aiHref} className="mt-4"><Icon name="sparkles" className="size-4" />{g.kind === "care" ? "Get a free schedule" : "Ask the free AI"}</ButtonLink>
        </aside>

        {g.sections?.map((s) => (
          <section key={s.heading}>
            <H2 id={slugify(s.heading)}>{s.heading}</H2>
            {s.paragraphs?.map((p) => <p key={p} className="mt-3"><Cited>{p}</Cited></p>)}
            {s.list && <ul className="mt-3 list-disc space-y-1.5 pl-6">{s.list.map((l) => <li key={l}><Cited>{l}</Cited></li>)}</ul>}
            {s.table && (
              <div className="mt-4 overflow-x-auto rounded-lg border border-slate-200">
                <table className="w-full text-left text-sm">
                  <thead className="bg-slate-50 text-slate-900"><tr>{s.table.head.map((h) => <th key={h} scope="col" className="px-4 py-2.5 font-semibold">{h}</th>)}</tr></thead>
                  <tbody className="divide-y divide-slate-100">
                    {s.table.rows.map((r) => <tr key={r[0]}>{r.map((c, i) => <td key={i} className="px-4 py-2.5 align-top"><Cited>{c}</Cited></td>)}</tr>)}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        ))}

        {g.parts && <>
          <H2 id="parts">Parts that may be involved</H2>
          <p className="mt-3">Match the ratings printed on the old part. A part that looks the same can still be wrong.</p>
          <dl className="mt-4 divide-y divide-slate-100 rounded-lg border border-slate-200">
            {g.parts.map((p) => <div key={p.name} className="p-4 sm:flex sm:gap-4"><dt className="font-semibold text-slate-900 sm:w-44 sm:shrink-0">{p.name}</dt><dd><Cited>{p.match}</Cited></dd></div>)}
          </dl>
        </>}

        {g.technician && <>
          <H2 id="technician">When to call a technician</H2>
          <ul className="mt-3 list-disc space-y-1.5 pl-6">{g.technician.map((t) => <li key={t}><Cited>{t}</Cited></li>)}</ul>
        </>}

        {g.faq && <>
          <H2 id="questions">Common questions</H2>
          {g.faq.map((f) => <div key={f.q} className="mt-5"><h3 className="font-semibold text-slate-900">{f.q}</h3><p className="mt-1"><Cited>{f.a}</Cited></p></div>)}
        </>}

        {related.length > 0 && <>
          <H2 id="related">Related guides</H2>
          <ul className="mt-3 space-y-2">{related.map((r) => <li key={r.slug}><Link href={`/guides/${r.slug}`} className="text-brand-700 underline">{r.title}</Link></li>)}</ul>
        </>}

        <h2 id="sources" className="mt-12 text-lg font-semibold text-slate-900">Sources</h2>
        <ol className="mt-3 list-decimal space-y-1.5 pl-6 text-sm">
          {g.sources.map((s, i) => <li key={s.url} id={`source-${i + 1}`} className="scroll-mt-6 target:bg-amber-50"><a href={s.url} rel="noopener" className="break-words text-brand-700 hover:underline">{s.name}</a></li>)}
        </ol>
        <p className="mt-6 text-sm text-slate-500">This guide summarises the sources above. It has not been reviewed by a qualified technician. Your appliance&apos;s manual comes first.</p>
      </article>
    </PublicPage>
  );
}
