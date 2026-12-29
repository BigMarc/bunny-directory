# Investigation — the country-hub template

Written 2026-09-10 during the prompt 13 (ES) session. Unlike the other notes in this
directory, this one records work that **was** implemented in the same session: the
country hub is specified in `prompts/13-es.md` (§Locale config, §Keyword map,
§Country + city decks, §Acceptance criteria), and the session brief instructed
"build the country-hub template in `packages/core` as a generic template gated to
`es`, per the prompt". Hard constraint 8 is satisfied by that written spec; this
file exists so docs 00–03 and the code do not silently diverge.

## What was added

| Layer | Change |
|---|---|
| `packages/data/index-gates.ts` | `THRESHOLDS.country = 10`, `isCountryHubIndexable(n)` |
| `packages/data/facets.ts` | `Facets.countries` (grouped by ISO alpha-2); `buildFacets(snapshot, cityKey?)` |
| `packages/core/site/types.ts` | `CountryEntry`, `CountrySlots`, `HubKind` `'country'`, optional `copy.country`, `keywords.country`, `SiteInput.countries`; `CityEntry.country?` / `.name?`; `CategoryEntry.blurb?` / `.hidden?` / `.plural?` |
| `packages/core/site/slug-table.ts` | optional `SlugMap.country`, set to `pais` for `es` only |
| `packages/core/site/model.ts` | country-hub block; country breadcrumb on city and creator pages; country facet on home/free/trials/new/best; country row in the creator data table |
| `packages/core/gates/gates.ts` | gate 13 recognises `data-template="country"` and applies `THRESHOLDS.country` |

**The template is generic, the locale switches it on.** `createSite` renders country
hubs only when the locale supplies all four of: `slugs.country`, `copy.country`,
`keywords.country` and a non-empty `countries` deck. Every other locale passes none
of them and is byte-for-byte unaffected — `Facets.countries` is computed but unused.

## Deltas the docs do not yet describe

These are additions, not contradictions, but docs 00–03 should absorb them before a
second locale enables country hubs.

1. **`docs/02-url-and-data-model.md` §A** — the URL map table has no country row.
   The ES column is `pais/{country}/`; the other five locales have no country
   segment in v1.
