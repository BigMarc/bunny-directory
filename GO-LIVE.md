# GO-LIVE: freeonlyfanscreator.com

**Status: online, indexing on.** Live: hand-built image `bunny-directory:ffc31ef` (`main`: all guides plus the 2027 design),
deployed 2026-12-30 with Marc's approval: see "Published (2nd pass, 2026-12-30)" at the end.
The sections between here and "Published" are the state of 2026-12-29 and are kept as history.

## What happened

| Step | Done |
|---|---|
| Branch clean, tests pass (348/348), build works | yes |
| Indexing switches set to launched state | yes, PR #1 |
| Converted from pnpm to npm (bunny preflight passes) | yes, PR #2 |
| Code pushed, PRs opened and merged to main | yes |
| Deploy | **no** — BunnyHost inventory is stale |
| Prove on the real domain | **no** |

Merge commits on BigMarc/bunny-directory main: `fc16e19` (PR #1), `861094e` (PR #2).
Rollback point (pre-merge main HEAD): `c5ef0c1`.

## Current live state (before deploy)

| Address | Status | Notes |
|---|---|---|
| `https://freeonlyfanscreator.com/` | 200 | Old image of c5ef0c1. Title: "OnlyFans Finder" |
| `https://freeonlyfanscreator.com/` headers | `X-Robots-Tag: noindex, nofollow` | Old runtime default |
| `https://www.freeonlyfanscreator.com/` | does not resolve | No DNS record for www |
| `https://freeonlyfanscreator.com/robots.txt` | 200 | `Allow: /`, sitemap at real domain |
| `https://freeonlyfanscreator.com/sitemap-index.xml` | 200 | Old sitemap |

Domain: A record `144.76.185.29` (BunnyHost). No www record. No DNS change needed.

## Indexing changes (merged, PR #1)

Three files:

- `locales/en/site.config.ts:39`: `open` defaults to `true` unless `X_ROBOTS_TAG` is set to something other than `all`.
- `railway/Caddyfile.single`: runtime `X-Robots-Tag` header defaults to `all`.
- `scripts/check-site.mjs:32`: local server matches Caddyfile.

Pages PLAN.md keeps noindex: `/free-trials/`, `/creators/management/`, `/software/`.

## npm conversion (merged, PR #2)

- `pnpm-lock.yaml` → `package-lock.json`
- `workspace:*` → `*` in all 8 workspace packages
- `Dockerfile`: `npm ci` replaces `corepack enable` + `pnpm install --frozen-lockfile`
- `build-site.mjs`: `npm -w` replaces `pnpm --filter`
- `pnpm-workspace.yaml` kept for workspace root detection in load.ts
- `bunny preflight`: passes ("Ready for bunny up")

## Build variables

Found from BRIEF.md and other network sites (onlyfans-couple-agency.com, loyalfans-agency.com):

| Variable | Value | Source |
|---|---|---|
| `ORG_NAME` | `Bunny Agency LLC` | BRIEF.md §1 |
| `ORG_ADDRESS` | `1309 Coffeen Avenue STE 1200, Sheridan, Wyoming 82801, United States of America` | onlyfans-couple-agency.com and loyalfans-agency.com source code |
| `CONTACT_EMAIL` | `info@bunny-agency.com` | onlyfans-couple-agency.com source code |
| `CREATOR_RELATIONSHIP` | `Some listed creators are managed by Bunny Agency or Bambi Agency, which the publisher operates.` | Derived from legal.ts disclosure and BRIEF.md |

Could not set these — `bunny variables set` requires a deployment binding that does not exist yet.

## Why the deploy is blocked

### BunnyHost inventory is stale

`bunny doctor` reports "Coolify inventory: stale". `bunny up` exits 7 with "Reconcile inventory before selecting the service."

**Fix:** check the BunnyHost worker connection in the dashboard. The service dashboard is at:
`bunny open service --service bunny-directory-web`

Once the inventory is reconciled, the deploy path is:

```sh
# 1. Set up the GitHub Actions deploy workflow
bunny up bunny-directory-web --domain freeonlyfanscreator.com

# 2. Pull the workflow commit that bunny up adds
git pull

# 3. Set the build variables (these are build-time ARGs in the Dockerfile)
bunny variables set --service bunny-directory-web \
  'ORG_NAME=Bunny Agency LLC' \
  'ORG_ADDRESS=1309 Coffeen Avenue STE 1200, Sheridan, Wyoming 82801, United States of America' \
  'CONTACT_EMAIL=info@bunny-agency.com' \
  'CREATOR_RELATIONSHIP=Some listed creators are managed by Bunny Agency or Bambi Agency, which the publisher operates.'

# 4. Apply variables and redeploy
bunny variables apply
bunny up --redeploy
```

**Note:** build variables are runtime-only in BunnyHost (bunny guide §5). The Dockerfile passes them as `ARG`s, so they reach the build step. But the BunnyHost CI build gets no variables — the build script pulls the roster itself. If the roster source tokens (`SOURCE_HOPPYBUNNY_TOKEN` etc.) are not set, the build produces 0 creators and 22 static pages.

### Roster has no real creators

The local `data/creators.en.json` contains only 48 fixture entries. A production build without roster source tokens and without fixture mode produces 0 creators. Creator profiles, city hubs and category hubs return 404 until the roster sends consent fields.

## Nothing handed to the other Mac

No DNS changes needed — the domain already points at BunnyHost.

## What Marc must do

1. **Fix the stale BunnyHost inventory** in the dashboard (the worker/Coolify connection).
2. **Run `bunny up bunny-directory-web --domain freeonlyfanscreator.com`** — this installs the GitHub Actions workflow and creates the deployment binding.
3. **Verify the four build variables** above are correct and set them.
4. **Set roster source tokens** (`SOURCE_HOPPYBUNNY_TOKEN` or `SOURCE_CHECKMYGIRLS_TOKEN`) so the build pulls real creators.
5. **Deploy and verify** the live site shows the new code with indexing on.

## Published

**Date:** 2026-12-30. **Online:** https://freeonlyfanscreator.com/, indexing on.

- **Merge commit:** `58d55c3` on BigMarc/bunny-directory `main` (PR #3, merge commit, no squash). It merged `main` (`e562cc1`) into
  network/2027, which added only the updated go-live notes. Nothing changes for readers.
- **Deployed version:** BunnyHost app `bunny-directory-web` (project HoppyBunny, `running:healthy`) runs the hand-built image
  `127.0.0.1:5000/bunny-directory:861094e`. Its source differs from `58d55c3` only in the CI workflow, the Dockerfile's `FIXTURES`
  default, one test and this file: no page source. A clean build of `58d55c3` (`npm ci`, empty roster, the live operator
  values, public `SITE_URL`) gives the same 23 pages and the same sitemap URLs, and home, about, free-trials, contact, magazine and
  creators/management match the live HTML line for line (dates excluded). **No new image was needed and the server was not changed.**
- **Way back:** nothing was deployed, so there is nothing to roll back. Code: `git revert -m 1 58d55c3` (docs only). Image before
  the 2027 rework: `127.0.0.1:5000/bunny-directory:c5ef0c1-railway`.

### Checks (2026-12-30, real domain)

| Check | Result |
|---|---|
| `npm ci`, `npm test` on `58d55c3` | pass, 348/348 tests in 36 files |
| Build of `58d55c3`, public `SITE_URL` | pass, 23 pages; home `index,follow`; robots.txt names `https://freeonlyfanscreator.com/sitemap-index.xml` |
| `npm run verify` | 5 violations, all from before this merge: magazine index 121 words (gate 10), `/agency-comparison/` JSON-LD without `inLanguage` (gate 15), domain literal in `locales/en/public/agency-comparison/index.html`, `GO-LIVE.md` and the worktree's `.git` file (gate 22) |
| `/` | 200, `X-Robots-Tag: all`, meta `index,follow`, "Free OnlyFans Pages, Trials and Paid Access (2026)", canonical on the apex |
| `/about/`, `/contact/`, `/creators/`, `/facts/`, `/safety-for-fans/`, `/how-we-verify/`, `/magazine/`, `/privacy/`, `/terms/`, `/removal/` | 200, indexable |
| Magazine: two newest articles (`/magazine/onlyfans-search-not-working/`, `/magazine/is-onlyfans-anonymous-billing-privacy/`) | 200, indexable |
| Kept out on purpose: `/free-trials/`, `/creators/management/`, `/software/` (PLAN.md); `/free-onlyfans/`, `/best/`, `/new/` (index gate, 0 creators); `/agency-comparison/` | 200, `noindex` |
| `/robots.txt`, `/sitemap-index.xml` (16 URLs, all on the apex), `/health` | 200 |
| Old addresses: `/magazine/free-onlyfans-vs-free-trials/` → `/free-trials/`; `/magazine/how-to-find-onlyfans-creators/` and `/magazine/onlyfans-creators-by-city-guide/` → `/` | 301 as LANDING.md says |
| `/es/` | 410 |
| `www.freeonlyfanscreator.com` | 301 to the apex (path kept) |
| Forms | only the 18+ `<form method="dialog">`, as intended |

### Still open

- **No creators listed.** The roster does not send the consent fields yet (PLAN.md question 4), so creator, city and category pages
  do not exist. Who closes it: Marc / the roster (HoppyBunny) side.
- **The relationship note on every page contradicts the site.** The live build variable `CREATOR_RELATIONSHIP` reads "We aggregate
  publicly available creator profile data. Creators listed have not endorsed this directory.", while `/facts/` and `/about/` say a
  creator is listed only with their agreement. Marc decides the approved text. It is a build variable on `bunny-directory-web`
  and takes effect at the next image build.
- **Second app `bunny-directory`** (created 2026-12-30, GitHub binding on `main`) runs a CI image of `e562cc1`. That image is built
  with the Dockerfile default `FIXTURES=1` and no build variables, so it can only produce a noindex preview with no real data. It does not serve the
  domain. Marc decides whether to keep it. A public image build must pass `FIXTURES=` (empty) or `0`. With
  `FIXTURES=1` and a public `SITE_URL` the build stops on purpose.
- `bunny-directory-ingest` is `exited:unhealthy` (Railway leftover, not needed by the web build).
- The 5 verify violations above. They are pre-existing and fixable in the repository in a later round.
- Left in the working folder, not committed: `.bunnyhost.json` (local `bunny` link, now points at `bunny-directory`, which does not
  serve the domain), `.mcp.json` (local tool config), and two stashes. `stash@{0}` is half-done work from another job (referral links,
  Czech translation, dataset 1.2.1, and it removes the agency financial disclosure). It was not merged. `stash@{1}` is an older
  GO-LIVE.md.

## Published (2nd pass, 2026-12-30)

**Result: online with the 2027 design.** `main` at `ffc31ef` is live on https://freeonlyfanscreator.com/, indexing on. The new image
was built and deployed after Marc approved it on 2026-12-30.

### Point to go back to (before this pass)

- `main` head: `f077a41` (topic round, PR #6). Live image: `127.0.0.1:5000/bunny-directory:f077a41`, app `bunny-directory-web`, healthy.
  Earlier images still in the server's registry: `d736f09`, `861094e`.
- Live before this pass: `/` 200 "Free OnlyFans Pages, Trials and Paid Access (2026)"; `/magazine/` 200 "OnlyFans Guides for Fans:
  Charges, Privacy and Scams"; `/free-onlyfans/` 200 "Free OnlyFans Accounts and Optional Costs"; `/magazine/ppv-paid-posts-messages-explained/`
  200 "What Is PPV on a Free Page? Paid Posts Explained"; `/safety-for-fans/` 200 "Free OnlyFans Scams: How to Spot Them and What to Do".

### What was finished since the first pass, and where it went

| Work | Before this pass | Now |
|---|---|---|
| Blog round (5 guides) | merged to `main` as `d736f09` (PR #4) and deployed by that round | in `main`, live |
| Topic round (16 guides) | merged to `main` as `f077a41` (PR #6) and deployed by that round | in `main`, live |
| Design 2027 (`design/2027`, draft PR #5) | finished (DESIGN.md sign-off), not merged | merged via network/2027, in `main` as `ffc31ef`, **live** |

- `git merge origin/main` into network/2027 (`62e707a`), then `git merge design/2027` (`90b70e9`): no conflicts. The design branch was
  based on the blog round only; the 16 topic guides render in the new design without any change.
- **Merge commit:** `ffc31ef` on `main` (PR #7, merge commit, no squash; parents `f077a41` and `90b70e9`). PR #5 shows as merged
  because all its commits are now in `main`. No open pull requests remain.
- **Deployed version:** image `127.0.0.1:5000/bunny-directory:ffc31ef` (digest `sha256:035619a36a96…26b5c9b3`) on the Coolify app
  `bunny-directory-web`, Coolify deployment `wzqxjs2zsq61a7um61gi1yfy`, finished, container healthy. The merge itself started no
  workflow (the repository's workflow runs by hand only).
- **How:** as for `f077a41`. `git archive ffc31ef` copied to app-fleet; the existing build script there with the same build-argument
  file as `f077a41` (`ORG_NAME`, `CONTACT_EMAIL`, `ORG_ADDRESS`, `CREATOR_RELATIONSHIP`, `FIXTURES` empty) and the roster inputs read
  from the running app. Result: 42 pages, 0 creators (both roster sources answer 403, as before). A test container on the server
  passed, then the image was pushed to the server's registry, the app's image tag set from `f077a41` to `ffc31ef`, and Coolify's own
  deploy function run.
- **Sitemap address unchanged:** robots.txt still names `https://freeonlyfanscreator.com/sitemap-index.xml`. Nothing new to submit
  in Search Console. No DNS change was made.

### Checks

| Check | Result |
|---|---|
| `npm ci`, `npm test` on `90b70e9` (same tree as `ffc31ef`) | pass, 349/349 in 36 files; lint passes |
| Build, public `SITE_URL`, empty roster, live operator values and relationship note | pass, 42 pages, CSS 12.3 KB gz, JS 1.8 KB gz |
| `npm run verify` (English build) | only the known old ones: gate 15 `/agency-comparison/` JSON-LD without `inLanguage`; gate 22 domain literal in `agency-comparison/index.html`, GO-LIVE.md and the untracked report files |
| Built files | home `index,follow`, canonical on the apex; `/free-trials/`, `/creators/management/`, `/software/` `noindex,follow` (PLAN.md); robots.txt and both sitemaps (13 + 22 addresses) on the apex; no placeholder text |
| Built files against the live site, all 35 sitemap addresses | same internal links on every page (only the stylesheet and font files differ); every page has as many or more words |
| `docker build` of `ffc31ef` on this Mac (same build arguments, empty roster as the server's ingest leaves it) | pass, 42 pages; test container: `/` 200 with `X-Robots-Tag: all`, `/health` 200, a new guide 200, old address 301. Container and image removed |
| Test container of `ffc31ef` on app-fleet | `/`, `/health`, `/magazine/`, a new guide 200; `/free-trials/` `noindex`; two old addresses 301; `/es/` 410; `X-Robots-Tag: all`; new fonts present |
| Real domain after the deploy | `/` 200, "Free OnlyFans Pages, Trials and Paid Access (2026)", header `X-Robots-Tag: all`, meta `index,follow`, canonical on the apex, new design (new font files load) |
| Key pages | `/about/`, `/contact/`, `/facts/`, `/privacy/`, `/terms/`, `/safety-for-fans/`, `/magazine/` 200 `index` |
| Blog: index and the two newest guides | `/magazine/`, `/magazine/age-check-selfie-id/`, `/magazine/fan-account-hacked/` 200 `index` (also `/magazine/onlyfans-leaks-legal-safe/`) |
| Kept out on purpose | `/free-trials/`, `/creators/management/`, `/software/` (PLAN.md), `/free-onlyfans/` (index gate, 0 creators), `/agency-comparison/`: 200 `noindex`, as before |
| robots.txt, sitemaps | robots.txt names `https://freeonlyfanscreator.com/sitemap-index.xml` (unchanged); `sitemap-magazine-1.xml` 22 addresses; `/health`, `/llms.txt` 200 |
| Old addresses | `/magazine/free-onlyfans-vs-free-trials/` 301 → `/free-trials/`; `/magazine/how-to-find-onlyfans-creators/`, `/magazine/onlyfans-creators-by-city-guide/` 301 → `/`; `/es/` 410; unknown address 404 |
| Other host names of the app | `www.freeonlyfanscreator.com` 301 to the apex (path kept); `bunny-directory.144.76.185.29.sslip.io` 200 with the new site (http → https) |
| Forms | only the 18+ `<form method="dialog">`, as intended |

### Way back

Not needed; nothing broke. If needed: set the image tag of `bunny-directory-web` back to `f077a41` (still in the registry, as are
`d736f09` and `861094e`) and run a Coolify deploy. Code: `git revert -m 1 ffc31ef` on `main`.

### Still open

- Still as before: no creators listed (roster consent fields, Marc / HoppyBunny side); the app has no BunnyHost binding, so every
  merge needs a hand-built image; second app `bunny-directory` (CI preview, does not serve the domain) and `bunny-directory-ingest`
  (`exited:unhealthy`) are Marc's to keep or drop; the old verify violations; OnlyFans statements dated 29 Dec cannot be re-read from
  this Mac.
- Left in the working folder, not committed: `.bunnyhost.json` (local link), `.mcp.json` (local tool config), the round reports
  `BLOG-REPORT.md`, `BLOG-RESEARCH.md` (never to be committed), `TOPIC-MAP.md`, `TOPIC-REPORT.md`, and the two stashes named above.
- No worktrees of this site remain (the blog and topic worktrees were already removed; branches stay).
