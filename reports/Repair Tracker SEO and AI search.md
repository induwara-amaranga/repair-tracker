# Unlock public pages before chasing AI citations

Repair Tracker is almost invisible to search engines and AI assistants right now, and the reason is structural, not cosmetic: only the landing page, `/login` and the 404 page can be reached without signing in, so there is nothing for Google, Bing, ChatGPT, Perplexity, Claude or Gemini to index, quote or recommend. The good news from the code audit is that the database already lets anonymous visitors read the reference data, the approved catalogue and the supplier directory, so opening public pages is an app-code job, not a schema or security rewrite. AI search is not a separate channel with its own secret rules. Google says AI Overviews and AI Mode are "still SEO" and need no special files or markup [1], and every other assistant grounds its answers in a conventional web index (Google, Bing, Brave or its own crawler). The work therefore runs in a clear order. First, fix the technical basics this week: metadata, `robots.ts`, `sitemap.ts`, noindex on private routes, the Vercel region and the missing trust pages. Second, before the pilot, publish genuinely useful public pages, starting with the 40 seeded maintenance guides that already exist. Third, earn off-site mentions in Sri Lankan communities, because brand mentions correlate about three times more strongly with AI visibility than backlinks do [12]. Treat llms.txt, "AI schema" and content chunking as low priority. The evidence for them is weak or negative [1][10].

## Today the site offers crawlers one thin page and a wall of redirects

The audit of the `homecare` folder (Next.js 16.5.3, React 19.3.1, App Router, `cacheComponents: true`) found that `proxy.ts` sends every logged-out visitor on twelve prefixes (`/dashboard`, `/ai`, `/appliances`, `/maintenance`, `/repairs`, `/expenses`, `/parts`, `/suppliers`, `/requests`, `/supplier`, `/admin`, `/settings`) to `/login?next=<path>` with a 307 redirect (`proxy.ts` L6-7, L27-31). There is a **second gate**: `getCatalogue()`, `getComponentById()` and `getSuppliers()` all start with `await getSession()`, which itself redirects to `/login` when nobody is signed in (`lib/data.ts` L22-25, L111-154). Removing a route from the protected list would therefore still redirect. Public pages need their own data path.

That data path is already permitted. The migrations grant `select` to the `anon` role on `appliance_models`, `components`, `component_categories`, `model_components`, `part_compatibility`, `maintenance_templates`, `suppliers`, `suppliers_view` and `supplier_listings`. RLS allows reads of every approved catalogue row and all reference rows (`20261220000100_api_grants.sql` L10-15; `initial_schema.sql` L464-500). Private tables (homes, appliances, repairs, tasks, AI logs) remain locked to their owners and must stay that way.

The one public page, the landing page, is a static Server Component with a single `<h1>` ("Something broke? Find the right part and a shop that has it."), a sensible h2/h3 outline and no images. In other words, it is well built but thin. It has roughly 300 words, never mentions "Sri Lanka" (only a "Now in Kandy" badge and an LKR example), and every internal link leads either to `/login` or to a protected route. The Privacy and Terms footer links are `href="#"` even though the login page tells users they agree to those documents (`app/page.tsx` L35-109; `app/login/page.tsx` L23).

| Area | Current state (audit) | Consequence |
|---|---|---|
| Public routes | `/`, `/login`, `/auth/*`, `/api/*`, 404 | Nothing indexable beyond one page |
| Root metadata | Title template "%s · Repair Tracker", generic description | No `metadataBase`, Open Graph, Twitter, canonical or robots fields; no "Sri Lanka" |
| Dynamic pages | No `generateMetadata` anywhere | Every detail page would share one title |
| robots / sitemap / JSON-LD | None exist; `public/` is empty | Crawlers get no guidance; no entity data |
| Icons | Custom `icon.svg`, `favicon.ico`, `apple-icon.png` added after the audit | Done, but not yet committed or deployed |
| Social preview | No `opengraph-image` | WhatsApp and Facebook shares show no image |
| Trust pages | No Privacy, Terms, About, FAQ | E-E-A-T and compliance gap |
| Performance | Light (Geist via `next/font`, Leaflet lazy-loaded), but the proxy calls Supabase `getClaims()` on every request including `/` | Extra time to first byte (TTFB) on public pages |
| Vercel | `vercel.json` holds only a cron; default function region `iad1` [35] | Every DB query crosses the Pacific to Seoul |
| Domain | Unconfirmed `*.vercel.app` alias; `repairtracker.vercel.app` belongs to an unrelated site | Weak, confusable brand entity |

