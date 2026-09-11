# Session report — prompt 15, Czech locale (`cs`)

Written 2026-09-10. Built `locales/cs` against a synthetic 48-record snapshot; no
production ingest data for CZ/SK exists yet.

## Acceptance criteria

| Criterion (prompts/15) | Status |
|---|---|
| All 20 gates green | **Green.** 0 violations over the CS `dist/` (102 pages), gates 1–22 plus FR's gate 23 carrying the CS plural check. |
| `robots.txt` allows `SeznamBot` | **Code landed, call site is EN's.** `buildRobotsTxt` now takes `userAgents` (default `['*']`). See §3. |
| Seznam Webmaster verification file served | **Blocked — belongs to EN.** Seznam verifies at domain level only. See §3. |
| Every count passes `pluralCs`, enforced by a gate | **Green.** See §2. |
| City locatives verified by a native speaker | **Not done — no native speaker in this session.** See §5. |
| Report: indexable count by template, gate-9 distribution, Seznam vs Google indexation at day 10 | Below; the day-10 comparison is a post-launch measurement. |

## 1. Indexable count by template

| Template | Indexable | `noindex,follow` |
|---|---|---|
| Creator | 46 | 2 |
| Category hub | 4 | 18 |
| City hub | 2 | 12 |
| Category × city combo | 0 | 0 |
| Home, free, trials, new, best, magazine index | 6 | 0 |
| Magazine articles | 3 | 0 |
| Legal / trust pages | 8 | 0 |
| 404 | 0 | 1 |

The noindex counts are the index gates doing their job on thin synthetic inventory:
18 of 22 categories and 12 of 14 cities sit below the ≥8 and ≥6 thresholds, and **no**
category × city combination clears ≥5 with both parents indexable, so no combo URL is
generated at all — which is docs/03 §5 working as specified.

Two consequences worth stating plainly rather than leaving a reader to assume
otherwise:

- **The combo template is not exercised end to end by this build.** Zero combo pages
  are generated, so the long-tail engine is covered by unit tests only. The HU pilot
  reports the same after regenerating. Neither locale has validated it against a real
  rendered page, and neither should be cited as having done so.
- **Gate 11 passes partly by luck of inventory size.** `/nove/` is capped at 60 and
  `/best/` at 30; with 46 indexable creators, `/nove/` happens to link every one of
  them. That coincidence disappears the moment real inventory passes 60. Every one of those pages still
renders and stays internally linked, so they flip to indexable on their own as the
real ingest fills in.

## 2. `pluralCs` and the count gate

`pluralCs(n, one, few, many)` in `locales/cs/copy.ts`: 1 → singular, 2–4 → nominative
plural, 0 and 5+ → genitive plural. Every count on every page goes through one of the
helpers built on it (`modelek`, `profilu`, `uctu`, `odkazu`, `mest`, `clanku`,
`aktivnichOdkazu`). Verb agreement follows the same rule (`má`/`mají`, `je`/`jsou`),
and `aktivnichOdkazu` inflects the adjective too — "1 aktivní odkaz", "3 aktivní
odkazy", "20 aktivních odkazů".

The gate the prompt asked for is `forbiddenPatterns` in `locales/cs/site.config.ts`,
derived from a `COUNT_NOUNS` table so a new counted noun cannot be added without its
check. It runs through FR's generic gate 23 rather than a CS-only gate 24, so every
locale gets the same mechanism. It catches all three wrong forms, not just one:
`5 modelka`, `1 modelky`, `3 modelek` all fail the build.

Counts are matched at one to three digits so that a four-digit year before a noun is
not a false positive. This surfaced for real: "ze srpna 2026 účet" tripped the first
version of the pattern.

## 3. Seznam — what landed and what is EN's

`buildRobotsTxt` in `packages/core/sitemap/index.ts` now takes
`userAgents?: string[]` (default `['*']`) and emits one `User-agent:` line per entry
above a single shared rule block, which is valid per RFC 9309.

Two things must happen on the **EN service**, because under the settled path-routed
architecture `robots.txt` exists only at the apex (core-engine findings §1):

