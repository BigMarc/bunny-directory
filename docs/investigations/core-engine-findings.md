# Investigation — findings from prompt 01 (core engine)

Written 2026-09-10 during the core-engine session. Nothing here was implemented;
each item needs a decision before the locale session it affects.

## 1. `robots.txt` lives at the host root only — affects docs/04 §Post-build hooks

Under the settled path-routed architecture (docs/06 §A), `/de/robots.txt` is not
a valid robots location; crawlers only read `https://<apex>/robots.txt`, which the
router proxies to `web-en`. So "each locale build writes `robots.txt` referencing
its sitemap index" (docs/04) cannot work for five of the six locales.

**Proposal:** only the root locale (EN) emits `robots.txt`, and it lists all six
sitemap indexes. `buildRobotsTxt` in `packages/core/sitemap/index.ts` already
takes a `sitemapIndexUrls: string[]` for this reason. The IndexNow key file is
unaffected (its location is declared per submission). The SeznamBot allow for
CS (prompts/15) also has to land in the EN-served file.

**Decision (2026-09-10):** accepted. Only the EN build emits `robots.txt`
(`locales/en/astro.config.mjs` → `extraFiles`), listing one sitemap index per
`HREFLANG_PARTNERS` entry, with `SeznamBot` named alongside `*`. HU (and every
other subfolder locale) emits none and submits its sitemap index to GSC directly.
`HREFLANG_PARTNERS` on `web-en` must list all six locales once they are live, or
robots.txt names only the EN index.

## 2. Gate 21 rejects the EN free-hub title pattern — affects prompts/10-en.md

Gate 21 (docs/06 §D) fails any `<title>` that repeats a ≥4-char site-name token.
For EN the site name is *Free OnlyFans Creators*, and prompt 10 specifies:

```
free.title   Free OnlyFans Accounts — {n} Free Pages ({year})
```

"Free" appears twice → gate 21 fails the EN build as written. The DE, FR, ES, HU
and CS free-hub patterns do not have this collision.

**Proposal:** `Free OnlyFans Accounts — {n} Pages Without a Paywall ({year})` or
`Free OnlyFans Accounts — {n} No-Cost Pages ({year})`. Same gate applies to any
locale meta description (site name at most once — docs/06 §D).

**Decision (2026-09-10):** `Free OnlyFans Accounts — {n} Pages Without a Paywall ({year})`.
Implemented in `locales/en/keywords.ts`; `prompts/10-en.md` updated to match.

## 3. Banned-pattern matching is word-boundary exact — no inflections

`containsBannedPattern` implements docs/02 §E literally: case-insensitive,
diacritic-insensitive, word boundaries, hyphen/underscore joins (so slugs and
handles trip it), and German `ue/oe/ae` transliterations. It does **not** match
inflections: `students`, `kids`, `minors`, `18 years`, HU/CS case endings.

This is the spec. Over-matching would false-positive on `kidney`, `minority`,
`Jungle`. If the list should cover plurals, the fix is adding entries to
`BANNED_PATTERNS` in `packages/data/index-gates.ts` (stricter, never looser), and
that is a docs/02 change under hard constraint 8.

## 4. `verify` contract for locale sessions

`pnpm verify` (`packages/core/gates/cli.ts`) expects, per built locale:

- `locales/<code>/site.config.ts` exporting `{ locale, siteUrl, siteName, requiredPages }`
  (`requiredPages: string[]` — the legal-page paths gate 20 must find, e.g. `['adatvedelem/', …]`)
- `locales/<code>/dist/` (Astro output; `base` is a URL prefix, not an output path)
- `data/creators.<code>.json` and `data/suppression.json`

Update 2026-09-10 (HU pilot session): gates 11, 12, 13, 14, 18, 19 and 20 are
implemented in `gates.ts` and wired in `cli.ts`; `extract.ts` reads
`<main data-template/data-count/data-page/data-parents>`. Locale-specific checks
share ONE generic gate: 23 (FR) scans `dist/` for every pattern in a locale's
`forbiddenPatterns` export from `site.config.ts` — FR lists the other locales'
copy strings, CS lists its broken-plural forms. No other gate number is taken;
the next free one is 24.

Shared helpers added during the parallel locale sessions, `packages/core/site/`:
`routes.ts` (`staticPaths`, `hubsOf` — route files identical across locales;
`segment` is relative to each route directory) and `organization.ts`
(`organizationConfig(siteUrl)` — the ONE Organization entity, docs/06 §C;
`ORG_NAME` must be set before launch or a visible placeholder ships).

## 5. The six-locale hreflang cluster does not exist in any built dist — launch-blocking

Measured 2026-09-10 across all six built `dist/` directories. Every locale home
page emits exactly **two** alternates:

```
en  [en x-default]   fr  [fr x-default]   hu  [hu x-default]
cs  [cs x-default]   de  [de x-default]   es  [es x-default]
```

