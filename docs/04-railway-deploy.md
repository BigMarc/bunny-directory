# 04 — Railway Deployment

Project: `811d434f-32b6-4d4a-853f-0d29b758808d` — the **HoppyBunny** project, shared with
the creator CRM that `packages/ingest` reads from.

> **v1 ships one service, not the eight below.** `bunny-directory` builds all six locales
> into a single tree and serves it with `railway/Caddyfile.single`. The emitted URLs are
> unchanged and the split stays available. Read
> `docs/investigations/single-service-deploy.md` first; the table below is the fallback
> layout and the source of truth for what each piece does. The `ingest` cron row below
> is real and deployed; it targets the single web service via `RAILWAY_SERVICE`.

## Services

| Service | Type | Root dir | Purpose |
|---|---|---|---|
| `ingest` | cron, `0 */6 * * *` | repo root, `Dockerfile.ingest` | pull → normalise → snapshot → redeploy `$RAILWAY_SERVICE` when a locale changed. Volume at `/data` holds the manifests it diffs against. |
| `web-en` | web | `locales/en` | English build |
| `web-de` | web | `locales/de` | German build |
| `web-fr` | web | `locales/fr` | French build |
| `web-es` | web | `locales/es` | Spanish build |
| `web-hu` | web | `locales/hu` | Hungarian build |
| `web-cs` | web | `locales/cs` | Czech build |
| `router` | web | `railway/` | Caddy. Owns the public domain(s). Option A only. |
| `analytics` | web | — | Umami. Optional, week 2. |

Each `web-*` service runs `astro build` then serves `dist/` with a static server.
Zero origin compute at request time.

**Build command:** `pnpm install --frozen-lockfile && pnpm --filter ./locales/{code} build`
**Start command:** `npx serve dist -l $PORT --no-clipboard` — or Caddy per service if
you want the 301 trailing-slash rules and `noindex` headers on query-string URLs
handled at the edge of each service. Caddy is the better call; sample config in
`railway/Caddyfile.site`.

## Environment variables

Shared (project-level):
```
SNAPSHOT_BUCKET_URL=      # R2 / S3 endpoint for images + snapshots
SNAPSHOT_BUCKET_KEY=
INDEXNOW_KEY=             # 32-char hex, also served at /{key}.txt
RAILWAY_API_TOKEN=        # ingest uses this to trigger locale redeploys
```

Per `web-*` service:
```
LOCALE=de
SITE_URL=https://freeonlyfanscreator.com/de
HREFLANG_PARTNERS=en:https://freeonlyfanscreator.com/,fr:https://freeonlyfanscreator.com/fr/,...
SITE_NAME=Kostenlose OnlyFans Models   # per docs/06 §C. Never hardcode in source.
```

Per `ingest`:
```
SOURCE_HOPPYBUNNY_REPO=   # git URL or raw export endpoint
SOURCE_HOPPYBUNNY_TOKEN=  # PAT, read-only, repo is private
SOURCE_CHECKMYGIRLS_API=  # prefer the JSON endpoint on creator.bink.bio
SOURCE_CHECKMYGIRLS_TOKEN=
```

Do not put session state or job state in Railway Redis. Snapshot + content hash on
object storage is the durable layer; the ingest service is stateless between runs.

## Domain attachment

**Settled: single domain, path-routed.** The `router` service is required, not
optional. Attach `freeonlyfanscreator.com` + `www` to it. Caddy proxies by path
prefix to each locale service over the private network:

```
freeonlyfanscreator.com/          → web-en.railway.internal:8080
freeonlyfanscreator.com/de/*      → web-de.railway.internal:8080
freeonlyfanscreator.com/fr/*      → web-fr.railway.internal:8080
freeonlyfanscreator.com/es/*      → web-es.railway.internal:8080
freeonlyfanscreator.com/hu/*      → web-hu.railway.internal:8080
freeonlyfanscreator.com/cs/*      → web-cs.railway.internal:8080
```

Each locale service builds with a matching `base` in `astro.config.mjs` so emitted
URLs already include the prefix. Set `APEX_HOST=freeonlyfanscreator.com` on the
router. See `railway/Caddyfile.router`.

`bestonlyfanscreator.com` is **not** attached to any Railway service. Configure a
permanent 301 to the apex at the registrar or Cloudflare, preserving path. It
serves no content. See `docs/06-brand-and-domains.md` §A for why, and for when to
revisit that at month 6.

DNS: `CNAME` to the Railway-provided target for subdomains; `ALIAS`/`ANAME` or the
registrar's apex-flattening for the apex. Cloudflare proxy is fine and gives you a
free CDN layer in front of the static output — but set the cache rule to respect
origin headers and purge on deploy, or your freshness signal dies at the edge.

## Post-build hooks (run in each locale's build)

1. Write `dist/sitemap-index.xml` + children. `robots.txt` is written by the **EN (root)
   build only** — crawlers read `https://<apex>/robots.txt`, which the router proxies to
   `web-en` — and it lists every sitemap index in `HREFLANG_PARTNERS` (decision
   2026-09-10, `docs/investigations/core-engine-findings.md` §1). Other locales emit no
   robots.txt and submit their sitemap index to GSC directly. The same rule covers other
   host-root files: the Seznam Webmaster verification file (`SEZNAM_WMT_CODE`, prompts/15)
   is served by `web-en`.
2. Write `dist/{INDEXNOW_KEY}.txt` containing the key.
3. Diff the URL-level content hashes against the previous manifest; POST changed
   URLs to IndexNow (`https://api.indexnow.org/indexnow`), batched at 10,000 max.
4. Ping the GSC sitemap endpoint for that property.
5. Emit `dist/_manifest.json` for the next diff.

## Cost / build-time notes

A 2,000-page Astro build lands around 60–90 s once images are pre-processed
upstream (ingest, not build). Keep image work out of the site build or the six
builds will multiply the same work six times.

## Cutover order

Do not launch six sites at once. Ship HU first as the pilot — smallest competitive
field, fastest feedback on whether the index gates and uniqueness engine hold.
Watch GSC Coverage for 10 days. Only then roll CS, DE, FR, ES, EN, at roughly one
per week, applying whatever the pilot taught you.