1. `locales/en/src/pages/robots.txt.ts` must pass `userAgents: ['*', 'SeznamBot']`.
2. `HREFLANG_PARTNERS` on `web-en` must include `cs:…/cs/`, or the CS sitemap index
   never appears in the served `robots.txt`.

**Seznam Webmaster verification cannot be served from `/cs/`.** Seznam verifies a
domain, not a path: either `<meta name="seznam-wmt" content="…">` on the apex home
page or `seznam-wmt-<code>.txt` in the apex document root. Both are EN's to serve —
drop the file into `locales/en/public/`, which Astro copies verbatim. Registering the
property in Seznam Webmaster therefore covers the whole network, not the CS subfolder,
and the CS sitemap index has to be submitted explicitly inside that property.

## 4. Gate 9 — near-duplicate distribution

46 indexable creator pages, 1035 pairs, 12 authored variants per block, 8 blocks.

| | Jaccard, 5-gram shingles |
|---|---|
| max | 0.249 |
| p95 | 0.133 |
| median | 0.061 |
| min | 0.024 |

Threshold is 0.80. Creator body copy runs 284–399 words (median 354).

**12 variants per block is the right starting number for CS**, which matches the HU
pilot's own recommendation (HU measured max 0.262 / p95 0.145 / median 0.074). The
distribution is driven by slot sameness rather than variant collisions: the worst pair
shares a city, an overlapping tag set and the same link types. Two creators would have
to draw the same variant in roughly six of eight blocks *and* share every slot to
approach 0.80. The number to watch at real inventory is p95 within a single large
city, not the global max.

## 5. City locatives — native check still outstanding

`locales/cs/cities.ts` carries a hand-authored `locative` and `adjective` for all 18
cities. The preposition is stored inside the locative because it vocalises
(`v Praze` but `ve Zlíně`), and the adjective is the feminine plural that agrees with
*modelky* (`pražské`, `brněnské`). `packages/core/site/cs-locale.test.ts` locks the
slugs to the transliteration (`Plzeň`→`plzen`, `České Budějovice`→`ceske-budejovice`,
`Ústí nad Labem`→`usti-nad-labem`), enforces the stored-form invariants, and exempts
the one genuinely indeclinable label, `v Ústí nad Labem`.

**No native speaker checked this deck in this session.** The prompt requires it and it
is the single highest-value QA step left before launch. `Havířov`→`v Havířově` and the
`havířovské`/`hradecké` adjectives are the entries I would query first.

## 6. Deviations from the prompt's title patterns

Two, both forced by gate 21 and by Czech grammar. Both are in
`packages/core/site/cs-locale.test.ts` so they cannot drift.

- **Free hub.** The prompt gives `OnlyFans zdarma — {n} účtů zdarma ({year})`. The
  site name is *OnlyFans Modelky Zdarma*, so "zdarma" twice fails gate 21. Shipped:
  `OnlyFans zdarma — 26 účtů bez placení (2026)`. This is the CS analogue of the EN
  free-hub collision recorded in core-engine findings §2.
- **Category hub.** The prompt gives `{kategorie} OnlyFans modelky — {n} profilů`.
  Rendered literally that is not Czech: the label is a singular adjective-noun
  (*Blondýnka*) and juxtaposing it with *modelky* repeats the noun. Shipped:
  `Blondýnky na OnlyFans — {n} profilů ({year})`, using a feminine-plural form of each
  category held in `CATEGORY` in the copy deck. The head keyword is intact.

## 7. What hand-reading the rendered pages caught

Five Czech errors that every automated gate passed. They are the argument for keeping
the hand-inspection step in every locale prompt.

1. `mezi ${city.adjective}mi profily` invented a case ending — "mezi plzeňskémi
   profily". Replaced with the stored locative.
2. `Právě teď je … 4 profily` — a count of 2–4 takes the plural verb, `jsou`.
3. `V katalogu od` + a bare month rendered "V katalogu od srpen 2026"; the preposition
   demands a genitive the table cell does not have. The label is now `Zařazeno`.
