# Raise AI blog: learnings

Read this first on every weekly run. Update it at the end of every run.
It is the memory of the feedback loop: what the site offers now, what the data
has shown, and what changed because of it. Keep it short and factual.

## Site and audience (from the weekly website scan)

Last scan: 30 Nov 2026 (origin/main at 4a59aad).

- **Main audience for the blog:** architects, interior designers, civil and site
  engineers, builders, mostly Kerala and India. Many already use ChatGPT and Gemini.
- **The architects funnel now has three steps:**
  1. `/webinar/architects/`: "Snap With AI", a live 90-minute session on Google Meet,
     every Sunday 9 to 10:30 PM IST, 30 seats, live only (no recording), Google Flow
     and Erasio with no paid subscriptions. Price shown on the page varies (offer
     countdown), so never quote it. **Blog CTA for AEC and news posts points here
     (since 30 Nov).**
  2. `/brochure/architects/`: the 10-day AI Architect Accelerator Program, founding batch from
     29 Nov 2026, ₹1,000 to hold a seat. Modules: pitch the dream (plot photo),
     plan to 3D walkthrough, image to video in Flow / Kling / Seedance with a
     co-director bot, snap and control, studio marketing. Lists Shafeeq's HiLite
     project result.
  3. `/architects/`: free recorded session plus the earlier module list.
  - `/webinar/aec/` (old invite-only page): homepage card and footer still link here.
- **Other offers:** `/webinar/` (2-hour beginner AI video workshop), AI Ad Video
  Production Masterclass for creators and editors.
- **Proof numbers on the homepage:** 25+ course students, 500+ webinar attendees,
  ₹1,00,000+ earned by students (unchanged 30 Nov). `PROOF` in `build.js` matches.
- **Tools the course teaches:** Google Flow, Erasio, Kling AI, Seedance, Gemini,
  ChatGPT, and floor plan to 3D. News about these is the most useful for this audience.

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

- Live check: 12/12 posts live on 30 Nov. The 404 fix (PR #5, merged by Hadhi) works:
  unknown URLs now return HTTP 404.
- Clarity: still not connected (waiting for Hadhi's data-export token). No traffic data.
- Search checks (US web index): 0 of 6 keywords checked find raiseai.in yet, including
  the brand search. Posts are 6 to 13 days old. The pages that rank are prompt lists
  (ClickUp, DEV Community, MeltFlex, Archgyan) and tool vendors (Dreamina, Krea,
  ReRender). Next lever: indexing (Google Search Console sitemap submission by Hadhi).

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
