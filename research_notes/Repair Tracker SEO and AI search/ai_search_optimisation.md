# AI Search Optimisation (GEO): How AI Assistants Find, Select and Cite Websites (as of Dec 2026)

Notes for the report writer. "Official" = statement from the platform itself. "Third-party" = vendor or academic correlation study (most GEO vendors sell tracking tools, so they have a commercial interest). Research date: 2026-12-20.

## 1. Crawlers and user agents: which affect citation and which affect training

### Takeaway
Every major provider now separates its **training** crawler from its **search/citation** crawler and its **user-triggered fetcher**. A site can block training (GPTBot, ClaudeBot, Google-Extended, CCBot) and still be cited, as long as it allows the search bots (OAI-SearchBot, Claude-SearchBot, PerplexityBot, Googlebot, Bingbot) and the user fetchers.

### Cited Findings
**OpenAI (official)**
- **OAI-SearchBot** surfaces sites in ChatGPT search. "Sites that are opted out of OAI-SearchBot will not be shown in ChatGPT search answers." Such sites can still appear as navigational links. Robots.txt changes take about 24 hours to apply. — [OpenAI bots docs](https://developers.openai.com/api/docs/bots)
- **GPTBot** crawls for foundation-model training. "Disallowing GPTBot indicates a site's content should not be used in training generative AI foundation models." This setting is independent of search: a site can allow OAI-SearchBot and block GPTBot. If both are allowed, OpenAI may use one crawl for both purposes. — [OpenAI bots docs](https://developers.openai.com/api/docs/bots)
- **ChatGPT-User** handles user-initiated fetches, including GPT Actions. "robots.txt rules may not apply", and "ChatGPT-User is not used to determine whether content may appear in Search." **OAI-AdsBot** visits only pages submitted as ChatGPT ads; its data is not used for training. — [OpenAI bots docs](https://developers.openai.com/api/docs/bots)

**Anthropic (official)**
- **ClaudeBot** collects data for training. Blocking it "signals that the site's future materials should be excluded from our AI model training datasets." — [Claude support: crawler article](https://support.claude.com/en/articles/8896518-does-anthropic-crawl-data-from-the-web)
- **Claude-SearchBot** indexes content to improve search results. Blocking it "prevents our system from indexing your content for search optimization" and may reduce visibility. — [Claude support](https://support.claude.com/en/articles/8896518-does-anthropic-crawl-data-from-the-web)
- **Claude-User** fetches pages when a user asks a question. Blocking it prevents retrieval for user queries. Anthropic says its bots honour robots.txt and the non-standard Crawl-delay directive. It advises against IP blocking because that can stop the bots from reading robots.txt. — [Claude support](https://support.claude.com/en/articles/8896518-does-anthropic-crawl-data-from-the-web)
- From **30 Oct 2026**, Anthropic honours a machine-readable "no AI training" preference signal, which is rolling out gradually. A robots.txt rule that names ClaudeBot takes priority over that signal. — [Claude support](https://support.claude.com/en/articles/8896518-does-anthropic-crawl-data-from-the-web)
- Trade press coverage of the three-bot split: [Search Engine Journal](https://www.searchenginejournal.com/anthropic-claude-bots-robots-txt-ai-decisions/568253/), [Search Engine Land](https://searchengineland.com/anthropic-claude-bots-470171)

**Perplexity (official)**
- **PerplexityBot** is "designed to surface and link websites in search results on Perplexity" and "is not used to crawl content for AI foundation models." Perplexity recommends allowing it. — [Perplexity bots docs](https://docs.perplexity.ai/guides/bots)
- **Perplexity-User** handles user-requested fetches and "generally ignores robots.txt rules". It is not used for training. — [Perplexity bots docs](https://docs.perplexity.ai/guides/bots)

**Google (official, partly verified)**
- Google-Extended has no separate user-agent string. It is a robots.txt token "used in a control capacity." Google says it "intends to support the shared machine-readable training preference signal" in early 2027. — [Google common crawlers](https://developers.google.com/search/docs/crawling-indexing/google-common-crawlers)
- Google's AI features page sends readers to a separate guide on controlling generative-AI use and does not name nosnippet or Google-Extended. — [Google: AI features and your website](https://developers.google.com/search/docs/appearance/ai-features)

### Inferences
- Recommended robots.txt for a small site that wants citations but not training:
  - **Allow:** Googlebot, Bingbot, OAI-SearchBot, ChatGPT-User, Claude-SearchBot, Claude-User, PerplexityBot, Perplexity-User.
  - **Optionally disallow:** GPTBot, ClaudeBot, Google-Extended, CCBot, Applebot-Extended.
  - For a new app that wants exposure, allowing everything is also reasonable. Being in training data may help brand recall, but that benefit is unproven.
- From prior knowledge, not re-verified this session: Google has said Google-Extended does not affect Search inclusion or ranking, and that AI Overviews/AI Mode are controlled by Googlebot plus snippet controls (nosnippet, data-nosnippet, max-snippet). In other words, blocking Google-Extended does **not** remove a site from AI Overviews.
- Also from prior knowledge: Applebot-Extended is a training opt-out token, and CCBot is Common Crawl, which many model-training datasets use.

### Gaps
- The dedicated Google-Extended page returned 404, so Google's exact current wording on Google-Extended vs AI Overviews was not confirmed this session.
- Applebot-Extended and CCBot official documentation was not fetched.
- Sources conflict on whether Claude-User honours robots.txt in practice. Anthropic's article implies it does.

## 2. Which underlying indexes each assistant relies on

### Takeaway
There is no single "AI index." Google AI Overviews, AI Mode and Gemini draw on Google's index. Copilot draws on Bing's. ChatGPT search mixes Bing with OpenAI's own crawl. Claude's web search has been widely reported to use Brave. Perplexity runs its own crawler. A new site should therefore get indexed in Google (Search Console) **and** Bing (Webmaster Tools), and should not be blocked by Brave or Perplexity.

### Cited Findings
- **Google:** to appear in AI features, "a page must be indexed and eligible to be shown in Google Search with a snippet." Google AI features also use "query fan-out", described as "a set of concurrent, related queries generated by the model to request more information." — [Google: AI features](https://developers.google.com/search/docs/appearance/ai-features)
- **Claude:** reporting from March 2025 suggested Claude's web search runs on Brave Search, after identical citations were observed in both. — [TechCrunch, Mar 2025 (older)](https://techcrunch.com/2025/03/21/anthropic-appears-to-be-using-brave-to-power-web-searches-for-its-claude-chatbot/)
  - Profound-based analysis claims 79.2% of Claude's citations came from Brave's top 10 results. — [Profound](https://tryprofound.com/blog/what-is-claude-web-search-explained); [Search Engine Land (403 when fetched)](https://searchengineland.com/claude-visibility-brave-search-rankings-480053)
  - Conflicting claim that Claude uses its own internal infrastructure: [dev.to](https://dev.to/wilow445/chatgpt-vs-claude-vs-gemini-how-each-ai-actually-searches-the-web-with-real-data-3pgo)
  - Anthropic now also runs Claude-SearchBot for indexing (see section 1), so the backend may be a hybrid.
- **ChatGPT:** described as Bing-linked, but one analysis found only 26.7% alignment with Bing's top results. Its stack also includes news-publisher integrations and OpenAI's own crawl via OAI-SearchBot. — [dev.to multi-backend analysis](https://dev.to/cihangir_bozdogan_76b8c99/nine-search-backends-nine-different-webs-why-ai-citations-diverge-for-the-same-query-5deg); [arXiv 2509.08919](https://arxiv.org/html/2509.08919v1)
- **Search frequency and overlap (third-party, indicative only):**
  - Claude searched the web on 36.6% of prompts, compared with about 90–95% for ChatGPT.
  - Claude and ChatGPT citation overlap was only 8–20%, depending on the study.
  - Source for both: [dev.to](https://dev.to/wilow445/chatgpt-vs-claude-vs-gemini-how-each-ai-actually-searches-the-web-with-real-data-3pgo)
- **Copilot / Bing:** Bing Webmaster Tools "AI Performance" report entered public preview on 10 Feb 2026. It tracks citations in Microsoft Copilot, Bing AI summaries and select partner integrations, including total citations, cited pages and grounding queries. — [Bing blog, Feb 2026](https://blogs.bing.com/webmaster/February-2026/Introducing-AI-Performance-in-Bing-Webmaster-Tools-Public-Preview)
  - A June 2026 update added intents, topics, citation share and a compare view. — [Bing blog, Jun 2026](https://blogs.bing.com/search/June-2026/New-AI-Visibility-Insights-in-Bing-Webmaster-Tools-Intents-Topics-Citation-Share-Compare)
  - The report shows citations but not clicks, and cannot separate Copilot from Bing summaries. — [Search Engine Land](https://searchengineland.com/bing-webmaster-tools-ai-performance-report-468751)

### Inferences
- Priority for a new Sri Lanka-focused web app:
  1. Google Search Console (verify the site, submit a sitemap).
  2. Bing Webmaster Tools (import from GSC; IndexNow helps fast discovery).
  3. Check that pages appear in Brave Search.
  4. Make sure the robots.txt rules above are correct.
- Pages that are not in Bing are unlikely to be cited by Copilot and are less likely to be cited by ChatGPT.

### Gaps
- No official 2026 statement was found from Anthropic naming its search provider, or from OpenAI describing the current Bing dependency.
- The Gemini app's grounding source is assumed to be Google Search but was not verified this session.
- No sources linked IndexNow directly to AI citations.

## 3. llms.txt: what it is, adoption, and whether anyone uses it

### Takeaway
llms.txt is a proposed markdown file at the site root that summarises a site for LLMs. Adoption is growing, but **no major AI search provider has committed to reading it**. Google explicitly says such files are not needed. Ahrefs log data shows 97% of llms.txt files get zero requests. Treat it as optional and low priority, mainly useful for coding agents and developer docs.

### Cited Findings
- Google: "You don't need to create new machine readable files, AI text files, markup, or Markdown to appear in Google Search." — [Google: AI features](https://developers.google.com/search/docs/appearance/ai-features)
- Ahrefs analysed 137K sites: 97% of llms.txt files received zero requests in May 2026. AI retrieval bots linked to ChatGPT and Perplexity made up about 1% of requests, and most fetches came from coding agents and training crawlers. Ahrefs notes no major AI platform has committed to reading the file. — [Ahrefs](https://ahrefs.com/blog/llmstxt-study/); [SEJ coverage](https://www.searchenginejournal.com/97-of-llms-txt-files-got-no-requests-ahrefs-data-shows/)
- Adoption estimates vary by method. — [dev.to/Thunderbit](https://dev.to/searchless_ai/llmstxt-adoption-in-2026-only-586-of-top-sites-use-it-but-early-data-reveals-a-clear-signal-39na); [SEOmator](https://seomator.com/blog/llms-txt-adoption)
  - About 5.9% of the Tranco top 10K.
  - 8.6% of the top 100K, per SEOmator in Sep 2026, which also found more than 10K sites returning an HTML page at /llms.txt (false positives).
  - About 28% of Ahrefs customer sites, which is an upper bound.
- Common Crawl (July 2026) analysed 584,107 files. About two-thirds were plugin-generated, and about half followed the spec structure. — [Common Crawl blog](https://commoncrawl.org/blog/a-content-analysis-of-llms-txt-files-from-the-july-2026-crawl-archive)
- A Search Engine Land 10-site test found AI traffic rose at 2 sites (+12.5% and +25%) and showed no measurable change at 8. — reported via [ppc.land](https://ppc.land/llms-txt-adoption-rises-8-8x-but-97-of-files-get-zero-ai-requests/)

### Inferences
- An llms.txt file costs almost nothing to add, but it should not be presented to the user as a ranking or citation lever.

### Gaps
- No official confirmation from OpenAI, Anthropic, Perplexity or Microsoft either way.

## 4. Empirical evidence on what content gets cited

### Takeaway
- **Academic evidence:** the GEO paper (KDD 2024) found that adding quotations, statistics and source citations raised visibility in generative answers by roughly 30–40%. Keyword stuffing hurt. Gains were largest for lower-ranked pages.
- **Industry evidence (correlational):** off-site **brand mentions** correlate far more strongly with AI visibility than backlinks. Reddit, YouTube, LinkedIn and Wikipedia dominate citations. AI assistants cite somewhat fresher content than organic search.

### Cited Findings
**GEO paper (academic, 2023–24; flag: older, lab benchmark)**
- Aggarwal et al., arXiv:2311.09735, accepted to KDD 2024 (v3, June 2024). It reports up to 40% visibility gains. — [arXiv](https://arxiv.org/abs/2311.09735)
- Results on GEO-bench (position-adjusted word count, baseline 19.5). Percentages are computed from the paper's table. — [arXiv HTML v3](https://arxiv.org/html/2311.09735v3)

| Method | Score | Change vs baseline |
|---|---|---|
| Quotation Addition | 27.8 | +43% |
| Statistics Addition | 25.9 | +33% |
| Fluency Optimization | 25.1 | +29% |
| Cite Sources | 24.9 | +28% |
| Technical Terms | 23.1 | +18% |
| Easy-to-Understand | 22.2 | +14% |
| Authoritative tone | 21.8 | +12% |
| Unique Words | 20.7 | +6% |
| Keyword Stuffing | 17.8 | −9% |

- Lower-ranked sources gained most. Rank-1 sites lost visibility with the same methods. — [arXiv HTML v3](https://arxiv.org/html/2311.09735v3)

| Method | Rank-5 site | Rank-1 site |
|---|---|---|
| Cite Sources | +115% | −30% |
| Quotation Addition | +100% | −23% |
| Statistics Addition | +98% | −21% |

- On a 200-query Perplexity.ai subset: Quotation Addition gave about +21% word-count share and +30% subjective impression; Statistics gave about +9% and +37%. The paper's own tables are partly inconsistent here, so treat these figures cautiously. — [arXiv HTML v3](https://arxiv.org/html/2311.09735v3)

**Brand mentions vs backlinks (Ahrefs, 75K brands; correlation only)**
- Correlations with AI Overview brand visibility: web mentions 0.664, branded anchors 0.527, branded search volume 0.392, backlinks 0.218. — [Ahrefs](https://ahrefs.com/blog/ai-overview-brand-correlation/)
- 26% of brands had zero AI Overview mentions. Brands in the top quartile for web mentions averaged 169 AIO mentions, compared with 14 for the next quartile. — [Ahrefs](https://ahrefs.com/blog/ai-overview-brand-correlation/)
- Unverified secondary claim: YouTube mentions correlate at 0.737 with AI brand visibility. This comes from LinkedIn posts citing Ahrefs and was not confirmed in the primary source.

**Most-cited domains**
- Peec AI (Mar 2026, 30M sources, US) ranked Reddit #1, YouTube #2, LinkedIn #3, Wikipedia #4 across platforms. — [Peec AI](https://docs.peec.ai/research/most-cited-domains-in-ai-search); also [Search Engine Land](https://searchengineland.com/ai-search-engines-cite-reddit-youtube-and-linkedin-most-study-473138)
- Per-engine top domains (Peec AI):

| Engine | Top cited domains |
|---|---|
| ChatGPT | Wikipedia, Reddit, Forbes, TechRadar, LinkedIn |
| Perplexity | Reddit, YouTube, LinkedIn, Wikipedia, G2 |
| AI Overviews | YouTube, Reddit, Facebook, LinkedIn, Medium |

- Semrush: in Sept 2025, ChatGPT abruptly cut its citations of Reddit and Wikipedia, which shows citation sources are volatile. — [Semrush](https://www.semrush.com/blog/most-cited-domains-ai/)
- Ahrefs (June 2025 data, older): YouTube accounted for 16.1% of Perplexity citations and 9.5% of AI Overview citations. — [Ahrefs](https://ahrefs.com/blog/top-10-most-cited-domains-ai-assistants)

**Freshness**
- Ahrefs (17M citations, July 2025, older): AI-cited URLs averaged 1,064 days old, compared with 1,432 days for organic SERP results (25.7% fresher). By last-updated date the gap was 13.1%. — [Ahrefs](https://ahrefs.com/blog/do-ai-assistants-prefer-to-cite-fresh-content/)
  - ChatGPT showed the strongest preference for fresh content.
  - AI Overviews was the exception, citing content about 16 days *older* than organic results.
  - AI assistants still mostly cite long-lived pages.
- Seer Interactive log analysis found about 65% of AI bot hits went to content published in the past year. — via [Ahrefs/Seer summary](https://www.seerinteractive.com/news/content-recency-research-from-seer-interactive-featured-on-semrush)

### Inferences
For a new repair-tracking app:
- Earn **mentions** on Reddit (e.g. r/srilanka), Facebook groups, YouTube repair videos and local directories. This is likely to matter more than chasing backlinks.
- Put concrete numbers (prices in LKR, capacitor µF ratings, typical lifespans) and expert quotes on the page.
- Show visible "last updated" dates and refresh pages regularly.

### Gaps
- No rigorous public study isolates schema markup's causal effect on AI citations.
- No study found on Sri Lanka or other South Asian AI citation patterns. Local-query behaviour, such as which Colombo shops get recommended, is unstudied, and is likely driven by Google Business Profile and Maps data for Gemini and AI Mode (inference).

## 5. Google's official guidance (AI Overviews / AI Mode)

### Takeaway
Google says AI search is "still SEO." There is no special markup, schema or AI file to add. Pages must be indexed and snippet-eligible. Google warns against content chunking, rewriting just for AI, mass-producing fan-out pages, and seeking inauthentic mentions.

### Cited Findings
All from [Google: AI features and your website](https://developers.google.com/search/docs/appearance/ai-features) (no last-updated date shown):
- **Eligibility:** pages must be indexed and snippet-eligible, and Google guarantees nothing.
- **Markup:** "there's no special schema.org markup you need to add." Structured data is still useful for rich results.
- **"Still SEO":** Google says AEO and GEO are "still SEO" and stresses unique, "non-commodity" content.
- **What not to do:** Google advises against "chunking" content, rewriting content solely for AI, and seeking inauthentic mentions.
- **Fan-out pages:** creating a separate page for each fan-out variation counts as scaled content abuse.
- **Measurement:** Search Console has a Generative AI performance report and an Insights report. "Impression share shows how often generative AI responses for a query group included a link to your site."

### Inferences
- Third-party "chunk your content for AI" advice conflicts with Google's official stance. Write naturally structured pages instead.

### Gaps
- Exact Search Console report availability and dates were not verified.

## 6. Content formats and safety-sensitive (YMYL) topics

### Takeaway
No official source prescribes formats. Google warns against artificial chunking. The GEO evidence favours clear, fluent text with stats, quotes and sources. For safety and health-type queries, AI systems lean toward institutional sources and video, and citation sets are volatile. Electrical repair content therefore needs visible expertise and safety framing.

### Cited Findings
- **Who gets cited in health:**
  - SE Ranking (50,807 German health prompts) found AI Overviews on more than 82% of health searches. YouTube was the most-cited domain, cited 2–3× more than trusted medical sites. — [SE Ranking](https://seranking.com/blog/health-ai-overviews-youtube-vs-medical-sites/)
  - BrightEdge (US, Aug 2026): AI Overviews lean on elite hospital systems (33%) and government sources (10%). — [BrightEdge](https://www.brightedge.com/resources/weekly-ai-search-insights/ai-overviews-chatgpt-authority-health-finance)
- **Volatility:** BrightEdge measured citation volatility at 20.2% for Google AI Overviews, compared with 2.1% for ChatGPT. — [BrightEdge](https://www.brightedge.com/resources/weekly-ai-search-insights/ai-overviews-chatgpt-authority-health-finance)
- **Google pulling back on YMYL:** Semrush recorded a 9.58% drop in health AI Overview presence (Mar–Nov 2025). Google removed AI Overviews for some medical queries after a Guardian investigation. — [Search Engine Land YMYL guide](https://searchengineland.com/guide/ai-overviews-ymyl)
- **Format guidance:** Google advises against "chunking" content just for AI. — [Google](https://developers.google.com/search/docs/appearance/ai-features)

### Inferences
These are reasoned recommendations from GEO evidence plus general SEO practice, not proven AI-specific levers:
- Use Q&A-style headings that match real questions, a short direct answer first, numbered steps, and spec and price tables.
- Add explicit safety warnings, such as discharging capacitors before handling and "call a licensed electrician" notes.
- Show author or technician credentials.
- Short YouTube repair videos may be a strong path to citation, given YouTube's high citation share in AI Overviews and Perplexity.

### Gaps
- No study specific to electrical or appliance-repair (safety) queries was found; the health findings are used as a proxy.

## 7. Measurement and tracking of AI referrals

### Takeaway
AI referral traffic can be tracked through referrers and UTM tags:
- ChatGPT adds `utm_source=chatgpt.com`.
- Perplexity and Claude usually arrive as referrer-only traffic.
- GA4 added an "AI Assistant" channel in May 2026 (per one source).
- Bing Webmaster Tools AI Performance (citations) and Search Console's generative AI reports provide impression-side data.

Much app-based traffic still shows up as Direct.

### Cited Findings
- **ChatGPT:** adds utm_source=chatgpt.com to links from its search results and sets the source only, not the medium. — [Leadfeeder](https://www.leadfeeder.com/blog/marketing-analytics/utm-source-chatgpt/)
- **GA4 classification (conflicting):**
  - Leadfeeder says GA4 added a dedicated AI Assistant channel on 14 May 2026. — [Leadfeeder](https://www.leadfeeder.com/blog/marketing-analytics/utm-source-chatgpt/); [CMSWire](https://www.cmswire.com/digital-marketing/google-analytics-ai-assistant-measurement-closes-a-critical-gap-in-traffic-attribution/)
  - SearchPilot says the medium-less tag lands in "Unassigned." — [SearchPilot reference PDF](https://www.searchpilot.com/hubfs/pdfs/ai-traffic-source-reference.pdf)
- **Workaround:** create a custom channel group that matches chatgpt.com, perplexity.ai, claude.ai, gemini.google.com, copilot.microsoft.com and similar domains. Mobile-app traffic is often logged as Direct. — [Seer Interactive](https://www.seerinteractive.com/insights/are-ai-sites-like-chatgpt-sending-your-website-traffic); [Medium/DigitalPower](https://medium.com/@digitalpower/measuring-ai-referral-traffic-in-web-analytics-23e11f8a1da3)
- **Gemini:** reportedly added utm_source=gemini for about three weeks in Sept 2026, then stopped (unverified). — via search summary of [martech.org](https://martech.org/how-ga4-records-traffic-from-perplexity-comet-and-chatgpt-atlas/)
- **Impression-side reports:** Bing AI Performance (citations, grounding queries) — [Bing blog](https://blogs.bing.com/webmaster/February-2026/Introducing-AI-Performance-in-Bing-Webmaster-Tools-Public-Preview); Google Search Console Generative AI performance report and impression share — [Google](https://developers.google.com/search/docs/appearance/ai-features)
- **Commercial visibility trackers** mentioned in sources: Profound, Peec AI, Ahrefs Brand Radar, Semrush AI toolkit, BrightEdge, SE Ranking. — [Ahrefs Brand Radar](https://ahrefs.com/blog/top-10-most-cited-domains-ai-assistants); [Peec](https://docs.peec.ai/research/most-cited-domains-in-ai-search)

### Inferences
- For a small app, free tools are probably enough: GA4 or Vercel Analytics referrer filters, Search Console, Bing AI Performance, and server-log checks for OAI-SearchBot, Claude-SearchBot and PerplexityBot hits.
- Monthly manual prompt testing (asking each assistant the target questions) is a free substitute for paid trackers.

### Gaps
- Vercel Analytics' handling of AI referrers was not researched.

## 8. Hype vs evidence: summary flags

### Takeaway
The best-supported levers are:
1. Being indexed in Google and Bing.
2. Not blocking search bots.
3. Off-site brand mentions (correlational).
4. Content with stats, quotes and cited sources (one academic benchmark).
5. Modest freshness gains.

Unproven or overhyped: llms.txt, special "AI schema," content chunking, and many vendor percentage claims.

### Cited Findings
- llms.txt shows little or no measurable effect. — [Ahrefs](https://ahrefs.com/blog/llmstxt-study/)
- Google says no special files or markup are needed and warns against chunking. — [Google](https://developers.google.com/search/docs/appearance/ai-features)
- Correlation is not causation, by Ahrefs' own caveat on its brand study. — [Ahrefs](https://ahrefs.com/blog/ai-overview-brand-correlation/)
- The GEO results come from a lab benchmark (GEO-bench, 2023–24 era engines), so they may not transfer to 2026 production systems. — [arXiv](https://arxiv.org/abs/2311.09735)
- Vendor figures (79.2% Brave overlap, 8–20% Claude/ChatGPT overlap, 26.7% Bing alignment) come from vendors with commercial interests and loosely documented methods. — [Profound](https://tryprofound.com/blog/what-is-claude-web-search-explained); [dev.to](https://dev.to/wilow445/chatgpt-vs-claude-vs-gemini-how-each-ai-actually-searches-the-web-with-real-data-3pgo)

### Inferences
- Present tactics to the user in confidence tiers: official requirement, then academic evidence, then correlational industry data, then speculation.

### Gaps
- No independent, peer-reviewed 2025–2026 replication of GEO findings on production assistants was located (arXiv 2509.08919 and 2601.16858 exist but were not read in full).
