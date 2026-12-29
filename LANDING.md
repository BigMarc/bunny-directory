# English creator directory → BigMarc/bunny-directory

The approved apex is the host in `SITE_URL` in `.env.example`.

Checked 2026-12-29 (step 3.3, second pass). Branch `network/2027` at `e934322` (27 commits ahead of `main`),
`origin` = `BigMarc/bunny-directory`. GitHub `main` (`c5ef0c1`) is an ancestor of the branch, so no merge
was needed and the branch can go up as it is.

## How the build sits in the repository

**reworked + sections** (MANIFEST said "sections … build barely started"; corrected there). The existing
English site at the root is rewritten in place (home, free, trials, hubs, legal pages, creator profiles),
new sections are added next to it, and a few addresses are redirected or answer 410. Same stack as before:
Astro static build, one Docker image that serves `dist/` with Caddy (`railway/Caddyfile.single`).

## What a merge changes on the live site

**A merge alone changes nothing live.** The domain is served by the BunnyHost/Coolify app `bunny-directory-web`
(project HoppyBunny, `running:healthy`), which runs a hand-built image of `c5ef0c1` (`c5ef0c1-railway`, moved off
Railway on 2026-12-18). The repo has no `.github/workflows/bunnyhost.yml` and Railway autodeploy is off, so nothing
builds on merge. The changes below happen only at the next image build and deploy.

Live today (checked with single requests): EN at `/` and ES at `/es/`, both `X-Robots-Tag: noindex, nofollow`;
`/de/`, `/fr/`, `/hu/`, `/cs/` already 404; the sitemaps list 23 URLs; no form that submits anything.

On the next deploy of this branch:

| Address | Today | After |
|---|---|---|
| `/magazine/free-onlyfans-vs-free-trials/` | 200 | 301 → `/free-trials/` |
| `/magazine/how-to-find-onlyfans-creators/`, `/magazine/onlyfans-creators-by-city-guide/` | 200 | 301 → `/` |
| `/es/` and everything below | 200 | 410 Gone |
| `/creators/<5 profiles in the sitemap>/`, `/city/*`, `/category/*` | 200 | **404 with today's roster** (see below) |
| `/about/`, `/facts/`, `/safety-for-fans/`, `/software/`, `/creators/`, `/creators/management/` | — | new, 200 |
| `/health` | 404 | new, 200 (BunnyHost readiness check) |
| `/img/*` | raw image cache, incl. `manifest.json` with source URLs | only the visible primary renditions |

- **Creators:** the new ingest renders a creator only with site-specific consent from the roster
  (`listingConsentAt`, `showCity`, `showPhoto`, `linksCheckedAt` in `packages/ingest/adapters/hoppybunny.ts`).
  The roster does not send these yet (PLAN.md question 4), so a real build today has 0 creators and 22 pages;
  every creator profile, city and category hub goes 404. Proven with an empty roster in the image build.
- **Forms:** none opened or closed. The only `<form>` is `method="dialog"` in the new 18+ notice on every page.
- **Other host names:** none. Only the apex resolves (A `144.76.185.29`); `www.` and
  `bestonlyfanscreator.com` have no DNS record. Caddy still 301s any `www.` host to `APEX_HOST`.

## Switches that keep the site out of Google

| Switch | Where | Effect |
|---|---|---|
| `X_ROBOTS_TAG` at build | `locales/en/site.config.ts:39` (`open`) | anything but `all` (or `FIXTURES=1`): every page `noindex`, empty sitemaps |
| `X_ROBOTS_TAG` at run time | `railway/Caddyfile.single` `header` block | header `X-Robots-Tag`, default `noindex, nofollow` |
| `FIXTURES=1` | `packages/core/site/load.ts:27` | synthetic data; refused for any non-local `SITE_URL` |

There is no `LAUNCHED` or `INDEX_SITE` switch in this repo. Keep `X_ROBOTS_TAG` unset (today's value is
`noindex, nofollow`, kept by app-fleet). It is passed both as build arg (`Dockerfile`) and runtime env.

## What the host needs before a deploy of this branch

No database, no bindings, no secret changes beyond these. Build args (Coolify "build variables"):

- **New and required, the build fails without them:** `ORG_NAME`, `CONTACT_EMAIL`, `ORG_ADDRESS`,
  `CREATOR_RELATIONSHIP` (the approved disclosure of our relation to the listed creators).
