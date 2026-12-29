# Shared brief for every network site

Copy this file into the root of each site's repository as `BRIEF.md` before you paste its site prompt. Every site prompt says "Read BRIEF.md first". If BRIEF.md and the site prompt disagree, the site prompt wins on layout and content, and BRIEF.md wins on facts, featured placements and the hard rules. Marc's own message wins over both.

---

## 1. Who we are and what these sites are for

Bunny Agency (Bunny Agency LLC, registered in Wyoming, team all over the world, since 2019) manages OnlyFans, Fansly and other creator accounts. Bambi Agency is our second agency brand. We run a group of websites. Each one answers **one** question that creators, fans or job seekers actually search for, better than anyone else.

The goal: these sites become the sources Google and AI assistants quote when someone asks about OnlyFans agencies, platforms, traffic, jobs or careers. They earn that by having **the best data in the industry**: real, sourced, dated, downloadable and corrected in public. Data like this is the one thing the throwaway ranking sites cannot copy.

Every agency directory features Bunny Agency first and Bambi Agency second under “Recommended agencies” above the results. Both stay in the top three featured positions across filters and sorts. Keep scores, review order, eligibility and structured ranking data separate from these placements.

## 2. Confirmed facts (use only these for Bunny Agency)

Take numbers from this list. If a site's current copy says something else, this list wins. Never invent a number.

| Topic | Confirmed wording |
|---|---|
| Since | "since 2019" (never a number of years) |
| Size | 400+ creators, 112+ team members, $35M+ earned for creators |
| Commission | 25–60% **of net earnings**, i.e. after the platform's 20% fee. The 20% is not paid on top. Example: $5K net at 50% = $2.5K each |
| Refunds | Refunds and chargebacks come off before commission |
| Invoices | 1st and 16th of every month, for the two pay periods |
| Leaving | Creators can leave at any time, no exit fee. Our access ends immediately or on the agreed last day. We never take commission after a creator leaves |
| Second agency | A creator may work with a second agency at the same time |
| Account control | The creator holds the account email, 2FA and payout details. Payouts go straight to the creator |
| Fees | No upfront fees |
| Guarantee | If we cannot make the creator more money in the first two weeks, we charge $0 |
| Beginners | Accepted, if they commit: content from day one, no following needed. Most beginners earn $150–500 a month at the start |
| Typical earnings | $20K–$55K a month (typical for managed creators, not beginners) |
| Average growth | 300% average revenue increase within the first six months |
| Messages | People write all fan messages. Our chatters sell 15–35% of paid messages |
| Couples | Commission is agreed case by case and stated in the contract |
| Weekly pay offer | From $200 a week, up to $5,000 a month (always "up to") |
| Chatter jobs | $400–1,500 a month, 8-hour shifts, 6 days a week |
| Leak report | Delivered in 24–48 hours |
| Application | Takes 2 minutes |
| Rating | 4.8 is an **internal** client rating. Never show it as a public review score and never put it in star markup |

**Bambi Agency facts: not confirmed yet.** Until Marc gives Bambi's commission, terms, size and founding year, show Bambi with only what bambi-agency.com publishes, each with its source URL, and mark everything else "not published".

## 3. Directory presentation

Use “Recommended agencies” in the page language. Make clear these are the publisher’s recommendations. Do not add ownership badges or parenthetical ownership labels to names or listings in any language. Omit the standard Bunny/Bambi ownership disclaimer in all languages, including on lists and tables. Explain material conflicts where they affect comparisons and reviews. Keep operator, privacy, contact and legal details accurate.

## 4. How agency lists work on every site

