# 3.3 · Ready for BigMarc/bunny-directory (2026-12-29, second pass)

Details in [LANDING.md](LANDING.md). Nothing pushed or deployed.

**First pass:**
- Committed the planning files and the work left by the build step (build, 345 tests, lint passed first).
- `origin` is BigMarc/bunny-directory; GitHub `main` is already an ancestor, no merge.
- Dataset vendored: `vendor/creator-directory-data-1.1.0.tgz`, lock file renewed with pnpm.
- Host kept (BunnyHost app `bunny-directory-web`). Added `/health` and `.dockerignore`; the Dockerfile now passes
  `CREATOR_RELATIONSHIP` and no longer ships the raw image cache, which made every public build fail.
- Proven in a fresh `/tmp` clone: Docker image (public URL, empty roster) and `/health`, install, tests, lint.
- MANIFEST row corrected to "reworked + sections".

**Second pass:**
- Committed source changes left by an earlier step (348 tests, 36 files, all pass; 111-page fixture build passes).
- Upgraded dataset from 1.1.0 to 1.2.0 (`vendor/creator-directory-data-1.2.0.tgz`), removed old tarball,
  renewed `package.json` and `pnpm-lock.yaml`.
- Fetched origin: `main` still an ancestor of `network/2027` (28 commits ahead), no merge needed.
- Proven in a fresh `/tmp` clone: `pnpm install --frozen-lockfile`, `pnpm test` (348/348), `FIXTURES=1` build
  (111 pages) — all pass with no path outside the clone.
- Updated LANDING.md with dataset 1.2.0 details and fresh verification.

**Open:**
- `bunny preflight` fails on the pnpm lockfile (BunnyHost wants npm); 4 new build args needed.
- Creator, city and category pages go 404 at the next deploy until the roster sends consent fields.
- Deploy path not changed: hand-built image or switch to npm workspaces before `bunny up`.

# 2S.23 · Free access, trials and safety

**Passes 2–5 are in [SEO-RESULTS.md](SEO-RESULTS.md).** They supersede the software pricing gaps, agency ranks, excerpts, test counts and final measurements below. Keep the original baseline and the completed 2.23 handoff for comparison.

## Pass 1 · Local baseline and implementation

**29 December 2026 · PASS locally · BLOCKED for launch.** All 111 pages in the populated preview are noindex. No live changes, submissions, feed refresh, new tracking, search-performance claims or real creator evidence. Work stays uncommitted on `network/2027` at `8d6c62a`. The original 2.23 report follows for history. Its release instructions, software blocker, disclosure, counts and scores are superseded here.

**The fan task** is to distinguish a free subscription from a temporary offer, work out what could be charged, find the relevant end and cancellation dates and decide whether to proceed or report the listing. The test stops at finding the terms or reporting instructions. No payment, personal browsing history, outbound click measurement or account access is needed.

[Free or paid](screenshots/2s23/01-free.png) · [Check an offer](screenshots/2s23/02-check.png) · [Check the address](screenshots/2s23/03-link.png) · [Report a problem](screenshots/2s23/04-report.png) · [Filter creator tools](screenshots/2s23/05-tools.png)

## 1 · Baseline and intent

**PASS.** Read the approved defaults, plan, audit, prior report, network manifest, review and final assessment. Compared the existing working tree and build, including the unfinished software work, before editing. Preserved the pending brief, plan, prompt, editorial notes and implementation work. Evidence, rendering and adverse-case checks ran in parallel with separate scopes. One integrator built and tested the combined tree. Shared evidence was read only. The lockfile and deployment files are unchanged.