2. **`docs/00-seo-audit.md` §C3** — the index-gate table has no country row. The gate
   is **≥ 10 indexable creators**, deliberately higher than the city hub's 6
   (`prompts/13-es.md` §Acceptance criteria: "a country page with 6 creators looks
   empty and reads as thin"). Below threshold → `noindex,follow`, excluded from the
   sitemap, still rendered and still internally linked.
3. **`docs/03-page-templates.md`** — no country template section. Its contract:
   title `OnlyFans {gentilicio} — {n} creadoras de {país} ({year})`, H1 the
   **gentilicio** (`OnlyFans mexicanas`, never `OnlyFans México` — the gentilicio is
   the high-intent query in this market), `CollectionPage` + `ItemList` +
   `BreadcrumbList` + `FAQPage`, 200+ words varying with live inventory, links to
   every city in the country, the other country hubs, the category hubs and both
   link-type hubs.
4. **Sitemap group** — country hubs get their own `sitemap-countries-N.xml`, so
   `docs/03` §Sitemaps gains a seventh group name for locales that enable them.
5. **Crawl depth** — the hub sits between the home page and the city hubs. Home →
   country → city → creator is depth 3, which is exactly the `docs/00` §C4 budget
   and leaves no room for a further level. Home also links every city directly, so
   no creator depends on the country path.

## Two decisions worth revisiting

**Every deck country gets a URL, inventory or not.** `countryFacets` is built from
the deck, not from the snapshot, so a country with zero creators still renders a
(noindex) page rather than 404ing. This is deliberate: the magazine article
`creadoras-onlyfans-por-pais` links all ten, and the set of URLs stays stable while
inventory moves. It differs from the combo rule in `docs/03` §5, where a
below-threshold URL must not exist at all — the difference is that ten hand-authored
countries cannot explode combinatorially the way 20 × 40 category × city can.

**The `US` hub lists every US-based creator in the locale, not only Hispanic ones.**
`prompts/13-es.md` puts `US` in the ES country set as "US-Hispanic", but the
normalised record (`docs/02` §B) has no such flag, and `LOCALE_COUNTRIES.es` in
`packages/ingest/normalise.ts` therefore assigns *every* US creator to `es` as well
as `en`. On real inventory that is likely over-inclusion, and it is an ingest rule
change, not a site change. Options: drop `US` from `LOCALE_COUNTRIES.es` and rely on
`languages` containing `es`; or keep it and accept the hub is "creadoras con sede en
EE. UU." (which is what the deck's `blurb` currently says). **Needs a decision before
the first production ingest for `es`.**

## hreflang: two things a single-locale verify cannot tell you

Found after the first ES build, and worth writing down because it will bite every
locale session the same way.

1. **`HREFLANG_PARTNERS` must be set at build time or the set collapses to one.**
   `partners()` in every `site.config.ts` falls back to `{ [locale]: siteUrl }` when
   the variable is unset, so the home page and every shared hub emit a single
   alternate plus `x-default` — not the six that `CLAUDE.md`'s Definition of Done
   requires. Gate 8 does not catch it: a page declaring only itself is trivially
   symmetric. Build every locale with the same `SITE_URL` and the same complete
   `HREFLANG_PARTNERS`, then run `pnpm verify` once across all six.
2. **Synthetic fixtures cannot satisfy gate 8 on creator pages.**
   `packages/core/fixtures/snapshot.ts` marks roughly 15 % of each locale's records
   as also belonging to `en`, but the six snapshots are generated independently and
   share no slugs, so those alternates point at URLs the EN build never emits.
   Measured across the whole network by the core-engine session on 2026-09-10:

   | Locale | Records | Claim an EN twin | Resolvable |
   |---|---|---|---|
   | en | 6 | 5 | 0 |
   | de | 320 | 46 | 0 |
   | fr | 150 | 27 | 0 |
   | es | 300 | 44 | 0 |
   | hu | 48 | 10 | 0 |
   | cs | 48 | 11 | 0 |

   143 claims, none resolvable. So rebuilding all six with a matching `SITE_URL` and
   a complete `HREFLANG_PARTNERS` is necessary but **not** sufficient — gate 8 still
   fails one line per claimed twin.

   **Settled after three rounds of argument — the record of which is worth keeping,
   because the wrong answer is intuitive.** The generator now emits
   `locales: [locale]`, and that is right. The objection raised against it was that
   it would turn gate 8 green by deleting every cross-locale claim, leaving the
   six-alternate set `CLAUDE.md` requires in no build at all. That objection is
   false for this codebase, and the ES build was measured to prove it: only creator
   pages read `creator.locales`. Every shared page family derives its alternates
   from `HREFLANG_PARTNERS` instead, so with a complete partner list they still emit
   all six plus `x-default`.

   | Page family | Alternates | Source |
   |---|---|---|
   | home, free, trials, `/new/`, `/best/`, magazine index, method, removal | 6 + `x-default` on the EN URL | `HREFLANG_PARTNERS` |
   | creator | one per locale the creator is in, + `x-default` | `creator.locales` |
   | city, category, combo, country, magazine article, other legal pages | self only | by design — localised slugs, locale-specific inventory and content |

   So the single-locale fixture costs exactly one thing: creator-level cross-locale
   alternates are never exercised on synthetic data. It does not cause a vacuous
   network pass.

   That gap is covered by the second source, and the two are complementary:
   - **`data/dry-run/` — one ingest run, therefore coherent.** All 38 of its
     cross-locale claims resolve, and `elisabeth-eelisabeth` is present in all six
     snapshots declaring all six locales. Verified executable, not just coherent:
     building `es` with `SNAPSHOT_DIR=<repo>/data/dry-run` gives 38 pages, 21
     indexable, 22 per-locale gates at 0 violations, and that creator page emits
     `en de fr es hu cs x-default` — the first in the network to exercise the full
     cluster. `loadSnapshot` already honours `SNAPSHOT_DIR` and a missing
     `suppression.json` there degrades to an empty set, so no code change is needed.
     Its limit is size — 6/1/1/4/2/1 records — so it validates hreflang and nothing
     about the hub gates.
   - **Before launch, a coherent synthetic network**: one pool with shared slugs
     assigned across locales, rather than six unrelated pools. That is the only
     version that exercises creator hreflang at scale.

   **A coordinated verify must use one source for all six.** The `data/` directory
   currently mixes them — `creators.en.json` is the dry-run ingest set while the
   other five are synthetic — which leaves 9 unresolvable claims, all originating in
   EN and pointing at synthetic snapshots that share no slugs. Regenerating a stale
   synthetic snapshot is not a field edit either: dropping the old `locales` draw
   shifts the RNG stream, so the whole snapshot changes.

   The engine itself is correct. On a creator that legitimately belongs to two
   locales, the ES build emits exactly `en`, `es` and `x-default`, each using its own
   locale's slug segment (`/creators/{slug}/` and `/es/creadoras/{slug}/`), with
   `x-default` on the EN URL — precisely what `docs/03` §Shared head contract
   specifies. Only the environment and the fixture data were wrong.

## Why the country hub is immune to the noindexed-alternate problem

`core-engine-findings.md` §7 records that shared hubs derive their alternates from
`HREFLANG_PARTNERS` and the slug table, neither of which knows whether a count-gated
hub cleared its threshold in the partner locale — so a locale can declare an
alternate pointing at a page the partner is telling Google not to index.

Country hubs do not have this problem and will not acquire it at real inventory,
because they use `selfOnly` alternates: only `es` has them, so there is no partner
URL to point at. Measured on the ES dist, a country hub emits exactly two entries,
itself and `x-default` on itself.

The condition to watch is narrow and worth stating, because `docs/06` §F contemplates
other locales enabling country hubs later: the hub becomes exposed only if a second
locale enables them **and** someone changes the country block in `model.ts` from
`selfOnly` to partner-derived alternates. If that day comes, the alternate set has to
be built from something that knows each locale's country-hub count — the same
cross-build knowledge §7 needs for `/best/` — not from the partner list alone.

For the record, measured across the eight shared families of the ES build, exactly
one carries a noindexed target today: `/es/mejores/` points both its `en` alternate
and its `x-default` at EN's `/best/`, which is `noindex,follow` at 6 creators against
the threshold of 20. The other seven targets are indexable.

## Córdoba, and why `buildFacets` gained a `cityKey`

Argentina and Spain both have a Córdoba. Grouping city facets on the raw
`creator.city` string merged them into one hub with one URL. `buildFacets` now takes
an optional `cityKey(creator)`; the default is unchanged (`c.city`), and the model
passes a resolver that matches a deck entry on `name ?? label` **and** requires the
countries to agree when both sides state one. The deck carries two entries —
`Córdoba (Argentina)` → `cordoba-ar` and `Córdoba (España)` → `cordoba-es` — with
`name: 'Córdoba'` so both still match the raw source string. Each hub gates on its
own count, and in the current fixture both clear it independently (14 and 9
indexable). A creator whose record has a city but no country lands in neither.
