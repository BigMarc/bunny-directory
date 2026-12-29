# Audit: freeonlyfanscreator.com

Phase 0, 2026-12-29. No site code was changed and nothing was published. Creator names are left out on purpose.

## Summary

1. **The code is found.** It is the private repository `BigMarc/bunny-directory`. The manifest had listed this site as "repo not confirmed".
2. **Search engines are told to ignore the whole site.** All 24 pages and files that loaded send `X-Robots-Tag: noindex, nofollow`. This is a safety switch in the code that was never turned off.
3. **The site is frozen.** It is a copy built on 2026-09-11, and the job that should refresh it is stopped. The site still says it is rebuilt every day.
4. **Creators cannot reach us.** The contact page says no address has been published. Removal, copyright and privacy requests all point to that page.
5. **"Verified" and "checked by hand" are not backed by the code** (section 4).
6. **The site calls itself independent.** It names no operator and does not say it takes its creators from CheckMyGirls, our own site.
7. **The Spanish edition makes false statements.** It presents 4 creators from US cities as creators who post in Spanish.
8. **The planned new pages overlap with checkmygirls.com** (section 6).
9. **The dataset has no fields for the facts this site needs most** (section 7).

There are no Bunny Agency numbers on the site, so nothing contradicts BRIEF.md section 2.

## 1. Repository

| Item | State |
|---|---|
| Source | `BigMarc/bunny-directory`, branch `main`, commit `c5ef0c1` (2026-09-11). BunnyHost's migration record names the same commit as the live one |
| This folder | Holds only the brief and the site prompt. The code is not here yet |
| Import test | Merging the GitHub repository into a temporary copy of this folder worked without conflicts |
| Code | Astro 5, TypeScript, one hand-written stylesheet, fully static, no JavaScript on the pages. pnpm, Node 22. Works well; keep it |
| Tests | 308 of 308 pass. Type check passes |
| Build | Passes with the built-in test data. The repository's own quality gates pass for English. I did not run them for the other languages |
| Gap in the gates | None looks for placeholder text. All 639 pages of the test build contain "ORG_NAME not set" |
| Languages | Code for six. English and Spanish are live, `/de/` returns 404 |
| Creator data | Not in the repository. The build reads it from the CheckMyGirls roster |
| Forms, analytics | None |
| Own rule | `CLAUDE.md` in that repository asks for written approval before web addresses or indexing rules change. PLAN.md serves as that request |

### Hosting

- Domain registered at Namecheap on 2026-09-11, renewal due 2027-09-11. DNS is there too, and mail forwarding is set up.
- The site runs on our own server (144.76.185.29), managed through the BunnyHost repository. It moved there from Railway on 2026-12-18.
- BunnyHost's record says the site serves 131 files copied from Railway and that the refresh job stayed stopped.
- **Monitoring trap:** BunnyHost raises an urgent alarm if the home page no longer contains "OnlyFans Finder". Changing that heading needs a change there at the same time.
- `bestonlyfanscreator.com`, which the README describes as a redirect, is not registered.

## 2. Live site

One request per page, at least 3 seconds apart. All text is readable without JavaScript, and pages answer in about 0.1 seconds.

| URL | Title | Words | Page's own setting |
|---|---|---|---|
| `/` | OnlyFans Finder — Search 5 Creators by City & Category (2026) | 849 | index |
| `/free-trials/` | OnlyFans Free Trials — 5 Active Trial Links (2026) | 633 | index |
| `/free-onlyfans/` | Free OnlyFans Accounts — 0 Pages Without a Paywall (2026) | 641 | index |
| `/new/` | New OnlyFans Creators — 5 Recently Added (2026) | 261 | index |
| `/best/` | Best OnlyFans Creators — Top 5 (2026) | 495 | noindex |
| `/city/chicago/` | OnlyFans Chicago — 2 Creators in Chicago (2026) | 321 | noindex |
| `/category/curvy/` | Curvy OnlyFans Creators — 2 Accounts (2026) | 296 | noindex |
| One creator profile | Name (@handle) — City | 401 | index |
| `/magazine/` | OnlyFans Guides — Finding, Checking and Following Creators (2026) | 353 | index |
| `/how-we-verify/`, `/update-policy/`, `/contact/`, `/removal/`, `/privacy/`, `/terms/` | Own titles | 230–392 | index |
| `/es/` | OnlyFans en Español — 4 creadoras verificadas (2026) | 858 | index |
| `/about/`, `/llms.txt`, `/sitemap.xml` | 404 | | |

- The server-wide noindex overrides the "index" setting in the last column.
- The sitemap is at `/sitemap-index.xml` and lists 23 English pages. City and category pages are already left out.
- Structured data exists, but its `Organization` name is also "Directory operator (ORG_NAME not set)".
- The roster had 9 creators on 2026-12-18; this site still shows 5.
- **Not checked:** whether the trial links still work, Lighthouse, Search Console, search volumes, the photos.