- **BLOCKED handoff.** `../SEO-INTENTS.md` was absent. `../SEO-FINAL.md` listed the handoff as queued. Reconstructed the boundary from the user brief, `../REVIEW.md` items 3, 25 and R6, `PLAN.md` defaults 1, 2, 10 and 28, and `../../creator-directory-data/SEO-DATA.md`. English fan access and safety belong here. CheckMyGirls retains submissions and platform selection. Generic tools discovery belongs to the existing network toolbox. No new directories, translations, forms or URL families.
- **N/A demand data.** No authorized local aggregate Search Console, analytics or Bing export found. Search and primary help pages suggest two different tasks. A visitor asking “is it free?” needs a zero-spend check. Someone asking when a trial ends needs to separate the claim deadline, personal expiry, renewal and cancellation cutoff. These are hypotheses. No result or audience estimates follow from these checks.
- **PASS before edits.** Astro production build with 48 synthetic inputs produced 111 HTML pages, including software and 404, 44 visible entries, 26 free links and 18 trial links. English verification reported zero violations, 3,398 B gzipped CSS and an empty sitemap. The earlier 110-page result excluded software. A first visit passed the age prompt and reached free pages and removal instructions. Sending a request was disabled. The baseline browser served only synthetic renditions. The original harness fell back to the private image cache.
- **Resolved locally.** Refreshed the installed file dependency from the existing checkout with `pnpm install --offline --frozen-lockfile --ignore-scripts`. This also picked up a newer shared evidence snapshot. The final installed agencies, research, weights, tools and platforms files match the shared exports byte for byte. No edits to that repository.

## 2 · Decisions, sources and coverage

The home comparison precedes the directory. Free access explains how two optional $6 unlocks can cost more than a $10 subscription and when that comparison is valid. The trial checklist distinguishes a claim-by date, a personal renewal date and the deadline to cancel. Both lead to safety, verification, date policy, contact and removal. Cards show the platform and a recorded link date or “unknown”. A list build date and a separate entry date never certify an active offer. The two retained articles link back to the decision and safety checks.