Two smaller findings matter for the plan. The proxy matcher does not skip `.txt` and `.xml`, so future `/robots.txt` and `/sitemap.xml` requests would each trigger a Supabase auth call (`proxy.ts` L42-44). And `supabaseServer()` reads `cookies()`, so any page that uses it counts as request-time work and cannot be prerendered under Cache Components (`lib/supabase/server.ts`). Public pages therefore need a cookie-free client inside `'use cache'` functions.

## AI assistants retrieve from the same indexes that classic SEO feeds

There is no single "AI index". Google's AI Overviews, AI Mode and Gemini draw on Google Search, and Google states plainly that to appear in AI features "a page must be indexed and eligible to be shown in Google Search with a snippet" [1]. Copilot grounds on Bing, and Bing's own Webmaster Tools now reports Copilot citations [6]. ChatGPT search mixes Bing results with OpenAI's own crawl by OAI-SearchBot [2]. Claude's web search was widely reported in 2025 to return Brave Search results [9]. Anthropic now also runs its own Claude-SearchBot indexer [3], so the backend is probably a hybrid. Perplexity runs PerplexityBot [4]. The practical implication for a new site is simple: **get indexed in Google and Bing, and do not block the search crawlers**. Everything else builds on that.

Every major provider now separates its training crawler from its search crawler and its user-triggered fetcher. That lets a site decline model training and still be cited:

| Provider | Search / citation bot (allow) | User-triggered fetcher (allow) | Training bot (your choice) |
|---|---|---|---|
| OpenAI | OAI-SearchBot: opting out removes you from ChatGPT search answers [2] | ChatGPT-User: "robots.txt rules may not apply" [2] | GPTBot [2] |
| Anthropic | Claude-SearchBot [3] | Claude-User [3] | ClaudeBot [3] |
| Perplexity | PerplexityBot: "not used to crawl content for AI foundation models" [4] | Perplexity-User: generally ignores robots.txt [4] | none declared |
| Google | Googlebot (Search, AI Overviews, AI Mode) [1] | — | Google-Extended, a robots.txt control token [5] |
| Microsoft | Bingbot (Bing, Copilot) [6] | — | — |

For a brand-new app that wants exposure, **allowing everything is a reasonable default**. Being present in training data might help models recall the brand, but nobody has shown that it does. If you prefer to opt out of training, disallow GPTBot, ClaudeBot, Google-Extended and CCBot while leaving the search bots alone. Anthropic notes that from 30 October 2026 it also honours a machine-readable "no AI training" signal, with explicit robots.txt rules for ClaudeBot taking priority [3]. Two cautions. Anthropic advises against IP-blocking its bots because that stops them reading robots.txt [3]. And many AI crawlers are believed not to execute JavaScript, so the content and metadata you want quoted should be in the server HTML, which Google also still recommends [37].

## Evidence separates real levers from GEO hype

Generative engine optimisation (GEO) is full of vendor claims, so it helps to sort tactics by the strength of evidence behind them. The strongest tier is official platform requirements. The next is a peer-reviewed benchmark. Below that are large correlational industry studies, and at the bottom is speculation.

| Tactic | Evidence | Verdict for Repair Tracker |
|---|---|---|
| Be indexed in Google with snippets allowed | Official requirement for AI features [1] | Essential |
| Allow OAI-SearchBot, Claude-SearchBot, PerplexityBot, Bingbot | Official bot documentation [2][3][4] | Essential |
| Server-rendered HTML, real `<a href>` links, correct 404s | Google JS SEO guidance [37] | Essential (Next.js gives this for free if used correctly) |
| Add statistics, quotations and cited sources to content | GEO paper (KDD 2024): about +28% to +43% visibility on a lab benchmark; keyword stuffing −9% [11] | Strong; apply to every guide |
| Off-site brand mentions | Ahrefs, 75K brands: mentions correlate 0.664 with AI Overview visibility vs 0.218 for backlinks [12] | Strong correlation; not proof of causation |
| Presence on Reddit, YouTube, LinkedIn, Wikipedia | Top cited domains across engines (Peec AI, 30M sources) [13] | Use for distribution, not as your own site |
| Freshness and visible "last updated" dates | AI-cited URLs about 25.7% fresher than organic results [14] | Modest; refresh guides and prices |
| JSON-LD structured data | Useful for rich results; Google says "no special schema.org markup" is needed for AI [1] | Do it for rich results and entity clarity, not as an AI hack |
| FAQPage / HowTo markup for rich results | FAQ rich results switched off 7 May 2026 [31]; HowTo not in Google's gallery [30] | Write Q&A content; skip expecting rich snippets |
| llms.txt | 97% of files got zero requests in a 137K-site Ahrefs study; no major AI platform committed to it [10]; Google says AI text files are not needed [1] | Optional, five-minute job, zero expected impact |
| "Chunking" pages for AI, one page per query variant | Google explicitly advises against both; mass fan-out pages count as scaled content abuse [1] | Avoid |