4. `z ${verifiedOn}` produced "z srpna 2026". Czech vocalises the preposition before
   s- and z-: it must be "ze srpna". Fixed with a helper in the deck and locked by a
   test over 180 renderings.
5. `Jak víte, že je modelka opravdu z města Plzeň?` — stilted. Now uses the stored
   locative: "Jak víte, že modelka opravdu žije v Plzni?".

The activity phrases also duplicated "při naší poslední kontrole" against variants
that already carried the date. Shortening them dropped the thinnest three-field
creator to 147 words, so 23 variants were padded with *distinct* clauses — a shared
tail would have raised gate-9 similarity, which is the opposite of the point.

## 8. hreflang

Built with a complete `HREFLANG_PARTNERS`, CS emits what docs/03 requires: six
alternates plus `x-default` on the home page and the shared hubs, each pointing at
that locale's own slug; per-entity subsets on creators (a cs+en creator emits `en`,
`cs`, `x-default`); and `cs` + `x-default` alone on city hubs, which have no
counterpart in other locales.

One caveat that is not an env problem: `packages/core/fixtures/snapshot.ts` marks
about 15% of each locale's synthetic creators as also living in EN, but the six
snapshots are generated independently and share no slugs, so those claimed twins do
not resolve. This affected eleven of the CS creators. The HU pilot has since changed the generator
to `locales: [locale]`; **the CS snapshot was regenerated and rebuilt on that version,
so CS now claims zero cross-locale twins** and contributes no phantom violations to a
network run. Regenerating shifts the generator's random stream, so every count in this
report was re-measured afterwards.

With the variable unset, `partners()` falls back to this locale alone and every page
declares only itself — trivially symmetric, so gate 8 stays green while the site
silently loses its alternates. `HREFLANG_PARTNERS` must be set on `web-cs`, listing
only locales that are actually live, and gate 8 is only meaningful when all live
locales are built with one `SITE_URL` in a single verify run. See core-engine
findings §5.

## 8a. Orphan hazard — CS is not affected today, and why

The DE session found that an indexable creator can end up with no page able to list
it. The full condition is narrower than "no city and no tags": the record must also
have no free and no trial link, because the free and trials hubs are paginated but
**not** capped and will list any qualifying creator at any inventory size. Only
`/nove/` (60) and `/best/` (30) are capped.

Measured on the CS snapshot:

- Creators meeting the full condition: **0**.
- Creators with no city and no tags: **1** (`nikola-nikolaxo`, a Slovak record). It
  clears the varying-fields gate on country, languages, socials and activity — exactly
  the country-without-city trap DE describes — but it carries free, trial and VIP
  links, so both uncapped hubs list it. Three inbound links, none of them from a
  capped hub.

This corrects the census the HU pilot was working from: CS has a near miss, not a hit.

The hazard is still real for CS at real data. Two of the seven live checkmygirls
records have neither a city nor any tag source, so the rate is high; none of the seven
is VIP-only today, which is the only reason the combination does not occur. That is a
property of the current source, not a guarantee. The condition to watch is a VIP-only
record with no city and no tags — it would be indexable, in no facet page, in no
uncapped hub, and orphaned as soon as it ages out of `/nove/`.

Not patched here: changing what makes a creator indexable is an index-gate change under
constraint 8.

## 8b. First coordinated network verify

Run once all six locales had been regenerated and rebuilt with one `SITE_URL` and a
complete `HREFLANG_PARTNERS`: **1302 pages across six locales, 16 violations.**

CS contributes exactly one of the 16, and it is not a CS defect:

| Class | Count | Owner | Diagnosis |
|---|---|---|---|
| Best hub declares an `en` alternate that is `noindex` | 5 (one per non-EN locale, incl. `/cs/nejlepsi/`) | shared | EN has 6 creators against the ≥20 best-hub gate, so EN's `/best/` is correctly noindex. Resolves the moment EN has real inventory. |
| EN creator pages claim twins that no other dist builds | 9 | EN data | EN runs on the **real** checkmygirls records, which legitimately compute into several locales (`elisabeth-eelisabeth` is `global: true`, so all six); the other five locales run on synthetic fixtures that do not contain those people. Resolves when one ingest feeds all six. |
| Orphan / unreachable creator | 2 | DE | The hazard described in §8a, landing on DE. |