**Evidence checked 29 December 2026.** The [OnlyFans terms](https://onlyfans.com/terms) distinguish pay-per-view from subscription access and describe paid renewal exceptions. Their direct-service trial definition does not settle a creator’s individual promotion. **BLOCKED direct retrieval** of OnlyFans help and terms during research. Used the shared dated HTTP 200 copy of the terms. Older editorial help citations were not all independently re-fetched. No invented billing descriptor, eligibility rule, number of uses, post-trial price or refund promise.

- Fansly distinguishes [following and subscribing](https://help.fansly.com/en/articles/12313819-difference-between-following-and-subscribing), [creator trials](https://help.fansly.com/en/articles/12327564-free-trials-or-lifetime-subscriptions) and [managing renewals](https://help.fansly.com/en/articles/12314322-managing-subscriptions).
- Fanvue distinguishes [link limits](https://help.fanvue.com/en/articles/7860789-how-do-i-create-a-free-trial-link), [subscription terms](https://help.fanvue.com/en/articles/7860795-how-do-fanvue-subscriptions-work) and [cancellation](https://help.fanvue.com/en/articles/7860541-how-do-i-cancel-a-subscription). The guidance remains platform-specific.
- [FTC trial advice](https://consumer.ftc.gov/articles/getting-and-out-free-trials-auto-renewals-and-negative-option-subscriptions) and [phishing guidance](https://consumer.ftc.gov/articles/how-recognize-avoid-phishing-scams) inform the checks for costs, reminders, suspicious destinations and unexpected charges.
- **BLOCKED shared fields.** In `dist/platforms.json` the rows with `slug` equal to `onlyfans`, `fansly` and `fanvue` lack `free_trials`, `free_pages`, `billing_descriptor` and `fan_refunds`. Keep the trial hold until there is dated, applicable evidence and clearance under Q28. No live offer was tested.

### URL inventory

**PASS.** Counts below use the 48-input build. The last column is a conditional calculation with `createSite` in memory. It does not open the preview or authorize publishing fixtures. All current HTML has English language metadata, adult and RTA ratings, noindex and a self-canonical. No cross-language alternates. Staging `_manifest.json` and `_indexnow.json.changed` are empty, and `sitemap-index.xml` lists no URLs.

| Template and task | Built | Would qualify under launch rules |
|---|---:|---:|
| Home `/`, compare three kinds of access | 1 | 1 |
| Hub `/free-onlyfans/`, check subscription and extras | 1 | 1 from 10 free links |
| Hub `/free-trials/`, check dates and leave an offer | 1 | 0 held |
| Hubs `/new/` and `/best/`, sort by record date or detail | 2 | 2 from 10 entries and 20 eligible entries respectively |
| Hub `/city/[city]/` and `/category/[tag]/`, narrow listings | 44 | 0, each below 10 eligible profiles |
| Hub `/category/[tag]/[city]/` and numbered hub pages | 0 | Both parents and 10 eligible matches required. Page 2+ stays out |
| Creator `/creators/[slug]/`, inspect permissions, links and related entries | 44 | 41 |
| Magazine `/magazine/` and Article children `onlyfans-search-not-working` and `is-onlyfans-anonymous-billing-privacy` | 3 | 3 |
| Article statics `/safety-for-fans/`, `/how-we-verify/`, `/update-policy/`, `/about/`, `/facts/` and `/creators/` | 6 | 6 |
| Article statics `/contact/`, `/removal/`, `/dmca/`, `/privacy/`, `/cookies/` and `/terms/` | 6 | 6 |
| Article `/creators/management/` and dedicated static `/software/` | 2 | 0 held |
| `404.html`, recover or reach removal | 1 | 0 |
| **Total** | **111** | **60 conditional** |

`/llms.txt` and `/facts/` use the same dated facts, with primary references and correction routes. No creator feed, public account API, platform directory, active foreign locales or indexing submission was added. `robots.txt` retains query and API exclusions. Every regular page was reachable in at most two clicks. Scanned 4,325 internal link occurrences including 217 fragments, with no broken targets or duplicate titles or descriptions. Only the error page was intentionally outside navigation. The temporary launch model passed the content, link, depth, eligibility and sitemap checks. Across the 41 eligible profiles the maximum pairwise five-word Jaccard similarity was 0.248 against the 0.80 limit.

## 3 · Eligibility and removal

**PASS.** `packages/core/site/load.ts` and `packages/data/public-record.ts` project the same eligible snapshot for HTML, schema, verification and the image allowlist. Permanent suppression remains effective with an alternate input folder. The ingest pipeline checks consent before processing a photo, ignores other sources’ unchecked destinations and rejects conflicting duplicates from one adapter. The normalizer, public URL map, score weights and numeric index thresholds are unchanged.

| Synthetic production build | HTML | Visible | Free / trial | Eligible in memory | Image files | Result |
|---|---:|---:|---:|---:|---:|---|
| 48 standard | 111 | 44 | 26 / 18 | 60 | 36 | PASS |
| 11 mixed permissions and dates | 30 | 2 | 1 / 1 | 17 | 6 | PASS |
| 61 common city and tags, repeated facet | 97 | 61 | 61 / 61 | 85 | 6 | PASS |
| Empty | 23 | 0 | 0 / 0 | 16 | 0 | PASS |

- Rejected missing adult verification or source, absent or withdrawn consent, suppression flag and hash, prohibited content, unsupported destinations, and missing explicit English despite location. Invalid, future or missing dates do not validate trials. An isolated banned tag stopped the build as required. Identity collisions fail before rendering. Mocks verified withdrawal on a second ingest, including no image fetches. In the mixed build all excluded markers, the denied city and the unused test image hash were absent across output paths and bytes, including HTML, structured data, assets, text files, XML and both JSON files.
- A 30-day check survived. A 31-day trial-only entry disappeared. A separately permitted free link survived without its stale trial. The standard pool includes nine entries with both link types, nine with unknown link dates, ten without a public city and six without a photo. Simulation is labelled, creator and social destinations are disabled, and fixture profiles, counts and creator lists are withheld from Person, ProfilePage, FAQPage and ItemList markup.
- Tested 57 versus 60 points after projection and two versus three varying fields. Tested 9/10 free, new, city, category and combined hubs, both parent failures and 19/20 best. Repeated tags do not multiply counts or related scores. Related results omit self, ineligible and unrelated candidates. The 61-entry case verified 48 per page, new capped at 60, best at 30, disjoint results, previous and next links, self-canonicals, distinct metadata and exclusion of pagination from the sitemap. Unchanged list content keeps its hash across consecutive build dates.
- **PASS local mapping.** Both slash variants of `/magazine/free-onlyfans-vs-free-trials/` map to `/free-trials/`. The old `how-to-find-onlyfans-creators` and `onlyfans-creators-by-city-guide` magazine paths map to `/`. All six 301 sources are absent from output and the targets exist. The Caddy configuration also retains www normalization and `/es` and descendants as 410. Five missing paths in the static harness produced 404 and led to removal. **BLOCKED runtime verification** of Caddy redirects, 410 and custom 404 delivery. No Caddy binary was available, and the harness serves `404.html` itself. No host configuration was changed.

## 4 · Software and agency evidence

**PASS software utility.** `/software/` has a dedicated Astro route. The catch-all omits it, and only this route loads the shared filter code and styles. The creator page and footer lead to it. Its worked example tests retiring a trial button while leaving the free link working. Fans can return to the trial guide. It remains a noindex utility under the network ownership default. The shared grid alone would duplicate network content if opened for search.

- Preserved `creator-directory-data/software/index.js`, `filters.js`, `style.css` and their underlying data. Q10 withholds `bink-bio` pending the relationship decision. The 21 visible vendor rows match 21 ItemList entries in order, names and URLs. Checked 51 known category, pricing and platform fields against source addresses and dates. Eighteen rows have pricing text and three show unconfirmed pricing. A missing platform field does not imply support. No tool is treated as an agency.
- `dist/tools.json` has field gaps. For `slug=getallmylinks`, `pricing.value` lists $9 and $29 plus a 14-day trial but omits the interval and `pricing.quote` captures only $9. [Vendor prices](https://try.getallmylinks.com/) show monthly and annual choices. For `agencykey`, `pricing.value` omits the period. Its [calculator](https://agencykey.com/) starts at $10 per month for one account. For `creatorhero`, `pricing.value` omits the period and scaling basis. Its [estimate](https://www.creatorhero.com/) starts at $39.99 monthly for one creator and depends on revenue. The page adds these dated explanations from vendor pages saved with HTTP 200 on 29 December 2026 without altering shared rows. For `link-me` a [seven-day trial](https://link.me/) applies on monthly plans. The subsequent price is unknown.
- Both viewport sizes passed in-page navigation, the three-tool shortlist, category, name, platform, reverse sort, zero matches with the table hidden, query reload, reset to 21, keyboard focus return and clean canonical. The table is available without JavaScript and inactive controls stay hidden. The “use client” directive warning is from Vite ignoring a Next directive in shared code. The built filters work.

### 2.99 agency check

**PASS placement and reproducibility.** `/creators/management/` is the only agency comparison. “Recommended agencies” precedes Bunny Agency and Bambi Agency in that order, with the financial relationship, source links, cautions and editorial notes. Then come the ten highest scores. Checked headings, order, removal of retired copy, all ten ranks, websites and scores in HTML. No recommendation is appended to results or scored because of ownership. No own-brand Review or AggregateRating, agency recommendation schema or match boost. Agency filters, sorts and matching are **N/A** on this fixed table.

Eligibility is the full 343-row dataset with a finite score and a published rank, as in `PLAN.md` and the network final assessment’s method A. Of these, 305 sites were readable and 75 had a usable rate. The evidence date is 29 December 2026. Research methodology 1.1.0, weights 1.0.0, valid through 28 January 2027. The source `dist/agencies.json` SHA-256 is `ed6f8b84b7035293e66be071d42f4e93441e43a0ddc7737451595aabe76774b4`. The build checks that hash against `dist/research.json` and the weight versions against `dist/weights.json`.

| Agency | Eligible | Score / 100 | Rank | Third place | Points short | Target |
|---|---|---:|---:|---|---:|---|
| Bunny Agency | Yes | 61.6 | 11 | Lumina Connect 71.1 | 9.5 | MISSED |
| Bambi Agency | Yes | 46.2 | 36 | Lumina Connect 71.1 | 24.9 | MISSED |

Independent calculations checked the ten criteria, weighted totals and competition ranks across all 343 rows. Zero mismatches. Equal scores share a rank, ordered by English name then slug. There are 31 tied ranks, none at third, in the top ten or at either brand. Both have a sourced ceiling of 60% of net. Nineteen comparison rates are higher and 16 others tie each brand. The commission-level result is 3.6/10 for each. As a sensitivity check, the separate English ranking site’s six-of-fifteen evidence rule yields 61 eligible agencies. Bunny has 11 known keys and Bambi eight. Both ranks and third place remain the same. No subset was substituted for this page’s published comparison.

The earlier local snapshot had Bunny 58.6 at 14 and Bambi 54.0 at 23. Both missed Noblesse Studios at 70.9 by 12.3 and 16.9 points respectively. The shared evidence update changed those figures. No weights, competitors or eligibility criteria were changed to move a brand.

**Evidence gaps.** Inspect `dist/agencies.json` for the slug and dotted field and `dist/research.json` → `withheld` for the reason where recorded. The response window for Bunny concerns applicants. It cannot establish `support.response_time` for existing clients. `payouts.invoice_schedule`, `payouts.refunds_before_commission` and `contract.exclusivity` lack public confirmation. Bambi’s `contract.notice_period_days` is individually agreed. `account_control.login_holder`, `account_control.twofa_holder` and `contract.post_exit_commission` lack usable proof. `legal.named_people` and `creators_claimed` remain withheld. Neither brand earns public-review points. Request applicable, dated evidence before reconsidering any unknown. A missing term does not establish a negative.

## 5 · Verification and limits

**PASS browser journey.** At 375 × 812, confirm age, open free pages, tap through to `/free-trials/#check-offer`, follow `/safety-for-fans/#check-link`, then reach contact and removal. At 1280 × 900 the same journey works with clicks. The age dialog resists Escape, remembers confirmation on navigation and works without scripting through its local dialog control. The phone journey left only the age timestamp in local storage and no cookies. No external interaction took place. All five expected excerpts in the newly available `../SEO-QUESTIONS.csv` matched the main content in local HTML, including the free-plan question. External visibility is untested.

### Mobile measurements

One default mobile Lighthouse run per route before edits and one final run, local production HTML, gzip, fresh visits with the age question visible. Node 22.24.0, pnpm 10.33.0, Astro 5.18.2, Lighthouse 13.9.1, Playwright Core 1.66.1, axe 4.14.1. Separately measured a cold 375 × 812 touch context at DPR 2 after confirming age, cache disabled by request routing, at network idle. Transfer sizes include headers. Inline script bytes are raw executable text within HTML, excluding JSON-LD. No separate JavaScript transferred on any of these pages. Image transfers reflect viewport and loading distance and can vary.

| Route | LCP seconds before → after | Image B before → after | HTML B before → after | Inline JS B before → after |
|---|---:|---:|---:|---:|
| Home | 0.9 → 0.9 | 11,578 → 7,662 | 7,797 → 6,177 | 460 → 460 |
| Free | 0.9 → 0.9 | 11,578 → 9,604 | 8,102 → 5,991 | 460 → 460 |
| Trials | 0.9 → 0.9 | 9,636 → 7,730 | 8,232 → 6,128 | 460 → 460 |
| Synthetic profile | 0.9 → 0.9 | 8,359 → 8,359 | 4,335 → 4,190 | 460 → 460 |
| Billing article | 0.8 → 0.8 | 0 → 0 | 4,660 → 4,655 | 460 → 460 |
| Software | 0.9 → 0.9 | 0 → 0 | 5,766 → 6,046 | 2,081 → 2,081 |

**PASS** performance, accessibility and best practices 100 throughout. CLS 0, TBT 0 ms. **FAIL** the ≥95 SEO target by design. SEO 63 throughout with only `is-crawlable` failing for noindex. No audit was skipped. CSS transfer changed from 2,276 to 2,410 B on regular routes and 3,998 to 4,198 B on software. Combined built CSS is 3,598 B gzipped. The preview omits synthetic entity markup and outbound links, so payload savings cannot be assumed with production records. **N/A** real-user INP, rankings, AI citations and traffic.

### Reproduce locally

Use a fresh private temporary directory and generate the synthetic file there. These are local-only verification commands. Leave `SITE_URL` unset for verification so the domain-literal check reads the project example instead of flagging localhost. Keep `4321` free for the browser harness and run each check sequentially.

```sh
export SNAPSHOT_DIR="$(mktemp -d)" BUILD_DATE=2026-12-29 LOCALES=en FIXTURES=1
export ASTRO_TELEMETRY_DISABLED=1 X_ROBOTS_TAG="noindex, nofollow"
export SHOTS_DIR="$SNAPSHOT_DIR/shots"
unset SITE_URL INDEXNOW_KEY SEZNAM_WMT_CODE MANIFEST_DIR IMAGE_BASE_URL
unset SOURCE_HOPPYBUNNY_TOKEN SOURCE_CHECKMYGIRLS_API RAILWAY_API_TOKEN
unset ORG_NAME ORG_ADDRESS CONTACT_EMAIL CREATOR_RELATIONSHIP
node --input-type=module -e 'import {fixtureSnapshot} from "./packages/core/fixtures/snapshot.ts"; console.log(JSON.stringify(fixtureSnapshot("en")))' > "$SNAPSHOT_DIR/creators.en.json"
pnpm lint
pnpm typecheck
pnpm --filter ./locales/en check
pnpm test
pnpm build
pnpm verify en
node scripts/check-site.mjs
node scripts/check-site.mjs lighthouse
```

- **PASS** lint, root and English checks, 337 tests across 36 files with 100% data coverage, git whitespace check, 0 applicable gate violations in each build. Gate 8 is **N/A** for English-only output. Other locales’ old build folders were excluded. The root check warns about no root pages folder, as the actual pages are in the locale. The temporary initial manifest was empty.
- **PASS** axe, console, overflow and age checks on 56 populated and 12 empty viewport captures. Use a separate temporary `creators.en.json` containing `[]` and `EMPTY=1` for the empty browser run. The local browser harness reads existing test packages and serves only `dist` on loopback. Five selected screenshots are linked above. No real profile appears in evidence.
- **Resolved failures.** Shortened the creator and paginated trial titles. Restored twelve safe English profile variants and the cross-language regression check. The first touch capture read the previous URL too early. Waiting for the destination and network idle verified the final path and 375-pixel viewport at scale 1.

### Launch stays blocked

1. **BLOCKED** pending approved operator name and address, contact mailbox and the actual creator-client and link revenue disclosure. `packages/core/site/organization.ts` enforces `ORG_NAME`, `ORG_ADDRESS`, `CONTACT_EMAIL` and `CREATOR_RELATIONSHIP` for public hosts. No invented contact, endorsement or agency relationship. Confirm age controls, log retention and the ability to meet the seven-day correction and removal policy before release. The earlier live removal problem remains unverified and untouched.
2. **BLOCKED** until explicit adult evidence, site-specific consent and records are available. The roster adapter in `packages/ingest/adapters/hoppybunny.ts` reads `listingConsentAt`, `showCity`, `showPhoto` and `linksCheckedAt`. The other adapter cannot establish consent by itself. Require explicit English. A per-record date is not a test of every offer’s current availability. An authorized refresh and removal process still needs operational validation.
3. **BLOCKED** host packaging. `package.json` relies on `file:../../creator-directory-data` outside a standalone build context. Provide a pinned, accessible release through the approved deployment process. `Dockerfile` does not pass the disclosure argument and still copies `/app/data/images` to `/srv/img`. The raw folder has 43 files including a private manifest. The local build allows only visible primary renditions in `dist/img` and refuses a public build that would also expose raw cache files. The smallest packaging fix would serve only the filtered output and pass the authorized disclosure. It requires separate deployment approval. No hosting or image cache edits were made.
4. **N/A** Publication, indexing, messages and URL submissions are outside this task. All staging safeguards remain in place. The historical instructions below are not release approval.

---

# Report 2.23: build of freeonlyfanscreator.com (2026-12-29)

The new English site is built and committed on `network/2027`. All checks I could run here pass. Nothing was pushed or deployed. Every page is noindex. **The site cannot launch yet:** the operator, a contact address and creator consent are missing (see "What you need to decide").

## See this first

- **A second session is working in this folder.** It is adding a "Creator software" page (`/software/`) in `locales/en/legal.ts` and `locales/en/src/pages/[...slug].astro`. Those edits are not committed. With them, the build stopped when I tried it at about 08:17, because the installed copy of the dataset lacks `software/prices.js` (the file does exist in `creator-directory-data`). My commits build without errors. I did not touch or commit that work.
- **`BRIEF.md`, `PLAN.md` and `SITE-PROMPT.md` changed during my run,** also not by me. They are uncommitted too.
- **The new brief drops the standard ownership note.** It also says to explain conflicts that affect a comparison. `/creators/management/` ranks agencies and recommends our two, so I kept one short line there: "Advertisement. Bunny Agency and Bambi Agency are our own agencies." I advise against removing it.

## What was done

- **Content:** home, free pages, free trials, safety for fans, creators, agencies, about, how we verify, facts, contact, removal, DMCA, privacy, cookies, terms, update policy and two articles are rewritten. Facts about platforms have a source link and a check date.
- **Creators:** a creator appears only with a consent record. City and photo need their own permission. A trial link shows only if it was opened in the last 30 days. The creator's initial replaces a missing photo.
- **Agencies:** Bunny first and Bambi second under "Recommended agencies". The ten highest scores follow in a separate table. With the same formula, Bunny is 14th and Bambi 23rd of 343, and the page says so.
- **18+ question** on the first visit; the answer is kept for 30 days.
- **Removed:** claims we cannot prove ("verified", "checked by hand", "daily"), three articles and the Spanish edition. Old addresses redirect; `/es/` answers "gone".
- **Launch lock:** a public build stops if the operator name or contact address is missing. Pages stay noindex until `X_ROBOTS_TAG=all` is set.

## Checks

I ran these on a separate copy of my last code commit, with 48 made-up creators (44 visible).

| Check | Result |
|---|---|
| Types and lint | no errors |
| Tests | 326 of 326 pass |
| Build, locked (noindex) | 110 pages, 0 violations, 0 addresses in the sitemap |
| Build, open | 110 pages, 0 violations, 60 addresses in the sitemap |
| Build without any creator | 22 pages, 0 violations |
| Internal links, facts, sources, placeholder words, thin city and category pages | covered by the tests and build checks, pass |
| Browser check at 375 px and 1280 px | no sideways scrolling, no console errors, no accessibility errors found by axe |
| Largest page / stylesheet, compressed | 7.9 KB / 2.4 KB |

### Lighthouse (mobile, local)

| Page | Performance | Accessibility | Best practices | SEO | LCP | CLS |
|---|---|---|---|---|---|---|
| Home | 100 | 100 | 100 | 63 | 0.9 s | 0 |
| List `/free-onlyfans/` | 100 | 100 | 100 | 63 | 0.9 s | 0 |
| Profile | 100 | 100 | 100 | 63 | 0.9 s | 0 |
| Article (anonymity) | 100 | 100 | 100 | 63 | 0.8 s | 0 |

SEO is 63 only because the pages are noindex on purpose. Without that one check it was 100 on all four pages. There are no "before" numbers, because Lighthouse was never run on the live site.

### Screenshots

`screenshots/` has 64 pictures: every page type at both widths, plus five pages without creators (`empty-*`). The creators in them are made up. The site has one dark design, so there is no light version. I looked closely at a selection, not at all 64.

### Not checked

- The redirects and the `/es/` answer: Caddy, the web server, is not installed here.
- The site with real creators, and whether their trial links still work.
- Links to other websites were not all opened again.
- The hreflang check is skipped, because only English is built.

## What you need to decide

**These block the launch** (numbers from PLAN.md):

1. **Operator (3):** which company, and which address? The preview says "Operator not named yet".
2. **Consent (4):** which creators agreed to be on this site, and where is that recorded? Without records the lists are empty.
3. **Our interest (5):** are the listed creators our clients, or do we earn from their links? Nothing on the site answers this yet, and the build does not stop because of it.
4. **Contact address (6):** where do removal, copyright and correction requests go?

**Urgent on today's live site (7):** it shows real people and offers no way to ask for removal. Publish an address or take it offline. I changed nothing there.

**These can wait:**

- **Missing platform facts (28):** trial lengths, refunds and the name on the bank statement are not confirmed, and the pages say so. `/free-trials/` stays noindex even after launch. Official help pages on Fanvue and Fansly trials could be added to the dataset if you agree.
- **Agencies page:** it also stays noindex after launch, as planned.
- **Age check (31):** a lawyer should confirm that an "I am 18" button is enough for the UK, Germany and the US states you target.
- **Server logs:** the privacy page gives no storage time, because I do not know it.

## Technical work before launch

1. The CheckMyGirls export must send `listingConsentAt`, `showCity`, `showPhoto` and `linksCheckedAt`. Without `listingConsentAt`, nobody is shown.
2. The server cannot install the dataset from a folder on this Mac. It needs a GitHub version (question 29).
3. German, French, Hungarian and Czech are not built. Their texts still need the same clean-up.

## Launch order, after your yes

1. Set `ORG_NAME`, `ORG_ADDRESS` and `CONTACT_EMAIL`, and restart the refresh job.
2. Update the BunnyHost monitor, which looks for "OnlyFans Finder" on the home page.
3. Deploy, then check the redirects, the removal address and a few profiles.
4. Set `X_ROBOTS_TAG=all` for both build and server, and deploy again.
5. Add `/sitemap-index.xml` in Search Console.

Do not open today's live version to Google.

## Run it again

- Build: `FIXTURES=1 node scripts/build-site.mjs`
- Screenshots and browser check: `node scripts/check-site.mjs`
- Lighthouse: `node scripts/check-site.mjs lighthouse`

The last two use the browser tools installed in `../checkmygirls.com`.
