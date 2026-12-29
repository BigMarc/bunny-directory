# CLAUDE.md — Creator Directory Network

Read this before touching anything. Then read `docs/` in order.

## What this is

A six-locale creator discovery directory (EN, DE, FR, ES, HU, CZ). Users search for
free/trial creator pages; we rank on long-tail queries and send them out to the
creator's own official page. We do not host content. We link out.

The product is a **search-engine-shaped index**, not an app. Every decision is made
in favour of: crawlable HTML, unique per-page substance, fast TTFB, dense internal
linking. If a feature cannot be rendered as static HTML at build time, it does not
ship in v1.

## Hard constraints

1. **Static output only.** Astro SSG. Zero SSR in v1. Zero client JS except two
   tiny islands (filter, swipe) that progressively enhance already-rendered HTML.
   Every creator visible in a list must exist in the served HTML.
   The 18+ question is a small inline script on top of that (`AgeNotice.astro`): it only opens and
   closes a dialog, and the text of the page is in the HTML underneath.
2. **No third-party scripts.** No Google Analytics, no ad tags, no consent banner.
   Self-hosted Umami/Plausible only. This is a Core Web Vitals decision and a
   GDPR/cookie-banner-avoidance decision at the same time.
3. **No explicit imagery on-site.** Bikini-level maximum, same as the reference
   sites. Explicit media gets us deindexed and delisted by hosts. Non-negotiable.
4. **18+ only, verified.** A creator record without `verified_adult: true` and a
   `verification_source` is never rendered on any page, in any list, ever.
5. **Banned tag list is enforced in code**, not by convention. See
   `docs/02-url-and-data-model.md`. Any tag matching the banned patterns fails the
   build with a non-zero exit. Do not add an override flag.
6. **The domain contains a third-party trademark — treat it as rented.** No
   hardcoded domain anywhere (gate 22); brand strings live only in
   `locales/<code>/copy.ts`; slugs stay domain-independent so a migration is one
   rewrite rule. Trademarks appear in titles, headings and body copy as
   descriptive references only, never with the platform's logo or wordmark
   styling, always with the non-affiliation footer disclaimer. See
   `docs/06-brand-and-domains.md` §A–B.
7. **Suppression list survives re-ingest.** Once a creator opts out, they stay out
   permanently, keyed by platform handle hash. This is checked before render.
8. **Audit before implementing.** On any change to the URL map, index gates, or the
   ingest normaliser: write the analysis to `docs/investigations/<topic>.md` and
   stop for approval. Do not implement in the same session.

## Stack

- Astro 5, TypeScript, static adapter
- Content source: a single `data/creators.<locale>.json` snapshot per locale, produced
  by `packages/ingest`
- Images: pre-processed to AVIF + WebP at build, self-hosted, explicit dimensions
- Hosting: Railway, one service per locale + one ingest cron service + one router
- CSS: hand-written, single stylesheet, no framework. Budget: 14 KB gzipped.

## Repo layout

```
packages/core      shared layouts, components, schema builders, sitemap, hreflang
packages/data      normalised types, facet builder, index-gate rules, copy engine
packages/ingest    source adapters, normaliser, image pipeline, suppression
locales/<code>     per-locale astro project: config, copy deck, city/tag decks
docs/              the spec. read it. do not contradict it.
prompts/           the build prompts, run in order
```

## Performance budget (build fails if exceeded)

| Metric | Budget |
|---|---|
| HTML per page, gzipped | ≤ 45 KB |
| CSS total, gzipped | ≤ 14 KB |
| JS total, gzipped | ≤ 12 KB |
| LCP (lab, mobile, Moto G4 profile) | ≤ 1.2 s |
| CLS | 0 |
| Requests above the fold | ≤ 6 |

## Definition of done for any page template

- [ ] Unique `<title>` and meta description, no template collisions across the site
- [ ] Exactly one `<h1>`, matching primary intent
- [ ] Self-referencing canonical, absolute URL, trailing slash consistent
- [ ] hreflang set, all self-consistent. 6 alternates + `x-default` on the families common to
      every locale (home, free, trials, `/new/`, `/best/`, magazine index, method, removal); a
      per-entity subset on creators; self only where no counterpart exists (city, category, combo
      hubs, magazine articles, locale-specific legal pages). See `docs/investigations/core-engine-findings.md` §5a
- [ ] JSON-LD valid against the type declared in `docs/03-page-templates.md`
- [ ] ≥ 150 words of copy that varies with the underlying data
- [ ] ≥ 8 internal links out, ≥ 3 internal links in
- [ ] Passes the index gate or is `noindex,follow`
- [ ] Appears in exactly one sitemap, with a real `lastmod`
