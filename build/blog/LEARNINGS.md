# Raise AI blog: learnings

Read this first on every weekly run. Update it at the end of every run.
It is the memory of the feedback loop: what the site offers now, what the data
has shown, and what changed because of it. Keep it short and factual.

## Site and audience (from the weekly website scan)

Last scan: 21 Dec 2026 (origin/main at 39b4b7b).

- **Main audience for the blog:** architects, interior designers, civil and site
  engineers, builders, mostly Kerala and India. Many already use ChatGPT and Gemini.
- **The architects funnel:**
  1. `/webinar/architects/`: "Snap With AI", a live 2-hour session on Google Meet,
     **every Saturday 9:00 to 11:00 PM IST** (since 15 Dec), recording available,
     Google Flow and Erasio with no paid subscriptions. Price on the page varies with an
     offer countdown: never quote it. Homepage card and footer now link here (Hadhi
     replaced the old `/webinar/aec/` links on 15 Dec). **Blog CTA points here**; Hadhi
     set its wording himself ("Live every Saturday ... 9:00 to 11:00 PM IST"): keep it
     unless the page changes.
  2. `/brochure/architects/` and `/replay/architects/` (noindex): the **AI Architect
     Accelerator Program**, a 10-day course for architects and interior designers (civil
     engineers no longer named). Live on Google Meet at 9 PM IST on days 1, 3, 5, 7, 9;
     practice days in between; 1 month of Google AI Pro paid by Raise AI; 7-day results
     refund guarantee (terms apply); batch dates and seat price change: never quote them.
  3. `/architects/` was removed on 24 Dec 2026 and redirects to `/brochure/architects/`.
     Course pages show no batch date or seat count (Hadhi, 24 Dec): never add one.
     `/webinar/` (beginner workshop) is paused behind a popup since 24 Dec: do not promote it.
- **Other offers:** `/webinar/` (2-hour beginner AI video workshop), AI Ad Video
  Production Masterclass for creators and editors.
- **Address, the same everywhere:** 4th Floor, KINFRA Advanced Technology Park, Ramanattukara,
  Kozhikode, Kerala 673633. KINFRA's own site gives this PIN for the park; 673631 is Feroke.
  Visitors 10 AM to 7 PM, all seven days. All classes are online.
- **Courses are a mix, not all live:** recorded lessons plus live Google Meet sessions for teaching,
  Q&A and feedback (Hadhi, 25 Dec 2026). Never write that every class is live. He calls the courses "hybrid".
  Webinars are completely live, and most people meet Raise AI there first.
- **No GST wording:** Raise AI is not GST registered. Never write that prices include GST.
- **Proof:** homepage numbers (1,000+ webinar attendees, 25,000+ community, ₹1,00,000+ earned; no
  student count, no "100% satisfied", no profit margin. Community = @hadhi_creates_ 18,950,
  @raise_ai 4,500, LinkedIn 1,000+, WhatsApp 2,000+, from Hadhi on 26 Dec 2026) match `PROOF` in `build.js`. The brochure adds Shafeeq's HiLite project result.
- **Hadhi sometimes edits generated blog HTML directly** (15 Dec). He also updated the
  build sources, so a rebuild kept his changes. Always run `node build/blog/build.js`
  on a clean checkout and check that `git status` shows no unexpected changes before
  writing anything.

## Rules learned (keep until data says otherwise)

- Prompts the reader can paste right away are the core of every post.
- Say what AI cannot do (scale, structure, rules, rates). It builds trust.
- Every superlative needs proof (see Positioning in AUTOPILOT.md).
- Facts about plans and availability change weekly: always cite the official page
  and the date checked.
- Do not repeat a topic in back-to-back posts (for example two Kerala-house posts).
- Trending on X is not verification. Community tools (skills, add-ons) need an official
  project page or repository before they can be news.

## Data so far

