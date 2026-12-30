# GO-LIVE: freeonlyfanscreator.com

**Status: not online.** Code is merged. Deploy is blocked on a stale BunnyHost inventory.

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