Two caveats about the GEO paper. Its gains came mostly to **lower-ranked** sources: citing sources lifted a rank-5 page by +115% but cut a rank-1 page by −30% [11]. That is encouraging for a newcomer. The benchmark also used 2023–24 engines, so the percentages will not transfer exactly to 2026 assistants. Citation sources are volatile too. Semrush recorded ChatGPT abruptly cutting Reddit and Wikipedia citations in September 2025 [49]. So no single off-site channel should be treated as permanent.

Repair content also sits close to YMYL ("your money or your life") territory. Mains voltage, charged capacitors and refrigerant can injure people. In the closest analogue studied, health queries, AI Overviews appeared on more than 82% of searches, and YouTube was cited two to three times more often than medical sites [43]. For Repair Tracker that suggests two things. Visible safety framing and credentials are table stakes, and short repair videos are a realistic route into AI answers.

## Sri Lanka rewards a Google-first, AI-aware, Singlish-literate site

Search in Sri Lanka is effectively Google: about **93% of all searches and about 97% on mobile** [16][17]. Bing holds only around 5%, but it matters indirectly because ChatGPT search and Copilot draw on Bing's index. Roughly 60% of the population was online at the end of 2025 [19]. AI is already a mainstream research layer. In a 2026 survey of 2,948 people across all 25 districts, **81% of internet users said they use AI for information search, and 26% use AI instead of a search engine**. ChatGPT (free) was used by 47% of AI users and Gemini (free) by 32% [18]. One caveat: Microsoft's population-wide figure for generative-AI adoption in Sri Lanka is far lower, so the survey describes connected users, not the whole country. The direction is still clear. For a young, connected audience, being the source ChatGPT or Gemini quotes is close to being the result Google ranks.

Language is an underused advantage. Research from IIT says most Sri Lankans write Sinhala in romanised "Singlish" rather than Sinhala script [20]. Google detects page language algorithmically and does not rely on the `lang` attribute [45]. Natural Singlish phrases such as "fridge eka hadanna" in FAQ answers and headings could therefore capture queries that English-only competitors miss. No keyword-volume data confirms specific Singlish terms, so test them in Search Console before scaling. If you later build Sinhala or Tamil versions, use `si-LK` / `ta-LK` hreflang with reciprocal links [45]. Do not machine-translate at scale, because Google's spam policy names automated translation as scaled content abuse [21].

Nobody owns the vertical, and the competition is easy to describe:

| Player | What they offer | Gap Repair Tracker can fill |
|---|---|---|
| ikman.lk | Unstructured classified ads for technicians; town × category pages | No structured parts, compatibility or prices |
| Singer, Abans | Brand-only service centres and booking (Singer Care, Abans regional centres) [42][48] | Not multi-brand; no cross-brand directory |
| Daraz.lk | Some appliance-part listings with LKR prices, e.g. microwave HV capacitors [40] | No compatibility guidance or local shops |
| Small repair shops | Google Business Profile pages and free Google Sites | Weak pages, easy to outrank with substance |
| Handyman apps (Blu, HodaBass, Worky) | General booking, low web visibility | Not parts-aware |

The richest content angles are local and citable. Singer, through its Regnis manufacturing arm, claims about 45% of refrigerator demand and a third of washing machines [42], so brand × fault guides ("Singer fridge not cooling") match the installed base. Under the 2016 performance-standards regulations, consumers can claim compensation from CEB or LECO for appliance damage caused by voltage outside permitted limits, escalating to PUCSL [24]. Nobody explains that well for consumers, and it is exactly the kind of non-commodity page Google says it wants [1]. AC servicing is another under-served topic. Ads already warn that repeated gas top-ups without leak testing do not fix the problem [41], and no reliable LKR price guide turned up in the research. Finally, PUCSL now makes **NVQ Level 3 the minimum qualification for electricians from 1 January 2026** [25]. A "qualification verified" field on shops and technicians is therefore both a trust signal and a compliance feature.

Local SEO has two hard limits. First, a web-only platform **cannot hold a Google Business Profile**, because eligibility requires a location customers visit or in-person service, and lead-generation agents are excluded [22]. The lever instead is to help listed shops maintain their own profiles and link back. Second, Google names "pages targeted at specific regions or cities that funnel users to one page" as doorway abuse [21]. That rules out mass-generating 25 district pages before there are shops to list. Indian marketplaces such as Urban Company show the neighbourhood × service template [47], but it only works because each page lists real providers.