- As before: `SITE_URL` (the HTTPS origin in `.env.example`), `SOURCE_HOPPYBUNNY_REPO`/`_TOKEN` and/or
  `SOURCE_CHECKMYGIRLS_API`/`_TOKEN`, `ADULT_VERIFICATION_SOURCE`, `SNAPSHOT_BUCKET_URL`/`_KEY`;
  optional `IMAGE_BASE_URL`, `ORG_URL`, `ORG_SAME_AS`, `AUTHOR_NAME`, `INDEXNOW_KEY`, `BUILD_DATE`, `SEZNAM_WMT_CODE`.
- `LOCALES`: leave unset (= `en`). `es` is blocked by the 410 rule.
- Runtime: `APEX_HOST` (the same host without the scheme), `PORT` (Caddy defaults to 8080), `X_ROBOTS_TAG` unset.
  `BUNNYHOST_REVISION`/`BUNNYHOST_IMAGE_DIGEST` are injected by BunnyHost; `/health` echoes them.
- **Deploy path is open.** `bunny preflight` still reports one error: the lockfile is pnpm's and the BunnyHost
  recipe accepts npm only (bunny guide 3.1). Either the app keeps being deployed as a hand-built image (as now),
  or the repo moves to npm workspaces before `bunny up`. Not changed here: it touches every build script.
- `bunny-directory-ingest` is `exited:unhealthy`; it redeploys the web service through `RAILWAY_API_TOKEN`,
  which no longer applies after the Railway exit. The web build pulls the roster itself, so it is not required.

## What this step changed

First pass (step 3.3):
- `package.json`, `pnpm-lock.yaml`, `vendor/creator-directory-data-1.1.0.tgz`: dataset vendored (RELEASE.md way a,
  verified 1.1.0 archive, SHA-256 `17ad7a7d…4bf79`). No test or script reads `../../creator-directory-data`.
  The Dockerfile copies the whole context before `pnpm install`, so `vendor/` is in.
- `railway/Caddyfile.single`: `/health` (200, `no-store`, both BunnyHost headers). `.dockerignore` added.
- `Dockerfile`: passes `CREATOR_RELATIONSHIP`; no longer copies the raw `data/images` cache to `/srv/img`.
  `scripts/build-site.mjs`: removed the guard that refused exactly that copy (it made every public build fail).

Second pass (step 3.3):
- `vendor/creator-directory-data-1.1.0.tgz` → `vendor/creator-directory-data-1.2.0.tgz`: upgraded to dataset 1.2.0
  (SHA-256 `9ff7ab8c…06995`). `package.json` and `pnpm-lock.yaml` updated. The old 1.1.0 tarball is removed.
- Committed source changes left by an earlier step (SEO results, crawl script, ingest improvements, public-record
  hash, comparison page, screenshots).

## Proof away from this Mac's folders

**Second pass** — fresh clone in `/tmp/fofc-verify-*`, branch `network/2027` at `e934322`, dataset 1.2.0:

- `pnpm install --frozen-lockfile`: passes with the vendored 1.2.0 tarball, no path outside the clone needed.
- `pnpm test`: 348 tests in 36 files, all pass.
- `LOCALES=en FIXTURES=1 pnpm build`: 111 pages built. Temp folder removed.

**First pass** — fresh clone in `/tmp`, branch at `35f311a`, colima Docker (arm64):

- `docker build` without roster or fixtures stops as designed (`data/creators.en.json missing`); `pnpm install
  --frozen-lockfile` inside the image passes with the vendored dataset.
- `docker build` with `SITE_URL=https://example.com`, the four required build args, an empty roster and a raw
  `images/manifest.json`: passes, 22 pages, empty sitemap. Container: `/health` 200 with both headers inside
  (`wget`) and outside, `/img/manifest.json` 404, no `HEALTHCHECK`, CMD `caddy run`.
- `docker build` with `FIXTURES=1` and a local URL: 111 pages; redirects, `/es/` 410 and `www` 301 answer as listed.
- `pnpm install --frozen-lockfile`, `pnpm test` (345 tests, 36 files), `pnpm lint`: pass.

## Commands for Marc (not run)

```sh
# From the project root
git push -u origin network/2027
gh pr create --repo BigMarc/bunny-directory --base main --head network/2027 \
  --title "English creator directory 2027 rework (English only, noindex)" --body-file LANDING.md
```

Merging is safe for the live site (nothing deploys). Before the next deploy: set the four new build args, decide
the deploy path (hand-built image or npm), and accept that creator, city and category pages go 404 until the
roster sends consent fields.
