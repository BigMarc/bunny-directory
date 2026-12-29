# 03 — Page Templates

**Title rules override.** The site name is a keyword phrase containing
"OnlyFans" — see `docs/06-brand-and-domains.md` §D. "OnlyFans" may appear at most
once per `<title>`, and the `| {siteName}` suffix is dropped on every template
below except creator pages and magazine articles. Gate 21 enforces it.

Every template below specifies: title pattern, meta pattern, H1, required JSON-LD,
required copy blocks, and required internal links. `{year}` is injected at build.
Locale-specific patterns live in `locales/<code>/keywords.ts` — the structure here
is shared.

---

## 1. Locale home — the money page

- **Title:** `{HeadKeyword} — {N} {CreatorsWord} ({year}) | {Brand}`
- **Meta:** 150–158 chars, contains the head keyword and the live creator count.
  Regenerated each build so the count is accurate.
- **H1:** the head keyword as a natural phrase, once.
- **JSON-LD:** `WebSite` (+ `potentialAction: SearchAction`), `Organization`,
  `ItemList` of the top 24 creators, `FAQPage` (4–6 questions).
- **Copy blocks, in order:**
  1. Intro, 80–120 words — what the index is, who is in it, how many.
  2. Value section — why platform-native search fails and what this solves.
  3. Curation methodology — 4–6 bullets, links to the *how-we-verify* page.
  4. Explicit no-leaks statement. Keep it; it is a trust and a legal signal.
  5. Free vs trial vs VIP explainer, linking to both hubs.
  6. FAQ, matching the `FAQPage` markup exactly.
- **Internal links (minimum):** top 24 creator cards, all top-level city hubs,
  all category hubs, free hub, trials hub, `/new/`, magazine index, full footer.
- **Above the fold:** H1 + one line + the first row of creator cards. No hero image
  that isn't a creator card — the LCP element should be content.

## 2. Creator page — the scale layer

- **Title:** `{Name} (@{handle}) — {Platform} {CityOrCountry} | {Brand}`
- **Meta:** built from real fields, never the raw bio. Pattern:
  `{Name} on {Platform}{, city}{, tags}. {LinkTypesSentence} Updated {month year}.`
- **H1:** `{Name} (@{handle})`
- **JSON-LD:** `ProfilePage` wrapping `Person` (`name`, `alternateName`,
  `sameAs` for socials, `address.addressLocality` where known), plus
  `BreadcrumbList`. `dateModified` = `last_verified`.
- **Required on-page elements:**
  - Primary image, eager + preloaded, explicit dimensions
  - Data table: platform, city, country, languages, tags, activity, first listed,
    last verified. Real rows only — omit unknown fields, never render "N/A".
  - Link block: free / trial / VIP as distinct labelled buttons, `rel="nofollow
    sponsored noopener"`, `target="_blank"`
  - Socials list, `rel="nofollow noopener"`
  - 6 related creators (see §Related below)
  - Breadcrumb: Home › City › Creator
  - Removal notice linking to the removal page

### The uniqueness engine (critical)

Minimum 150 words of prose per creator page, generated deterministically:

```
seed = sha256(creator.id)
```

Use the seed to pick, from **8–12 authored variants each**, one:
opening sentence · location sentence · tag/style sentence · link-availability
sentence · activity sentence · closing CTA sentence.

Each variant is a *template with real slots* — city, languages, tag labels, link
types, months-since-first-seen. Two creators with different cities, tags and link
sets produce materially different paragraphs even when they draw the same variant.

**Hard rules:**
- A creator with fewer than **3 populated varying fields** (beyond name/handle)
  does not get generated prose and does not get an indexable page. No filler.
- Never reuse the source bio verbatim in the meta description — bios repeat across
  aggregators and will collide with other sites.
- Run a shingle-based near-duplicate check at build: any two creator pages above
  **80% 5-gram similarity** fails the build. This is your doorway-page tripwire.
  Fix by adding variants, not by lowering the threshold.

### Related creators (deterministic)

Score candidates: same city +5, each shared tag +3, shared language +2, same
country +1, activity known +1. Sort by score, tiebreak by `id` ascending. Take 6.
**Deterministic** matters — random related-links churn the internal link graph on
every build and waste crawl budget.