## The action plan: three phases from technical fixes to authority

Effort: **S** is under two hours, **M** is half a day to two days, **L** is several days. Impact refers to search and AI visibility.

### Now (this week): fix the plumbing

| # | Task | Files | Effort | Impact |
|---|---|---|---|---|
| 1 | Pin Vercel functions to Seoul to match Supabase | `vercel.json` | S | Medium |
| 2 | Choose the production hostname; set `NEXT_PUBLIC_SITE_URL` in Vercel | Vercel settings | S | High (blocks 3–5) |
| 3 | Root metadata: `metadataBase`, Sri Lanka description, Open Graph, Twitter, verification | `app/layout.tsx` | S | High |
| 4 | `robots.ts` mirroring the private prefixes | `app/robots.ts`, `lib/routes.ts` | S | High |
| 5 | `sitemap.ts` (landing page now, guides later) | `app/sitemap.ts` | S | Medium |
| 6 | Noindex the signed-in app and the login page | `app/(app)/layout.tsx`, `app/login/page.tsx` | S | Medium |
| 7 | Static social image 1200×630 | `app/opengraph-image.png` | S | Medium (WhatsApp/Facebook) |
| 8 | Privacy and Terms pages; fix footer links and the 404 call to action | `app/privacy/page.tsx`, `app/terms/page.tsx`, `app/not-found.tsx` | M | Medium (trust, compliance) |
| 9 | Commit and deploy the new icons | `app/icon.svg`, `app/favicon.ico`, `app/apple-icon.png` | S | Low |

**Region.** Vercel defaults new projects to `iad1` (Washington, DC) and advises choosing "a region near your database". Hobby plans get one region [35]. Seoul is `icn1`:

```json
{
  "regions": ["icn1"],
  "crons": [{ "path": "/api/cron/reminders", "schedule": "30 2 * * *" }]
}
```

Static and cached pages are served from Vercel's CDN edge whatever the region, so this mostly speeds up signed-in pages, uncached metadata and Route Handlers. Singapore (`sin1`) is geographically closer to Sri Lankan users, but each page makes several database round-trips, so sitting next to the database wins.

**Hostname.** Decide before verifying Search Console. If a custom domain is coming soon, buy it first and avoid a site move. A `.lk` costs LKR 5,000 a year direct from the registry, and every application is reviewed [23]. A `.com` also works if the content is clearly Sri Lanka-focused. "Repair Tracker" is a generic phrase that already collides with an unrelated `repairtracker.vercel.app`, so a distinctive domain plus consistent `Organization` data (below) is what lets search engines and models tell this entity apart. If you stay on `*.vercel.app` for the pilot, verify a URL-prefix property with the HTML-tag method. Later, 301-redirect the alias to the custom domain and use Google's Change of Address tool [33]. Vercel already adds `X-Robots-Tag: noindex` to preview and unique deployment URLs, so previews need no code [34].

**Root metadata.** `metadataBase` lets every other field use relative URLs [26]. Do **not** set `alternates.canonical` in the root layout: every page that does not override it would inherit a canonical pointing at `/`. Set canonicals per page instead.

```tsx
// app/layout.tsx
import type { Metadata } from "next";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  applicationName: "Repair Tracker",
  title: {
    default: "Repair Tracker – appliance maintenance, spare parts and repair shops in Sri Lanka",
    template: "%s · Repair Tracker",
  },
  description:
    "Track home appliance maintenance, find compatible spare parts with LKR prices, and locate repair and parts shops near you in Sri Lanka.",
  openGraph: { type: "website", siteName: "Repair Tracker", locale: "en_LK" },
  twitter: { card: "summary_large_image" },
  verification: {
    google: "GOOGLE_TOKEN",
    other: { "msvalidate.01": "BING_TOKEN" },
  },
};
```

Nested objects such as `openGraph` are replaced, not merged, by child segments [26]. Put a shared `baseOpenGraph` in `lib/seo.ts` and spread it into page-level metadata. In `app/page.tsx`, add `alternates: { canonical: "/" }`.

**One list of private routes, used twice.** Move the `PROTECTED` array out of `proxy.ts` into `lib/routes.ts` and import it in both places, so the proxy and `robots.txt` can never drift apart. `app/robots.ts` is a cached special Route Handler that accepts per-agent rule arrays [27]. Robots rules match by prefix. A bare `/ai` would also block any future root path starting with "ai", so anchor it:

