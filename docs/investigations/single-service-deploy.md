# Single-service deploy

**Status:** approved 2026-09-11, implemented the same session. Supersedes the service
table in `docs/04-railway-deploy.md` for v1. Constraint 8 in `CLAUDE.md` covers the URL
map, the index gates and the ingest normaliser; none of the three changes here, so this
is a record of a hosting decision, not an audit gate.

## What changed

`docs/04` specifies eight Railway services: six `web-<locale>`, an `ingest` cron and a
Caddy `router` that reverse-proxies each locale over `railway.internal`. v1 ships **one**
service instead.

`scripts/build-site.mjs` runs the six Astro builds in sequence, each with its own
`SITE_URL` derived from one origin, and nests each locale's flat `dist/` under its
prefix. `railway/Caddyfile.single` then serves the merged tree with `file_server` from
`/srv`. `Dockerfile` is a two-stage build: Node 22 builds, `caddy:2-alpine` serves.

## Why

The emitted URLs are byte-identical either way — `base` still comes from `SITE_URL`, so
every canonical, hreflang and internal link is unchanged. What disappears is six proxy
hops, six service configs and six copies of the same env block. The router's
`handle_path` prefix-stripping exists only because each locale service received a path
it had not built; nesting the dist at build time removes the problem instead of routing
around it.

The eight-service layout buys independent per-locale redeploys. Nothing needs that yet:
one ingest run changes every locale at once, so the six builds were always going to fire
together.

**Fallback is cheap.** `railway/Caddyfile.router` is untouched. Splitting later means
creating six services and pointing them at the existing per-locale build scripts.

## Two guards this introduced

1. **`FIXTURES=1`.** `packages/core/site/load.ts` hard-fails on a missing snapshot. The
   build script only generates synthetic creators when this is explicitly set, so a
   production build can never quietly ship fixtures because a snapshot failed to arrive.
2. **`X_ROBOTS_TAG` defaults to `noindex, nofollow`.** The rented domain cannot be
   indexed while the tree is synthetic. Set it to `all` on the service in the same change
   that makes `data/creators.*.json` real. This is the launch switch.

## Known-failing gates at the time of writing

The first six-locale build in one process is also the first time gate 8 has had a real
cluster to check — every previous run declared one locale and trivially passed. 16
violations, all data, none structural:

- 6 × hreflang target does not exist: EN's snapshot holds 8 creators against DE's 447
  pages, so most EN creator pages have no counterpart to point at.
- 4 × hreflang target is noindex: `/best/` fails its own index gate in EN for the same
  reason, while the other five locales still name it as their EN alternate.
- gate 11 + 12: one orphaned DE creator page.

`pnpm verify` is deliberately **not** in the Docker build yet — it would block the
service from ever coming up. Add it to the build stage in the same change that flips
`X_ROBOTS_TAG`, and the gates become the launch gate they were designed to be.