`CLAUDE.md` Definition of Done requires "hreflang set: 6 alternates +
`x-default`, all self-consistent". A home page exists in all six locales, so it
must emit six alternates plus `x-default`, not two.

**Cause, not a code defect.** `partners()` in `locales/<code>/site.config.ts`
falls back to `{ [locale]: siteUrl }` when `HREFLANG_PARTNERS` is unset, and it
was unset for every build. Each locale therefore declares only itself.

**Why no session caught it.** Gate 8 checks *symmetry of what is declared*: a
page declaring only itself is trivially symmetric, so gate 8 passes. Each session
also verifies its own locale in isolation, where a cross-locale gate cannot say
anything. Six "all gates green" reports are individually true and collectively
misleading. This is the exact failure gate 8 exists to prevent, and it is
invisible in the way the gate is currently being run.

**Fix (operational, not code):** set `SITE_URL` and a complete
`HREFLANG_PARTNERS` in the environment, rebuild **all six** locales with the same
values, then run `pnpm verify` **once with no locale filter**. Per-locale runs
must not be treated as sufficient evidence for hreflang.

**Related gap worth a decision.** Gate 8 cannot detect a *missing* alternate,
only an inconsistent one. A cheap addition would be: every locale's home page
must declare one alternate per built locale. It is deliberately not implemented
here — it needs a gate number and an owner, and the immediate fix is the rebuild
above.

**Guard added meanwhile.** `buildOriginMismatch` in `packages/core/gates/gates.ts`,
wired into the verify CLI: a `dist` built with a different `SITE_URL` than verify
is configured for is now reported as one line per locale and its gates are
skipped, instead of producing thousands of derived violations (it produced 3450
before this, across gates 7, 8 and 14). Gate 8 is skipped entirely when any
locale mismatches, since it cannot judge an incomplete set.

### 5a. Which families carry the full cluster — the DoD needs qualifying

Raised by the EN session and confirmed by measurement. `CLAUDE.md`'s Definition
of Done says "hreflang set: 6 alternates + `x-default`" for any page template,
and that is not literally true of any build, by design:

| Family | Alternates | Why |
|---|---|---|
| home, free, trials, `/new/`, `/best/`, magazine index, shared static pages | 6 + x-default | common to all six locales, built from `HREFLANG_PARTNERS` + the slug table |
| creator | per-entity subset | a creator in 3 locales emits 3 + x-default (docs/03) |
| city, category, combo hubs | self only, or none when noindex | no counterpart exists in another locale |
| magazine articles, locale-invented legal pages | self only | authored per locale, not translated |

The DoD should name the families the six-alternate rule applies to. The last two
rows are defensible as they stand; the risk is a future session "fixing" them to
reach six and inventing URLs that no locale builds.

Note the magazine index, the method page and the removal page were hard-wired
self-only until 2026-09-10 13:33 (HU session, `model.ts`) despite the slug table
mapping all three across all six locales. Three page families short of the DoD,
invisible to gate 8, and it would have shipped. Any dist built before that time
still shows the defect — rebuild before measuring.

## 6. Banned patterns miss the plural in ALL SIX locales — needs a decision

Raised by the FR session for French; measured 2026-09-10 across every locale and
it is not French-specific. Every singular below is blocked and every plural
passes:

| Locale | Blocked | Passes |
|---|---|---|
| EN | teen, schoolgirl, student, kid, minor, child | teens, teenagers, schoolgirls, students, kids, minors, children |
| FR | étudiante, jeune, lycéenne | étudiantes, jeunes, lycéennes, écolières |
| ES | colegiala, joven | colegialas, jóvenes |
| DE | schülerin | schülerinnen |
| CS | studentka | studentky |
| HU | diáklány | diáklányok |

Whole sentences pass too: "photos of teens and students" and "barely legals" are
both allowed. `young` and `youngest` are blocked only because the docs list both
literally. EN is the highest-volume exposure, since English source bios are the
largest ingest input.

`containsBannedPattern` matches on word boundaries exactly, as `docs/02` §E
specifies, so a source tag of `teens` or `colegialas` is not dropped by the
ingest and would render on a live page. `CLAUDE.md` hard constraint 5 makes this
list a product boundary rather than a tunable filter, which is why it is written
up rather than patched: constraint 8 forbids changing index gates in the session
that discovers the problem.

**The fix must be PER-LOCALE.** Enumerating plurals works for the analytic
languages and cannot work for the agglutinative ones. The HU session measured 20
real inflected forms of the four Hungarian entries and 16 escape the current
matcher; the suffix set is unbounded, so no list of entries can cover it.

Two rules, measured 2026-09-10:

