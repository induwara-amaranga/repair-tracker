# iFixit teardown for household appliances, and where a new worldwide English site can compete

Research date: 23 December 2026. Scope was changed mid-task from Sri Lanka to worldwide English. The folder name is a leftover.

**How to read the evidence**
- "Observed" means read directly from iFixit's served HTML, its public XML sitemaps or its robots.txt on 23 December 2026. No access was refused, and paths disallowed in robots.txt were not requested.
- Topic counts are keyword matches on URL slugs in the sitemaps. They undercount pages whose URL gives only a model number, and noindexed pages do not appear in sitemaps at all. Treat them as order-of-magnitude figures.
- "Search sample" means a US-only web search tool that is **not Google**. It shows which sites compete, not Google positions. No live Google results page or rank tracker was available.

## What page types does iFixit use for appliances, and how are they built?

### Takeaway
iFixit runs five linked page types per appliance: device hub, problem page, step guide, Q&A thread and part page. The ones that match "X not doing Y" searches are the `/Troubleshooting/` pages: symptom as H1, checks first, then numbered causes, then sibling problems. Those pages carry only BreadcrumbList structured data; richer types (HowTo, QAPage) sit on the guide and Answers pages.

### Cited Findings

**Page types and URL/title patterns (observed)**

| Type | URL pattern | Title pattern | Example |
|---|---|---|---|
| Device hub | `/Device/Washing_Machine` | "Washing Machine Repair Help: Learn How to Fix It Yourself." | [hub](https://www.ifixit.com/Device/Washing_Machine) |
| Problem index | `/Troubleshooting/Water_Heater` | "Water Heater Troubleshooting: Fix Common Problems - iFixit" | [index](https://www.ifixit.com/Troubleshooting/Water_Heater) |
| Problem page | `/Troubleshooting/{Device}/{Problem}/{id}` | "Washing Machine Not Draining - iFixit Troubleshooting" | [page](https://www.ifixit.com/Troubleshooting/Washing_Machine/Not+Draining/523227) |
| Brand problem page | `/Troubleshooting/{Brand_Device}/{Problem}/{id}` | "LG Front Load Washing Machine Not Draining - iFixit Troubleshooting" | [page](https://www.ifixit.com/Troubleshooting/LG_Front_Load_Washing_Machine/LG+Front+Loader+Washing+Machine+Not+Draining/513104) |
| Error-code page | same | "GE Oven F3 Code - iFixit Troubleshooting" | [page](https://www.ifixit.com/Troubleshooting/GE_Stove/GE+Oven+F3+Code/560094) |
| Repair guide | `/Guide/{Title}/{id}` | "... - iFixit Repair Guide" | [guide](https://www.ifixit.com/Guide/How+to+Troubleshoot+Drainage+Issues+in+a+Washing+Machine/218133) |
| Answers thread | `/Answers/View/{id}/{question}` | "SOLVED: Washer will not drain - Washing Machine - iFixit" | [thread](https://www.ifixit.com/Answers/View/770233/Washer+will+not+drain) |
| Parts | `/Parts/{Device}`, `/products/{part}` | not checked | [sitemap index](https://www.ifixit.com/sitemap/sitemap.xml) |

- The old `/Wiki/Washing_Machine_Not_Draining` address now 301-redirects to the `/Troubleshooting/` address — [old URL](https://www.ifixit.com/Wiki/Washing_Machine_Not_Draining)

**Exact section order of real problem pages (observed)**

| Page | Order | Causes | Article words* | On-page "last updated" |
|---|---|---|---|---|
| [Washing Machine Not Draining](https://www.ifixit.com/Troubleshooting/Washing_Machine/Not+Draining/523227) | First Steps → Causes → Failed Pump → Clogged Hoses → Water Level Sensing System (Pressure Hose, Pressure Sensor) → Wiring Harness → Timer → Main Control Board → Related Problems | 6 | ~2,700 | 26 Mar 2025 |
| [Refrigerator Not Cooling](https://www.ifixit.com/Troubleshooting/Refrigerator/Not+Cooling/505025) | Introduction → First Steps (Regular Maintenance) → 16 causes, from No Power, room temperature, loading and thermostat through to compressor, refrigerant leak and control board → Additional Resources → Related Problems | 16 | ~1,900 | 11 Oct 2026 |
| [Fridge Not Cooling But Freezer Works](https://www.ifixit.com/Troubleshooting/Refrigerator/Fridge+Not+Cooling+But+Freezer+Works/506845) | The Basics (Regular Maintenance, Caution) → 15 causes → Additional Resources → Related Problems | 15 | ~2,300 | 11 Oct 2026 |
| [LG Front Load Not Draining](https://www.ifixit.com/Troubleshooting/LG_Front_Load_Washing_Machine/LG+Front+Loader+Washing+Machine+Not+Draining/513104) | Same as the generic page, without Timer | 5 | ~1,900 | 8 Aug 2023 |
| [GE Oven F3 Code](https://www.ifixit.com/Troubleshooting/GE_Stove/GE+Oven+F3+Code/560094) | Introduction → The Basics (Disconnect Power, Evaluate the Error) → 3 causes → More About Oven Temperature Sensors → Related Problems | 3 | ~1,100 | 22 May 2024 |

*Counted from the "Last updated on" line to the last "Related Problems" heading, so it includes embedded guide cards and a repeated contents list. Real prose is somewhat shorter.

- **Description tags are conversational, not keyword lists:** "Your washing machine is full of water but at the wrong time. Let's get you emptied out and going again." — [page source](https://www.ifixit.com/Troubleshooting/Washing_Machine/Not+Draining/523227)
- **Structured data differs by page type:**
  - Problem pages: BreadcrumbList JSON-LD only, on all five read — [fridge](https://www.ifixit.com/Troubleshooting/Refrigerator/Not+Cooling/505025)
  - Repair guide: microdata for HowTo, HowToStep, HowToDirection, HowToTool, ImageObject and Person — [guide](https://www.ifixit.com/Guide/How+to+Troubleshoot+Drainage+Issues+in+a+Washing+Machine/218133)
  - Answers thread: microdata for QAPage, Question, Answer, Comment and Person — [thread](https://www.ifixit.com/Answers/View/770233/Washer+will+not+drain)
  - Device hub: microdata for CollectionPage, BreadcrumbList, Question and Person — [hub](https://www.ifixit.com/Device/Washing_Machine)
- **Authorship:** a named contributor plus a count ("Bill Gilbert and 1 contributor", "nicO and 4 contributors") — [washer](https://www.ifixit.com/Troubleshooting/Washing_Machine/Not+Draining/523227), [fridge](https://www.ifixit.com/Troubleshooting/Refrigerator/Not+Cooling/505025)
- **Internal links:** the generic fridge page links to about 24 other troubleshooting URLs and 4 guides. The washer page links to about 9 troubleshooting URLs and 9 guide URLs, shown as cards with time and difficulty — [fridge](https://www.ifixit.com/Troubleshooting/Refrigerator/Not+Cooling/505025), [washer](https://www.ifixit.com/Troubleshooting/Washing_Machine/Not+Draining/523227)
- **Device hub order (washing machine):** 66 categories → Guides (16 replacement, 2 disassembly, 22 techniques) → Troubleshooting (8 problems) → Popular Forum Questions → Parts → Tools → Models (about 8,600 model numbers) — [hub](https://www.ifixit.com/Device/Washing_Machine)
- **Guide format:** tools list, introduction, 17 titled steps, comments under each step, author, "last updated", and view counts. This one had 1,420 views all time and 316 in 30 days — [guide](https://www.ifixit.com/Guide/How+to+Troubleshoot+Drainage+Issues+in+a+Washing+Machine/218133)
- **Safety notes are uneven.** The fridge page has a "Caution" paragraph telling readers to unplug or switch off the breaker — [fridge](https://www.ifixit.com/Troubleshooting/Refrigerator/Fridge+Not+Cooling+But+Freezer+Works/506845). The generic washer page tells readers to open the cabinet and take off a hose, but its served text contains no instruction to unplug or switch off power — [washer](https://www.ifixit.com/Troubleshooting/Washing_Machine/Not+Draining/523227)
- **iFixit noindexes its own empty pages.** Haier, Panasonic, Midea and Samsung air-conditioner hubs returned `noindex` with 0 guides — [Haier AC](https://www.ifixit.com/Device/Haier_Air_Conditioning), [Panasonic AC](https://www.ifixit.com/Device/Panasonic_Air_Conditioning), [Midea AC](https://www.ifixit.com/Device/Midea_Air_Conditioner), [Samsung AC](https://www.ifixit.com/Device/Samsung_Air_Conditioner)

### Inferences
- **Copyable by a small site (the pattern, not the words):** symptom-as-H1, cheap checks before parts, numbered causes, a generic page plus brand/code pages, dense sibling links, named author, real update date, noindex on empty pages.
- **Not copyable soon:** thousands of model numbers per hub, 184,000 forum threads, a parts catalogue, and two decades of links.
- **Easy to beat on quality:** a consistent safety box, stop-and-call-a-technician points, cause likelihood and cost, and 230 V/50 Hz wording.
- Schema should not be sold as the lever: the iFixit page type that targets fault searches carries only breadcrumbs.

### Gaps
- Structured data on `/products/` pages was not checked.
- Only 5 of about 165 major-appliance problem pages were read in full structure.

## What evidence exists of iFixit's traffic, authority, size and age, and how much is appliances?

### Takeaway
iFixit is a 2003 site with roughly 16.5M monthly visits, about 4.2M of them organic, and about 70,000 referring domains (Semrush estimates). Appliances are a small part of its guides and forum but a large part of its parts catalogue. No source gave an appliance share of traffic.

### Cited Findings
- November 2026, Semrush: 16.53M visits, 4.23M organic search visits, Authority Score 72, 2.69M backlinks, 69.7K referring domains. The US is 47.86% of traffic, the UK 4.23%, Germany 4.18%, India 2.79% — [Semrush](https://www.semrush.com/website/ifixit.com/overview/)
- Semrush's listed top US keywords are mostly electronics or generic: phone repair, computer repair, graphics card repair, battery replacement, "ifixit soldering iron" — [Semrush](https://www.semrush.com/website/ifixit.com/overview/)
- An undated aggregator listing also puts iFixit first for "washing machine repair" (40,500 volume). That page contradicts itself on several other figures, so treat this as weak — [Techlist](https://techlist.ai/ifixit.com)
- Similarweb, November 2026: global rank #6,207; the closest sites are electronics repair, Q&A and electronics parts sellers — [Similarweb](https://www.similarweb.com/website/ifixit.com/competitors)
- Founded 2003; claims 117,000+ repair manuals, 65,230+ devices, 230,000+ solutions — [iFixit media page](https://www.ifixit.com/Info/Media)
- **English sitemap sizes (observed):** 56,637 guides, 45,632 device/wiki pages (37,834 of them device pages), 184,144 Answers threads, 17,183 parts category pages, 1,775 individual problem pages plus 641 problem indexes — [sitemap index](https://www.ifixit.com/sitemap/sitemap.xml)

**Share by topic (observed, URL keyword matches; [sitemap index](https://www.ifixit.com/sitemap/sitemap.xml))**

| Topic | Problem pages (1,775) | Guides (56,637) | Answers (184,144) | Parts pages (17,183) |
|---|---|---|---|---|
| Washer, fridge, dishwasher, dryer, oven, microwave combined | ~198 (11%) | ~1,126 (2%) | ~4,188 (2.3%) | ~4,042 (24%) |
| Phones | 130 (7%) | 5,321 (9%) | 21,976 (12%) | 1,487 (9%) |
| Computers and tablets | 389 (22%) | 8,641 (15%) | 18,980 (10%) | 5,382 (31%) |
| Consoles | 97 (5%) | 1,232 (2%) | 3,702 (2%) | 334 (2%) |

- **Freshness:** of 165 problem pages under major-appliance devices, sitemap dates show 61 last modified in 2023, 86 in 2024, 8 in 2025 and 10 in 2026 — [troubleshooting sitemap](https://www.ifixit.com/sitemap/troubleshooting.xml)

### Inferences
- Appliance problem pages look like a focused 2023–2024 content push that supports a growing appliance parts business. About 89% have not been modified since 2024.
- iFixit's appliance strength is authority plus about 200 well-structured pages, not endless depth. Depth is concentrated in US-market fridges, washers, dryers and dishwashers.

### Gaps
- No Ahrefs Domain Rating was found. No tool split organic traffic by appliances versus phones without a paid account.
- Semrush figures are modelled estimates, not iFixit's own analytics.

## Who else is on page one for appliance fault searches?

### Takeaway
Broad fault searches are held by iFixit, manufacturers and large US home-services or media brands. AC, pump, RO and error-code searches are more mixed, with specialist sites and some very small sites appearing.

### Cited Findings (search sample, not Google positions)

| Query | iFixit seen? | Others seen |
|---|---|---|
| washing machine not draining | Yes, first | Samsung, Bosch, [Bob Vila](https://www.bobvila.com/articles/washer-not-draining.md), [Taskrabbit](https://www.taskrabbit.com/blog/washing-machine-not-draining/), [Asurion](https://www.asurion.com/connect/tech-tips/washing-machine-not-draining/), Thumbtack |
| fridge not cooling but freezer works | Yes, many URLs | [Thumbtack](https://www.thumbtack.com/guide/content/freezer-working-but-not-fridge-495374091764195344), [Angi](https://angi.com/articles/refrigerator-not-cooling-freezer-cold.htm), [Sears Home Services](https://searshomeservices.com/blog/why-the-fridge-is-not-cold-but-the-freezer-is), Bob Vila |
| AC water leaking indoor unit | **No** | [Samsung](https://www.samsung.com/ae/support/home-appliances/how-to-fix-water-leakage-in-your-samsung-ac-indoor-unit/), [LG](https://www.lg.com/ca_en/support/product-support/troubleshoot/help-library/cs-CT52006110-1433991512898/), [Carrier](https://carrier.com/residential/en/us/products/ductless-mini-splits/mini-split-leaking-water), [TCL](https://www.tcl.com/uk/en/blog/tips/ac-leaking-water-causes-and-fix), Midea, Best Buy Canada |
| mini split blowing warm air, blinking light | **No** | [Filterbuy](https://filterbuy.com/resources/mini-splits/mini-split-blinking-light/), Lennox, Carrier, [Trane](https://www.trane.com/residential/en/resources/troubleshooting/ductless-systems/mini-split-not-cooling/), JustAnswer, MRCOOL |
| split AC E6 error code | **No** | Xiaomi, Bosch, [MRCOOL](https://support.mrcool.com/hc/en-us/articles/39803744782868-Mini-Split-Systems-Error-Codes), Gree PDF, Scribd, plus tiny sites such as [onlyerrorcodes.pages.dev](https://onlyerrorcodes.pages.dev/hvac/gree/split-ac/e6/) |
| ceiling fan humming but not spinning | Forum threads only | [HomeServe](https://www.homeserve.com/blog/how-to/ceiling-fan-hums-but-wont-spin), Hunker, Angi, and tiny sites such as [asksparky.vercel.app](https://asksparky.vercel.app/problems/ceiling-fans/ceiling-fan-hums-but-wont-spin) |
| water pump running, no water | **No** | [InspectAPedia](https://inspectapedia.com/water/Water-Pump-Repair-FAQs.php) (most results), Angi, RV forums |
| RO purifier not filling tank | **No** | [ESP Water Products](https://www.espwaterproducts.com/reverse-osmosis-tank-not-filling), Brita, Frizzlife, Hunker, manual sites |
| Haier top-load E2 | LG page only | [Haier regional support](https://www.haier.com/in/service-support/self-service/20240828_249143.shtml), Coolblue, Whirlpool, [mypros.plus](https://mypros.plus/error-codes/haier/washer/e2) |
| repair or replace a 10-year-old fridge | Yes | [Consumer Reports](https://www.consumerreports.org/appliances/refrigerators/should-you-repair-or-replace-your-broken-refrigerator-a3570195924), Bob Vila, Angi, [a calculator page](https://removeandreplace.com/repair-vs-replace-calculator/) |
| appliance maintenance schedule | **No** | Maytag, Whirlpool, Thumbtack, Best Buy, AARP, Which? |

- **Small code sites can be wrong.** Haier's own page says E2 means the top lid is not closed — [Haier India](https://www.haier.com/in/service-support/self-service/20240828_249143.shtml). A third-party page names an unbalanced load as an E2 trigger — [mypros.plus](https://mypros.plus/error-codes/haier/washer/e2)
- **Codes differ by brand.** Gree has its own E6 guide, commonly read as an indoor/outdoor communication fault — [Gree PDF](https://www.greecomfort.com/assets/documents/resource-materials/tech-tips/e6-error-code-troubleshooting-guide.pdf). Bosch lists E6 as a coil temperature sensor fault — [Bosch](https://www.bosch-thermotechnology.com/global/en/commercial-industrial/service/after-sales-services/air-conditioning-and-ventilation/error-codes/)

### Inferences
- Free-hosted sites appearing for code and fan queries suggests weak competition there. It does not prove they rank in Google.
- Code pages checked against the maker's own manual, with the source linked, are a real quality gap. Mass-generated code pages are not a safe route.

### Gaps
- Positions, AI Overviews and country differences on Google were not observable. Check each target query by hand before writing.

## Which appliance topics does iFixit cover thinly or not at all?

### Takeaway
Air conditioning, water heaters, ceiling fans, home water pumps, RO filters, microwaves and voltage protection are iFixit's clear gaps: together they have one individual problem page in its sitemap. It is strong on US-market fridges, washers, dryers and dishwashers.

### Cited Findings (observed; counts from [sitemaps](https://www.ifixit.com/sitemap/sitemap.xml) unless linked)

| Topic | Problem pages | Guides matching | What exists |
|---|---|---|---|
| Refrigerator/freezer | 69 | 279 | Strong: generic, brand and ice-maker pages |
| Washing machine | 60 | 381 | Strong, incl. LG, Samsung, GE, Whirlpool, Kenmore |
| Air conditioner | **0** | 35 (some are car AC) | One [hub](https://www.ifixit.com/Device/Air_Conditioning) with 11 short fault sections, including a drain-line leak. The [mini-split hub](https://www.ifixit.com/Device/Mini_Split_Air_Conditioners) has about 390 words in total |
| Microwave | **0** | 57 | Large [hub](https://www.ifixit.com/Device/Microwave) with 70 categories and parts, no symptom pages |
| Water heater | 1 | 13 (several are coffee machines) | Decent [hub](https://www.ifixit.com/Device/Water_Heater) with theory, safety and maintenance; the [index](https://www.ifixit.com/Troubleshooting/Water_Heater) mostly shows forum threads |
| Ceiling fan | **0** | 9 | [Hub](https://www.ifixit.com/Device/Ceiling_fan) of about 640 words, plus threads |
| Home water pump | **0** | mostly car and coffee-machine pumps | [Hub](https://www.ifixit.com/Device/Water_Pump) listing hand pumps, pond pumps and a few brands |
| RO filter | **0** | 1 clear RO guide; the rest are mainly fridge or coffee filters | [Hub](https://www.ifixit.com/Device/Reverse_Osmosis_Filter) of about 290 words |
| Voltage regulator/stabiliser | **0** | none seen for household stabilisers | [`/Device/Voltage_Regulator`](https://www.ifixit.com/Device/Voltage_Regulator) returns 404 |
| Rice cooker | **0** | 15 | Guides only |

- **Error codes:** existing pages centre on GE ovens, Whirlpool, LG and Samsung washers, and Bosch dishwashers. No air-conditioner code page exists — [troubleshooting sitemap](https://www.ifixit.com/sitemap/troubleshooting.xml)
- **Brands absent from sitemap device pages for major appliances:** Singer, Gree, TCL, Vestel, Arçelik, Godrej, Voltas, IFB, Havells, Crompton, Kent, Racold, Ariston, Abans. Pages may exist unlisted, or be named differently — [sitemap index](https://www.ifixit.com/sitemap/sitemap.xml)
- **Brands present but thin:** [Haier washing machine](https://www.ifixit.com/Device/Haier_Washing_Machine) links 1 guide and 2 threads; [Panasonic refrigerator](https://www.ifixit.com/Device/Panasonic_Refrigerator) links 0 guides and 3 threads; the generic [LG washer hub](https://www.ifixit.com/Device/LG_washing_machine) links 7 guides
- **Climate and power assumptions are US-centred:** the fridge page calls about 70°F (21°C) ideal and says 90°F reduces cooling; it also converts 90°F to 31°C, when it is 32°C — [page](https://www.ifixit.com/Troubleshooting/Refrigerator/Fridge+Not+Cooling+But+Freezer+Works/506845). There are "Tripping GFCI" pages, a US term — [page](https://www.ifixit.com/Troubleshooting/Refrigerator/Tripping+GFCI/505029)

### Inferences
- The best worldwide gap is **split/mini-split AC**: large appliance class, zero iFixit problem pages. The rivals are manufacturers, whose pages cover only their own brand.
- Next: ceiling fans, home pumps, RO purifiers, water heaters, and hot-climate/unstable-voltage use (fridges in 30°C+ rooms, inverter boards and surges, 230 V markets).
- Microwaves are a gap, but a poor one for a small site: high-voltage risk makes detailed DIY pages hard to justify. Stick to safe external checks and "stop here" advice.

### Gaps
- No search-volume data was available, so gap size is judged by coverage, not demand.
- iFixit can fill these gaps quickly; sitemap dates show 123, 140 and 160 problem pages added or changed in January, May and June 2026, across all device types ([sitemap dates](https://www.ifixit.com/sitemap/troubleshooting.xml)).

## What licence does iFixit content use, and what does it forbid?

### Takeaway
Content is CC BY-NC-SA 3.0: credit, same licence, and no commercial use. A site that makes or plans to make money should copy nothing, and should write its own pages from manufacturer manuals and its own testing.

### Cited Findings
- "All iFixit content is licensed under the Creative Commons BY-NC-SA 3.0 license", with attribution, share-alike and "You may not use the material for commercial purposes" — [Licensing](https://www.ifixit.com/Info/Licensing)
- Training a machine-learning or AI model on their data violates the terms; commercial licences come from legal@ifixit.com — [Licensing](https://www.ifixit.com/Info/Licensing)
- Terms last updated 6 November 2026. Under the API section, commercial use means using the API or content "to make money or run a business, including a paid app, repair shop software, an ad-supported site" — [Terms](https://www.ifixit.com/Info/Terms_of_Use)
- A **paid API plan** allows display, reformatting and translation of content in commercial apps, with credit, source links without nofollow, and safety warnings kept. Responses may be cached for up to 24 hours. A free key may be used to build and test only — [Terms](https://www.ifixit.com/Info/Terms_of_Use)
- Content may be fed to an AI system to answer a specific user request under those API rules, but not stored permanently or used to train — [Terms](https://www.ifixit.com/Info/Terms_of_Use)
- robots.txt signals `search=yes, ai-input=yes, ai-train=no` for general crawlers — [robots.txt](https://www.ifixit.com/robots.txt)

### Inferences
- A free site with a paid-plan waitlist is close enough to "run a business" that non-commercial reuse is unsafe. This is a reading of the terms, not legal advice.
- Facts and repair logic are not owned by iFixit, but its wording, photos and step sequences should not be paraphrased page by page.
- Linking to iFixit guides as the next step is allowed and useful to readers.

### Gaps
- API prices were not checked.

## How long do new domains take to reach Google's top 10, and for what queries?

### Takeaway
Most pages never get there. The best public study found 1.74% of new pages reached the top 10 within a year, or 6.11% among non-empty English pages. The realistic route is low-competition, specific queries.

### Cited Findings
- 1.74% of 1M random new URLs reached the top 10 within a year (5.7% in 2017). In a cleaner sample of 2M non-empty English pages it was 6.11%, which the author calls the fairer number — [Ahrefs, May 2025](https://ahrefs.com/blog/how-long-does-it-take-to-rank/)
- Of the pages that made it, 40.82% did so within a month. After about six months the odds are low without updates — [Ahrefs](https://ahrefs.com/blog/how-long-does-it-take-to-rank/)
- 72.9% of top-10 pages are over three years old, and the average #1 page is five years old — [Ahrefs](https://ahrefs.com/blog/how-long-does-it-take-to-rank/)
- 96.55% of pages get no Google traffic. Of about 20 million indexed pages with no referring domains, only 2,997 got over 1,000 monthly search visits. Unlinked pages that do get traffic mostly target low-competition topics — [Ahrefs, December 2023](https://ahrefs.com/blog/search-traffic-study/)
- Google: changes may take "a few hours" or "several months", and it finds the vast majority of new pages through links — [Google SEO Starter Guide](https://developers.google.com/search/docs/fundamentals/seo-starter-guide)
- Google says safety topics (YMYL) need highly accurate content, that trust matters most, and that E-E-A-T "itself isn't a specific ranking factor". It asks for clear authorship and disclosure of automation, and warns against changing dates without real changes — [Google helpful content guidance](https://developers.google.com/search/docs/fundamentals/creating-helpful-content)

### Inferences
- The Ahrefs samples are **pages on all sites**, including established ones. Odds for a brand-new domain with no links are probably worse than 6%.
- Appliance repair touches safety, so named, checkable expertise matters more than page count.

### Gaps
- No credible study was found that isolates brand-new domains, or gives the share of top-10 results held by low-authority sites. Published anecdotes were not used.

## Where could a new, zero-authority English site rank worldwide, and where is page one unrealistic?

### Takeaway
Page one beside iFixit for broad fault searches is not a realistic first-year goal. Specific AC, fan, pump, RO, voltage and verified error-code queries are plausible, and so are tool queries tied to things the product actually does.

### Cited Findings
- Authority gap: about 69.7K referring domains and Authority Score 72 for iFixit — [Semrush](https://www.semrush.com/website/ifixit.com/overview/)
- iFixit has no individual problem page for AC, ceiling fan, home pump, RO or microwave — [troubleshooting sitemap](https://www.ifixit.com/sitemap/troubleshooting.xml)

### Inferences

| Tier | Query type | Judgement for year one |
|---|---|---|
| **Unrealistic** | "washing machine not draining", "refrigerator not cooling", "fridge not cooling but freezer works", "dryer not heating", "dishwasher not draining", "washing machine repair", "appliance repair" | No. iFixit, manufacturers and national brands hold these |
| **Unrealistic** | Brand + fault for LG, Samsung, Whirlpool, GE, Bosch laundry and fridges | No. iFixit and the maker both have dedicated pages |
| **Hard** | "AC leaking water inside", "mini split not cooling", "repair or replace fridge", "appliance maintenance schedule" | iFixit is weak or absent, but the rivals are large brands. Possible later, with links |
| **Plausible** | Longer AC questions (drips only in dry mode, ice on the pipe after a filter clean, blink patterns by model); ceiling-fan capacitor and speed faults; pump loses prime or short-cycles; RO tank and booster-pump faults; fridge in a hot room; stabiliser sizing | Best starting set. Win by being more specific and better sourced |
| **Plausible, accuracy-critical** | Error codes for brands iFixit skips (Gree, Haier, TCL, Midea, Hisense, Panasonic), each checked against the maker's manual | Yes, in small verified batches |
| **Most winnable** | The site's own name; narrow tool queries such as a repair-or-replace calculator, a maintenance schedule generator by appliance, or a stabiliser size calculator | Low volume, but matches the product and can earn links |

- Suggested first cluster: one split-AC hub plus 10–15 genuinely tested problem pages, before touching fridges or washers. One topic done fully beats one page per appliance.
- "First page along with iFixit" is achievable only as a claim about chosen long-tail queries. It should not be promised for head terms.

### Gaps
- These tiers are judgement from coverage and a non-Google sample. Confirm with keyword-difficulty data and hand-checked results in the target countries.

## What does a small free AI repair tool plus maintenance tracker offer that iFixit doesn't?

### Takeaway
AI diagnosis alone is not a difference: iFixit's FixBot does text and photo diagnosis free, with an account. The difference is the joined-up workflow after diagnosis, with scheduled maintenance, a repair history and cost log, and starting without sign-in.

### Cited Findings
- FixBot Free **requires an iFixit account** and allows 14 messages a day (up to 7 per 30 minutes) and 10 photos a day, with no voice or PDF upload (limits as of July 2026) — [FixBot plans](https://www.ifixit.com/Info/FixBot_Pro)
- The paid Enthusiast plan is $8.99 a month or $79.99 a year — [FixBot page](https://www.ifixit.com/go/fixbot)
- FixBot claims 72,000+ supported products, and its page mentions no maintenance reminders — [FixBot page](https://www.ifixit.com/go/fixbot)
- iFixit's app is free, mostly works without signing in, and has a "Workbench" of saved devices with matching parts and guides. The store listing mentions no maintenance reminders and no repair or expense history — [App Store](https://apps.apple.com/app/ifixit/id6755199743)
- iFixit does publish maintenance articles, such as Refrigerator Maintenance and Dryer Maintenance — [wiki page](https://www.ifixit.com/Wiki/Refrigerator_Maintenance)
- **Tracker rivals are many:** e.g. [Upkeepy](https://apps.apple.com/app/id6760043465), [FixLog](https://apps.apple.com/app/id6759658166), [Upkept](https://apps.apple.com/us/app/upkept/id1546005008), [Homies](https://apps.apple.com/us/app/homies-app/id6477827751)
- **AI repair rivals are many too:** e.g. [Fix It](https://apps.apple.com/us/app/id6745745255), [HomeMD AI](https://www.producthunt.com/p/homemd-ai), [Jenova](https://www.jenova.ai/en/resources/free-ai-for-appliance-repair)

### Inferences

| Capability | iFixit | Small AI + tracker site |
|---|---|---|
| Depth of guides, photos, parts | Far stronger | Cannot match; link out |
| AI photo/text diagnosis | Yes, free with account | Parity at best |
| Start without an account | FixBot: no | **Yes** |
| Turn the advice into dated maintenance tasks | Not mentioned | **Yes** |
| Repair history and spend per appliance | Not mentioned | **Yes** |
| Finding nearby parts sellers or technicians | Sells its own parts online | Possible, if the data is real |
| 230 V, hot-climate and split-AC focus | Weak | **Possible niche** |

- Clearest honest positioning: "Diagnose it, fix it, then stop it happening again", not "a free AI repair assistant".
- The tool can earn rankings only if its value is visible on crawlable pages (calculators, schedules, worked examples). A chat box behind JavaScript gives Google little to rank.

### Gaps
- FixBot was not tested hands-on. "Not mentioned" is absence from public pages, not proof the feature is missing.
- The project's own features come from the task brief and were not tested here.
