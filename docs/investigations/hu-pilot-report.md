# HU pilot — session report (prompt 14)

Built 2026-09-10. Everything below was measured on the built `locales/hu/dist` with `pnpm verify` green
(0 violations across gates 1–22) and `astro check` clean. The snapshot is **synthetic**: the real checkmygirls
source assigns zero creators to `hu` (see `source-schemas.md`), so `node packages/core/fixtures/cli.ts hu 48`
produced a deterministic 48-record fixture in `data/creators.hu.json`. Every number here must be re-measured
on real inventory before the GSC watch starts.

## What shipped

- `locales/hu/` — config, copy deck, keyword patterns, city deck with hand-authored inflections, category deck
  with blurbs, 3 magazine articles, 8 legal/trust pages, 13 thin route files. Reference layout for the other locales.
- `packages/data/copy/hu.ts` — 96 authored Hungarian variants (12 × 8 blocks), `homeCountry` so `place` is
  "Győr", not "Győr, Magyarország". `packages/data/{best,slug}.ts` — `/best/` ranking, ASCII slugify.
- `packages/core/site/` — the page model (`model.ts`), loader, build integration (sitemaps, `_manifest.json`,
  `_indexnow.json`, IndexNow key file, `extraFiles`), types. `packages/core/templates/` — Shell, Home, Creator,
  Hub, Article, MagazineIndex.
- Gates 11, 12, 13, 14, 18, 19, 20 in `packages/core/gates/gates.ts`; the extractor reads
  `<main data-template data-count data-page data-parents>`; the CLI builds the served-URL set, parses the
  sitemaps, and reads `requiredPages` from `site.config.ts`. **All 22 gates now run.**
- `packages/core/fixtures/` — deterministic synthetic snapshot generator (pilot scaffolding, not data).

## Indexable count by template (synthetic 48)

Re-measured 2026-09-10 after the fixture generator was changed to emit `locales: [locale]` (see
"Corrections" below), which reshuffled the generator's random stream and therefore the whole fixture.

| Template | Indexable | noindex,follow | Note |
|---|---|---|---|
| home | 1 | 0 | |
| creator | 46 | 2 | the 2 are below completeness 60 / under 3 varying fields |
| city | 2 | 9 | Budapest 17, Szeged 6 pass the ≥6 gate |
| category | 4 | 18 | barna 10, szomszéd lány 10, ázsiai 8, MILF 8 pass ≥8 |
| combo | 0 | 0 | **no combination reaches ≥5 with both parents indexable** |
| free / trials / new / best | 4 | 0 | best: 46 indexable ≥ 20 |
| magazine index + articles | 4 | 0 | articles 841–1,050 body words |
| legal/trust pages | 8 | 0 | 165–324 words each |
| **total** | **69** | **30** | 99 HTML files, 69 sitemap URLs across 5 child sitemaps |

Body copy: indexable minimum 165 words (`/uj/`), creator pages 264–359. Largest page 8.1 KB gzipped
(budget 45 KB); CSS 1.8 KB gzipped (budget 14 KB); JS 0 B. Click depth ≤ 3 and zero orphans by gates 11/12.

