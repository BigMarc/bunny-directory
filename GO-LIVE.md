# GO-LIVE: freeonlyfanscreator.com

**Status: not online.** Code is merged. Deploy is blocked on three things Marc must do.

## What happened

| Step | Done |
|---|---|
| Branch clean, tests pass (348/348), build works | yes |
| Indexing switches set to launched state | yes |
| Code pushed, PR #1 opened and merged to main | yes |
| Deploy | **no** |
| Prove on the real domain | **no** |

Merge commit: `fc16e19` on BigMarc/bunny-directory main.
Rollback point (previous main HEAD): `c5ef0c1`.

## Current live state (before deploy)

| Address | Status | Notes |
|---|---|---|
| `https://freeonlyfanscreator.com/` | 200 | Title: "OnlyFans Finder — Search 5 Creators by City & Category (2026)" |
| `https://freeonlyfanscreator.com/` headers | `X-Robots-Tag: noindex, nofollow` | Old image of c5ef0c1 |
| `https://www.freeonlyfanscreator.com/` | does not resolve | No DNS record for www |
| `https://freeonlyfanscreator.com/about/` | 404 | Does not exist in old code |
| `https://freeonlyfanscreator.com/contact/` | 200 | Old code, no operator named |
| `https://freeonlyfanscreator.com/robots.txt` | 200 | `Allow: /`, sitemap at real domain |
| `https://freeonlyfanscreator.com/sitemap-index.xml` | 200 | Old sitemap |

Domain: A record `144.76.185.29` (BunnyHost). No www record. No change needed.

## Indexing changes (committed)

Three files, one-line changes each:

- `locales/en/site.config.ts:39`: `open` defaults to `true` (was: required `X_ROBOTS_TAG=all`). Set `X_ROBOTS_TAG=noindex` to close.
- `railway/Caddyfile.single`: runtime header defaults to `all` (was: `noindex, nofollow`).
- `scripts/check-site.mjs:32`: local server matches Caddyfile.

Pages PLAN.md keeps noindex: `/free-trials/`, `/creators/management/`, `/software/`.

## Why the deploy is blocked

### 1. BunnyHost inventory is stale

`bunny doctor` reports "Coolify inventory: stale" and `bunny up` exits 7 with "Reconcile inventory before selecting the service." Fix: check the BunnyHost worker connection in the dashboard.

### 2. Deploy pipeline needs npm, project uses pnpm

`bunny preflight` error: "The committed lockfile is pnpm's; the build recipe supports npm with package-lock.json only."
The app `bunny-directory-web` has no deployment binding (no GitHub App pipeline). It was last deployed as a hand-built Docker image. `bunny up` would install the pipeline, but refuses the pnpm lockfile.

Options:
- **Convert to npm.** Remove `pnpm-workspace.yaml` and `pnpm-lock.yaml`, run `npm install`, commit `package-lock.json`, update the Dockerfile from `pnpm install --frozen-lockfile` to `npm ci`. Then `bunny up` can install the GitHub Actions workflow.
- **Keep building by hand.** `docker build` on a Mac with a Docker daemon, push the image to the BunnyHost registry, and trigger a redeploy. The Docker daemon on this Mac is not running.

### 3. Four required build variables are missing

The build fails for a public SITE_URL without these (organization.ts):

| Variable | Value | Source |
|---|---|---|
| `ORG_NAME` | `Bunny Agency LLC` | BRIEF.md section 1 |
| `CONTACT_EMAIL` | **unknown** | Not found on the live site, in the repo history, or in BRIEF.md |
| `ORG_ADDRESS` | **unknown** | BRIEF.md says "Wyoming" but not the postal address |
| `CREATOR_RELATIONSHIP` | **unknown** | The approved disclosure text |

Set these as BunnyHost build variables on `bunny-directory-web` before the next image build.

### Also: roster has no real creators

The `data/creators.en.json` contains only fixture data (48 synthetic entries). The real roster needs consent fields (`listingConsentAt`, `showCity`, `showPhoto`, `linksCheckedAt`). Without them, the site builds with 0 creators and 22 pages. Creator profiles, city hubs and category hubs return 404.

## Nothing handed to the other Mac

No DNS changes were needed. The domain already points at BunnyHost (`144.76.185.29`).

## What Marc must do

1. Provide `CONTACT_EMAIL`, `ORG_ADDRESS`, and `CREATOR_RELATIONSHIP` and set them as BunnyHost build variables on `bunny-directory-web`.
2. Fix the stale BunnyHost inventory in the dashboard.
3. Choose the deploy path: convert to npm for `bunny up`, or build the Docker image by hand.
4. Deploy the new code.
5. Verify the live site matches the merged code.
6. Add the roster's consent fields so creators appear.