## 3. City hub

- **Title:** `{Platform} {CityLabel} — {N} {CreatorsWord} ({year})`
- **Meta:** count + region + what the page lists.
- **H1:** `{Platform} {CityLabel}` (localised phrasing per `keywords.ts`)
- **JSON-LD:** `CollectionPage` + `ItemList` + `BreadcrumbList`
- **Copy:** 120–180 words about that city's scene, generated from actual inventory —
  count, most common tags in that city, nearby cities. Not a generic paragraph
  with the city name swapped.
- **Links:** all creators in the city (paginated at 48), the category×city combos
  that pass the gate, 6 nearby city hubs, parent country/home.
- **Gate:** ≥ 6 indexable creators, else `noindex,follow`.

## 4. Category hub

- **Title:** `{CategoryLabel} {Platform} {CreatorsWord} — {N} ({year})`
- **H1:** `{CategoryLabel} {CreatorsWord}`
- **JSON-LD:** `CollectionPage` + `ItemList` + `BreadcrumbList` + `FAQPage` (3 Q)
- **Copy:** 150–200 words defining the category and what to expect, with the
  top cities for that category pulled from live inventory.
- **Links:** creators, the category×city combos that pass, 6 sibling categories.
- **Gate:** ≥ 8 indexable creators.

## 5. Category × City combo — the long-tail engine

- **Title:** `{CategoryLabel} {Platform} {CityLabel} — {N} {CreatorsWord}`
- **H1:** the same phrase, naturally
- **Copy:** 100–140 words, must reference both parents and link to both.
- **Gate:** ≥ 5 indexable creators **and** both parent hubs indexable. This gate
  is what stops the combinatorial explosion — 20 categories × 40 cities = 800
  theoretical URLs, of which perhaps 60 will ever have inventory. Generate only
  those; the rest must not exist as URLs at all (not even noindexed).

## 6. Free hub / Trials hub

Highest-commercial-intent pages in the market (`free onlyfans`,
`onlyfans gratis`, `ingyenes onlyfans`). Treat them as second homepages.

- Full editorial treatment: 400+ words, FAQ, `ItemList` of qualifying creators,
  explicit explanation of free vs trial vs VIP and what each actually gets you.
- Filter: creators with `links.free` (free hub) or `links.trial` (trials hub).
- Sorted by activity, then completeness, then `first_seen` desc.

## 7. `/new/`

`ItemList` of creators by `first_seen` desc, capped at 60. Freshness signal and a
fast recrawl target. `noindex` is wrong here — index it, it earns
`new onlyfans {market}` queries. Copy: 80 words, regenerated with the count and
the date range.

## 9. `/best/` hub

Ranked top-30 list per locale. Full spec in `docs/06-brand-and-domains.md` §E.
Build it as a generic template in `packages/core`, enabled for every locale.

## 8. Magazine

3–5 articles per locale at launch, 2/month after. Each 900–1,400 words,
`Article` schema, author entity, links to 4+ relevant hubs. Topics are the
informational layer that feeds the commercial pages — see each locale prompt.

---

## Shared `<head>` contract

```html
<title>…</title>
<meta name="description" content="…">
<link rel="canonical" href="{absolute self URL, trailing slash}">
<link rel="alternate" hreflang="en" href="…">   <!-- ×6 -->
<link rel="alternate" hreflang="x-default" href="{EN URL}">
<meta name="robots" content="index,follow,max-image-preview:large,max-snippet:-1">
<meta name="rating" content="adult">
<link rel="preload" as="image" href="{LCP image}" fetchpriority="high">
<meta property="og:*" …>  <!-- absolute URLs only. og:url must be absolute. -->
```

hreflang rules: every alternate must point at a URL that exists, returns 200, is
indexable, and links back to this URL. **A creator present in only three locales
emits three alternates plus x-default, not six.** Build a per-entity alternate map
in `packages/core/seo/hreflang.ts` and fail the build on any asymmetry.

## Sitemaps

One sitemap index per locale, referencing split children — `creators`, `cities`,
`categories`, `combos`, `magazine`, `static` — each capped at 5,000 URLs.
`lastmod` from the per-URL content hash, never from build time. Only indexable
URLs appear. Reference the index in `robots.txt`.
