# 01 — Architecture

## Why Astro SSG and not Next.js

Next.js is the house default, but this project is a static index with no user
state, no auth, and no personalisation. Astro ships zero JS by default, which is
the single easiest way to hit the CWV budget across 2,000+ pages, and its content
collections map cleanly onto a JSON snapshot. Two client islands (filter, swipe)
hydrate independently.

If the network later needs SSR (live activity status, real-time filtering against a
DB), it is a per-route change, not a rewrite. v1 does not need it.

## Monorepo

```
creator-directory-network/
├── packages/
│   ├── ingest/          Node CLI. Sources → normalised snapshot + images.
│   │   ├── adapters/    one file per source. See 02-url-and-data-model.md.
│   │   ├── normalise.ts
│   │   ├── suppress.ts  permanent opt-out list, applied last
│   │   ├── images.ts    fetch → strip EXIF → AVIF/WebP → hash filename
│   │   └── emit.ts      writes data/creators.<locale>.json + manifest
│   ├── data/            pure functions, no I/O. Fully unit-tested.
│   │   ├── types.ts
│   │   ├── completeness.ts
│   │   ├── facets.ts        builds city/category/combo sets from a snapshot
│   │   ├── index-gates.ts   the thresholds in 00-seo-audit.md §C3
│   │   ├── related.ts       deterministic "similar creators" selection
│   │   └── copy/            the uniqueness engine
│   └── core/            Astro components + SEO primitives
│       ├── layouts/
│       ├── components/
│       ├── seo/         head.astro, hreflang.ts, jsonld/*.ts, breadcrumbs.ts
│       └── sitemap/     split sitemap index generator
├── locales/
│   ├── en/  de/  fr/  es/  hu/  cs/
│   │   ├── astro.config.mjs
│   │   ├── site.config.ts     domain, locale, hreflang partners, brand strings
│   │   ├── copy.ts            every user-facing string. No hardcoded text anywhere else.
│   │   ├── slugs.ts           the localised URL segment map
│   │   ├── cities.ts          city deck with localised names + ASCII slugs
│   │   ├── categories.ts      tag deck, localised labels, shared canonical IDs
│   │   ├── keywords.ts        title/meta patterns per template
│   │   └── src/pages/         thin route files; all logic lives in packages/core
├── data/                snapshots, gitignored, produced by ingest
├── docs/
├── prompts/
└── railway/
```

**Rule:** `locales/<code>/` contains configuration and copy only. If you find
yourself writing component logic inside a locale, it belongs in `packages/core`
with the locale passing props. Six divergent codebases is the failure mode.

## Build pipeline

```
ingest service (cron, every 6h)
  ├─ pull source A (hoppybunny repo export)
  ├─ pull source B (checkmygirls / creator.bink.bio)
  ├─ merge by platform handle, prefer richer record
  ├─ apply suppression list        ← permanent, survives everything
  ├─ drop records failing verified_adult
  ├─ drop records with banned tags
  ├─ score completeness, assign locales
  ├─ process images → object storage
  ├─ emit data/creators.<locale>.json + content hash per locale
  └─ if hash changed for locale X → trigger redeploy of web-X only
        └─ locale build: astro build → static HTML → served by web service
             └─ post-build: IndexNow ping for changed URLs, sitemap ping
```

**Locale assignment.** A creator appears in a locale if any of:
their `languages` include the locale language; their `country` is in the locale's
country set; or they are flagged `global: true` (agency roster, appears everywhere).
The same creator legitimately appears in several locales — that is what hreflang is
for. Their per-locale URL differs (localised slug segment), and each locale's page
declares the other five as alternates.

**Do not rebuild all six on every ingest.** Per-locale content hash gates each
redeploy. A day where only Hungarian inventory changed rebuilds one service.

## Rendering rules

- Trailing slash: **always present**, enforced by the static server with a 301.
- One canonical form per URL. No uppercase, no query strings in canonical URLs.
- Filtering UI writes to `?tag=`&`?city=` for UX only; those URLs are
  `noindex,follow` via a rule in the server config, and the crawlable equivalent
  is always linked as a real `<a href>` to the facet URL.
- Pagination: `rel=next/prev` in markup for user agents that still use it, page 2+
  `noindex,follow`, never in sitemap, and never the only path to a creator.
- 404s return 404. Empty facet URLs that never had inventory return 410.

## Images

The single largest CWV risk. Rules:

- Ingest downloads, strips EXIF, resizes to 3 widths (320/640/960), encodes AVIF +
  WebP, names by content hash, uploads to object storage (Cloudflare R2 or a Railway
  volume served by the router).
- Every `<img>` has explicit `width`/`height` and a `sizes` attribute. CLS budget is 0.
- Above-the-fold card images: `loading="eager"`, `fetchpriority="high"`, preloaded.
  Everything below: `loading="lazy"`, `decoding="async"`.
- Alt text is generated from real data: `{Name}, creator from {City}` — never
  keyword-stuffed, never identical across pages.
- If a creator has no usable image, they fail completeness and do not get an
  indexable page.

## Analytics

Self-hosted Umami on a seventh Railway service, or none at all in week 1. Google
Search Console is the instrument that matters — verify all six properties on day 1
via DNS TXT, submit sitemaps, and watch Coverage, not sessions.
