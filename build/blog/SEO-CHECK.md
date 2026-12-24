# Weekly SEO, AEO and GEO check (Thursdays)

Hadhi asked for this on 25 Dec 2026: check on a schedule how Raise AI shows up for the
searches that bring buyers, then do the work the results point to. It is separate from the
Monday news article (`AUTOPILOT.md`). Its "Writing rules", "Positioning" and "What makes a
post quotable" sections apply here too.

## Goal
Be found, quoted and chosen when someone who could buy asks Google, ChatGPT, Gemini or
Perplexity where to learn AI. Nobody can promise first place. Never tell Hadhi that we can.

## Steps
1. Read `LEARNINGS.md`, `performance/buyer-keywords.json` and `git log` since the last check.
2. Run `node build/blog/feedback.js`. Fix any live-page failure first.
3. Search every keyword in `buyer-keywords.json` with WebSearch, word for word. Add
   `{date, position, url}` to its `checks` (`position` is null when raiseai.in is absent).
   This web search is a stand-in for how AI tools find pages. It is not Google's ranking and
   not a ChatGPT answer. Say so in the report.
4. Compare with the last two checks. One week of movement is noise, two weeks is a trend.
5. Pick at most 3 actions from the table. Do them well.

| What you see | Action |
| --- | --- |
| Target page live 4+ weeks and still absent | Read the top results. Add what they answer and we do not. Sharpen the title and short answer. Add links from related posts. |
| Found below position 5 for two checks | Add one useful thing the others lack: a table, prompt, real example or clearer answer |
| Another page of ours ranks instead | Link it clearly to the target page. Do not create a third page. |
| A buyer question has no page | Write one page, at most one new page a week, only if it helps the reader by itself |
| A page states an old offer, date or price | Correct it from the current course pages |
| Position 1 to 3 | Leave it alone |

6. Build, check at 390px and 1280px, open a pull request titled `seo: weekly check <date>`,
   merge when checks pass, and confirm the pages are live.
7. Add 3 to 6 lines to the Log in `LEARNINGS.md`.

## You may publish without asking
Blog posts, page titles and descriptions, FAQs, internal links, schema and factual corrections
that match the current course pages.

## Ask Hadhi first
Prices, offers, refund terms, course dates, payment details, new claims or student results,
removing pages, design changes, and anything outside the website (listings, posts, messages).

## Never
- Write "No.1", "India's best" or "guaranteed" about Raise AI.
- Make near-copies of one page for many cities or job titles. Google treats these as spam.
- Invent reviews, students, numbers or rankings.
- Put batch dates or seat counts on course pages.

## Report to Hadhi
Short, plain English: how many buyer searches show us (last check to this check), what moved,
what you changed, and what needs him. Skip empty parts.