1. *Agglutinative (HU only):* allow a letter suffix after each EXISTING entry —
   `(?<![\p{L}\p{N}])<entry>\p{L}*` over folded text. On the full Hungarian set
   the HU session measured 19 of 20 inflected forms blocked with 0 false
   positives across 23 real words. The single miss is `diáklánnyal`, where
   assimilation rewrites the stem (`lány` + `-val` → `lánnyal`), so no prefix
   rule reaches it.

   **It does NOT transfer to Czech.** Measured 2026-09-10 against `mladá`,
   `studentka`, `školačka`, `dcera`: the same rule blocks **1 of 19** declined
   forms. Hungarian agglutination appends to an unchanged stem, so a rule keyed
   on the dictionary form holds; Czech declension REPLACES the ending
   (`mladá`→`mladé`, `studentka`→`studentky`, `dcera`→`dcery`), so the anchor
   itself stops matching. The CS session then measured stems and recommends
   against any rule for Czech. Verified here:

   | Stem | Effect |
   |---|---|
   | `mlad-` | blocks **`ochrana mládeže`**, the standard Czech phrase for youth protection — it would fail the build on our own compliance page |
   | `škol-` | blocks `škola`, `školní`, `školáci` |
   | `školačk-` | correct: reaches `školačka`/`školačky`, leaves `škola` alone |
   | `studentk-` | still misses `studentce` (palatalisation k→c) and `studentek` (genitive plural inserts a vowel) |
   | `dcer-` | blocks `dceřiná společnost` ("subsidiary company") once ř folds to r |

   How a stem is derived decides everything and the intuitive root is usually the
   wrong one. **Recommendation for CS: an explicit inflected-form list, not a
   rule** — about 30 lines for the four Czech entries, measured by the CS session
   at zero escapes and zero false positives
   (`docs/investigations/banned-patterns-czech-inflection.md`).

   The general lesson: a safety fix that blocks `ochrana mládeže` would break the
   very page documenting youth protection. **A native speaker must set each
   locale's entries.**
2. *English (and the shared base list):* keep exact word boundaries and add
   plural entries. The suffix rule CANNOT be applied to the base list — measured,
   it blocks `kidney` on `kid`, `minority` on `minor` and `schooling` on
   `school`, which existing tests assert must stay allowed.

**The trap worth naming.** The banned Hungarian entry is `lánya` ("their
daughter"), not `lány` ("girl"). A naive stem rule on `lány` would block
`lányok`, and `onlyfans magyar lányok` is prompt 14's own home-page secondary
keyword — the fix would fail the build on the product's own target term.
Verified: with the entry as written, `onlyfans magyar lányok` passes.

**Scope.** `docs/02` §E already drops source tags that do not map to a canonical
whitelist ID, so the tag path is defended. The live exposure is name, handle, bio
and body copy, where `assertNoBannedPatterns` is the only check.

**Do NOT fix it by stemming or substring matching.** Both over-match and would
drop legitimate records: substring matching alone blocks `kidney` on `kid`,
`minority` on `minor` and `preschool` on `school`, which is why the matcher is
word-boundary exact in the first place. The existing tests assert those three
stay allowed.

Nothing is live, so this is not an incident. It must be closed before any
locale accepts real ingest data, since it is the ingest path (`banned-filter`,
prompt 02 stage 5) that relies on it to drop records.

## 7. Count-gated hubs advertise partners that may be noindex — needs a decision

Found by the EN session, verified 2026-09-10 on the built dists.

`docs/03` requires that every hreflang alternate "point at a URL that exists,
returns 200, **is indexable**, and links back to this URL". Shared-hub alternates
are built from `HREFLANG_PARTNERS` plus the slug table, which cannot know whether
a count-gated hub cleared its threshold in the partner locale. Measured:

```
locales/en/dist/best/index.html   robots = noindex,follow   (6 creators, gate is 20)
locales/de/dist/beste/index.html  hreflang="en"      → /best/    ← noindex target
                                  hreflang="x-default" → /best/    ← noindex target
```

`x-default` pointing at a noindex page is the more serious half: it is the
network's designated entry point for unmatched users.

**Scope: `/best/` alone today.** Corrected after the EN and ES sessions each
measured every shared family and I checked `model.ts`. Two properties must
coincide — a count gate and a partner-derived alternate set — and they intersect
on exactly one family:

| Family | Alternates | Count-gated | Exposed |
|---|---|---|---|
| `/best/` | partners | yes (≥20) | **yes** |
| home, free, trials, `/new/`, magazine index, method, removal | partners | no (`indexable: true`) | no |
| city, category, combo, country | self only | yes | no — no cross-locale claim |

**The sharp edge is `x-default`, not the language alternates.**
`buildAlternates` picks `en` as `x-default` whenever EN is present, so every
locale aims it at EN. EN also has the weakest inventory and is the last market to
launch (`docs/00` §B). So for `/best/` this is not one stray alternate: all six
locales aim the fallback for every unmatched user at a page EN is telling Google
not to index. It is likeliest to bite EN precisely because EN is thinnest.

**Watch condition.** Country hubs are `selfOnly` today, so they are unexposed at
any inventory. They become exposed only if a second locale enables country hubs
AND they are changed from `selfOnly` to partner-derived — which `docs/06` §F
contemplates.

Gate 8 does not catch it today because it only sees one locale's pages at a time
unless every dist is present, and the noindex check in `checkSymmetry` needs the
target page in the set.

**Decision needed.** Three options, cheapest first now that the scope is one
family:

1. Give `/best/` `selfOnly` like the other count-gated hubs. One line. Cost: the
   `/best/` hub loses its cross-locale cluster.
2. Gate each shared-hub alternate on the partner's indexability. Preserves the
   cluster; makes every locale build depend on its partners' inventory (the data
   is on disk, so it is possible).