```ts
// app/robots.ts
import type { MetadataRoute } from "next";
import { PROTECTED } from "@/lib/routes";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL!;

export default function robots(): MetadataRoute.Robots {
  const privatePaths = PROTECTED.flatMap((p) => [`${p}$`, `${p}/`]);
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow: [...privatePaths, "/api/", "/auth/"] },
      // Optional training opt-out; search and citation bots stay allowed:
      // { userAgent: ["GPTBot", "ClaudeBot", "Google-Extended", "CCBot"], disallow: "/" },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
```

Leave `/login` crawlable but noindexed. A disallowed page cannot show crawlers its noindex tag [37]. Add defence in depth to the signed-in shell:

```tsx
// app/(app)/layout.tsx  (and the same export in app/login/page.tsx)
export const metadata = { robots: { index: false, follow: false } };
```

**Sitemap under Cache Components.** A sitemap that calls `new Date()` or fetches uncached data is silently regenerated on every request. Mark it `'use cache'` with `cacheLife` and confirm the build output shows `○ /sitemap.xml`, not `ƒ` [28]. Omit `lastModified` until you have real update timestamps:

```ts
// app/sitemap.ts
import type { MetadataRoute } from "next";
import { cacheLife } from "next/cache";
import { getGuideSlugs } from "@/lib/public-data";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL!;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  "use cache";
  cacheLife("days");
  const guides = await getGuideSlugs(); // [] until the guides ship
  return [
    { url: SITE_URL },
    ...guides.map((slug) => ({ url: `${SITE_URL}/guides/${slug}` })),
  ];
}
```

Finally, narrow the proxy matcher so `robots.txt`, `sitemap.xml`, the icons and future public prefixes skip the Supabase `getClaims()` call. The cleanest option is to match only the protected prefixes plus `/login`. Re-test sign-in and sign-out afterwards, because the proxy also refreshes session cookies.

### Next (before the pilot launch): publish pages worth citing

| # | Task | Files | Effort | Impact |
|---|---|---|---|---|
| 10 | Cookie-free Supabase client for public, cacheable reads | `lib/supabase/public.ts`, `lib/public-data.ts` | S | Enabler |
| 11 | 15 maintenance guides from the seeded templates | `app/guides/page.tsx`, `app/guides/[appliance]/page.tsx` | M | High |
| 12 | 14 part-type explainers from `component_categories` (checklist, safety level) | `app/part-types/[category]/page.tsx` | M | Medium–High |
| 13 | Expand the landing page: Sri Lanka, how it works, coverage, FAQ, links to guides | `app/page.tsx` | M | High |
| 14 | `Organization` + `WebSite` JSON-LD; `Article` + `BreadcrumbList` on guides | `components/json-ld.tsx` | S | Medium |
| 15 | About and For-shops pages (who builds it, how shops are verified) | `app/about/page.tsx`, `app/for-shops/page.tsx` | S | Medium |
| 16 | Verify Google Search Console and Bing Webmaster Tools; submit sitemap | — | S | High |
| 17 | Two flagship pages: voltage-damage compensation, AC gas refill vs leak repair | `app/guides/...` | M | High |

**Use public prefixes that cannot collide with the app.** The audit floated `/parts/[category]` and `/appliances/[brand]/[model]`, but `/parts` and `/appliances` are protected prefixes, and `/appliances` is the user's private appliance list. Use `/guides`, `/part-types`, `/models`, `/shops`, `/about`, `/for-shops`, `/privacy` and `/terms`, and keep public pages outside the `(app)` route group so they never touch `getSession()`. Check how `proxy.ts` matches prefixes: if it uses a bare `startsWith`, make sure no public path begins with a protected string.

**Public data layer.** Because the anon role can already read these tables, a cookie-free client inside `'use cache'` lets the pages prerender:

```ts
// lib/supabase/public.ts
import { createClient } from "@supabase/supabase-js"; // add explicitly if only @supabase/ssr is listed
export const publicDb = () =>
  createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
```

```tsx
// app/guides/[appliance]/page.tsx
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { cacheLife, cacheTag } from "next/cache";
import { publicDb } from "@/lib/supabase/public";
import { getGuideSlugs } from "@/lib/public-data";

type Props = { params: Promise<{ appliance: string }> };

async function getGuide(slug: string) {
  "use cache";
  cacheLife("days");
  cacheTag(`guide:${slug}`);
  const { data } = await publicDb()
    .from("maintenance_templates")
    .select("title, interval_days, instructions")
    .eq("category", slug.replaceAll("-", "_"))
    .order("interval_days");
  return data ?? [];
}

export async function generateStaticParams() {
  return (await getGuideSlugs()).map((appliance) => ({ appliance }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { appliance } = await params;
  const name = appliance.replaceAll("-", " ");
  return {
    title: `${name} maintenance schedule and checklist`,
    description: `How often to service a ${name} in Sri Lanka, with step-by-step checks and when to call a technician.`,
    alternates: { canonical: `/guides/${appliance}` },
  };
}

export default async function GuidePage({ params }: Props) {
  const { appliance } = await params;
  const tasks = await getGuide(appliance);
  if (tasks.length === 0) notFound();
  // render h1, intro, table of tasks (title, every N days, instructions),
  // safety box, "last reviewed" date, links to part types and shops
}
```