## 3. What the site prompt asked to fix

| Point | Finding |
|---|---|
| Placeholder | `ORG_NAME` was never set. It shows in the footer and the structured data |
| Age gate | Only a notice at the bottom of the page, after all content. It blocks nothing |
| Thin city and category pages | Already noindex and out of the sitemap, but from 6 (city) and 8 (category) creators. The brief asks for 10 |
| Creator count in the title | Shown at any size, even "0 Pages Without a Paywall" |
| Consent | No consent field in this code or in the CheckMyGirls database |
| Links | All creator links I saw go to onlyfans.com |
| "Verified" | See below |

## 4. Claims that need fixing

| Claim on the site | What I found | Proposed change |
|---|---|---|
| "5 verified creators" | "Verified" is a badge set in the roster. The code itself notes that it is not an age check | Remove, or say exactly what was checked |
| "Every listing comes from a source that recorded adult verification" | The code relies on OnlyFans and Fansly checking the ID of their creators. No check of our own is recorded | Say that, with a link to the platform's rule |
| "that source is shown on the profile" | It is not shown | Remove |
| "every link checked by hand", "rechecked on a schedule" | Nothing in the code checks links or records a check | Remove until it is true |
| "Last verified July 2026", "every link on this page was checked at the same time" | The date is when the roster entry was last edited | "Entry last changed" |
| "The index rebuilds every day" | Last build 2026-09-11 | Remove; show the real build date |
| "5 active free trial links" | Not checked since at least the September build | Show only links with a recorded check |
| "Online at the last check" | A setting made by hand in the roster | Remove |
| "independent directory" | We run it, and the creators come from our own roster | Name the operator and add the ownership note |
| "Every other directory … cluttered, ad-heavy and months out of date" | No source, and this site itself is months out of date | Remove |
| Removal "within a day" | No contact address and no rebuild | Remove until both exist |
| "a real person reads it" (contact page) | There is no address | Add an address |
| "six similar accounts" per profile | The profile I checked shows 4 | Remove the number |
| "a fixed list of 6" categories (home) | "How we verify" says 22 | Use one number |
| Trials convert to paid "unless you cancel" | Stated on several pages without a source | Check in the platform's help pages. This is the site's most important fact |
| What creators, banks and platforms can see; "you are not asked to upload documents to subscribe" | No sources. Age-check laws in some countries may contradict the last one | Add source and date, or remove |
| "The articles are written by us, from experience", "The magazine grows monthly" | All 5 articles carry the same date, 2026-09-10 | Remove |
| Spanish home: creators "que publican en español", "10 países" | The code adds every US creator to the Spanish edition. All 4 shown have US cities | Take the Spanish edition down |

No countdown timers, fake reviews or invented member numbers were found.

## 5. Legal and safety gaps

| Gap | Detail |
|---|---|
| Operator | Named nowhere |
| Contact | None, although the site publishes names, photos and cities of real people |
| Consent | No record. It must also cover this site, not only CheckMyGirls |
| Client relationship | Links are marked "sponsored". If the creators are our clients or we earn from them, visitors must be told |
| City | Shown on every profile I saw. A safety risk for creators |
| Age check | A simple "I am 18" button follows the brief. Some countries and US states ask for more. Needs a lawyer's view |
| Domain name | Contains the OnlyFans trademark. The repository's own docs call the domain "rented" and advise having a spare one |

## 6. Overlap with our other sites

Sources: the site prompts, the finished plans of sibling sites, and the bunny-agency.com sitemap (one request). I opened no page on bunny-agency.com.

| Topic | Also covered by | Proposed owner |
|---|---|---|
| Free trials, free pages | bink.bio blog ("Best Free OnlyFans Accounts [month]") | **This site.** The bink.bio plan agrees |
| Platforms for fans | checkmygirls.com `/platforms`, same reader and same language | **checkmygirls.com**, as its plan proposes |
| Where to find creators | checkmygirls.com, its main search for fans | **checkmygirls.com** |
| Getting listed as a creator | checkmygirls.com `/creators`, and it owns the roster | **checkmygirls.com** |
| Management for creators | The ranking site, bunny-agency.com, checkmygirls.com `/creators/management` | Those sites |
| Platform facts for creators | only-creators.com | only-creators.com |
| Safety and privacy for fans | No conflict seen in page addresses | **This site** |

## 7. Dataset

`creator-directory-data` was filled by another session while this audit ran. State at the end of this run:

- Committed at `f687143`, with score weights 1.0.0 and an export folder (`dist/`). It holds 266 agencies and 23 platforms.
- Platform facts are only partly filled. Examples: ID check rules for 9 of 23, content rules link for 12, payment methods for fans for 4.
- The schema has no fields for four things this site needs: free trials, free pages, the text on a card statement, and refund rules for fans. The checkmygirls.com plan asks for the same four.
- The local folder link works on this Mac only. Hosting needs a GitHub version; the repository has no remote yet.
