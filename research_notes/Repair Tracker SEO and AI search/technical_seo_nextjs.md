# Technical SEO for a Next.js 16 App Router site on Vercel (as of Dec 2026)

## 1. Next.js 16 Metadata API and metadata file conventions

### Takeaway
Use static `metadata` / `generateMetadata` with `metadataBase` set once in the root layout, plus the file conventions (`app/robots.ts`, `app/sitemap.ts`, `opengraph-image.tsx`). The Next 16 changes that matter: `params` and the sitemap `id` are now Promises. With `cacheComponents`, `generateMetadata` follows Cache Components rules: wrap data reads in `'use cache'`, or the build errors when metadata is the only dynamic part of an otherwise static page. Metadata streams into `<body>` for JS-capable bots like Googlebot. For "HTML-limited" bots it blocks so the tags land in `<head>`. The `htmlLimitedBots` setting controls which bots count as HTML-limited.

### Cited Findings
**metadata / generateMetadata core**
- Export a static `metadata` object, or a `generateMetadata` function for dynamic data, from `layout`/`page`. If the page can be prerendered and `generateMetadata` adds nothing dynamic, the metadata goes into the initial HTML. Otherwise it may stream after the initial UI — [Next.js generateMetadata docs (updated 2026-12-01)](https://nextjs.org/docs/app/api-reference/functions/generate-metadata)
- `metadataBase` takes an absolute URL. It lets URL-based fields in that segment and below use relative paths, and is usually set in the root `app/layout`. Example: `metadataBase: new URL('https://acme.com'), alternates: { canonical: '/' }` gives `<link rel="canonical" href="https://acme.com" />`. Without it, social images use a fallback origin and may trigger a warning. Duplicate slashes are normalised — [Next.js generateMetadata docs](https://nextjs.org/docs/app/api-reference/functions/generate-metadata)
- **Gotcha with `'use cache'`:** a cached `generateMetadata` must return serialisable values. `URL` instances aren't supported, so return `metadataBase` as a string (`url.toString()`) — [Next.js generateMetadata docs](https://nextjs.org/docs/app/api-reference/functions/generate-metadata)
- `alternates.canonical` accepts a string, a `URL` or `{ url, title? }`. `alternates` also covers `languages` (hreflang) and RSS `types` — [Next.js generateMetadata docs](https://nextjs.org/docs/app/api-reference/functions/generate-metadata)
- `robots` field example: `robots: { index: true, follow: true, nocache: false, googleBot: { index: true, follow: true, noimageindex: false, 'max-video-preview': -1, 'max-image-preview': 'large', 'max-snippet': -1 } }`. This emits `<meta name="robots">` plus `<meta name="googlebot">` — [Next.js generateMetadata docs](https://nextjs.org/docs/app/api-reference/functions/generate-metadata)
- `verification: { google, yandex, yahoo, me, other: {...} }` emits `<meta name="google-site-verification" ...>`. Bing's `msvalidate.01` can go through `other` — [Next.js generateMetadata docs](https://nextjs.org/docs/app/api-reference/functions/generate-metadata)
- Merging is shallow. Nested objects like `openGraph` and `robots` defined in a parent segment are **overwritten**, not merged, by the last segment that defines them. Share them with a spread of a common object — [Next.js generateMetadata docs](https://nextjs.org/docs/app/api-reference/functions/generate-metadata)
- `openGraph` and `twitter` image URLs can be relative when `metadataBase` is set. Use absolute URLs for audio and video — [Next.js generateMetadata docs](https://nextjs.org/docs/app/api-reference/functions/generate-metadata)

**Streaming metadata and bots**
- Streaming support for `generateMetadata` arrived in v15.2.0. While streaming, resolved tags are appended to `<body>`. Next.js says it has "verified that metadata is interpreted correctly by bots that execute JavaScript and inspect the full DOM (e.g. Googlebot)" — [Next.js generateMetadata docs](https://nextjs.org/docs/app/api-reference/functions/generate-metadata)
- For HTML-limited bots that can't run JS (e.g. `facebookexternalhit`), Next.js waits for `generateMetadata` and puts the tags in `<head>`. They're detected by User-Agent. Override the list with `htmlLimitedBots` in `next.config`; `htmlLimitedBots: /.*/` disables streaming metadata completely at a TTFB cost — [Next.js generateMetadata docs](https://nextjs.org/docs/app/api-reference/functions/generate-metadata)
- Google added a note in March 2026 about robots meta being processed outside the HTML `<head>` — [Google Search Central updates, 2026-03-24](https://developers.google.com/search/updates)

**With cacheComponents (PPR)**
- With Cache Components on, `generateMetadata` that reads runtime data (`cookies()`, `headers()`, `params`, `searchParams`) or does uncached fetching is deferred to request time. If the rest of the page is also deferred, metadata streams along with it. If the page is otherwise fully prerenderable, Next.js **raises an error**. The fixes are (a) add `'use cache'` inside `generateMetadata`, or (b) add a `<Suspense fallback={null}>` "DynamicMarker" component that calls `await connection()` — [Next.js generateMetadata docs](https://nextjs.org/docs/app/api-reference/functions/generate-metadata)
  ```ts
  export async function generateMetadata() {
    'use cache'
    const { title, description } = await db.query('site-metadata')
    return { title, description }
  }
  ```

**robots.ts**
- `app/robots.ts` returns `MetadataRoute.Robots` with `rules` (single object or an array per user agent), `sitemap` (string or array) and `host`. It's a cached special Route Handler. v16.3.0 added `other` for non-standard directives — [Next.js robots docs](https://nextjs.org/docs/app/api-reference/file-conventions/metadata/robots)
  ```ts
  import type { MetadataRoute } from 'next'
  export default function robots(): MetadataRoute.Robots {
    return { rules: { userAgent: '*', allow: '/', disallow: '/private/' },
             sitemap: 'https://acme.com/sitemap.xml' }
  }
  ```

**sitemap.ts / generateSitemaps**
- `app/sitemap.ts` returns `MetadataRoute.Sitemap`, an array of `{ url, lastModified, changeFrequency, priority, alternates.languages, images, videos }` — [Next.js sitemap docs (updated 2026-11-26)](https://nextjs.org/docs/app/api-reference/file-conventions/metadata/sitemap)
- **Cache Components gotcha:** a sitemap that uses `new Date()` or uncached fetches is generated on every request, with no build warning. To prerender it, make it `async` and add `'use cache'` with `cacheLife('max')`, which reuses for 30 days and then regenerates in the background. Confirm the route table shows `○ /sitemap.xml` and not `ƒ` — [Next.js sitemap docs](https://nextjs.org/docs/app/api-reference/file-conventions/metadata/sitemap)
- For large sites, nest `sitemap.ts` per segment or use `generateSitemaps()` returning `[{id:0},{id:1}...]`. **In v16 `id` is a `Promise<string>`** (`const id = await props.id`). The output lives at `/product/sitemap/[id].xml`. Google's limit is 50,000 URLs per sitemap — [Next.js sitemap docs](https://nextjs.org/docs/app/api-reference/file-conventions/metadata/sitemap)

**opengraph-image / twitter-image**
- `opengraph-image.(jpg|png|gif)` or `.tsx` in any segment, with optional `.alt.txt`. Generated versions use `ImageResponse` from `next/og` and export `alt`, `size` (1200×630) and `contentType`. They are statically optimised at build unless they use request-time APIs or uncached data. **v16: `params` is a Promise.** Page-level `openGraph.images` overrides file-based images; setting `images: []` still overrides. These files can't live inside catch-all segments, so use a Route Handler instead. File size limits are 8 MB (OG) and 5 MB (Twitter); larger files fail the build — [Next.js opengraph-image docs (updated 2026-11-12)](https://nextjs.org/docs/app/api-reference/file-conventions/metadata/opengraph-image)
- Google uses both schema.org image and `og:image` as preferred-image signals (doc added March 2026) — [Google Search Central updates, 2026-03-02](https://developers.google.com/search/updates)

### Inferences
- On a Next 16 + cacheComponents app, marketing and public pages should keep `generateMetadata` cacheable (`'use cache'` + `cacheTag`) so the tags ship in the static shell's `<head>`. That matters for social scrapers and non-Google engines.
- Put a shared `baseOpenGraph` object in `lib/seo.ts` and spread it into each page, so the shallow merge doesn't drop `siteName` or `images`.
- Use `robots: { index: false }` in the layouts of logged-in route groups such as `(app)/layout.tsx`, alongside `Disallow` rules in robots.ts. Don't rely on robots.txt alone: a blocked URL can still be indexed from links, and the `noindex` tag can't be seen if crawling is blocked. That last point is general Google guidance and wasn't re-fetched here.

### Gaps
- I didn't fetch the `icon`/`apple-icon`/`manifest.ts` docs. They work the same way (file conventions under `app/`), but no v16-specific changes were verified.
- I didn't check the exact default `htmlLimitedBots` UA list (it's in the Next.js repo at `html-bots.ts`), or whether Bingbot is on it.

## 2. JSON-LD in Next.js and which Google rich results still exist (Dec 2026)

### Takeaway
Render JSON-LD as a native `<script type="application/ld+json">` in a server component, with `<` escaped. Google has cut rich result types sharply. **FAQ rich results were switched off on 7 May 2026 and their documentation was removed on 15 June 2026.** HowTo rich results have been gone since 2023. Types still worth using for a repair-tracking or parts-supplier site: Organization, BreadcrumbList (desktop-only display), Product (merchant listings / product snippets), LocalBusiness, SoftwareApplication (needs a rating or review), Review snippet, Video, Article, Discussion forum / Q&A where content genuinely fits.

### Cited Findings
- The officially recommended pattern is a native `<script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }} />` in `layout.js`/`page.js`. Next.js warns that `JSON.stringify` alone isn't XSS-safe. Use `schema-dts` for types (`WithContext<Product>`). Use a native `<script>`, not `next/script`, because JSON-LD isn't executable — [Next.js JSON-LD guide (updated 2026-03-02)](https://nextjs.org/docs/app/guides/json-ld)
- Validate with the Rich Results Test and validator.schema.org — [Next.js JSON-LD guide](https://nextjs.org/docs/app/guides/json-ld)
- The current Google search gallery lists: Article, Breadcrumb, Carousel, Course list, Dataset, Discussion forum, Education Q&A, Employer aggregate rating, Event, Image metadata, Job posting, Local business, Math solver, Movie, Organization, Product, Profile page, Q&A, Recipe, Review snippet, Software app, Speakable, Subscription/paywalled content, Vacation rental, Video. FAQ and HowTo are **not** in the list — [Google structured data search gallery](https://developers.google.com/search/docs/appearance/structured-data/search-gallery)
- FAQ: a deprecation notice went up on 8 May 2026, saying "This feature will no longer appear in Google Search starting May 7, 2026". The docs were removed on 15 June 2026 — [Google FAQPage doc / changelog](https://developers.google.com/search/docs/appearance/structured-data/faqpage); [Google Search Central updates](https://developers.google.com/search/updates)
- HowTo rich results were deprecated, and FAQ limited to authoritative government and health sites, in August 2023. **This is older (2023) and superseded for FAQ by the 2026 removal** — [Google Search Central blog, Aug 2023](https://developers.google.com/search/blog/2023/08/howto-faq-changes) (from background knowledge; not re-fetched this session)
- Other retirements: special announcements (Jul 2025); course info, estimated salary, learning video, vehicle listing, ClaimReview and book actions banners (June 2025, docs removed Sept 2025); practice problems (removed Jan 2026). Breadcrumbs are now documented as **desktop-only** (Jan 2025) — [Google Search Central updates](https://developers.google.com/search/updates)
- SoftwareApplication/WebApplication rich results **require** `name`, `offers.price` (0 if free) and one of `aggregateRating` or `review`. `applicationCategory` (e.g. `BusinessApplication`, `UtilitiesApplication`) and `operatingSystem` are recommended. WebApplication is supported as a subtype — [Google Software app structured data](https://developers.google.com/search/docs/appearance/structured-data/software-app)
- Product and merchant listing updates in 2025–2026: `priceType` and `validForMemberTier`, `returnPolicyCountry`, loyalty programs, shipping policy (Nov 2025), `hasAdultConsideration` (May 2026), `category` and sale-price effective dates (Jul 2026). A guideline against fake or undisclosed incentivized reviews was added in Jul 2026 — [Google Search Central updates](https://developers.google.com/search/updates)
- In 2026, aggregator and supplier units began supporting local-business queries (Sep 2026) and appearing in AI Mode and AI Overviews (Dec 2026) — [Google Search Central updates](https://developers.google.com/search/updates)
- Google clarified (15 Jun 2026) that llms.txt files are not needed for Google Search. It published an AI optimization guide in May 2026 and merged its AI features page into it in Dec 2026 — [Google Search Central updates](https://developers.google.com/search/updates)

### Inferences
- Suggested structure: a `WebSite` + `Organization` graph in the root layout (logo, `sameAs`); `BreadcrumbList` on public hierarchical pages; `LocalBusiness` on public supplier/shop pages, but only with real NAP data; `Product`/`Offer` on public part pages with real price and availability; `ItemList` for listing pages. Only add `SoftwareApplication` if genuine ratings or reviews exist. Without them it won't qualify for a rich result, and fabricated ratings break policy.
- FAQPage and HowTo markup may still help machine understanding (schema.org remains valid), but no longer earns Google rich results. Don't sell them as rich-result wins.

### Gaps
- I didn't fetch the LocalBusiness and Product doc pages for current required properties.
- I couldn't confirm whether Bing still shows FAQ-style rich results.

## 3. Vercel specifics (domains, preview noindex, regions, analytics)

### Takeaway
Vercel automatically sends `X-Robots-Tag: noindex` on preview deployments and on unique deployment URLs. Custom domains assigned to a branch (e.g. `staging.example.com`) don't get it. Use one canonical custom domain; Vercel recommends `www` as primary with apex redirecting to it. Pin the function region next to the database, since the default is `iad1` (Washington DC). A far-away region adds DB round-trips to TTFB on dynamic routes.

### Cited Findings
- "Vercel adds an `X-Robots-Tag: noindex` response header to preview deployments, and to production deployments that you open through their unique deployment URL." It is **not** added for previews served from a custom domain assigned to a Git branch; protect those or add the header yourself. Check with `curl -I`. Deployment Protection (Vercel Authentication on by default for new projects) also blocks crawlers from previews — [Vercel Environments docs (updated 2026-12-16)](https://vercel.com/docs/deployments/environments)
- Vercel recommends `www` as the primary domain, with non-`www` redirecting to it, because CNAMEs give its CDN more traffic control. Apex-as-primary is still supported via Anycast A records. Domain redirects are configured in Project Settings → Domains → Edit → "Redirect to". Vercel tries to redirect www/non-www automatically, but recommends adding the redirect explicitly — [Vercel Deploying & Redirecting Domains](https://vercel.com/docs/domains/working-with-domains/deploying-and-redirecting)
- New projects default to function region `iad1`. Change it in Settings → Functions → Function Regions, or in `vercel.json` with `"regions": ["sin1"]`, etc. Vercel's advice: "Choose a region near your database". Hobby plans get a single region, Pro gets 3, Enterprise gets all. Per-function overrides are possible — [Vercel Configuring Regions](https://vercel.com/docs/functions/configuring-functions/region)
- Google's site move guide now covers Change of Address for all subdomain variants (June 2026). Relevant when moving from `*.vercel.app` to a custom domain — [Google Search Central updates](https://developers.google.com/search/updates)

### Inferences
- The project's production `*.vercel.app` alias isn't covered by the auto-noindex statement, which names only previews and unique deployment URLs, so it may stay indexable. Once a custom domain exists, set it as `metadataBase` so canonicals point there. Optionally add a redirect or `X-Robots-Tag` for the `vercel.app` host in middleware or `next.config` `headers()` matched on `host`.
- With cacheComponents/PPR, the static shell comes from Vercel's CDN edge whatever the function region. The region mostly affects dynamic holes, uncached `generateMetadata`, and Route Handlers.

### Gaps
- I didn't fetch Vercel Speed Insights or Web Analytics docs (`@vercel/speed-insights` `<SpeedInsights />` component, real-user CWV), so no current pricing or limits are cited.
- I found no official Vercel statement on whether the production `project.vercel.app` alias gets noindex.

## 4. Core Web Vitals and how Next.js features help

### Takeaway
The "good" thresholds are unchanged: LCP ≤ 2.5 s, INP ≤ 200 ms, CLS ≤ 0.1, measured at the 75th percentile, mobile and desktop separately. INP replaced FID in 2024. I found no 2025–2026 change to these thresholds.

### Cited Findings
- LCP ≤ 2.5 s, INP ≤ 200 ms, CLS ≤ 0.1, assessed at the 75th percentile of page loads and segmented by mobile and desktop. INP became a stable Core Web Vital in 2024, replacing FID. Stable metrics change at most once a year (page last updated 31 Oct 2024) — [web.dev Web Vitals](https://web.dev/articles/vitals)
- Next.js says streaming metadata reduces TTFB and "can help lowering LCP" — [Next.js generateMetadata docs](https://nextjs.org/docs/app/api-reference/functions/generate-metadata)
- Google clarified that it extracts images only from `img` `src` attributes (Apr 2025). Images injected only via CSS or `data-src` won't be indexed — [Google Search Central updates](https://developers.google.com/search/updates)

### Inferences
- Patterns to apply (standard Next.js practice; v16 docs not re-fetched this session):
  - `next/image` with `width`/`height` or `fill` plus `sizes` to avoid CLS. Mark the LCP hero image as priority (Next 16 renamed the `priority` prop to `preload`; check the v16 image docs).
  - `next/font` to self-host fonts with no layout shift.
  - Server Components to cut client JS and help INP.
  - PPR/cacheComponents so the static shell (with metadata) arrives from the CDN quickly.
- Leaflet maps are heavy client-only JS. Load them with `next/dynamic(() => import('./Map'), { ssr: false, loading: () => <div style={{height: 400}} /> })` from a client component, with a fixed-height placeholder to prevent CLS. Mount only near the viewport (IntersectionObserver) or after an interaction. Keep the map out of the LCP element.

### Gaps
- I didn't fetch the "needs improvement" and "poor" boundaries. They're commonly LCP > 4 s poor, INP > 500 ms poor, CLS > 0.25 poor, but web.dev's text didn't state them (they're in images).
- I didn't fetch the v16 `next/image` docs, so the `priority` → `preload` rename is unverified.

## 5. Search Console, Bing Webmaster Tools, IndexNow, sitemaps

### Takeaway
Verify Google Search Console with a DNS TXT record (Domain property, covers all subdomains and protocols) or the `verification.google` metadata field. Verify Bing with `verification.other['msvalidate.01']`, or import from GSC. Submit `/sitemap.xml` in both and reference it in robots.ts. IndexNow reaches Bing, Yandex, Naver, Seznam and Yep, but **Google still doesn't support it** as of 2026.

### Cited Findings
- The Next.js `verification` field emits `google-site-verification`, `yandex-verification` and custom meta names through `other` — [Next.js generateMetadata docs](https://nextjs.org/docs/app/api-reference/functions/generate-metadata)
- IndexNow protocol: host a key file `{key}.txt` at the site root (key is 8–128 chars of letters, digits and dashes). Submit one URL with `GET https://<engine>/indexnow?url=...&key=...`, or in bulk with a JSON `POST` `{ host, key, keyLocation?, urlList }` of up to **10,000 URLs**. Responses: 200 OK, 202 key validation pending, 400, 403 invalid key, 422 URL/host mismatch, 429 too many. Participating engines share submissions with each other — [IndexNow documentation](https://www.indexnow.org/documentation)
- Google doesn't support IndexNow as of 2026. It tested the protocol in 2021 but never adopted it; the participants are Bing, Yandex, Naver, Seznam and Yep. *Third-party sources only; there's no official Google statement* — [Search Engine Roundtable](https://www.seroundtable.com/google-indexnow-32396.html); [Nuxt SEO IndexNow guide (Oct 2026)](https://nuxtseo.com/learn-seo/vue/launch-and-listen/indexnow.md); [Wikipedia: IndexNow](https://en.wikipedia.org/wiki/IndexNow)
- Since June 2025, Google counts AI Mode traffic in Search Console totals. In Dec 2026 it added generative-AI Search Console reporting tips and a page on identifying Google Search traffic via HTTP Referer (Nov 2026) — [Google Search Central updates](https://developers.google.com/search/updates)
- In Nov 2026, Google moved sitemap guidance (including `lastmod`) from old blog posts into its docs and expanded its 404 guidance — [Google Search Central updates](https://developers.google.com/search/updates)

### Inferences
- Implementation: add `public/<key>.txt` for IndexNow, plus a server action or Route Handler that POSTs changed public URLs to `https://api.indexnow.org/indexnow` (or Bing's endpoint) after a public part, shop or guide is created or updated. Use `after()` in Next.js so it doesn't block the response. Google discovery still depends on the sitemap with accurate `lastModified` and on internal links.

### Gaps
- I didn't fetch Bing Webmaster Tools docs (verification methods, GSC import) or Google Search Console verification docs this session.
- The `api.indexnow.org` endpoint name comes from background knowledge; the IndexNow docs page used a placeholder.

## 6. Indexing a logged-in app: public pages, programmatic SEO, spam risks

### Takeaway
Anything behind login can't be indexed. Ranking requires public, server-rendered pages with unique value, such as public part, shop, device-model and repair-guide pages. Google's spam policies explicitly target scaled content abuse, including mass AI-generated pages "without adding value for users", as well as doorway pages and thin affiliate pages. Programmatic pages must each carry real data or utility, and empty or near-duplicate pages should be `noindex`ed.

### Cited Findings
- Scaled content abuse is "many pages are generated for the primary purpose of manipulating search rankings and not helping users". It explicitly includes "using generative AI tools or other similar tools to generate many pages without adding value for users", scraping, and stitching content together — [Google spam policies](https://developers.google.com/search/docs/essentials/spam-policies)
- Doorway abuse covers pages "created to rank for specific, similar search queries", e.g. "substantially similar pages that are closer to search results than a clearly defined, browseable hierarchy" — [Google spam policies](https://developers.google.com/search/docs/essentials/spam-policies)
- Thin affiliation covers product pages copied from the merchant "without any original content or added value". Adding price info, original testing or comparisons counts as a good affiliate — [Google spam policies](https://developers.google.com/search/docs/essentials/spam-policies)
- Site reputation abuse covers third-party content published to borrow a host's ranking signals. As of 2026, in the EEA such pages may be ranked separately from the main domain instead of getting a manual action — [Google spam policies](https://developers.google.com/search/docs/essentials/spam-policies); [Google Search Central updates, 2026-08-28](https://developers.google.com/search/updates)
- Google says its spam policies also apply to manipulating generative AI responses (May 2026). It updated its generative AI content guidance using the Search Quality Rater guidelines (Oct 2026). It added a section on smaller core updates (Dec 2025), a ranking section (Nov 2026), and guidance on blocking indexing of link-shared content (Oct 2026) — [Google Search Central updates](https://developers.google.com/search/updates)
- Google may use spam reports to take manual action (Apr 2026). It added a "back button hijacking" spam policy (Apr 2026) — [Google Search Central updates](https://developers.google.com/search/updates)

### Inferences
- For a repair-tracker app, good public surfaces include: per-device/model repair landing pages with aggregated, anonymised real data (common faults, typical parts, average turnaround); public supplier/shop profiles (LocalBusiness); part pages (Product/Offer); and genuine how-to guides. Gate generation on a minimum data threshold, return `notFound()` or `robots: { index: false }` below it, and only list pages that meet it in the sitemap.
- If repair records ever get shareable links, mark those pages `noindex`, following Google's Oct 2026 guidance on link-shared content.

### Gaps
- I didn't fetch the text of individual 2025–2026 core update announcements (e.g. Google Search Status Dashboard) for specific dates.

## 7. Google's JavaScript rendering and why server HTML matters

### Takeaway
Googlebot crawls, queues for rendering in headless Chromium (WRS), then indexes the **rendered** HTML. Google still recommends SSR or pre-rendering, because rendering can lag and other bots don't run JS. Don't add or remove `noindex` via JS, and keep a single HTML canonical.

### Cited Findings
- Pipeline: crawl (robots.txt is checked first, and blocked JS isn't rendered), then a render queue ("a few seconds or longer"), then WRS headless Chromium, then indexing of the rendered HTML. Links are discovered from `href` attributes. SSR and pre-rendering are "still recommended" because they're faster and "not all bots can run JavaScript" — [Google JavaScript SEO basics](https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics)
- Google may skip rendering when the initial HTML contains `noindex`, so removing it with JS may fail. Dec 2025 clarification: "`noindex` with JavaScript is not well defined and may change" — [Google JavaScript SEO basics](https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics); [Google Search Central updates, 2025-12-15](https://developers.google.com/search/updates)
- Canonical: HTML is preferred. If JS sets one, it must match the HTML, and there must be only one `rel=canonical` (JS canonicalisation best practices added Dec 2025). There's also a note on JS execution for non-200 status codes (Dec 2025) — [Google JavaScript SEO basics](https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics); [Google Search Central updates](https://developers.google.com/search/updates)
- SPA soft-404 risk: redirect to a server URL that returns 404, or add noindex — [Google JavaScript SEO basics](https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics)
- Default file size limits now live in the crawler docs, with Googlebot limits clarified (Feb 2026) — [Google Search Central updates](https://developers.google.com/search/updates)

### Inferences
- In Next.js, use `notFound()` in server components and `generateMetadata` so the real 404 status and `not-found.tsx` are served. Keep public content in Server Components so it's in the initial HTML or PPR shell, not fetched on the client. Use `<Link href>` (real `<a href>`) for internal links.
- Note that streaming metadata can put tags in `<body>`. Google processes them, but caching `generateMetadata` keeps them in `<head>` for all crawlers, including AI crawlers that likely don't run JS.

### Gaps
- I didn't verify Bingbot's current JS rendering capabilities, or which AI crawlers (GPTBot, ClaudeBot, PerplexityBot) execute JS.