After `next build`, check that `/guides/[appliance]` shows as prerendered. If Next.js reports that `generateMetadata` blocks prerendering, add `'use cache'` inside it, as Cache Components requires [26]. Prerendered metadata lands in `<head>` for every crawler, including social scrapers and AI bots that do not run JavaScript.

**Make each guide non-commodity.** One sentence of seed text per task is a starting point, not a page. Each guide should open with a two-sentence direct answer ("Clean split-AC filters every 30 days; a full service every 6 months…"), then give a task table, Sri Lanka-specific context (humidity, voltage fluctuations, common brands), concrete numbers (µF ratings, intervals, LKR price ranges you have actually seen), a safety box (discharge capacitors, isolate mains, refrigerant work needs a qualified technician, NVQ Level 3 minimum for electricians [25]), a cited source where one exists (PUCSL [24], manufacturer manuals), and a visible "last reviewed" date. That combination of statistics, citations and freshness is what the GEO benchmark and the freshness study reward [11][14]. Q&A-style headings are still worth writing for readers and AI answers, even though FAQ rich results are gone [31].

**Structured data.** Render JSON-LD as a native `<script>` with `<` escaped, as the Next.js guide recommends [29]:

```tsx
// components/json-ld.tsx
export function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
```

On the landing page, emit an `Organization` (name "Repair Tracker", url, raster logo `/apple-icon.png`, `areaServed: "LK"`, and `sameAs` your social profiles once they exist) plus a `WebSite`. On guides, emit `Article` and `BreadcrumbList`. Breadcrumb rich results now show on desktop only [33]. Skip `SoftwareApplication` until real reviews exist, because Google requires `aggregateRating` or `review` for that rich result [32], and invented ratings breach policy.

### Later (growth): catalogue pages, shops and authority

| # | Task | Effort | Impact | Gate |
|---|---|---|---|---|
| 18 | Model pages `/models/[brand]/[model]` (components, manual link) with `Product` data | L | High | Approved catalogue rows exist |
| 19 | Component pages with substitutes, compatibility badges, LKR offers (`Product` + `Offer`) | L | High | Real prices and stock |
| 20 | Shop directory `/shops/[district]` and `/shops/[district]/[shop]` with `LocalBusiness` | L | High | At least 3 verified shops per district; shop consent |
| 21 | Slug columns (migration) to replace UUID URLs | M | Medium | Before item 18 |
| 22 | IndexNow key file plus a ping from `after()` on publish | S | Low–Medium (Bing, not Google) [36][46] | Public catalogue live |
| 23 | Off-site mentions: launch press (FT.lk, Daily Mirror), Rainbow Pages listing [39], r/srilanka and Facebook groups, short YouTube repair clips | M, ongoing | High | Something worth showing |
| 24 | "Claim and improve your Google Business Profile" help for listed shops, linking back | M | Medium | Shops onboarded |
| 25 | Brand × fault guides (e.g. "Singer fridge not cooling") and genuinely localised Singlish/Sinhala content | L | Medium–High | Real repair data |
| 26 | Optional `public/llms.txt` summarising the site | S | Negligible [10] | Any time |

The gate column is the anti-spam rule in practice. Google's policies on scaled content and doorways target pages generated "without adding value for users" and region pages that funnel to one destination [21]. Every catalogue, model and district page should therefore return `notFound()` or `robots: { index: false }` below a data threshold, and appear in the sitemap only when it passes. Use `generateSitemaps()` when the URL count grows; note that in v16 its `id` is a Promise [28]. Shop pages may display phone, WhatsApp and address, which anon users can already read through the API. Whether to show them on public pages is a consent decision for shop owners, not a technical one.

## Measure citations and referrals, not just rankings

Measurement needs both sides of the funnel: impressions and citations inside search and AI surfaces, and the clicks that follow.

