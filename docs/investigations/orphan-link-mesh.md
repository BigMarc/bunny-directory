# Investigation — an indexable creator can have no listing to live on

Written 2026-09-10 during the DE session (prompt 11). Revision 3. Nothing here is
implemented: every candidate fix changes the URL map or an index gate, which hard
constraint 8 puts behind a written audit and approval. Revisions 1 and 2 contained
errors that reached the user; they are listed at the end rather than in the argument.

## The finding

Gate 11's own logic, run over each built `dist/` with `siteUrl` taken from that
dist's own home canonical — no proxy, no environment assumption:

| Locale | Pages | Indexable | Orphans |
|---|---|---|---|
| en | 37 | 24 | 0 |
| de | 447 | 411 | **1** — `models/vivien-vivien-at` |
| fr | 217 | 199 | 0 |
| es | 400 | 364 | 0 |
| hu | 99 | 69 | 0 |
| cs | 102 | 69 | 0 |

One orphan across the network. It is indexable and legitimately so: completeness 63,
one image, one VIP link, `country: 'DE'`, a language, `activity: 'recent'`, four
varying fields. It has no city, no tags, and no free or trial link, so nothing lists
it. The defect is structural and the fixtures are only how it surfaced.

## Cause

Four listings enumerate *every* qualifying creator: the city hub, the category hub,
the free hub and the trials hub. `/new/` is capped at 60 (`NEW_CAP`), `/best/` at 30
(`BEST_CAP`), the home page shows 24, and related blocks are scored rather than
exhaustive — none of those guarantees anything.

| Surface | Enumerates everyone? | Reaches this creator? |
|---|---|---|
| City hub | yes, for each **deck** city | no — no city |
| Category hub | yes, for its tag | no — no tags |
| Free hub | yes, all `links.free` | no — VIP only |
| Trials hub | yes, all `links.trial` | no — VIP only |
| Country hub | yes, where a locale enables them (`es` only) | n/a in `de` |
| Combo | no, gated | no |
| `/new/`, `/best/`, home | no, capped | only by luck |
| Related blocks | no, top 6 by score | never: scores at most 4, against 5 per shared city and 3 per shared tag |

**The condition is not expressible over creator fields alone.** Two things make it
locale-dependent:

- **A city is not a city hub.** `model.ts` keeps only deck cities —
  `cityFacets = facets.cities.filter((f) => cityByLabel.has(f.key))` — because each
  deck entry is hand-authored with an inflected form. A creator whose city is absent
  from the locale's deck gets no hub, so `Boolean(c.city)` overstates reachability.
  DE has 2 such indexable creators (city `Washington`), ES has 6.
- **Locales enable different hubs.** ES builds country hubs; nobody else does.

So the condition is: **indexable, and not listed by any uncapped listing that this
locale actually builds.** Any rule phrased as a fixed predicate over `city`, `tags`
and links is wrong in both directions — it misses off-deck-city strands and raises
false alarms against ES.

`es/gabriela-gabriela-ar` is the proof of both halves: city `Miami`, off-deck, no
tags, no free or trial link. Every field-level predicate calls it stranded. It is
listed, at `pais/estados-unidos/`.

### Reaching indexability without a facet field

The wholly empty record is already caught, because `varyingFieldCount` counts
`city || country`: it needs three varying dimensions from what is left. Measured
against the real functions:

| Shape | Score | Varying | Result |
|---|---|---|---|
| VIP link only | 70 | 1 | noindex — gate saves it |
| country + languages + VIP | 70 | 3 | **indexable, at risk** |
| the same + socials + activity | 78 | 5 | **indexable, at risk** |
| no country: languages + VIP + socials + activity | 78 | 4 | **indexable, at risk** |
| city, no tags | 82 | 2 | noindex |
| tags, no city | 70 | 2 | noindex |

Country-without-city is the commonest route in, because `country` alone satisfies the
place dimension while producing no city hub. It is not the only one: the fourth row
has no country at all. What every at-risk row shares is a VIP-only link set.

## Real data