- Live check: 12/12 posts live on 21 Dec (13 after this week's post). 404 page works.
- Clarity: still not connected (no token). No traffic data after 5 weeks.
- Search checks (US web index, 9 keywords so far): raiseai.in found for **none**,
  including two brand searches ("raiseai.in blog", "Raise AI Kozhikode AI course").
  Conclusion: the site is not indexed, so content changes cannot show results yet.
  **The bottleneck is discovery, not writing.** Actions only Hadhi can take: Google
  Search Console (verify raiseai.in, submit the sitemap), a Google Business Profile for
  the KINFRA office, and listings on course directories that do rank (Coursetakers for
  Kozhikode). Keep raising this in every weekly report until it is done.
- Who ranks: tool vendors (RoomsGPT, Homestyler, Spacely, Dreamina, Krea), prompt lists
  (ClickUp, MeltFlex, DEV), and course marketplaces (Intellipaat, Simplilearn, Entri,
  IIDE). Our edge is Indian context, verified facts and honest limits.

## Log

- **24 Nov 2026** (first weekly run, replaces the missed Monday 23 Nov post). Hadhi
  switched the blog to one verified-news article per week, published automatically.
  Website scan found the new `/architects/` page, so the blog CTA, the course post,
  the prompts-for-architects FAQ and the llms.txt course line now point to it and
  match its facts. Built the feedback loop (`feedback.js`, snapshots, search checks,
  decision rules). No traffic data yet.
- **30 Nov 2026** (weekly run). Site scan: new `/webinar/architects/` (live Snap With AI
  session) and `/brochure/architects/` (10-day course, founding batch 29 Nov). Blog CTA
  moved to the live session; the course post now lists the brochure's 5 modules; the
  student results post adds Shafeeq's HiLite project result from the brochure. Data:
  12/12 live, 404 fix confirmed, 3 more search checks (none found yet), no Clarity.
  News: only 2 items passed the gate (Claude Plugins page with the SketchUp connector,
  GPT-6.2 in ChatGPT chat); "blueprint" floor-plan tool left out as unverified.
- **7 and 14 Dec 2026:** no runs. The session was offline and both triggers waited in
  the queue; the news was too old to publish when they arrived.
- **21 Dec 2026** (weekly run). Site scan: webinar moved to Saturdays 9 to 11 PM; course
  renamed AI Architect Accelerator Program (architects and interior designers); Hadhi
  had already updated the blog CTA and footer himself. Course post updated to the new
  name and schedule (no dates or prices). Build now keeps the blog block where the
  sitemap already has it, instead of moving it. Data: 12/12 live; 3 more search checks,
  still nothing found, brand unknown: escalated indexing to Hadhi. News: 3 items passed
  (Claude quick write, Gemini Helium, Skydive on Windows); left out the unconfirmed
  "free Skydive hour for Plus", Meta Muse (errands), Kling 4.5 (anime), Claude widgets.
- **25 Dec 2026** (Hadhi's request, outside the weekly run). Search Console verified and
  sitemap accepted on 24 Dec, so "not indexed" above is out of date. First buyer-search
  baseline: raiseai.in shows up for 7 of 11 (`performance/buyer-keywords.json`), mostly the
  homepage. Absent for "best ai course in kerala", both India searches and Kozhikode.
  Added three buyer pages (India, interior designers, Malayalam). A Thursday check now runs
  from `SEO-CHECK.md`. The 10-day course is for architects and interior designers only; civil
  engineers belong to the 2-hour webinar. Course pages carry no batch dates.
- **25 Dec 2026, second round** (Hadhi asked for all buyer keywords). New guide for Kozhikode
  and Calicut searches. "Best AI course in Kerala?" now has a table of the five course types,
  with fees from official pages, because the pages that rank answer that. Home, About, Contact
  and llms.txt now say Kozhikode (Calicut) and carry the full address; the organisation schema
  links the LinkedIn and Facebook pages. IndexNow key file added: after publishing, open
  `https://api.indexnow.org/indexnow?url=<page>&key=9c0181169d1d066dcb03c4b2f333cba0` in a browser to tell Bing (the cloud
  shell cannot reach it). New keyword to check: "ai course in calicut".
  Also added: AI video course in Malayalam (Kerala), with its own button to `/brochure/` (new
  `advideo` button in `build.js`, also used on the free video ad guide), and "Is an AI course
  worth it?". The main buyer questions now each have one page. **Add no new buyer page for four
  weeks.** Improve these from Search Console data instead.
- **28 Dec 2026** (weekly run). Site scan: the other session's 24 to 26 Dec work is already
  in the learnings above (Search Console verified, /architects/ removed, new proof numbers,
  hybrid courses, six buyer pages); nothing new since. Rebuild on a clean checkout changed
  nothing. Data: 19/19 live; post-keyword checks for "ai news for architects", "ai virtual
  staging free" and "sketch to render ai" still absent (trade media and vendors lead);
  buyer-keyword tracking is the Thursday SEO check's job. Hadhi's Notion X-news pull failed
  on 25 and 28 Dec (backup scraper discontinued), so news came from web search. News: 2 items
  passed (Claude Sonnet 5.6 free default, Claude 3D Builds); Nano Banana 3 and the Flow
  image editor (8 Dec) left out as outside the window and named in the post.

- **31 Dec 2026** (Thursday SEO check). Search mode matters: WebSearch "standard" found raiseai.in
  for 0 of 14 buyer searches, "extended" for 8 of 14. **Always use "extended"** and compare only
  like with like (the 25 Dec mode was not recorded, but its results look like extended).
  Same 11 searches: 7 to 8. New: Kozhikode professionals (6). Absent: best ai course in kerala, both
  India searches, ai course in calicut, ai video editing in malayalam, generative ai in kerala.
  Mostly the homepage, /about/ or /blog/ is shown, none of the 25 Dec guides yet (6 days old).
  Changed: "Best AI course in Kerala" post got an eligibility table, 2 FAQs and a new search title;
  homepage and About now link the 8 buyer guides by name (`BUYER_GUIDES` in `build.js`); four more posts
  (and that one) no longer say or imply every class is live. raiseai.in is blocked for the cloud
  shell, so `feedback.js` could not run its live check; pages were checked with WebFetch.