3. **Operational, zero code — recommended.** `HREFLANG_PARTNERS` already means
   "only locales that are actually built" (the comment in every
   `site.config.ts`). Extend it to "live AND clearing its gates" and the bad
   alternate cannot be emitted. Verified by the ES session: with EN omitted,
   `/es/mejores/` emits `de fr es hu cs` + `x-default`, the EN alternate is
   gone, and it self-corrects as each locale ships.
4. Accept it and document a deliberate exception to `docs/03`. Not recommended
   while `x-default` is the affected link.

**Why option 3 beats the code changes.** Option 2 carries a cost nobody priced:
gating alternates on partner indexability means a locale's HTML changes when
ANOTHER locale's inventory crosses a threshold, with its own data untouched. That
collides with `docs/01` ("do not rebuild all six on every ingest — per-locale
content hash gates each redeploy") and `docs/00` §C6 ("a rebuild with no data
change must not bump `lastmod`"). EN crossing 20 creators would rewrite five
other locales' `/best/` pages, change their content hashes, trigger five
redeploys and bump five `lastmod`s for a change that is not about their content.

And the problem it buys is **transient**: `/best/` gates at ≥20, and at the
2,000-creator target in `docs/00` every locale clears it comfortably. The failure
exists only while a locale sits below 20 — that is, during the staged
one-locale-per-week launch in `docs/04`. Option 1 permanently sacrifices the
cluster and option 2 permanently couples the builds, both to fix a launch-window
condition.

Option 3's honest cost is that `x-default` lands on DE rather than EN, which
contradicts `docs/03`'s "x-default href={EN URL}". But the launch order is
HU → CZ → DE → FR → ES → EN, so for most of the rollout EN does not exist and
`x-default` cannot point there anyway. That is already the operating reality
rather than a new compromise.

Not implemented: this is an index-gate and hreflang change, which constraint 8
puts behind an audit and approval.


## 8. A VIP-only creator with no facets cannot be linked — needs a decision

Found by the DE session, **revised** by it after HU questioned the first census;
re-measured here. The original framing in this section overstated the problem and
has been withdrawn.

The stranded condition is narrower than "no city and no tags". The free hub and
the trials hub each enumerate every creator carrying the matching link,
**uncapped**, so a record missing only the facet fields is still listed in full.
A creator is stranded only when it is indexable AND has no city AND no tags AND
no free or trial link — that is, VIP-only.

| Locale | Indexable | No city + no tags | Actually stranded |
|---|---|---|---|
| en | 6 | 0 | 0 |
| de | 304 | 2 | **1** (`vivien-vivien-at`) |
| fr | 141 | 1 | 0 |
| es | 284 | 1 | 0 |
| hu | 46 | 0 | 0 |
| cs | 46 | 1 | 0 |

So it is one record in one locale, not four locales passing by luck. FR, ES and
CS pass **by construction**, because their facet-less records carry a free or
trial link. Gates 11 and 12 caught the single real case.

**The mechanism is still general.** A creator can clear the completeness gate
(≥60) on image, name/handle, link and bio alone, and a paid-only creator with a
country but no city is an ordinary shape in real data. None of the 7 live source
records is VIP-only, so nothing is stranded today, but that is a property of
today's data.

**Option 1 is now demonstrably too broad.** Requiring a city or a tag for
indexability would deindex complete, correctly-listed records — the DE session
identified two that are listed via the trials hub and would be wrongly removed.
**The smallest correct fix is to require at least one uncapped listing — city,
tag, free, or trial — which is the stranded condition itself.** The alternative
is the DE session's proposed gate: assert every indexable creator is listed by at
least one facet page or uncapped list, checked against the snapshot rather than
`dist/`, so the condition is caught before a build. Full detail in
`docs/investigations/orphan-link-mesh.md` revision 2.

### 8a. The proposed gate must not be a predicate over creator fields

Raised by the DE session after the census; verified here. `Boolean(c.city)` is
**not** the same as "a city hub lists this creator". `model.ts` keeps only deck
cities — `cityFacets = facets.cities.filter((f) => cityByLabel.has(f.key))`
(line 98) — so a creator whose city is absent from the locale's deck gets no
hub. Measured, importing each locale's real deck:

| Locale | Deck size | Indexable with an off-deck city |
|---|---|---|
| en | 37 | 1 |
| de | 32 | 2 |
| es | 28 | 6 |
| fr, hu, cs | 24, 20, 18 | 0 |

(An earlier run here measured 29 for ES. That was wrong: the ES deck
disambiguates the two Córdobas with `label` "Córdoba (España)"/"Córdoba
(Argentina)" and a distinct `name` "Córdoba", and `model.ts` matches on
`name ?? label`. Keying on `label` alone counted all 23 Córdoba creators as
off-deck. Both `ciudad/cordoba-ar/` and `ciudad/cordoba-es/` are built and list
them. The six real ES cases are all Miami.)

Reachability is also **locale-dependent in a second way**: ES builds country
hubs that no other locale does. `es/gabriela-gabriela-ar` has city "Miami"
(off-deck), no tags and a VIP link only, so every predicate over creator fields
calls it stranded — yet `/es/pais/estados-unidos/` lists it. Confirmed against
the running dist: the page returns 200 and contains the slug.

So a fixed predicate over city/tags/links would **both miss real strands**
(off-deck city looks like "has a city") **and raise false ones** (ES country
hubs). If the snapshot gate is built it must be phrased as *"listed by at least
one uncapped listing this locale actually builds"*, taking the locale's city deck
and its enabled hub kinds as input. The option-1-versus-option-2 cost figures
above are approximate at the margin for the same reason, though their ordering is
not in doubt.

**Method note.** Both wrong numbers produced today — the 29 above and an earlier
ES false positive — came from a predicate over deck fields rather than from the
built output, which is the same failure mode as the census itself. The HU session
also reproduced the DE census exactly, but both used the same snapshot-field
method, so that agreement was not independent evidence.
The gate-11 run over the built dists is: it reports one orphan network-wide
(`de/vivien-vivien-at`), which is the figure to trust.

Not implemented: index-gate change, so constraint 8 applies.

## 9. First successful whole-network verify — 2026-09-10

Reproduced independently by the HU session and this one, with all six locales
built and one consistent environment:

```
6 of 6 locales checked, 1,302 pages — 16 violations
  gate 8:  14   gate 11: 1   gate 12: 1
```

Down from 3,450, and gate 8 ran for real for the first time. The 16 decompose
into three known causes, none of them new:

| Count | Cause | Status |
|---|---|---|
| 5 | `/best/` alternates pointing at EN's noindex `/best/` | finding §7, awaiting decision |
| 9 | EN creator pages claiming counterparts absent from the other snapshots | mixed data sources, see below |
| 2 | `models/vivien-vivien-at` orphan and unreachable | finding §8, awaiting decision |

**The 9 are the phantom-twin problem inverted:** EN runs on the real dry-run
records, whose `locales` honestly list all six, while the other five run on
synthetic single-locale fixtures that do not contain those slugs. Honest claims,
absent counterpart data.

**They disappear on real ingest data without any fixture work.** `emit()` writes
all six snapshots from one merged set, so a creator present in several locales
appears in each of their files under one immutable slug. The coherent synthetic
pool is therefore a *testing* improvement — it lets hreflang be exercised at
scale before real data exists — not a launch-correctness fix.

**Gates 11 and 12 firing is the first positive evidence the link-mesh gates
work.** They were written against the built `dist/` for exactly this case and
had never before had a real orphan to catch.

**The latent trap in §7 has a safety net.** If a live locale's inventory ever
dips below a hub gate, five other locales would silently point at a noindex
page — but that is precisely what these 5 violations are, and the whole-network
verify caught them. The operational rule that follows: **run `pnpm verify` with
no locale filter before every deploy**, not just per-locale runs. Worth adding to
`docs/04` §Cutover alongside the partner-list wording.

## 10. Unmet acceptance criteria that no gate can check — native language review

Raised by the HU session at hand-off. Two locale prompts make a native-speaker
review an explicit acceptance criterion, and neither has been met:

- `prompts/14-hu.md` §84: "A native check on this deck before launch is worth
  more than any other single QA step in this locale", and §172: "verify the
  inflection deck against a native speaker and record who checked it in the
  session report".
- `prompts/15-cs.md` §80: "native check before launch", and §167: "City
  locatives verified by a native speaker, recorded in the report".

Neither report can name a checker. Every number in both was produced from
invented data.

This matters more than it looks. Hungarian city names take case suffixes and
Czech ones decline, so both decks hand-author the inflected forms precisely
because generating them produces visibly broken language — which is both a
quality signal and an obvious tell that a site is machine-generated. The
uniqueness engine then renders those forms on every city page in the locale. No
gate in `pnpm verify` can detect wrong-but-well-formed language: gates 9 and 10
count words and shingles, not grammar.

The same caveat applies more loosely to the DE, FR and ES copy decks, which were
authored rather than translated (as their prompts require) but have not been read
by a native speaker either.

**Nothing here blocks a build. All of it blocks a launch.** Six locales reporting
"all gates green" is accurate and does not mean the copy reads correctly to a
speaker of the language.

## 11. Images: what was broken, what was fixed, what is left — 2026-09-10

Images did not display anywhere. Four separate defects, three fixed.

**Fixed — the image base was per-locale (production bug).** Every
`site.config.ts` derived it as `${siteUrl}/img`, and `siteUrl` carries the locale
prefix. Renditions are named by a hash of their own bytes, so the identical file
was published at six URLs (`/de/img/<hash>.webp`, `/fr/img/<hash>.webp`, …). That
fragments the CDN cache six ways, multiplies the origin surface and defeats the
point of hashing. Now `imageBaseFor()` in `packages/core/images/picture.ts`
derives it from the **origin**, so one image has one URL. Tested.

**Fixed — nothing served the files.** No `dist/` contains `/img/`, and the
`/img/*` cache rule in `Caddyfile.site` was dead because locale services never
had them. `Caddyfile.router` now serves `/img/*` from `IMAGE_ROOT` ahead of the
locale routes, with `Cache-Control: immutable` (safe: a changed image is a new
hash, so a URL's bytes never change). The object-storage alternative is one env
var — set `IMAGE_BASE_URL` and delete the block.

**Fixed — fixtures claimed images that did not exist.** The synthetic generator
invented a hash per creator with no bytes behind it. A usable image is worth 30
completeness points, so 827 fixture creators were scored indexable on the
strength of files that 404. Same class of defect as the phantom cross-locale
twins. `packages/core/fixtures/make-images.mjs` now generates a real pool (six
abstract 3:4 placeholders, 172 KB) and the generator picks from it **by creator
id, never from `r()`**, so the random stream is unchanged — verified: every field
except `images` is byte-identical after regeneration. All 827 references across
all six locales now resolve.

**Fixed — the markup advertised widths that did not exist.** The ingest resizes
with `withoutEnlargement: true`, so a source narrower than a target is written at
its own size under the target's name. The one real ingest image is 96 px wide and
produced six files all 96 px, named `-320`, `-640` and `-960`, which the page
advertised as `320w 640w 960w` while `<img>` declared `width="640"
height="853"`. The browser picked a "960w" candidate and received 96 px. Now
`renditions()` caps every candidate at the source width and collapses duplicates,
so that image offers exactly `…-320.webp 96w` and `<img>` declares its true
96×128. Large sources keep the full ladder. The preloads and the `og:image` use
the same rendition as the `<img>`, so nothing fetches a second unused file.

**Also fixed — four images claimed high fetch priority.** `eager` and `priority`
were the same flag, so every above-the-fold card asked for high priority,
diluting the signal for the one image that decides LCP. They are now separate:
above-the-fold cards are `eager`, and exactly one image per page carries
`fetchpriority="high"`, matching the single preload. Verified across page types.

### Left open — needs a decision

1. **The ingest stores up to 6 identical files for a small source.** The naming
   is by requested width, not actual, so a 96 px source occupies three widths ×
   two formats of duplicate bytes. Harmless but wasteful; the fix is in
   `packages/ingest/images.ts` (skip a width once it equals the source) and
   changes stored keys, so it wants the ingest owner.
2. **Completeness awards 30 points for an image of any size.** A 96 px image
   passes and then renders into a 640 px card. A minimum source width (320 px,
   the smallest rendition) would be a stricter, additive condition — but it is an
   index-gate change, so constraint 8 applies.
3. **The one real ingest image is 96 px.** Worth confirming against the real
   source before launch; if production images are this small, the card design
   needs to know.

## 12. Decisions taken 2026-09-10, on the user's instruction to decide

The user delegated the open findings. What was decided, and why.

### §6 banned patterns — IMPLEMENTED

Three treatments, because no single rule works across the six languages. All are
additive and strictly stricter, so nothing that was blocked can now pass.

| Group | Treatment |
|---|---|
| shared base + EN | plurals and irregulars enumerated; exact word boundaries kept |
| DE, FR, ES | plurals enumerated; exact word boundaries kept |
| HU | dictionary form + a tolerated letter suffix (`suffixTolerant: ['hu']`) |
| CS | every inflected form listed explicitly |

Verified after the change: `teens`, `children`, `schülerinnen`, `étudiantes`,
`jóvenes`, `diáklányok`, `studentky` and `mladé` are all blocked; `kidney`,
`minority`, `preschool`, `schooling`, `jungle`, `lányok` ("onlyfans magyar
lányok" is prompts/14's own keyword), `ochrana mládeže`, `škola`, `školáci` and
`dceřiná společnost` all still pass. Gate 1 reports **zero** violations across
1,302 rendered pages in all six languages, and a line-by-line scan of every copy
deck found no real hit. Suffix tolerance is HU-only and never touches the base
list — asserted by test.

### §7 `/best/` alternates — DECIDED: option 3, no code

`HREFLANG_PARTNERS` lists **live** locales, not merely built ones. A locale below
a hub gate is not live and is left out of the partner list, so the bad alternate
cannot be emitted. Chosen over the two code fixes because the condition is
transient — `/best/` gates at ≥20 and every locale clears that at the
2,000-creator target, so it exists only during the staged rollout — while option
1 permanently sacrifices the cluster and option 2 permanently couples the builds
against `docs/01`. The standing safeguard is operational: **run `pnpm verify`
with no locale filter before every deploy**, which is exactly what caught these.

### §8 orphan gate — DECIDED: do not add one

Gate 11 already catches the condition on the built `dist/`, and proved it by
finding `de/vivien-vivien-at`. A second, snapshot-level gate would restate the
same check earlier at the cost of duplicating the locale's city deck and hub-kind
logic, which §8a shows is the part that is easy to get wrong. The remaining
question — whether an indexable creator should be *required* to have an uncapped
listing — is a real index-gate change and stays open; it affects one fixture
record and no live record today.

### §5a Definition of Done — FIXED

`CLAUDE.md` now states which page families carry the full six-alternate set,
which carry a per-entity subset, and which are self-only. The previous wording
was true of no build, by design.

### Source A `verified` → `verified_adult` — DECIDED: never map it

`packages/ingest/adapters/hoppybunny.ts` must NOT treat the export's `verified`
as adult verification. It is a badge on the master roster and the payload asserts
nothing about an age check. Records from this source therefore carry no
`verified_adult` and, per `CLAUDE.md` constraint 4, do not render — until the
operator confirms in writing what `verified` means and that confirmation is
recorded as the `verification_source`. This is deliberately fail-closed: the cost
of being wrong is publishing an unverified adult profile.

### Source A handle — DECIDED: derive from the OnlyFans URL

The payload has no `handle`, and the URL map needs one. Take it from the
`destinations` entry whose `type` is `onlyfans` (`onlyfans.com/<handle>`),
preferring `sourceKey: "paid"` then `"free"`, and fall back to the source `slug`
when no such URL exists. Settled now because slugs are immutable once emitted.

## 13. Bug hunt 2026-09-10 — the deployment configs were broken in three ways

Every gate was green and every test passed while the production serving config
could not have served the site. Gates read `dist/`; nothing read the Caddyfiles.
All three were found by installing caddy 2.11 and running the real configs
against a real build, and all three are fixed and re-verified the same way.

### 13a. FIXED — every stylesheet 404'd, so every page rendered unstyled

`Caddyfile.site` added a trailing slash to any path whose last segment had no
extension, excluding dotted paths with `not path /*.*`. In a Caddy `path` glob,
`*` does **not** cross `/`, so that exclusion only ever matched *single-segment*
dotted paths. `/404.html` was excluded; `/_astro/_slug_.CPwS73Sk.css` was not.

```
before:  /_astro/_slug_.CPwS73Sk.css   301 → /_astro/_slug_.CPwS73Sk.css/   → 404
after:   /_astro/_slug_.CPwS73Sk.css   200
```

The site ships one stylesheet and no JS, so this was the whole visual layer. Both
canonical rules are now `path_regexp`, and `index.html` is stripped **before** the
trailing-slash rule because Caddy runs same-type directives in file order.

### 13b. FIXED — five of six locales 404'd at every URL

`Caddyfile.router` routed with `handle /de/*`, and `handle` does not strip the
matched prefix — `handle_path` does. Each locale builds a **flat** `dist/` (`base`
is a URL prefix, not an output path), so `web-hu` received `/hu/varos/` and looked
for `/app/dist/hu/varos/`, which does not exist. EN was unaffected because its
prefix is `/`.

Verified end to end by running the real router in front of two real locale
services:

```
/                       200 (en)
/hu/                    200 (hu)
/hu                     301 → /hu/ → 200
/hu/varos/budapest/     200  "OnlyFans Budapest — 17 modell Budapesten (2026)"
/img/<hash>-640.webp    200  (origin-level, from the router)
```

A bare `/hu` does not match `/hu/*` and would have fallen through to the EN
service, so a regex redirect for the bare form was added ahead of the locale
routes.

### 13c. FIXED — the 410 rule would have taken a whole locale down

`@gone file /gone.list` is a **static-argument** file matcher: it tests whether
one fixed path exists, with no reference to the request. Nothing ever emitted the
file, so it was inert — but had the build emitted it, *every* request to that
service would have returned 410. It has been removed rather than left armed.

`docs/02` §F still requires 410 rather than 404 for a withdrawn creator, and that
remains **unimplemented**. Only the ingest can produce the list: suppression is
keyed by `sha256(platform:handle)` and the record is dropped before the site build
sees it, so the build cannot map a hash back to a URL. The design is recorded in
the config: ingest emits the gone paths per locale beside the snapshot, the build
copies them into `dist/` as a Caddy snippet, and the site config imports it.
Until then a suppressed URL returns 404 — still de-indexing, but slower.

### Verified working, no change needed

Suppression itself holds: suppressing a live creator and rebuilding removed the
page, every sitemap entry and every internal reference (constraint 7). The ingest
dry-run runs end to end (9 merged, 1 unverified dropped, 8 emitted, 6 indexable).
All 69 HU sitemap URLs resolve. Zero cookies on first load, `rating=adult` and the
RTA label present, the 18+ notice after `</main>`, zero outbound links missing
`noopener`, zero external links without `rel`. The documented Railway build
command resolves against every locale's `package.json`.

### Still open

- `npx serve dist` in `docs/04` §Start command names a package that is not a
  dependency anywhere, so the container would fetch it from the network at boot.
  The Caddy path is the documented alternative and is now the tested one.
- `_manifest.json` and `_indexnow.json` are served publicly by `file_server`;
  `_manifest.json` is a complete URL→content-hash inventory of the locale.
- Nothing consumes `_indexnow.json`, and there is no GSC ping. Discovery is
  passive crawl only. Hooks 3 and 4 of `docs/04` §Post-build are unimplemented.
- The IndexNow key file is written only when `INDEXNOW_KEY` is set; it is blank in
  `.env.example`, so `docs/05` §B "IndexNow key file returning 200" fails by
  default and silently.

### 13d. FIXED — every deploy rewrote every `lastmod`

`directoryIntegration` read the previous manifest from `dist/_manifest.json`. A
Railway build is a fresh clone, so `dist/` is always empty at config time: every
URL looked new, every `<lastmod>` became the build date, and every URL was listed
as changed. `docs/00` §C6 forbids exactly this — "a rebuild with no data change
must not bump lastmod, or the signal becomes noise" — and freshness is one of the
nine ranking levers.

Reproduced and then fixed, with `BUILD_DATE` and `dist/` deleted between runs to
simulate consecutive deploys:

```
before   build 1 (fresh, 2026-09-11)              lastmod 2026-09-11
         build 2 (fresh clone, 2026-09-12, no data change)  lastmod 2026-09-12   ← wrong
after    build 1 (fresh, 2026-09-11)              lastmod 2026-09-11
         build 2 (fresh clone, 2026-09-12, no data change)  lastmod 2026-09-11   ← held
         build 3 (fresh clone, one creator edited) 45 URLs held, 1 bumped, 2 changed
```

The manifest is now read from, and written back to, a durable directory —
`MANIFEST_DIR`, falling back to `SNAPSHOT_DIR` where the ingest already writes —
and only falls back to `dist/` for local runs where it survives. When neither is
set the build now logs a warning naming the path it looked for, instead of
silently churning. **Set `MANIFEST_DIR` on every `web-*` service**, or this
returns.

### 13e. FIXED — two smaller wiring defects

`locales/de/slugs.ts` hand-copied all ten URL segments from `SLUG_TABLE.de` with
only a comment holding the invariant, on the one locale with neither a `check`
script nor a locale regression test. Values were verified identical, then replaced
with the import the other five already use. `.env.example` declared `ORG_NAME`,
`ORG_URL` and `ORG_SAME_AS` twice under different headings (one block was
undocumented), and `LOCALE=en`, which no code reads.

### Still open after this hunt

- **Gate 22's scope is narrower than its definition.** `docs/05` §A defines it as
  the literal appearing "outside `.env.example`" and calls it what "keeps a domain
  migration cheap", but the implementation scans only `packages/`, `locales/`,
  `railway/` and root files, excluding `README.md` and `CLAUDE.md`. The literal is
  currently in `README.md` 7× and across `docs/` and `prompts/` ~30×, none of it
  scanned. A migration would leave all of it stale with the gate green.
- **Gate 23 is missing from the `docs/05` §A table**, which still stops at 22.
- **`pnpm verify <locale>` exits 0 having skipped gate 8.** A filtered run that
  passes is not a network-clean run.
- **`AUTHOR_NAME` is honoured by only DE and EN**; CS, ES, FR and HU hardcode the
  author, so setting it on four of six services does nothing while `docs/05` §B
  requires a named editorial entity per locale.
- **`_manifest.json` and `_indexnow.json` are served publicly**; the first is a
  full URL→content-hash inventory.
- `assertSymmetry`, `containsBannedPattern` and `similarity` are exported and
  tested but have no production caller; `similarity`'s own header claims gate 9
  uses it, and gate 9 calls `shingles`/`jaccard` directly.