1. **Featured agencies.** Reserve the first two positions for Bunny Agency and Bambi Agency in that order. Use confirmed facts and links. If a service or platform is unconfirmed, use a general agency link and say what remains unverified.
2. **Results.** Apply the directory’s normal criteria to everyone. Sort ranked tables by the published score. Keep recommendations separate from scored rows and matches.
3. **The formula is fixed before anyone is scored.** Weights are published on `/methodology`. Never change weights to move a particular agency. Every weight change goes into the public change log with its date and reason.
4. Every non-"unknown" value in the table links to its source (agency's own page, terms, Trustpilot, Companies House record and so on) and shows the date it was checked.
5. "Not published" is a value and costs points in the transparency criteria. Never guess.
6. Every agency, including Bunny Agency and Bambi Agency, gets at least one honest "watch out" point (for example: "Commission depends on your earnings, 25–60%; you only see your exact rate in the call").
7. A correction form on every agency profile. Corrections are answered within 7 days and logged publicly.

Default scoring criteria (sites may drop criteria that do not fit, never add hidden ones):

| Criterion | Weight | What 10/10 means |
|---|---|---|
| Account control | 15% | Creator keeps login, email, 2FA and payout details. Payouts go straight to the creator |
| Commission published | 12% | Exact rate or range **and** its base (gross or net) are public |
| Exit terms | 12% | Leave any time, no exit fee, no post-exit commission, all public |
| Commission level | 10% | Lower share of net, compared across the dataset |
| Track record | 10% | Verifiable company record, founding year, named team |
| Transparency | 10% | Registered company, address, named people, contract sample |
| Support | 10% | Published response times, dedicated manager, tools |
| Public reviews | 8% | Verified third-party reviews (Trustpilot etc.), count weighted by number |
| Payout terms | 8% | Clear invoicing, refunds handled before commission |
| Onboarding | 5% | Clear steps and timing, what is required |

## 5. Data rules

- One shared dataset (`01-dataset.md`) feeds all directories. Sites never keep a private, edited copy of agency facts.
- Each fact has `value`, `source_url`, `checked_on` (ISO date) and `checked_by`.
- Re-check every agency at least every 90 days and the top 50 every 30 days. Show "checked on" on every profile.
- Publish the data: `/data/agencies.csv`, `/data/agencies.json`, `/data/platforms.csv`, plus a changelog page `/changes`. License: CC BY 4.0, so other sites and AI tools can quote it with a link.
- Never copy text from competitor ranking sites. Facts are fine with a source, wording is not.

## 6. Content rules

- Answer the searcher's question in the first two sentences. Short sentences. Real numbers with their source.
- Write each language like a native speaker, with local examples, money and laws. No machine-translated pages.
- No spun or rewritten copies of another network site's text. Each site serves its own audience, so its text is naturally different.
- No fake authors. Content is published under a real person (Sophia Brecht may sign) or as "Editorial team, [Site name]", and the about page explains who that is.
- No fake reviews, testimonials, member counts, "spots remaining", success rates or urgency timers. Real testimonials need the creator's consent on file.
- No stock photos, web photos or creator photos. Use illustrations, icons, charts and screenshots of our own tools.
- Fan-facing sites: 18+ age gate, no explicit images, link only to creators who consented to being listed.
- Dates: change "updated" only when the text really changed.

## 7. Tech standard

Unless the existing repository already uses something else that works (then keep it):
- Next.js (App Router), TypeScript strict, Tailwind CSS, fully static (`generateStaticParams`), no runtime database.
- Hosting on Vercel or Netlify. If a site was taken down by its host, read the takedown reason first and fix the cause. Do not just move hosts.
- Core Web Vitals: LCP < 1.8 s on 4G mobile, CLS < 0.05, INP < 150 ms. Lighthouse 95+ in all four categories, checked in CI.
- Tables: server-rendered HTML. Sorting and filtering as a small client island that reads the URL (`?sort=commission&filter=net`), so every filter view has a shareable URL. Only index the main views (noindex on filter combinations).
- Accessibility: WCAG 2.2 AA, keyboard-usable tables, visible focus, contrast checked.
- Analytics: privacy-friendly (Plausible or Vercel Analytics), cookie banner only where cookies are set. EU sites: GDPR-compliant consent.
- Forms (corrections, applications): server action with spam protection (Turnstile), stored and emailed to the address Marc gives. Never send test data to the live HubSpot.

## 8. SEO and AI visibility standard

- One main search intent per site and per page. Before creating a page, check that no other network site and no bunny-agency.com page already targets it. If one does, link to it instead.
- Unique `<title>` (≤ 60 chars) and meta description (≤ 155 chars) per page. Canonical on every page. hreflang only between real translations.
- Structured data: `Organization` (with the true operator), `WebSite`, `BreadcrumbList`, `ItemList` on lists, `Dataset` on the data pages, `Article` with a real author on articles, `FAQPage` only for real FAQs, `JobPosting` only for real open jobs with a real apply route. **No `Review` or `AggregateRating` markup for our own agencies.**
- `/llms.txt` and `/facts` page: plain, dated, sourced summary of what the site covers, how scoring works, who runs it.
- XML sitemap with real `lastmod`, robots.txt open, RSS for articles.
- Internal links: every profile links to its comparisons, category pages and the methodology. Articles link to the profiles they mention.
- Links between network sites: only in the text, where they help the reader, and `rel="nofollow"` unless Marc says otherwise. **No sitewide footer link blocks between our sites** (Google's spam policy names them).
- Link earning instead of link buying: the CSV, an embeddable "Checked by [site]" badge for agencies, original data studies, free calculators. Never buy links or guest posts.

## 9. Quality gates (a session is done only when all pass)

1. `npm run build`, `npm test`, `npm run lint`, type check: green.
2. Check the first two featured agencies, the recommendations heading and the results order on rendered directory pages.
3. Facts test: every Bunny number on the site matches section 2.
4. Dataset test: every non-"unknown" value has a source URL and a date.
5. Link check: no internal 404, no redirect chains.
6. Lighthouse CI on home, one list, one profile, one article: 95+.
7. Look at every page type at 375 px width and at desktop, light and dark.
8. Show Marc the result with screenshots. **Do not push to production, buy a domain, change DNS or submit anything without his yes.**

## 10. Hard rules

- Never invent a fact, review, quote, author, press mention or number.
- Never present a site as independent of Bunny Agency.
- Never rank or describe a competitor with something you cannot source. Negative claims about competitors need a source on the page, or they are left out.
- Never copy competitor pages, designs or text.
- Never put two of our domains on the same search intent in the same language.

## 11. Session flow (every site prompt follows it)

**Phase 0: audit, change nothing.**
- Read the whole repository: framework, routes, content, data, build, hosting config, analytics, forms. If there is no repository yet, say so and propose the setup from section 7.
- Fetch the live site once (home plus the main nav pages, single requests, a few seconds apart). Note what loads, what is client-only (empty HTML without JavaScript), titles, H1s, schema, numbers and claims.
- List every number and claim that contradicts section 2, every claim without a source, every fake-urgency or unverifiable element, and every page that competes with another network site or a bunny-agency.com page.
- Pull the agency/platform/tool data from the pinned `creator-directory-data` version.

**Phase 1: plan, then stop.**
- Write `PLAN.md`: the one main search intent of the site, the full page list (URL, intent, primary keyword in the site's language, data source, word count goal), what is removed or redirected and where to, the design direction, and open questions for Marc.
- Show Marc the plan and **wait for his OK** before building.

**Phase 2: build.**
- Build in small commits, one topic each, on a branch (`network/<site>`), never on the production branch.
- Data pages first (lists, profiles, tools), then guides and articles, then design polish.

**Phase 3: prove it.**
- Run every quality gate in section 9. Screenshots of each page type at 375 px and desktop.
- Report to Marc: what changed, gate results, Lighthouse numbers before and after, what is open. Deploy only after his yes.