The empty combo row is worth watching rather than fixing: it is the index gate behaving correctly on thin
inventory, and it is exactly the outcome docs/03 §5 wants. It does mean the combo template is currently
exercised only by unit tests (gate 13's combo branch), not by a built page.

## Gate 9 — near-duplicate distribution (46 indexable creator pages, 1,035 pairs)

| | 5-gram Jaccard |
|---|---|
| max | 0.252 (henrietta-henrietta-x vs kitti-kitti-x) |
| p95 | 0.143 |
| median | 0.071 |
| threshold | 0.80 |

**Recommendation: 12 variants per block is enough; keep 12 for the other five locales.** The tail is driven by
slot sameness (same city, tags and link set), not by variant count: crossing 0.8 needs two creators drawing the
same variant in roughly six of eight blocks *and* identical slots. What to watch on real inventory is p95 inside
one crowded city with homogeneous tags, not the global max. The distribution barely moved when the entire
fixture was regenerated, which is mild evidence that the margin is structural rather than lucky.

## Hand inspection — ten creator pages

Read in full: alexa-alexaxo, csenge-csenge-x, eszter-eszterxo, gabriella-gabriella, ivett-ivett-official,
klaudia-klaudia-vip, mira-mira, odett-odett-x, ramona-ramona-official, viktoria-viktoria-hu. Findings, all fixed
in this session:

1. Definite-article agreement — "a apró" → "az apró": added an `az()` helper to the deck and the copy deck and
   used it wherever a slot can start with a vowel; the deck test now rejects any `a` + vowel.
2. "Budapest, Magyarország" in every location sentence — redundant on a Hungarian site; `homeCountry` on the deck.
3. "Két hónapja van az indexben, tehát ez egy bejáratott bejegyzés" overclaimed tenure; rewritten to a neutral
   sentence that is true at any tenure.
4. "vip oldal" lower-cased in meta descriptions; acronym-aware casing.
5. Descriptions under 120 chars were padded and then hard-cut with "…"; the fitter now cuts the overflow at a
   clause and falls back to the site name.

After the fixes the ten pages read as written prose: each block states a fact from the record, the register is
consistent (`te`), and no two of the ten share an opener.

## City inflection deck — native check (UNMET acceptance criterion)

All twenty locatives and adjectives were authored by hand and reviewed by me (Claude, not a native speaker):
Budapesten, Debrecenben, Szegeden, Miskolcon, Pécsett, Győrben, Nyíregyházán, Kecskeméten, Székesfehérváron,
Szombathelyen, Szolnokon, Tatabányán, Kaposváron, Békéscsabán, Veszprémben, Zalaegerszegen, Egerben, Sopronban,
Dunaújvárosban, Nagykanizsán; adjectives incl. the irregular `egri` and `nyíregyházi`. Every built city title
reads correctly (e.g. "OnlyFans Pécs — 2 modell Pécsett (2026)"). **No native speaker has checked the deck or the
copy yet.** This is not a nicety, it is an unmet acceptance criterion stated twice in this prompt
(`prompts/14-hu.md` lines 84 and 172, the second requiring the checker be *recorded in the report*), and CS
carries the same requirement. **No gate in the suite can substitute for it**: gate 9 counts shingles and gate 10
counts words, so grammatically wrong but well-formed Hungarian passes every check in the build. "All gates green"
is accurate and says nothing about whether the copy reads correctly to a Hungarian speaker. Record the reviewer's
name here when it happens.

## Decisions applied

- robots.txt: HU emits none; the EN service emits the only one and lists all six sitemap indexes. HU submits
  `/hu/sitemap-index.xml` to GSC directly. (User decision on core-engine-findings §1.)
- hreflang: `HREFLANG_PARTNERS` lists the *built* locales, and every page family that exists in all six
  declares one alternate per locale plus `x-default → EN`: home, free, trials, `/new/`, `/best/`, the magazine
  index, the method page and the removal page (all eight are mapped by the shared slug table). Creator pages
  declare exactly the locales that creator is in (docs/03: three locales → three alternates, not six). City,
  category and combo hubs, magazine articles and the locale-invented legal pages stay self-only, because their
  counterpart URL does not exist in another locale and docs/03 forbids pointing an alternate at a URL that 404s.
- IndexNow: the build writes `_indexnow.json` (changed URLs vs the previous `_manifest.json`) but does not POST —
  a Railway build is a fresh clone, so a build-time diff would ping every URL on every deploy. The POST belongs to
  the step that persists the manifest (ingest trigger flow).
- Title rules (docs/06 §D): free hub title is `Ingyenes OnlyFans — {n} profil előfizetés nélkül ({year})`
  (prompt 14's pattern repeated "ingyenes"); creator titles omit "OnlyFans" because the brand suffix carries it.
- Combos below the gate are not generated at all (docs/03 §5); category and city hubs exist only for deck
  entries with ≥1 renderable creator (a creator in a non-deck city, e.g. Vác, gets no hub).

## Blockers before the HU deploy (not code in this session)

0. **The banned-pattern list does not survive Hungarian inflection — product boundary, highest severity.**
   Found network-wide by the core-engine session (findings §6, plurals in all six locales); measured here for
   Hungarian, where it is much worse than in the analytic languages because the grammar is agglutinative. Of 20
   real inflected forms of the four HU entries, **16 escape**: only the bare stems `fiatal`, `diáklány`,
   `iskolás`, `lánya` are blocked, while `diáklányok`, `diáklányt`, `diáklányoktól`, `fiatalok`, `fiatalabb`,
   `iskolások`, `lányát` and the rest all pass. `diáklányok` is the plural of the exact tag `prompts/14-hu.md`
   names as common in this market and requires to stay banned. Adding plural entries — the remedy
   findings §3 proposed — cannot work here: the suffix set is effectively unbounded.

   **Measured proposal (not implemented; a gate change needs approval under constraint 8). It is two rules, not
   one — this is the part that matters.**

   *For the agglutinative locale lists (HU, and CS on the same grounds):* allow a letter suffix after each
   existing entry rather than adding entries, i.e. match `(fiatal|diáklány|iskolás|lánya)\p{L}*` on the folded
   text. Measured over 20 real inflected forms and 23 real Hungarian words that must stay allowed:

   | | Result |
   |---|---|
   | Inflected forms blocked | 19 of 20 |
   | Only miss | `diáklánnyal` — assimilation rewrites the stem (`lány` + `-val` → `lánnyal`); no prefix rule reaches this class |
   | False positives | **0 of 23**, including `iskola`, `iskolai`, `iskolázott`, `iskolatárs`, `lányok`, `lányos`, `nagylány` |

   The safety turns on the entry being `lánya` ("their daughter") and not `lány` ("girl"): `lányok` still passes,
   so `onlyfans magyar lányok` — the home page's own secondary keyword in prompt 14 — does not fail the build. A
   naive stem rule on `lány` would have failed the build on our own target term. That is the trap in this class
   of fix and the reason to state the rule per entry rather than per stem.

   *For the shared base list and the analytic locales (EN, DE, FR, ES):* keep the exact word boundaries and
   enumerate plurals instead. The core-engine session measured that the same suffix rule applied to the base list
   blocks `kidney`, `minority` and `schooling` — the exact terms `packages/data/index-gates.test.ts` asserts must
   stay allowed, and the reason the matcher is boundary-exact to begin with. Confirmed here.

   Neither rule generalises to the other group, so the fix the user approves has to be per-list.

   Scope note: `docs/02` §E already drops any source tag that does not map to a canonical whitelist ID, so the
   *tag* path is defended today. The live exposure is name, handle, bio and body copy, which is where
   `assertNoBannedPatterns` is the only check.

0b. **A creator with no city and no tags can be indexable yet unlinkable — confirmed reachable from real data.**
   Found by the DE session on a synthetic draw (`docs/investigations/orphan-link-mesh.md`); the condition is
   sharper than "no city and no tags" and the real-data likelihood is much higher than the synthetic rate
   suggests. Measured here.

   The exact strand condition is: **no city, no tags, and no free/trial link, while still clearing
   `varyingFieldCount ≥ 3` on the other dimensions** (country, languages, socials, activity). Such a creator has
   no city hub (those key on `c.city`, and `varyingFieldCount` counts `city || country`, so a country-only record
   passes the gate while having no hub), no category hub, no combo, and neither commercial hub. It can only be
   reached via `/uj/` (capped 60), `/legjobb/` (capped 30) or a related block — and it cannot score into one:
   with no city and no shared tags its `relatedScore` maxes at 4 (language 2 + country 1 + activity 1) against a
   field that scores 5 per shared city and 3 per shared tag. Gates 11 and 12 both fire.

   | Shape | Result |
   |---|---|
   | No city, no country, no tags, no languages (the Eszter shape) | **noindex** — `varyingFieldCount` = 1 catches it |
   | Country, languages, VIP-only link, no city, no tags | **indexable and stranded** — score 60, varying 3 |
   | Country, languages, socials, activity, VIP-only, no city, no tags | **indexable and stranded** — score 68, varying 5 |

   **This is not a synthetic-data artifact.** Of the 7 real records in
   `packages/ingest/adapters/__fixtures__/checkmygirls.sample.json`, **2 have neither city nor tags** — and one
   of them is Eszter, the Hungarian creator `prompts/14-hu.md` names as the reason the locale-assignment logic
   gets exercised on real data. Eszter's own shape is saved by the varying-fields gate, but the source is
   documented as carrying `country: US ×4, "" ×3` with `languages: ["English"] or []`, so a record with a
   country, a language and a paid link but no city and no tags — precisely the indexable-and-stranded shape — is
   an ordinary production case, not a corner.

   **Corrected census (DE session, revision 2).** The first census used `!city && !tags` and ignored the
   commercial hubs, which over-counted. Re-measured against the real four-clause condition — indexable, no city,
   no tags, and no free or trial link:

   | en | de | fr | es | hu | cs |
   |---|---|---|---|---|---|
   | 0/6 | **1/304** | 0/141 | 0/284 | 0/46 | 0/46 |

   So it is DE alone, and FR, ES and CS pass **by construction** rather than by luck: their no-city-no-tag
   records all carry a free or trial link, and those hubs are paginated but uncapped, so they enumerate every
   qualifying creator at any inventory size. HU has no record missing both fields at all, so it passes on the
   draw. The earlier "four of six carry it, three pass by luck" framing was wrong in both halves.

   **Recommended fix — revised, and not the one I first proposed.** I originally recommended requiring a city or
   a tag for creator indexability, on the `docs/00` lever-4 argument that a creator with neither has zero facet
   paths. The DE session's objection is correct and I have adopted it: that rule would deindex Eszter and
   shysolar once their locale data is recorded, even though the trials hub lists them in full — suppressing
   complete, reachable records to fix a defect neither of them has.

   > **The smallest correct fix is to require at least one *uncapped* listing: a city, a tag, a free link, or a
   > trial link.** That is exactly the negation of the stranded condition, so it prevents every strand and
   > suppresses nothing else. Measured against HU it would deindex 0 records; so would the stricter city-or-tag
   > rule, because HU has no such record either way — the difference only shows on records like Eszter's.

   **What each rule costs, measured across all six snapshots** (DE session, re-run here — but see the caveat
   below: the two runs agree because they share a method, which is weaker evidence than it first looked):

   | locale | indexable | require city-or-tag deindexes | require an uncapped listing deindexes | stranded |
   |---|---|---|---|---|
   | en | 6 | 0 | 0 | 0 |
   | de | 304 | 2 | 1 | 1 |
   | fr | 141 | 1 | 0 | 0 |
   | es | 284 | 1 | 0 | 0 |
   | hu | 46 | 0 | 0 | 0 |
   | cs | 46 | 1 | 0 | 0 |
   | **total** | **827** | **5** | **1** | **1** |

   Both rules leave zero stranded creators. Requiring an uncapped listing deindexes *exactly* the stranded set
   and nothing else. Requiring city-or-tag removes 4 further records that are complete and fully listed, and
   prevents nothing extra by removing them. That is the whole argument in one line, and it is why the
   recommendation changed.

   **Caveat on the table above, and on the rule itself — the predicate is not the truth.** Both runs asked
   `Boolean(c.city)`, and that is not the same question as "a city hub lists this creator". `model.ts` line 98
   keeps only *deck* cities (`cityFacets = facets.cities.filter((f) => cityByLabel.has(f.key))`), because the
   city deck is hand-authored with an inflected form per entry and no hub can be built for a city that has no
   deck entry. So a creator whose city is off-deck has no city hub while the predicate counts them as safe.
   The DE session nearly reported a false positive on this: `es/gabriela-gabriela-ar`, city "Miami", off-deck, no
   tags, no free or trial link — stranded by every field-level rule either of us could write, and in fact listed,
   at `pais/estados-unidos/` plus five related blocks, because ES builds country hubs that no other locale has.

   The authoritative measurement is gate 11's own logic over each built dist, which the DE session then ran:
   **en 0, de 1, fr 0, es 0, hu 0, cs 0 — one orphan network-wide.** The conclusion and the ordering of the two
   options are unchanged; the table is approximate at the margin rather than exact.

   It also moves the recommendation one more step: the rule cannot be a fixed predicate over creator fields. It
   has to be *"listed by at least one uncapped listing this locale actually builds"*, taking the locale's city
   deck and its enabled hub kinds as input. Phrased as city-or-tag-or-free-or-trial it would still let an
   off-deck-city, no-tag, VIP-only record strand. HU is unaffected either way — 0 indexable creators with an
   off-deck city, 0 stranded under both predicates — but the pilot should not be read as evidence that the
   simpler phrasing is sufficient.

   Lever 4 survives as a quality argument — one path is worse than two — but it does not justify deindexing a
   record that is genuinely listed and reachable, and enforcing it literally is a larger decision about what
   belongs in the index at all. Still an index-gate change under constraint 8, so still not implemented.

   Worth doing regardless of the decision: my fixture generator should deliberately emit one such record so gate
   11 exercises the hazard in every locale instead of leaving it to the draw. I have not made that change because
   it would fail the build in five other sessions' locales without warning.

1. **Router prefix**: `railway/Caddyfile.router` proxies `/hu/*` without stripping, but the build output is flat
   (`dist/varos/...`, base is a URL prefix). Either `handle_path` on the router with the site service rewriting
   its own 301 targets, or `uri strip_prefix` in `Caddyfile.site` after the redirect rules. Untested either way.
2. `Caddyfile.site`'s `@gone file /gone.list` matches when the *file exists*, i.e. every request would 410 once
   the list is emitted. The build deliberately emits no `gone.list` until that matcher is fixed.
3. Env before launch: `ORG_NAME` (JSON-LD currently carries the shared placeholder), `CONTACT_EMAIL` (contact,
   removal and DMCA pages say the address is published at launch), `IMAGE_BASE_URL` (defaults to
   `${SITE_URL}/img`; the fixture's image hashes resolve to nothing), `INDEXNOW_KEY`, `HREFLANG_PARTNERS`.
4. Real HU inventory: bink.bio must record `HU` / Hungarian for its Hungarian creators, or the locale is empty.
5. LCP was not lab-measured (no throttled Chrome run in this session); pages are ~8 KB gzipped with one preloaded
   AVIF and zero JS, so the 1.2 s budget is plausible but unproven.

## Highest-risk decision

The synthetic snapshot. It proves the engine and the gates, not the market: real Hungarian records will have
sparser cities and tags, which shifts most hubs to `noindex,follow` until inventory grows, and it may change the
gate-9 tail. Re-run this report's numbers on the first real ingest before the ten-day GSC watch.

## Corrections made after the first report (2026-09-10, same day)

Two defects were found after the pilot was first reported green, both by other locale sessions and both
confirmed here before changing anything. Neither was visible to a per-locale gate run.

1. **The six-locale hreflang cluster did not exist in any build.** `HREFLANG_PARTNERS` was unset for every
   locale, so `partners()` fell back to `{ [locale]: siteUrl }` and every page declared only itself. Gate 8
   passed because a page declaring only itself is trivially symmetric. Diagnosis by the core-engine session
   (findings §5); confirmed here, and the mechanism itself was then tested for the first time by rebuilding HU
   with a complete `HREFLANG_PARTNERS` — it produces the correct cluster with per-locale slugs, so the fix is
   operational, not code. **Rebuilding HU that way exposed a real code defect of mine**: the magazine index, the
   method page and the removal page were hard-wired to self-only although the slug table maps all three across
   every locale. Fixed in `model.ts`; regression test in `packages/core/site/hu-locale.test.ts`.
2. **Fixture snapshots claimed unresolvable cross-locale twins.** `snapshot.ts` set
   `locales: r() > 0.85 ? [locale, 'en'] : [locale]`, but each locale's fixture is generated independently from
   its own name profile, so the 143 claimed twins across the six snapshots shared no slug with any real record
   and every one of them would emit an hreflang alternate at a URL that locale's dist never builds. Found by the
   ES session, measured network-wide by core-engine, confirmed here, fixed in my file as `locales: [locale]`.
   The multi-locale render path is now covered by an explicit constructed case rather than by whichever fixture
   record happened to claim a twin.

   **This fix was then contested and I held it.** The core-engine session retracted its endorsement, arguing that
   `locales: [locale]` makes gate 8 vacuously green because no page would declare a cross-locale set. That is not
   true of this codebase, and the built dist on disk shows it: only *creator* pages read `creator.locales`, while
   the eight page families common to all six locales build their alternates from `HREFLANG_PARTNERS` and the
   shared slug table. With the single-locale fixture and a complete `HREFLANG_PARTNERS`, the home page, both
   hubs, `/new/`, `/best/`, the magazine index, the method page and the removal page each still emit six
   alternates plus `x-default → EN`. Reverting would restore creator alternates pointing at URLs no dist builds,
   which is not coverage — it is a guaranteed gate-8 failure on precisely the whole-network verify the retraction
   wants to reach.

   What the retraction is right about, narrowly: creator-level cross-locale alternates are now unexercised on
   synthetic data. The cure is a coherent network fixture (below), not fabricated twins.

Both corrections argue the same point, which is the pilot's most transferable lesson: **a per-locale "all gates
green" cannot speak for hreflang at all.** Gate 8 is cross-locale by nature, so running it against one dist
either passes trivially or fails on every real alternate. The first meaningful hreflang result the network can
get is one `pnpm verify` over all six dists, built with the same `SITE_URL` and the same complete
`HREFLANG_PARTNERS`.

## Recommended next change to the fixture generator (not made — it regenerates all six locales)

The honest way to exercise creator-level hreflang on synthetic data is to generate **one** pool and assign it to
locales by the ingest's own rules, so a shared creator carries one immutable slug and appears in several locales'
files. `packages/core/fixtures/snapshot.ts` currently generates each locale independently from its own name
profile, which is why no cross-locale claim can ever resolve there. The alternative available today is to build
all six from one real ingest run — `data/dry-run/` is one, and the EN session confirmed a record in it that
claims and resolves across all six locales, though at 1–6 records per locale most hubs land correctly noindex.

I have not made this change: it regenerates every locale's `data/creators.<code>.json`, and five sessions
currently have dists built from the existing files. It needs one agreed moment, not a unilateral edit.

## Where the network verify stands (13:45, 2026-09-10)

With the core-engine session's runner change (per-locale `SITE_URL` derived from `HREFLANG_PARTNERS`, plus a
build/verify origin totality check), one process can now check all six locales. Run with the shared env:

```
cs 101 pages · de 441 · en 37 · hu 99 → 4 of 6 locales checked, 678 pages, 0 violations
es, fr → dist built for localhost, gates skipped for them
gate 8 → skipped: it can only judge a complete set of locales
```

The network is **two rebuilds away** from its first meaningful hreflang result. Nothing in HU blocks it; ES and
FR have been sent the exact command. Until gate 8 runs over six matching dists, no locale — this one included —
can claim its hreflang is correct.

## First whole-network verify — what gate 8 actually caught

All six locales finally checked together: **1,302 pages, 16 violations**, down from 3,450 before the runner and
snapshot fixes. Gate 8 ran for real for the first time. The 14 hreflang failures have two distinct causes and
only one of them is a code defect.

**Cause A (5 violations) — mine.** `/best/` is the only cross-locale family carrying an index gate (≥ 20
indexable creators, docs/06 §E). EN is built on the 6-record dry-run set, so its `/best/` is correctly noindex —
and CS, DE, ES, FR and HU each declare EN as an alternate anyway, because `staticAlternates` emits the whole
partner set without knowing the target locale's gate outcome. docs/03 requires an alternate to be indexable, so
this is a real violation. A locale cannot know another locale's inventory at build time, so the fix is not more
code:

> **`HREFLANG_PARTNERS` must list *live* locales, not *built* locales.** A locale with 6 creators is not live.

**Correction (CS session): that rule is real but it does not fix these five lines.** It is a *locale*-level rule
aimed at a *page*-level defect. EN **is** live — it is the root locale and the x-default target — and only its
`/best/` page is noindex, because EN's 6 creators miss the ≥ 20 gate. A live-locale partner list still contains
EN, so `/nejlepsi/`, `/beste/`, `/mejores/`, `/meilleures/` and `/legjobb/` all still declare `en → /best/ →
noindex`. Nor can EN simply be dropped from the list: `docs/03` defines x-default as the EN URL, and
`buildAlternates` falls back to the first present locale without it. The live-versus-built rule fixes a
different, genuine case — a locale that builds but is not deployed — and is still worth writing into `docs/04`.
It just is not this.

**What actually bounds this defect** (measured across the HU dist, and the CS session's point, though the count
was 4 and is really 8): eight page families declare cross-locale alternates — home, free, trials, `/new/`,
`/best/`, the magazine index, method and removal. City, category and combo are self-only because their slugs
carry locale-specific segments. Of those eight, **only `/best/` carries an index gate**; the other seven are
unconditionally indexable in every locale. So this is the one page family in the entire site that is both
cross-locale-alternated and gated, which is why the defect appears in exactly one place and cannot spread.

**Options, for the user.** (a) Make `/best/` self-only — the blast radius is one hub, at the cost of the
cross-locale signal on the page most likely to earn it. (b) Read the other locales' snapshots at build time to
learn their indexability — possible, since all six are on disk during any build, but rejected by two sessions
because it couples the builds: one locale's HTML would change when another's inventory moved, breaking the
per-locale content-hash rebuild rule in `docs/01` and bumping five `lastmod`s for unchanged content. (c) Treat it
as transient — `/best/` gates at ≥ 20 and every locale clears that at the 2,000-creator target, so it exists only
while a *live* locale sits below 20, which the launch checklist should prevent anyway. (d) Remove the gate —
rejected, `docs/06` §E requires it, and a "top 30" over 6 creators is absurd.

My reading is (c) plus the operational safeguard below, with (a) held in reserve if it ever bites in production.

The durable protection is not code, and this run is the proof — the whole-network verify caught it.
**Run `pnpm verify` with no locale filter before every deploy.** Worth a line in `docs/04` §Cutover.

**Cause B (9 violations) — mixed data sources, not code, and deliberately not fixed.** EN runs on real
`data/dry-run/` ingest records whose `locales` genuinely list all six, while the other five run on synthetic
single-locale fixtures, so `elisabeth-eelisabeth` and friends claim counterparts that those snapshots do not
contain. The phantom-twin problem inverted: honest claims, absent counterpart data.

The coherent-pool fixture change would fix it, and I have **not** written it, on the core-engine session's
reasoning, which I verified rather than took: `emit()` in `packages/ingest/emit.ts` takes one merged
`Creator[]` and writes each locale file as `creators.filter((c) => c.locales.includes(locale))`, so the same
record — one immutable slug — lands in every locale it belongs to. **Real ingest data therefore produces
coherent, resolvable twins by construction.** These 9 violations are an artefact of running EN on dry-run data
while the others run synthetic, and they disappear on the first real ingest with no fixture work at all. The
coherent pool is a testing improvement, not a launch-correctness fix; against that it would regenerate all six
snapshots, invalidate every dist and void the numbers in six freshly written session reports. It belongs at the
start of the next session, or nowhere if real data lands first.

**Gates 11 and 12 (1 each)** both fire on a single DE creator, `models/vivien-vivien-at`, which is the
no-city-no-tags orphan described in blocker 0b. The link-mesh gates work.

## Open decision — gate 8 cannot see a *missing* alternate

Recorded for the user, not implemented: changing a gate needs an audit and approval under hard constraint 8,
and five locale sessions are building against `gates.ts` right now.

Gate 8 validates the symmetry of what a page *declares*. It has no expectation of what a page *should* declare,
so the failure above was invisible to it. Reciprocity alone does not close the gap either: it catches a missing
alternate only when at least one locale gets it right, and here all six were wrong together.

**Recommendation: extend gate 8 rather than mint a new gate number**, since it is the same concern and splitting
hreflang across two gates makes neither authoritative. The expectation can be computed without new metadata: the
verify CLI already knows every built locale, the shared slug table maps the eight page families that exist in all
of them, and a creator's slug is immutable and identical across locales. For those two cases the CLI can derive
the counterpart URL, confirm the other locale's dist actually serves it, and then require that it be declared.
Everything else (city, category and combo hubs, magazine articles, locale-invented legal pages) has no derivable
counterpart and must stay exempt. Cost is roughly a dozen lines in the CLI plus the check in `gates.ts`.