| Tool | What it tells you | Setup |
|---|---|---|
| Google Search Console | Queries, indexing, and a generative-AI performance report with impression share for AI responses [1]; AI Mode traffic is included in totals [33] | Verify (HTML tag or DNS), submit `/sitemap.xml` |
| Bing Webmaster Tools, AI Performance | Total citations, cited pages and grounding queries in Copilot and Bing AI summaries [6]; intents, topics and citation share added June 2026 [7]. Shows citations, not clicks, and does not split Copilot from Bing [8] | Import from Search Console |
| GA4 | ChatGPT appends `utm_source=chatgpt.com` [15]. Sources disagree on whether GA4's new "AI Assistant" channel catches it or it lands in "Unassigned" [15] | Custom channel group matching `chatgpt.com`, `perplexity.ai`, `claude.ai`, `gemini.google.com`, `copilot.microsoft.com` [44] |
| Vercel Web Analytics | Referrer list for the same domains; lighter than GA4 | Enable in project; filter referrers (AI-referrer handling not researched) |
| Vercel Speed Insights or PageSpeed Insights | Core Web Vitals against the "good" thresholds: LCP ≤ 2.5 s, INP ≤ 200 ms, CLS ≤ 0.1 at the 75th percentile [38] | Check mobile results after each public page type ships |
| Vercel logs | Visits by OAI-SearchBot, Claude-SearchBot, PerplexityBot, Bingbot, Googlebot | Filter by user agent monthly |
| Manual prompt panel | Whether assistants mention you | Ask ChatGPT, Gemini, Claude, Perplexity and Copilot the same 10 questions each month and log the results |

App-based assistant traffic often arrives with no referrer and shows up as Direct [44], so expect AI influence to be under-counted. Useful early milestones: guide pages indexed in both engines within weeks of submission; first Bing AI citations; branded searches for "Repair Tracker Sri Lanka" appearing in Search Console; and AI referrers visible in analytics. Commercial trackers (Profound, Peec AI, Ahrefs Brand Radar) exist, but at this stage the free tools plus a monthly prompt panel are enough.

## Conclusion

The pivotal insight is that Repair Tracker's SEO problem and its AI-visibility problem are the same problem: a login wall in front of every useful page. Because anonymous read access is already granted in the database, the fix is a routing and caching decision. Make it with non-colliding public prefixes and a cookie-free cached data layer, and the app moves from one thin page to dozens of prerendered, quotable pages. The seeded maintenance guides make that possible this month, not after the catalogue fills.

Beyond the basics, the competitive opening is unusually wide. No Sri Lankan site combines multi-brand parts compatibility, LKR prices, verified shops and consumer-rights content such as PUCSL voltage compensation. A quarter of connected users now ask AI instead of searching, so the payoff for being the clear, cited, locally specific source is larger than in a mature market. The binding constraint is no longer code. It is real data and real mentions: verified shops, honest prices and people in Sri Lankan communities saying "I found the part on Repair Tracker." Plan the pilot around collecting those.

## References