None of the three is a code defect. Fourteen of the sixteen are artifacts of mixing
real EN data with synthetic data elsewhere.

On the best-hub case, be precise about why it is not fixed in the template. A build
*could* read a partner's snapshot — all six `data/creators.<code>.json` files are on
disk during any locale build, and ES verified this. It was **rejected because it
couples the builds**: one locale's HTML would change when another locale's inventory
moved, which breaks the per-locale content hash that gates each redeploy in docs/01 and
bumps five `lastmod` values for content that did not change. It is a cost decision, not
an impossibility, and a later session should not conclude that no fix exists.

Worth noting which page families can hit this at all. Counted on the CS build, **eight**
declare cross-locale alternates: the home page, the free, trials, `/new/` and `/best/`
hubs, the magazine index, the method page and the removal page. City, category and combo
hubs are self-only, because their slugs carry locale-specific segments, and creator pages
carry a per-entity subset. Of the eight, seven are unconditionally indexable in every
locale; only `/best/` carries an index gate.

So **`/best/` is the one page family in the entire site that is both cross-locale-
alternated and gated — one of eight, not one of four.** That is why the defect appears in
exactly one place and cannot spread to the others.

Note also that EN cannot simply be dropped from the partner list to dodge it: docs/03
defines `x-default` as the EN URL, and `buildAlternates` otherwise falls back to the first
present locale. The remaining options are to make `/best/` self-only, to read the other
snapshots at build time, to treat it as transient, or to drop the gate. The HU pilot holds
that it is transient with the whole-network verify as the safeguard, and self-only in
reserve; that reading looks right to me.

## 9. Budgets

| Metric | CS | Budget |
|---|---|---|
| Largest page, gzipped | 8.2 KB (`/nove/`) | 45 KB |
| CSS, gzipped | 1.8 KB | 14 KB |
| JS | 0 bytes, no files | 12 KB |
| Internal + external links per indexable page | min 15, median 27 | ≥ 8 out |
| Body words per indexable page | min 176, median 346 | ≥ 150 |

## 10. Highest-risk thing done in this session

Shortening the activity phrases in `packages/data/copy/cs.ts` after hand-reading the
output. It was the right call for the Czech, but it silently cut the thinnest creator
pages below the 150-word floor and was caught by a test rather than by review. Any
future edit to a shared phrase in a deck needs the word-count test re-run before the
build, not after.

## 11. Open items before CS launch

- Native-speaker check of the 18 city locatives and adjectives (§5).
- Re-run the network verify once EN has ≥20 indexable creators; five of the sixteen
  violations above, including the only CS one, should disappear without any code
  change. That clears today's symptom but not the trap: if any **live** locale's
  inventory later dips below a hub gate, five other locales silently point at a noindex
  page in production with nobody watching. The durable safeguards are operational —
  list only live locales in `HREFLANG_PARTNERS`, and run `pnpm verify` across **all**
  locales before every deploy, because a per-locale run cannot see this class of
  problem at all (core-engine findings §7 and §9).
- EN service: `userAgents: ['*', 'SeznamBot']`, `cs:` in `HREFLANG_PARTNERS`, and the
  Seznam verification file in the apex root (§3).
- Register the property in Seznam Webmaster and submit the CS sitemap index there as
  well as in GSC; record the Seznam vs Google indexation comparison at day 10.
- Set `ORG_NAME` before launch, or the shared `Organization` ships with the
  placeholder name from `organizationConfig`.
- Replace the synthetic snapshot: `data/creators.cs.json` is currently a fixture from
  `packages/core/fixtures/cli.ts`, and CZ/SK inventory has to reach the ingest before
  any of these counts mean anything.
