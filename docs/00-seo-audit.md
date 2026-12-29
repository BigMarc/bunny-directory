# 00 — SEO Audit & Ranking Playbook

## A. Teardown of the reference site (freefans.de)

Observed on fetch, September 2026.

**What it is:** four indexable pages — home (`/`), `/free-onlyfans/`, `/suchen-onlyfans/`,
`/blog/` — plus a paginated homepage (`/page/2/`, …) and legal pages.

**What it does right**
- Exact-match-ish `.de` ccTLD, aged, targeting `deutsche onlyfans models`
- Keyword-loaded `<title>` and meta description, single clear H1
- Genuine on-page copy: ~700 words of curation methodology, an FAQ block, an
  explicit "no leaks" trust statement, DMCA + takedown pages
- Non-explicit thumbnails only, so it stays indexable
- Non-affiliation disclaimer in the footer (correct trademark posture)

**What is broken — this is the entire opportunity**
1. **Zero facet URLs.** The "search" page is client-rendered. The copy explicitly
   promises filtering by city (Berlin, München, Hamburg) and category (fitness,
   tattoos, MILF) — and then ships none of it as crawlable URLs. Every one of those
   queries is unclaimed.
2. **Zero entity pages.** No `/<creator>/` URL exists. Creators are anchor tags on a
   paginated list. A directory with no detail pages has no long tail and nothing
   to internally link.
3. **Canonical is malformed** — emitted as `https://https://freefans.de/`. On both
   pages fetched. That is a live, self-inflicted indexing defect.
4. **og:url is a relative path** (`/`, `/suchen-onlyfans/`).
5. **Pagination is the only depth mechanism.** Creator #400 sits at `/page/34/` —
   crawl depth 34, effectively unindexed and receiving no internal PageRank.
6. **No structured data** of any kind. No `ItemList`, no `ProfilePage`, no
   `BreadcrumbList`, no `FAQPage` despite having a literal FAQ on the page.
7. **No hreflang, no localisation.** German market only.
8. **Thin trust surface.** No named editorial entity, no update policy page, no
   verification methodology page — only the assertion of one in body copy.

**Conclusion:** the incumbent ranks on age and TLD, not structure. A site with
entity pages + facet hubs + correct technical hygiene outranks it on everything
except the two head terms, and beats it on those within two to three months once
the internal link mesh matures.

## B. Competitive landscape

English-language incumbents (onlyfinder, fansmetrics, onlysearch, subseeker,
only4search, hubite, topcreators) are established and well-linked. **EN is the
hardest market — treat it as a 6–9 month play, not a quick win.**

DE has one weak incumbent. FR, ES, HU, CZ have no local-language directory of any
authority. **Launch order should be HU → CZ → DE → FR → ES → EN**, spending link
budget where the competition is thinnest first, and using early wins to fund EN.

## C. The nine levers that actually move rankings here

### 1. Entity pages are the product
One indexable page per creator, at `/<localised>/<slug>/`. This is the scale layer:
2,000 creators = 2,000 pages of long-tail surface (`{name} onlyfans`,
`{handle} free`, `{name} {city}`). It is also what makes internal linking possible
at all. Without entity pages there is no site, only a list.

### 2. Facet hubs claim the mid-tail
`/{city}/` and `/{category}/` hubs, plus `/{category}/{city}/` combinations. These
are the pages that rank for `onlyfans berlin`, `české onlyfans modelky`,
`magyar onlyfans lányok`. The incumbent promises these in prose and ships none.

### 3. Index gates prevent the programmatic-SEO death spiral
The failure mode of every pSEO project is index bloat: thousands of near-empty
facet pages, crawl budget burned, sitewide quality signal collapses. Enforce:

| Page type | Indexable only if |
|---|---|
| Creator | completeness score ≥ 60 (see data model) AND `verified_adult` |
| City hub | ≥ 6 indexable creators |
| Category hub | ≥ 8 indexable creators |
| Category × City | ≥ 5 indexable creators AND both parents indexable |
| Pagination page 2+ | always `noindex,follow`, self-canonical, never in sitemap |

Below threshold → render the page, serve `noindex,follow`, exclude from sitemap,
keep it internally linked. It becomes indexable automatically when inventory grows.

### 4. Crawl depth ≤ 3 from the homepage
Replace deep pagination with a hub mesh. Home → hub → creator. Every creator is
reachable in three clicks via at least two different paths (city and category).
Pagination exists but is not the primary discovery path for crawlers.

### 5. Uniqueness engine, not a template with holes
The single biggest risk. 2,000 pages with one boilerplate paragraph and a swapped
name is a doorway-page pattern. Mitigation is specified in
`docs/03-page-templates.md`: a deterministic sentence-variant engine seeded by a
hash of the creator ID, drawing on facts that genuinely vary (city, languages,
tags, link types available, activity status, join recency), plus rendered data
tables that differ row by row. Minimum 150 words, minimum 3 varying data points.
A page that cannot clear that bar gets `noindex` — it does not get filler.

### 6. Freshness loop
Daily rebuild. `{year}` injected into titles at build time. `dateModified` in
JSON-LD driven by a content hash, not by build time — a rebuild with no data change
must not bump `lastmod`, or the signal becomes noise. A `/new/` hub surfacing the
latest additions. IndexNow ping on every changed URL, plus sitemap ping to GSC.

### 7. Speed as a ranking accelerant
Static HTML from disk, no origin compute. TTFB under 100 ms, LCP under 1.2 s.
This matters less as a direct ranking factor than as a **crawl-rate multiplier** —
Googlebot ramps request rate on fast hosts, so a new site gets discovered and
re-crawled far faster. On a 2,000-page launch this is the difference between full
indexation in ten days and in ten weeks.

### 8. Trust surface (E-E-A-T)
Adult-adjacent directories are held to a higher quality bar. Ship all of these
before launch, not after: named editorial entity + `Organization` schema, a
verification methodology page, an update-policy page with a real cadence, DMCA and
removal pages with a working form, contact, imprint (mandatory for DE/AT), privacy,
terms. Link them from the footer of every page.

### 9. Links: the only lever that is not free
Structure gets you indexed and ranked in weak markets. It does not get you EN.
See `docs/05-qa-gates.md` §Launch for the link plan. The realistic asset you already
own: creator link-in-bio pages, agency site network cross-links, Telegram, and the
creators' own socials.

## D. Domain architecture — SETTLED, see docs/06

Superseded. The network runs on a single domain, `freeonlyfanscreator.com`, with
EN at the root and the other five locales in subfolders, served by six Railway
workers behind a Caddy router. `bestonlyfanscreator.com` 301s to the apex and
hosts nothing.

The ccTLD option and its registry-residency constraints are off the table. Full
reasoning, the site names per locale, the title-collision rules and the new
`/best/` hub are in `docs/06-brand-and-domains.md`.

One consequence worth carrying forward: every link earned in any of the six
markets now compounds into one domain. The HU and CZ pilots are no longer just
cheap tests — the authority they build is authority the FR, ES and EN pages
inherit. That makes the launch order in `docs/04` more valuable, not less.