1. Google Search Central – AI features and your website: https://developers.google.com/search/docs/appearance/ai-features
2. OpenAI – Overview of OpenAI crawlers: https://developers.openai.com/api/docs/bots
3. Anthropic (Claude support) – Does Anthropic crawl data from the web: https://support.claude.com/en/articles/8896518-does-anthropic-crawl-data-from-the-web
4. Perplexity – Perplexity crawlers: https://docs.perplexity.ai/guides/bots
5. Google Search Central – Google common crawlers: https://developers.google.com/search/docs/crawling-indexing/google-common-crawlers
6. Bing Webmaster Blog – Introducing AI Performance in Bing Webmaster Tools (Feb 2026): https://blogs.bing.com/webmaster/February-2026/Introducing-AI-Performance-in-Bing-Webmaster-Tools-Public-Preview
7. Bing Blog – New AI visibility insights: intents, topics, citation share (Jun 2026): https://blogs.bing.com/search/June-2026/New-AI-Visibility-Insights-in-Bing-Webmaster-Tools-Intents-Topics-Citation-Share-Compare
8. Search Engine Land – Bing Webmaster Tools AI Performance report: https://searchengineland.com/bing-webmaster-tools-ai-performance-report-468751
9. TechCrunch – Anthropic appears to be using Brave to power web searches for Claude (Mar 2025): https://techcrunch.com/2025/03/21/anthropic-appears-to-be-using-brave-to-power-web-searches-for-its-claude-chatbot/
10. Ahrefs – llms.txt study: https://ahrefs.com/blog/llmstxt-study/
11. Aggarwal et al., GEO: Generative Engine Optimization (KDD 2024), arXiv:2311.09735: https://arxiv.org/abs/2311.09735
12. Ahrefs – AI Overview brand correlation study: https://ahrefs.com/blog/ai-overview-brand-correlation/
13. Peec AI – Most cited domains in AI search: https://docs.peec.ai/research/most-cited-domains-in-ai-search
14. Ahrefs – Do AI assistants prefer to cite fresh content: https://ahrefs.com/blog/do-ai-assistants-prefer-to-cite-fresh-content/
15. Leadfeeder – utm_source=chatgpt.com and GA4: https://www.leadfeeder.com/blog/marketing-analytics/utm-source-chatgpt/
16. StatCounter – Search engine market share, Sri Lanka: https://gs.statcounter.com/search-engine-market-share/all/sri-lanka
17. StatCounter – Mobile search engine market share, Sri Lanka: https://gs.statcounter.com/search-engine-market-share/mobile-/sri-lanka
18. Daily Mirror – More Sri Lankans are turning to AI for answers (Aug 2026): https://www.dailymirror.lk/news-features/More-Sri-Lankans-Are-Turning-to-AI-for-Answers-But-Can-Every-Answer-Be-Trusted/131-347522
19. Daily Mirror – 40.3% of Sri Lankans still offline in 2025 (DataReportal): https://www.dailymirror.lk/front-page/40-3-per-cent-of-Sri-Lankans-still-offline-in-2025/238-331925
20. arXiv:2404.13350 – Singlish (romanised Sinhala) usage: https://arxiv.org/abs/2404.13350v1
21. Google Search Central – Spam policies: https://developers.google.com/search/docs/essentials/spam-policies
22. Google Business Profile – Guidelines for representing your business: https://support.google.com/business/answer/3038177
23. LK Domain Registry – Domain payments: https://www.domains.lk/domain-name-registration/domain-payments/
24. PUCSL – Compensation for damage due to voltage variation: https://www.pucsl.gov.lk/?p=523
25. PUCSL – National program for empowering electricians: https://www.pucsl.gov.lk/notices/national-program-for-empowering-electricians-and-other-utility-industry-technicians/
26. Next.js docs – generateMetadata: https://nextjs.org/docs/app/api-reference/functions/generate-metadata
27. Next.js docs – robots.txt file convention: https://nextjs.org/docs/app/api-reference/file-conventions/metadata/robots
28. Next.js docs – sitemap.xml file convention: https://nextjs.org/docs/app/api-reference/file-conventions/metadata/sitemap
29. Next.js docs – JSON-LD guide: https://nextjs.org/docs/app/guides/json-ld
30. Google Search Central – Structured data search gallery: https://developers.google.com/search/docs/appearance/structured-data/search-gallery
31. Google Search Central – FAQPage structured data (deprecation notice): https://developers.google.com/search/docs/appearance/structured-data/faqpage
32. Google Search Central – Software app structured data: https://developers.google.com/search/docs/appearance/structured-data/software-app
33. Google Search Central – Latest documentation updates: https://developers.google.com/search/updates
34. Vercel docs – Environments (preview noindex): https://vercel.com/docs/deployments/environments
35. Vercel docs – Configuring function regions: https://vercel.com/docs/functions/configuring-functions/region
36. IndexNow – Documentation: https://www.indexnow.org/documentation
37. Google Search Central – JavaScript SEO basics: https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics
38. web.dev – Web Vitals: https://web.dev/articles/vitals
39. SLT Digital Services – Rainbow Pages business directory: https://sltds.lk/service/business-directory.php
40. Daraz.lk – Microwave parts: https://daraz.lk/microwave-parts
41. ikman.lk – AC repair service, Colombo (example ad): https://ikman.lk/en/ad/ac-repair-service-for-sale-colombo-912
42. FT.lk – Singer continues local manufacturing of refrigerators and washing machines: https://www.ft.lk/business/Singer-SL-continues-efforts-to-drive-local-manufacturing-of-refrigerators-washing-machines/34-738250
43. SE Ranking – Health AI Overviews: YouTube vs medical sites: https://seranking.com/blog/health-ai-overviews-youtube-vs-medical-sites/
44. Seer Interactive – Are AI sites like ChatGPT sending your website traffic: https://www.seerinteractive.com/insights/are-ai-sites-like-chatgpt-sending-your-website-traffic
45. Google Search Central – Localized versions of your pages (hreflang): https://developers.google.com/search/docs/specialty/international/localized-versions
46. Search Engine Roundtable – Google and IndexNow: https://www.seroundtable.com/google-indexnow-32396.html
47. Urban Company – Washing machine repair, Kolathur (programmatic page example): https://www.urbancompany.com/chennai-washing-machine-repair-kolathur
48. FT.lk – Abans upgrades flagship service centre: https://www.ft.lk/business/Abans-upgrades-flagship-service-centre-with-greater-convenience-for-customers/34-742641
49. Semrush – Most cited domains in AI: https://www.semrush.com/blog/most-cited-domains-ai/
