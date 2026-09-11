# Prompt 01 — Core Engine

Run after prompt 00. One session. Do not build any locale yet.

---

Build `packages/data` and `packages/core`. No locale sites, no ingest — those are
separate sessions. Everything here is pure and testable.

## Scope

### `packages/data` — pure functions, zero I/O, 100% unit-tested

- `types.ts` — the `Creator` type exactly as specified in
  `docs/02-url-and-data-model.md` §B. Do not add fields. Do not make
  `verified_adult` optional.
- `completeness.ts` — the scoring table in §D. Exported as
  `score(c: Partial<Creator>): number`.
- `index-gates.ts` — the thresholds from `docs/00-seo-audit.md` §C3, plus
  `containsBannedPattern(text, locale)` implementing §E of the data model doc.
  The banned-pattern check must be case-insensitive, diacritic-insensitive, and
  match on word boundaries. Export a single `assertNoBannedPatterns()` that throws.
- `facets.ts` — from a snapshot, build the city set, category set, and the
  category×city combos that pass the gate. Combos below the gate must not appear
  in the returned set at all.
- `related.ts` — the deterministic scoring in `docs/03-page-templates.md`.
  Same input must always produce the same six IDs in the same order. Test this.
- `copy/` — the uniqueness engine. Per locale, per template, an array of authored
  sentence variants with typed slots. Selection is
  `variants[hashToInt(sha256(creator.id + block)) % variants.length]`.
  Ship **English variants only** in this session; locale prompts add their own.
  Export `buildCreatorProse(creator, locale): string | null` — returns `null` when
  the creator has fewer than 3 populated varying fields, which is the signal to
  mark the page `noindex`.
- `similarity.ts` — 5-gram shingle Jaccard similarity, used by gate 9.

### `packages/core` — Astro components + SEO primitives

- `seo/head.astro` — implements the `<head>` contract in
  `docs/03-page-templates.md` verbatim. Every field a required prop; fail the type
  check if a caller omits canonical or hreflang.
- `seo/hreflang.ts` — builds the alternate set from the entity's `locales` array.
  A creator in three locales emits three alternates plus `x-default`. Export
  `assertSymmetry()` for the build gate.
- `seo/jsonld/` — one builder per type: `website`, `organization`, `itemList`,
  `profilePage`, `collectionPage`, `breadcrumbList`, `faqPage`, `article`.
  Each returns a typed object; serialise once in `head.astro`.
- `sitemap/` — split sitemap index generator. `lastmod` comes from a per-URL
  content hash passed in, never from `Date.now()`. Only indexable URLs.
- `components/` — `CreatorCard`, `CreatorGrid`, `FacetNav`, `Breadcrumbs`,
  `LinkButtons`, `DataTable`, `Faq`, `Pagination`, `AgeNotice`, `Footer`.
  All take localised strings as props. **Zero hardcoded user-facing text.**
- `images/` — the responsive `<Picture>` wrapper. Explicit width/height always,
  `sizes`, AVIF + WebP sources, eager+preload for the LCP candidate only.

### Design direction

Read `/mnt/skills/public/frontend-design/SKILL.md` if available. Constraints:
single hand-written stylesheet, ≤14 KB gzipped, system font stack (no webfont —
it is the cheapest LCP win available), CSS grid for the card mesh, dark-first
palette, one accent colour. Cards must be legible and fast, not clever. No
animation above the fold. Card image aspect ratio fixed at 3:4 with explicit
dimensions so CLS stays at zero.

## Also build

`pnpm verify` — the gate runner from `docs/05-qa-gates.md` §A. In this session,
implement gates 1–10 and 15–17 (the ones that don't need a built site). Gates
11, 12, 14, 18, 19 operate on `dist/` and come with the first locale.

## Acceptance criteria

- `pnpm test` green, `packages/data` at 100% branch coverage
- `related.ts` proven deterministic across 1,000 randomised fixtures
- `assertNoBannedPatterns` catches every entry in the banned list, in all six
  languages, with and without diacritics — write that test explicitly
- `buildCreatorProse` produces ≥150 words for a fully-populated fixture and
  `null` for a sparse one
- Two fixtures differing only in city, tags and link types produce prose under
  80% 5-gram similarity — assert it
- No locale directory exists yet
- Report: files created, gates implemented, coverage, highest-risk decision made