`packages/ingest/adapters/__fixtures__/checkmygirls.sample.json` is a live capture of
7 records. Two carry neither a city nor a tag (`eszter.szelepcsenyi`, `shysolar`), and
both flip from noindex to indexable once the pending bink.bio fix records `HU` /
`Hungarian` for Eszter — the fix `docs/investigations/source-schemas.md` calls for and
`prompts/14` depends on. **Neither is stranded**: both carry a `trial` link, since
their `freeOfUrl` contains `/trial/`, and the trials hub is uncapped. The pilot can
exercise locale assignment on real data and pass gate 11 at the same time.

The residual risk: **none of the 7 live records is VIP-only**, so the capture strands
nobody. That is a property of today's data, not of the design. `paidOfUrl` is
populated on all 7 and `freeOfUrl` happens to be a trial link on all 7; a creator
offering only a paid page, with a country but no city and no tags, is an ordinary
shape and would strand.

## Candidate fixes — all need approval

1. **Require a facet field for indexability** — no city and no tag becomes
   `noindex,follow`. Too broad: it would deindex Eszter and `shysolar` after their
   data fix even though the trials hub lists them in full, suppressing complete,
   reachable records to fix a defect they do not have.
2. **Require an uncapped listing for indexability**, evaluated against what the locale
   builds — its city deck and its enabled hub kinds. This is the stranded condition
   itself, so it prevents every strand and suppresses nothing else. Smallest correct
   diff; still an index-gate change. Note it must take the locale as input: phrased as
   "city or tag or free or trial" it would still let an off-deck-city record through.
3. **A complete creator index** (A–Z or paginated) linked from the footer. Makes the
   guarantee structural rather than conditional and is a crawl-surface improvement in
   its own right. A new URL family, so a URL-map change.
4. **Uncap `/new/`.** Contradicts `docs/03` §7 ("capped at 60").

**Recommendation: option 2, optionally with option 3 later.** Cost of options 1 and 2
across the six current snapshots — both eliminate every strand, so the difference is
what else they take:

| Locale | Indexable | Option 1 deindexes | Option 2 deindexes |
|---|---|---|---|
| en | 6 | 0 | 0 |
| de | 304 | 2 | 1 |
| fr | 141 | 1 | 0 |
| es | 284 | 1 | 0 |
| hu | 46 | 0 | 0 |
| cs | 46 | 1 | 0 |
| **total** | **827** | **5** | **1** |

Option 1 removes 4 complete, fully-listed records and prevents nothing extra. These
figures use the field-level predicate, so they are approximate at the margin for the
reasons above; the ordering is not in doubt.

`docs/00` lever 4 promises every creator is reachable "via at least two different
paths (city and category)". A creator listed only on the trials hub has one path, not
two. That is a real quality argument, but it does not justify deindexing a listed
record, and enforcing it literally is a separate and larger decision about what
belongs in the index at all.

## Recommended regardless of which is chosen

Gate 11 detects this only on whichever locale draws the record, and only after a
build. A pre-build invariant catches it earlier: **every indexable creator must be
listed by at least one uncapped listing the locale builds**. That is a new gate and
needs a number and an owner. It must take the locale's city deck and enabled hub kinds
as input, or it will reproduce the errors below.

Upstream, a source supplying a country but no city, or no tags at all, is a
data-quality signal the ingest could flag rather than silently pass through.

## Revision history — errors that reached the user

Recorded because each was reported before it was checked, and because the pattern is
the same one every time.

- **Revision 1** claimed the hazard was "indexable with no city and no tags", counted
  it that way, and concluded that four of six locales carried it while three passed
  "by luck of the draw". Wrong: the free and trials hubs enumerate uncapped, so those
  records are listed. Only DE has a strand; FR, ES and CS pass by construction. The
  framing was propagated verbatim into `core-engine-findings.md` §8 before correction.
- **Revision 1** also claimed the pending bink.bio fix would convert Eszter into an
  orphan. Wrong: she carries a trial link. Caught by the HU pilot; the CS session
  supplied the missing clause.
- **Revision 2** recommended requiring a city or tag, endorsed by two sessions on the
  lever-4 reading. Too broad, as above.
- **Revision 2's** census was reproduced by the HU pilot and the two runs agreed
  exactly. That was not independent confirmation — it re-ran the same predicate over
  the same snapshots, so it inherited the same blind spot.
- **All of the above** were derived from predicates that paraphrase `model.ts` rather
  than from the built output. The paraphrase and the code disagreed even when written
  by the same person. The `dist` run in "The finding" is the only measurement here
  that did not need correcting.
