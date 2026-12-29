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
