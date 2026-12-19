# Repair Tracker: site code audit for SEO and AI-search readiness

Scope: read-only audit of `D:\repair tracker\repair-tracker\homecare` (Next.js 16.5.3, React 19.3.1, App Router, `cacheComponents: true`, deployed on Vercel). Source citations below are local file paths with line numbers (relative to the `homecare` folder unless stated). Audit date: 2026-12-20. No files were changed. `.env.local` values were not read; only variable names are listed.

## 1. Which routes are public, which are blocked, and what data could be made public?

### Takeaway
Only `/`, `/login`, `/auth/*`, `/api/*` and the 404 page can be reached without signing in. Every content route (parts, components, suppliers/shops, maintenance) is blocked by `proxy.ts` and, a second time, by `getSession()` in the data layer. The database already lets anonymous visitors read the whole approved catalogue, the reference tables and the supplier directory (RLS plus `grant select … to anon`). So public, indexable pages need only app-code changes: no schema or RLS changes.

### Cited Findings
- `proxy.ts` lists the protected prefixes: `/dashboard, /ai, /appliances, /maintenance, /repairs, /expenses, /parts, /suppliers, /requests, /supplier, /admin, /settings` — [proxy.ts L6-7](file:///D:/repair%20tracker/repair-tracker/homecare/proxy.ts)
- A logged-out request to any protected prefix gets a redirect to `/login?next=<path>`. Next.js uses a 307 for `NextResponse.redirect` by default; the code sets no status — [proxy.ts L27-31](file:///D:/repair%20tracker/repair-tracker/homecare/proxy.ts)
- Signed-in users who request `/login` are redirected to `/dashboard` — [proxy.ts L33-37](file:///D:/repair%20tracker/repair-tracker/homecare/proxy.ts)
- The proxy matcher skips `_next/static`, `_next/image`, `favicon.ico`, `api/` and image file extensions. It does **not** skip `.txt`/`.xml`, so future `/robots.txt`, `/sitemap.xml` and `/llms.txt` would pass through the proxy. They would still be served, because they are not in the protected list. Each request would add a Supabase `getClaims()` call — [proxy.ts L23, L42-44](file:///D:/repair%20tracker/repair-tracker/homecare/proxy.ts)
- Code comment: "Everything else (landing, login, auth callbacks, API routes) is public here" — [proxy.ts L4-5](file:///D:/repair%20tracker/repair-tracker/homecare/proxy.ts)
- Second gate: `getSession()` calls `redirect("/login")` when there is no user. `getCatalogue()`, `getComponentById()` and `getSuppliers()` all start with `await getSession()`. Removing a route from `PROTECTED` alone would therefore still redirect. Public pages need a separate anon or cached data path — [lib/data.ts L22-25, L111-112, L133-134, L153-154](file:///D:/repair%20tracker/repair-tracker/homecare/lib/data.ts)
- `supabaseServer()` reads `cookies()` and calls `io()`, so every catalogue query counts as request-time work and cannot be prerendered under Cache Components — [lib/supabase/server.ts](file:///D:/repair%20tracker/repair-tracker/homecare/lib/supabase/server.ts)
- Anon table grants: `appliance_models, component_categories, components, model_components, part_compatibility, maintenance_templates, suppliers, suppliers_view, supplier_listings` — [supabase/migrations/20261220000100_api_grants.sql L10-15](file:///D:/repair%20tracker/repair-tracker/homecare/supabase/migrations/20261220000100_api_grants.sql)
- RLS on `appliance_models`, `components` and `part_compatibility`: select is allowed when `status = 'approved'` (or own submission, or admin). Anon can therefore read every approved row — [initial_schema.sql L464-475](file:///D:/repair%20tracker/repair-tracker/homecare/supabase/migrations/20261220000000_initial_schema.sql)
- RLS on `component_categories`, `model_components` and `maintenance_templates` is `"public read" … using (true)` — [initial_schema.sql L477-486](file:///D:/repair%20tracker/repair-tracker/homecare/supabase/migrations/20261220000000_initial_schema.sql)
- `suppliers` and `supplier_listings` both have `"public read" … using (true)`. `suppliers_view` (with `security_invoker = true`) adds lat/lng — [initial_schema.sql L423-426, L488-500](file:///D:/repair%20tracker/repair-tracker/homecare/supabase/migrations/20261220000000_initial_schema.sql)
- Private tables (homes, rooms, appliances, maintenance_tasks/logs, repairs, attachments, part_requests, ai_*) are limited to home members or their owners and must stay private — [initial_schema.sql L439-459, L505-539](file:///D:/repair%20tracker/repair-tracker/homecare/supabase/migrations/20261220000000_initial_schema.sql)
- Columns available for public pages:
  - `appliance_models`: brand, model_number, category, manual_url
  - `components`: name, manufacturer, part_number, specs jsonb, is_generic
  - `component_categories`: name, spec_schema, verify_checklist, safety_level
  - `part_compatibility`: match_type, evidence_note
  - `maintenance_templates`: category, title, interval_days, instructions
  - `suppliers`: name, types, phone, whatsapp, address, district, location, opening_hours, verified
  - `supplier_listings`: price_lkr, stock_status, updated_at

  — [initial_schema.sql L57-116, L140-146, L209-238](file:///D:/repair%20tracker/repair-tracker/homecare/supabase/migrations/20261220000000_initial_schema.sql)
- Seed data that exists from day one: 14 `component_categories` (for example run_capacitor, start_capacitor, fan_capacitor) and 40 `maintenance_templates` across 15 appliance categories. These are air_conditioner 4, refrigerator 4, washing_machine 4, water_heater 4, ceiling_fan 3, gas_cooker 3, water_filter 3, water_pump 3, generator 2, microwave 2, rice_cooker 2, solar_inverter 2, television 2, blender 1 and iron 1. Each template has an instructions sentence (for example "Clean the air filters", every 30 days) — [supabase/migrations/20261220000300_reference_data.sql L3-103](file:///D:/repair%20tracker/repair-tracker/homecare/supabase/migrations/20261220000300_reference_data.sql)
- Sri Lanka district list and centre coordinates are hard-coded, with Kandy as the default — [lib/categories.ts L25-38](file:///D:/repair%20tracker/repair-tracker/homecare/lib/categories.ts)

### Inferences
- Maintenance guides are the strongest public content right now. 40 seeded templates across 15 appliance types already exist, so pages such as `/guides/air-conditioner` could ship with real text immediately. Parts, models and shops pages would be near-empty until the catalogue is loaded.
- `/parts`, `/parts/components/[id]`, `/suppliers` and `/suppliers/[id]` could become public by doing three things: (a) removing them from `PROTECTED`, or moving public views to new routes such as `/shops/...`; (b) adding a cookie-free anon Supabase client inside `'use cache'` functions so the pages can prerender; (c) treating the personal parts (distance from your home district, "request this part") as an optional signed-in island. The component page uses `getSession()` only to work out the home district for distance sorting (components page L14-16).
- Supplier `phone`, `whatsapp` and `address` are already readable by anon through the Supabase API. Publishing them on HTML pages is a product and privacy choice for shop owners, not a technical barrier.
- The landing page's "Search parts" link (`app/page.tsx` L45) and "Open the supplier portal" link (L102) both point to protected routes. Crawlers following them land on a redirect to `/login`, so the landing page's internal links lead nowhere indexable.

### Gaps
- The live row counts of `components`, `appliance_models` and `suppliers` in the production database could not be checked, because the audit was code-only. The coordinator said the catalogue is not loaded yet.
- The exact HTTP status crawlers see for protected routes (307 vs 308) was not tested against the live site.

## 2. Metadata: titles, descriptions, metadataBase, OG/Twitter, canonical, lang, icons, manifest

### Takeaway
There is a minimal metadata setup: a root title template and description, and `lang="en"`. Everything else is missing: `metadataBase`, Open Graph and Twitter tags, OG images, canonical URLs, robots meta, a web manifest and apple-touch icons. Dynamic pages (component and supplier detail) have no `generateMetadata`, so they would all share the generic title.

### Cited Findings
- Root metadata is `title: { default: "Repair Tracker", template: "%s · Repair Tracker" }` with `description: "Maintain, repair and find parts for everything in your home."`. It has no `metadataBase`, `openGraph`, `twitter`, `alternates`, `robots`, `icons` or `keywords`, and does not mention Sri Lanka — [app/layout.tsx L8-11](file:///D:/repair%20tracker/repair-tracker/homecare/app/layout.tsx)
- `<html lang="en">` is set — [app/layout.tsx L15](file:///D:/repair%20tracker/repair-tracker/homecare/app/layout.tsx)
- The landing page `app/page.tsx` exports no metadata, so it gets the default title "Repair Tracker" and the generic description — [app/page.tsx](file:///D:/repair%20tracker/repair-tracker/homecare/app/page.tsx)
- Static titles exist only on signed-in pages, for example "Find parts", "Shops near me", "Maintenance" and "Supplier portal". `/login` has `title: "Sign in"` — [app/(app)/parts/page.tsx L5](file:///D:/repair%20tracker/repair-tracker/homecare/app/(app)/parts/page.tsx); [app/(app)/suppliers/page.tsx L7](file:///D:/repair%20tracker/repair-tracker/homecare/app/(app)/suppliers/page.tsx); [app/login/page.tsx L8](file:///D:/repair%20tracker/repair-tracker/homecare/app/login/page.tsx)
- A grep across `app/`, `lib/` and `components/` found no `generateMetadata`, `openGraph`, `twitter`, `metadataBase`, `alternates`, `robots`, `viewport` or `manifest`. `app/(app)/parts/components/[id]/page.tsx` and `app/(app)/suppliers/[id]/page.tsx` export no metadata at all — [components page L1-15](file:///D:/repair%20tracker/repair-tracker/homecare/app/(app)/parts/components/%5Bid%5D/page.tsx); [supplier page L1-14](file:///D:/repair%20tracker/repair-tracker/homecare/app/(app)/suppliers/%5Bid%5D/page.tsx)
- Icons: only `app/favicon.ico` exists. There is no `icon.png`, `apple-icon.png`, `opengraph-image.*`, `twitter-image.*` or `manifest.ts`. The `public/` folder is empty (file listing of the project).
- `NEXT_PUBLIC_SITE_URL` exists as an env variable name, but only the cron email route uses it (`app/api/cron/reminders/route.ts` L55). It is not used for `metadataBase` — [app/api/cron/reminders/route.ts L55](file:///D:/repair%20tracker/repair-tracker/homecare/app/api/cron/reminders/route.ts)
- Env variable names in `.env.local`: NEXT_PUBLIC_SUPABASE_URL, NEXT_PUBLIC_SUPABASE_ANON_KEY, SUPABASE_SERVICE_ROLE_KEY, RESEND_API_KEY, ANTHROPIC_API_KEY, CRON_SECRET, NEXT_PUBLIC_SITE_URL, AI_DAILY_BUDGET_USD (names only).
- Next.js docs for the installed version say `metadataBase` "is typically set in root app/layout.js". They also say: "Set metadataBase explicitly when using relative URLs. Without it, social images use a fallback origin and can produce a warning" — [node_modules/next/dist/docs/app/api-reference/functions/generate-metadata.md L398-435](file:///D:/repair%20tracker/repair-tracker/homecare/node_modules/next/dist/docs/app/api-reference/functions/generate-metadata.md)
- Same docs: `opengraph-image` and `twitter-image` file conventions are statically generated at build time by default — [opengraph-image.md L91-102](file:///D:/repair%20tracker/repair-tracker/homecare/node_modules/next/dist/docs/app/api-reference/file-conventions/metadata/opengraph-image.md)
- The `robots` metadata field emits `<meta name="robots">` and supports `googleBot` — [generate-metadata.md L595-643](file:///D:/repair%20tracker/repair-tracker/homecare/node_modules/next/dist/docs/app/api-reference/functions/generate-metadata.md)
- The 404 page's only call to action is "Back to dashboard" (a protected route) — [app/not-found.tsx L10](file:///D:/repair%20tracker/repair-tracker/homecare/app/not-found.tsx)

### Inferences
- Shared links on WhatsApp and Facebook (the main sharing channels in Sri Lanka) currently show no image and only the generic title and description.
- `/login` should get `robots: { index: false }`. It inherits the brand description and could be indexed as a thin page. The `?next=` variants create duplicate URLs, one for each protected path a crawler tries.

### Gaps
- No viewport export was found. Next.js adds a default viewport meta tag, but that was not confirmed in this version's docs.

## 3. robots.txt, sitemap, llms.txt, JSON-LD

### Takeaway
None of these exist. Next.js 16.5 supports all of them natively (`app/robots.ts`, `app/sitemap.ts`, `generateSitemaps`, JSON-LD via `<script type="application/ld+json">`). Its bundled docs describe JSON-LD as helping "search engines and AI".

### Cited Findings
- The project file listing shows no `app/robots.ts`, `app/sitemap.ts`, `public/robots.txt`, `public/sitemap.xml` or `public/llms.txt`. `public/` is empty. A grep for `ld+json|sitemap|llms` in `app/`, `lib/`, `components/` and `public/` returned nothing.
- The installed Next.js ships these docs: `file-conventions/metadata/robots.md`, `sitemap.md`, `manifest.md`, `opengraph-image.md`, `functions/generate-sitemaps.md` and `guides/json-ld.md` — [node_modules/next/dist/docs/app/](file:///D:/repair%20tracker/repair-tracker/homecare/node_modules/next/dist/docs/app/)
- The JSON-LD guide says: "Our current recommendation for JSON-LD is to render structured data as a `<script>` tag in your layout.js or page.js components". To prevent XSS it advises replacing `<` with `\u003c` in `JSON.stringify` output. It describes JSON-LD as a format "used by search engines and AI to help them understand the structure of the page" — [guides/json-ld.md L1-40](file:///D:/repair%20tracker/repair-tracker/homecare/node_modules/next/dist/docs/app/guides/json-ld.md)

### Inferences
- Candidate schema.org types (a recommendation, not something found in the code):
  - Landing page: `Organization` + `WebSite` (and `WebApplication` / `SoftwareApplication`)
  - Maintenance guides: `HowTo` / `Article`
  - Component pages: `Product` with `Offer` (`priceCurrency: LKR`, availability mapped from `stock_status`)
  - Shop pages: `LocalBusiness` / `Store` with `geo`, `address`, `telephone` and `openingHours`
  - Navigation: `BreadcrumbList`
- With nothing to index except `/`, a sitemap today would contain only `/`. It only becomes worthwhile once public catalogue and guide routes exist.

### Gaps
- Whether Google still shows `HowTo` rich results in 2026 was not researched; this was a code-only scope.

## 4. Rendering, headings, images, links, text quantity on the landing page

### Takeaway
The landing page is a Server Component with no request-time APIs. It should prerender to static HTML with all text visible without JavaScript. It has exactly one `<h1>`, a sensible h2/h3 structure and no images, so there are no alt-text problems. The text is thin, though: about 300 words. Its only crawlable internal links go to `/login` and protected routes, and the Privacy and Terms footer links are `href="#"`.

### Cited Findings
- `app/page.tsx` has no `"use client"`, no `cookies()`/`headers()` and no data fetching, so it is static. A grep for `"use client"` lists only `(app)` widgets, `login-form`, `app-shell`, charts, maps and assistant components — [app/page.tsx L1-114](file:///D:/repair%20tracker/repair-tracker/homecare/app/page.tsx)
- Headings:
  - One `<h1>`: "Something broke? Find the right part and a shop that has it." (L37-39)
  - `<h2>` "From maintenance to repair, connected" (L81)
  - Six `<h3>` feature cards (L87)
  - `<h2>` "Own a parts or electronics shop?" (L99)

  — [app/page.tsx](file:///D:/repair%20tracker/repair-tracker/homecare/app/page.tsx)
- Location signal: the only place reference is the badge "Now in Kandy · free during the pilot" (L35) and the currency "LKR" in the example card (L55-57). The page never mentions "Sri Lanka" — [app/page.tsx L35, L55-57](file:///D:/repair%20tracker/repair-tracker/homecare/app/page.tsx)
- The example card uses placeholder shops ("Example shop A/B/C") and the example part "Run capacitor 35 µF 450 VAC · LG T2108VSAM" — [app/page.tsx L51-57](file:///D:/repair%20tracker/repair-tracker/homecare/app/page.tsx)
- Links:
  - Header: `/` (logo), `/login` ×2 (L19-25)
  - Hero: `/login`, `/parts` (L44-45)
  - Shop call to action: `/supplier` (L102)
  - Footer: `<a href="#">Privacy</a><a href="#">Terms</a>` (L109)

  — [app/page.tsx](file:///D:/repair%20tracker/repair-tracker/homecare/app/page.tsx)
- Images: no `<img>`, no `next/image` and no `alt=` anywhere in `app/` or `components/` (grep). Icons are inline SVG with `aria-hidden="true"` — [components/icons.tsx L37-38](file:///D:/repair%20tracker/repair-tracker/homecare/components/icons.tsx)
- The signed-in layout wraps every page in `<Suspense fallback={<PageSkeleton/>}>`, so app pages stream. The page `<h1>` comes from `PageHeader` — [app/(app)/layout.tsx L6-12](file:///D:/repair%20tracker/repair-tracker/homecare/app/(app)/layout.tsx); [components/ui.tsx L52](file:///D:/repair%20tracker/repair-tracker/homecare/components/ui.tsx)
- The login `<h1>` ("Sign in or create an account") is inside a client component rendered under `<Suspense>` — [app/login/page.tsx L19-21](file:///D:/repair%20tracker/repair-tracker/homecare/app/login/page.tsx); [app/login/login-form.tsx L46](file:///D:/repair%20tracker/repair-tracker/homecare/app/login/login-form.tsx)
- Next.js streaming metadata: `generateMetadata` output "can be streamed after sending the initial UI" — [generate-metadata.md L48, L1330-1332](file:///D:/repair%20tracker/repair-tracker/homecare/node_modules/next/dist/docs/app/api-reference/functions/generate-metadata.md)

### Inferences
- There are no Privacy and Terms pages, and the login page tells users they agree to "the Terms and Privacy Policy" (`app/login/page.tsx` L23). For an app collecting emails, that is both a trust (E-E-A-T) gap and a compliance gap.
- AI answer engines need factual, quotable text. Good candidates: an FAQ, how it works, coverage (districts), supported appliance types and compatibility-badge definitions.

### Gaps
- Word count is an estimate from reading the JSX; no rendered-HTML word count was run.
- The production build was not run, so the build output ("○ static" vs "◐ partial") for `/` is inferred, not confirmed.

## 5. Performance signals

### Takeaway
The setup is light: `next/font/google` Geist (self-hosted at build time), no images, Tailwind 4, and Leaflet loaded only on map pages through `next/dynamic`. The landing page carries no Leaflet or chart code.

### Cited Findings
- Fonts: `Geist` and `Geist_Mono` from `next/font/google`, Latin subset. The mono font is loaded on every page, including the landing page — [app/layout.tsx L2-6](file:///D:/repair%20tracker/repair-tracker/homecare/app/layout.tsx)
- Leaflet is lazy-loaded with `dynamic(() => import("./map-view"))` in `components/map-view-lazy.tsx` L6 and with `dynamic(() => import("@/components/location-picker"))` in `app/(app)/supplier/portal.tsx` L12. The Leaflet CSS is imported inside those components (`map-view.tsx` L4, `location-picker.tsx` L4) — [components/map-view-lazy.tsx](file:///D:/repair%20tracker/repair-tracker/homecare/components/map-view-lazy.tsx)
- Dependencies: next 16.5.3, react 19.3.1, leaflet ^1.9.4, react-leaflet ^5, @anthropic-ai/sdk, resend, zod. There is no chart library (`components/charts.tsx` is custom) — [package.json L11-23](file:///D:/repair%20tracker/repair-tracker/homecare/package.json)
- Config flags: `cacheComponents: true`, `partialPrefetching: true`, Turbopack Tailwind loader — [next.config.ts L4-17](file:///D:/repair%20tracker/repair-tracker/homecare/next.config.ts)
- The proxy runs a Supabase `getClaims()` on every matched request, including `/` — [proxy.ts L13-24, L42-44](file:///D:/repair%20tracker/repair-tracker/homecare/proxy.ts)

### Inferences
- Running the proxy's auth call on the public landing page adds latency to time to first byte (TTFB) for crawlers and new visitors. The matcher could exclude `/`, and future public routes plus the robots/sitemap/llms files.
- `Geist_Mono` could be loaded only where it is used, for example part numbers on signed-in pages.

### Gaps
- No Lighthouse or Core Web Vitals measurements were taken, because this was an offline code audit.

## 6. Vercel preview deployments and domain

### Takeaway
Vercel already sends `X-Robots-Tag: noindex` on preview deployments and on unique deployment URLs, so no code is needed for previews. The production `*.vercel.app` alias is indexable, and the project has no custom domain configured in code. `vercel.json` holds only a cron job.

### Cited Findings
- `vercel.json` contains only `{"crons":[{"path":"/api/cron/reminders","schedule":"30 2 * * *"}]}`. There are no headers, redirects or domain settings — [vercel.json](file:///D:/repair%20tracker/repair-tracker/homecare/vercel.json)
- Vercel docs: "Vercel adds an `X-Robots-Tag: noindex` response header to preview deployments, and to production deployments that you open through their unique deployment URL… Vercel doesn't add the header when you serve a preview from a custom domain assigned to a Git branch" — [Vercel Docs: Environments FAQ](https://vercel.com/docs/deployments/environments)
- Vercel docs: new projects use Standard Protection with Vercel Authentication on previews, and "Your production domains stay public" — [Vercel Docs: Environments FAQ](https://vercel.com/docs/deployments/environments)
- The code has no `VERCEL_ENV`-based robots logic (grep found no `robots` or `VERCEL_ENV` references).

### Inferences
- A brand-matching custom domain (for example a `.lk` or `.com`) would strengthen entity recognition and trust. The coordinator says `repairtracker.vercel.app` is taken by another site, so any other `*.vercel.app` name risks confusion with that site. If the site moves to a custom domain, the old `*.vercel.app` alias should 301 to it, and `metadataBase` and canonicals should use the custom domain.

### Gaps
- The actual production hostname and its current deployment-protection setting are not in the code and could not be checked.

## 7. Brand naming consistency

### Takeaway
All user-visible strings say "Repair Tracker". "HomeCare" survives only in non-visible places: code comments, the package name, the Supabase project_id and the README. Two user-facing gaps remain: no favicon or OG artwork in the brand, and no "Sri Lanka" in the metadata.

### Cited Findings
- User-visible brand "Repair Tracker":
  - Root title and template ([app/layout.tsx L9](file:///D:/repair%20tracker/repair-tracker/homecare/app/layout.tsx))
  - Landing header, body and footer ([app/page.tsx L21, L41, L82, L108](file:///D:/repair%20tracker/repair-tracker/homecare/app/page.tsx))
  - Login logo ([app/login/page.tsx L16](file:///D:/repair%20tracker/repair-tracker/homecare/app/login/page.tsx))
  - WhatsApp message text "(via Repair Tracker)" and "I found you on Repair Tracker" ([components page L59](file:///D:/repair%20tracker/repair-tracker/homecare/app/(app)/parts/components/%5Bid%5D/page.tsx); [supplier page L22](file:///D:/repair%20tracker/repair-tracker/homecare/app/(app)/suppliers/%5Bid%5D/page.tsx))
- "HomeCare" leftovers, none user-visible:
  - `app/globals.css` L3 comment
  - `components/domain.tsx` L1 comment
  - `package.json` L2 `"name": "homecare"`
  - `supabase/config.jsonc` L7 `"project_id": "homecare"`
  - `supabase/migrations/20261220000000_initial_schema.sql` L1 comment
  - `README.md` L1-3

  — grep over `.ts/.tsx/.sql/.json/.jsonc/.css` files
- The brand is written as two words, "Repair Tracker", everywhere in the UI.

### Inferences
- The leftovers do not affect search engines. The README could be updated for contributors, but that is optional.
- "Repair Tracker" is a generic phrase that collides with many apps and with the other `repairtracker.vercel.app` site. Consistent `Organization` JSON-LD (name, url, logo, areaServed: Sri Lanka, `sameAs` social profiles) and a distinctive domain would help search engines and AI models tell this entity apart.

### Gaps
- Whether the outgoing reminder emails (Resend) use the new brand name was not checked in detail.

## 8. Opportunities: public, indexable page types from existing data

### Takeaway
The schema already supports a programmatic, public SEO layer: maintenance guides, part categories, components, appliance models, shops by district, and shop detail pages. Anon read access is already granted. Only maintenance guides and category pages have content today (seed data). Pages for components, models and shops should be published, and added to the sitemap, only once each one has real data, to avoid thin or empty indexed pages.

### Cited Findings
- Seeded and ready now:
  - 40 maintenance templates across 15 appliance categories, each with title, interval and instructions
  - 14 component categories with `verify_checklist` and `safety_level`

  — [reference_data.sql L3-103](file:///D:/repair%20tracker/repair-tracker/homecare/supabase/migrations/20261220000300_reference_data.sql)
- Catalogue structures that are anon-readable once rows are approved:
  - `appliance_models`: brand, model_number, category, manual_url
  - `model_components`: which components are in which model
  - `part_compatibility`: substitutes with `match_type` and `evidence_note`

  — [initial_schema.sql L57-116](file:///D:/repair%20tracker/repair-tracker/homecare/supabase/migrations/20261220000000_initial_schema.sql)
- Supplier directory fields (district, types, verified, opening_hours, location) and listings (price_lkr, stock_status, updated_at) — [initial_schema.sql L209-238](file:///D:/repair%20tracker/repair-tracker/homecare/supabase/migrations/20261220000000_initial_schema.sql)
- 25 Sri Lanka districts with centre coordinates are available for district pages — [lib/categories.ts L25-38](file:///D:/repair%20tracker/repair-tracker/homecare/lib/categories.ts)
- The existing private component page already renders a substitutes list with compatibility badges, a "check before buying" checklist and a list of nearby shops. Those can be reused for a public version — [components page L20-60](file:///D:/repair%20tracker/repair-tracker/homecare/app/(app)/parts/components/%5Bid%5D/page.tsx)

### Inferences
Proposed public URL patterns. These are recommendations, not existing code.

1. `/guides/[appliance]`, for example `/guides/air-conditioner`: maintenance schedule and steps from `maintenance_templates`. Content exists today (15 pages). Uses `HowTo`/`Article` JSON-LD.
2. `/parts/[category]`, for example `/parts/run-capacitor`: what the part is, the `verify_checklist`, the safety level, and components in that category. Content exists today (14 pages, using category text alone).
3. `/parts/[category]/[component-slug]`: public component page with specs, substitutes (`match_type`) and shops stocking it. Uses `Product` + `Offer` (LKR) JSON-LD. Needs catalogue data. Use slugs rather than the current UUID URLs (`/parts/components/[id]`).
4. `/appliances/[brand]/[model]`, for example `/appliances/lg/t2108vsam`: model page listing its components and manual link. Targets searches like "LG T2108VSAM capacitor". Needs data.
5. `/shops/[district]`, for example `/shops/kandy`: shop directory per district. Uses `ItemList` of `LocalBusiness`. Publish only districts that have at least one verified shop.
6. `/shops/[district]/[shop-slug]`: shop detail page with `LocalBusiness`, geo, opening hours and listed parts. Needs shop consent and data.
7. Static trust pages: `/about`, `/privacy`, `/terms`, `/for-shops`, `/faq`, plus `llms.txt` summarising the service, coverage and page index.
8. Implementation notes:
   - Public data should use a cookie-free anon Supabase client inside `'use cache'` functions with `cacheLife`/`cacheTag`, so pages can prerender under `cacheComponents`.
   - Public routes must be kept out of `PROTECTED` in `proxy.ts` and out of the `getSession()` dependency chain.
   - `sitemap.ts` (with `generateSitemaps` if large) should list only approved, non-empty entities.

### Gaps
- Search volume and keyword demand in Sri Lanka for these queries (for example "washing machine capacitor Kandy") were not researched; that is outside this code-audit scope.
- No slug columns exist in the schema (all IDs are UUIDs). Slug generation would need a migration or derivation at render time. This is noted from the schema; no slug field was found in `initial_schema.sql`.
