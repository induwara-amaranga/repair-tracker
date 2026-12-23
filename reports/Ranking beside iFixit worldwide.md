# Win narrow searches, not iFixit's headlines

Repair Tracker can realistically appear beside iFixit, or where iFixit has no page at all, for narrow searches such as "twin tub spinner not working", "water pump capacitor size" and "maintenance schedule generator". It will not do so in its first year for broad ones such as "washing machine not draining". **No one can guarantee page one**, and Google does not even [guarantee that a site will be indexed](https://developers.google.com/search/docs/fundamentals/seo-starter-guide). The best public study I found reports that [about 6% of new English pages reached the top 10 within a year](https://ahrefs.com/blog/how-long-does-it-take-to-rank/), and that sample includes pages on established sites, so expect a few of your pages to succeed, not all of them. You have already built most of what the research recommends, but none of it is live. The order of work is: deploy, register with Google and Bing, get a named technician to check the capacitor pages, earn a few honest links, then let 6 to 8 weeks of data decide what to write next. Do not write more guides before then.

## Nothing can rank until you deploy

I checked the live site on 23 December 2026. At repairtracker.southsft.com, **`/robots.txt`, `/sitemap.xml`, `/guides` and `/maintenance-schedule` all return 404**, and `/ai` still redirects to the sign-in page. Google can currently see one thin home page. The code on your machine fixes all of this, so deploying it is worth more than any other step here.

Three things are worth fixing in the same release, because they clash with a worldwide audience:

| Found in the code | Why it matters | Fix |
|---|---|---|
| Signed-in pages show every cost in one fixed currency (LKR) | A visitor from the UK or India who signs up will think the app is not for them | Let the user choose a currency |
| The home page promises "Shops near you with prices, stock status" | There are no shops to show in most countries | Remove or reword it until it is true |
| `CONTACT_EMAIL` in `lib/seo.ts` is empty | Readers cannot report a mistake in safety content | Add a project address, not a personal one |

Also **settle the web address before you launch**. A subdomain can rank, so this is not a blocker. But "Repair Tracker" is a generic name, and moving later means redirects and a slow handover. My advice is to buy a distinctive domain now if you ever intend to have one. The address is set in `lib/seo.ts` and also typed into the printable log page.

## Page one is realistic only where iFixit is thin

iFixit has an estimated [69,700 websites linking to it](https://www.semrush.com/website/ifixit.com/overview/). A new site has almost none, and that gap decides the broad searches. iFixit's coverage is uneven, though. Its sitemap lists [69 fridge problem pages and 60 for washing machines, but none for air conditioners, ceiling fans or home water pumps](https://www.ifixit.com/sitemap/troubleshooting.xml).

| Chance in year one (my judgement) | Searches | Your page |
|---|---|---|
| **Best** | Your own name; maintenance schedule generator; twin-tub spinner faults; pump capacitor size; "can I use a different µF" | Built |
| **Fair** | AC not cooling after a gas refill; pump runs but no water; fridge after a power cut; fan slow after a new capacitor; printable maintenance log | Built |
| **Hard** | Split AC leaking water; split AC maintenance; free AI appliance repair help | Built; many rivals or large brands |
| **Unrealistic** | Washing machine not draining or not spinning; fridge not cooling but freezer works; LG, Samsung or Whirlpool faults and codes | Three guides exist. Keep them for readers and for links between pages, but expect little search traffic |

Two examples show why the narrow searches are open. Search results for twin-tub spinner faults mostly answered a different machine, the tumble dryer. Pump capacitor charts contradict each other, and [one seller's chart](https://specap.com/resources/blog/motor-capacitor-sizing-guide-by-horsepower) never mentions 50 Hz, the mains frequency in the UK, India and Australia.

**Know the limits of this table.** The research used a US search tool that is not Google and cannot show Reddit, and no search volumes were found for any of these phrases. Before you rely on a phrase, search for it yourself in a private window. Google Keyword Planner can show rough demand in the US, UK, India and Australia. Some of these pages could rank first and still bring only a handful of visitors.

"Free AI repair help" is not a unique claim either. iFixit's FixBot is also free, but it [requires an account and limits free users to 14 messages a day](https://www.ifixit.com/Info/FixBot_Pro). Your real difference is **starting without an account, then turning the answer into a schedule and a repair record**. Lead with that.

Never fill gaps by copying iFixit. Its licence [forbids commercial use](https://www.ifixit.com/Info/Licensing). Linking to its guides is fine and helps readers.

## What to do first, in order

| When | Do this | Done when |
|---|---|---|
| **Week 1** | Deploy, with the three fixes above | `/guides` and `/sitemap.xml` load when you are signed out |
| **Week 1** | Add the site to [Google Search Console](https://support.google.com/webmasters/answer/9008080) as a Domain property. This needs one DNS record and works for a subdomain | Google shows the site as verified |
| **Week 1** | Submit `/sitemap.xml`, then use URL Inspection to request indexing for the home page, the generator, the log, `/ai` and your five best guides | Requests accepted. Crawling takes [a few days to a few weeks](https://developers.google.com/search/docs/crawling-indexing/ask-google-to-recrawl), and asking twice does not speed it up |
| **Week 1** | In Bing Webmaster Tools, choose Import from Search Console. It [verifies the site and brings the sitemap across](https://blogs.bing.com/webmaster/september-2019/Import-sites-from-Search-Console-to-Bing-Webmaster-Tools) | The site appears in Bing. This also matters for Copilot, whose [citations Bing reports](https://blogs.bing.com/webmaster/February-2026/Introducing-AI-Performance-in-Bing-Webmaster-Tools-Public-Preview) |
| **Weeks 1–4** | Get the capacitor pages reviewed | A real name and date appear on each reviewed page |
| **Weeks 2–8** | Contact 20 to 30 relevant sites about the free tools | A few real links or mentions |
| **Weeks 6–8** | Read the data and choose the next pages | See the measuring section below |

### Get a named technician onto the capacitor pages

Every guide now says, honestly, that no qualified technician has reviewed it. Keep that line until it stops being true. Google asks whether content is [written or reviewed by someone who demonstrably knows the topic](https://developers.google.com/search/docs/fundamentals/creating-helpful-content), and warns against deceptive authorship. It also says this kind of trust is not a direct ranking factor. The stronger reason is safety: a wrong capacitor answer can hurt someone.

Ask an appliance, motor-rewinding or air-conditioning technician whose qualification you can check. Paying for their time is fine. Start with the pages that depend most on capacitor advice: **how to match a capacitor, water pump capacitor size, ceiling fan running slow, and twin-tub spinner not working**. Point them to the fan page's typical capacitor values first, because those rest on a single website. Ask for written corrections, and permission to publish their name, qualification and review date. Then replace the "not reviewed" line on those pages only, and update the About page to match.

I would publish these pages before the review. They give no fitting steps, tell readers to use a technician and state that they are unreviewed. If the review finds an error, correct it the same day.

### Earn links with the tools, not the articles

Google [finds most new pages through links](https://developers.google.com/search/docs/fundamentals/seo-starter-guide), and people link to useful things more readily than to another fault article. These are the honest routes I would try, best first:

| Route | What to offer | Watch out for |
|---|---|---|
| Landlord, tenant and home-owner groups | The printable log and the schedule generator, both free without sign-up | Write to each one personally and ask once |
| Sites that discuss pumps and motors | A new page comparing published horsepower-to-µF charts and showing how far they disagree. This is original evidence that others can cite | Open and record every chart yourself. The research saw some figures only in search summaries |
| Community repair groups | The log and the safety-first guides | iFixit has [partnered with the Repair Café Foundation since 2015](https://www.ifixit.com/News/66508/ifixit-and-repair-cafe-join-forces), so approach local groups and offer something it lacks |
| Reddit and repair forums | A full answer in the thread. Link only if the rules allow it, and say the site is yours | Expect visitors and feedback, not ranking power |

Do not buy links, swap them in bulk, drop them in forum signatures or submit to low-quality directories. Google [names all of these as link spam](https://developers.google.com/search/docs/essentials/spam-policies). Mentions without a link still have value: in a study of 75,000 brands, [web mentions tracked visibility in Google's AI answers far more closely than backlinks did](https://ahrefs.com/blog/ai-overview-brand-correlation/). That is a correlation, not proof.

## After 6 to 8 weeks, let the data choose

Start counting when Search Console shows most guides as indexed, not on the day you deploy. Look at impressions first, meaning [how often your link appeared in results](https://support.google.com/webmasters/answer/7042828), because clicks come later. Check by page, by query and by country. The cut-offs below are my rules of thumb, not Google's.

| What you see | What it means | What to do |
|---|---|---|
| Not indexed | Google has not found the page or does not value it yet | Inspect the URL, link to it from stronger pages, and wait |
| Indexed, almost no impressions | Little demand, or too much competition | Leave it alone. Write no more like it |
| Average position 11 to 30 | **Your best opportunity** | Improve this page first: answer the exact queries shown, add photos or worked examples, and seek links to it |
| Position 1 to 10, few clicks | Seen but not chosen | Rewrite the title and description |
| Queries you did not plan for | Real demand you had missed | Add a section, or a new page if the question is truly different |

Only then add pages. The next candidates are a split AC capacitor guide for 220–240 V countries and worked sample answers on the `/ai` page. Avoid mass-producing pages by brand, error code or country. Google treats [AI-generated pages made at scale without added value](https://developers.google.com/search/docs/essentials/spam-policies) as spam, and wrong error-code advice is a safety problem as well.

A fair first-year result would be most pages indexed, a few narrow phrases on page one, and a slowly rising line of impressions. If nothing has impressions after about six months, the problem is demand or links, and more articles will not solve it.

## Conclusion

The bottleneck has moved from code to trust. Your pages already follow the pattern that works for iFixit: the symptom as the heading, simple checks first, numbered causes and links to related faults. What a new site cannot generate for itself is a real technician's name, other people's links and evidence of what searchers want. Those three things deserve the next two months.

"On the first page with iFixit" is therefore an honest goal for a chosen list of narrow searches, and a misleading one for appliance repair as a whole. Pick about ten phrases from the top two rows of the table, check them by hand each month, and judge the project on those.
