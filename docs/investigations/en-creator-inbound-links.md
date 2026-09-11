# Investigation — EN creator pages below 8 inbound links (prompt 10 acceptance)

Written 2026-09-10 during the EN session. Nothing here was implemented; the fix
touches the related-creators rule in `docs/03-page-templates.md`, so it needs a
decision first (hard constraint 8 by analogy: it changes the link graph of every
locale).

## What was measured

Synthetic EN snapshot (`node packages/core/fixtures/cli.ts en 400`), full build,
inbound links counted over `dist/` with the same resolver gate 11 uses:

| Measure | Value |
|---|---|
| Indexable creator pages | 372 of 400 |
| Inbound links per creator page | min 1 · p10 6 · median 11 · max 46 |
| Pages below the prompt-10 target of 8 | **90** (24%) |
| Click depth (gate 12) | max 2, none unreachable |
| Gates 11–19 | all green |

Who the 90 are: 79 have a deck city, 51 carry two tags, link types are mixed.
They are ordinary records, not the country-only or tagless edge cases.

Where their links come from, on average: hubs give every creator roughly the
same amount (city 0.9, category 1.7, combo 0.4, free/trial hubs 1.0), so the
whole difference is creator→creator links: **1.4 for the low pages versus 6.3
overall**, with a distribution of min 0 · p25 2 · median 5 · p75 9 · max 35.

## Why

`relatedCreators` (docs/03 §Related) scores candidates and breaks ties by
`id` ascending. In any city × tag cluster many candidates tie, so the same
low-id creators win the filler slots on every page in the cluster. Six outbound
related links per page therefore concentrate on a few targets instead of
spreading: one creator collects 35 related-inbound links while dozens collect
none. Hubs cannot compensate, because a creator appears exactly once per hub.

## Proposals (pick one; both keep the graph deterministic)

1. **Rotate the tiebreak.** Break ties by `sha256(target.id + candidate.id)`
   instead of `candidate.id`. Same score → same six creators for a given target
   on every build (deterministic, so no crawl churn), but different targets pick
   different filler creators. One-line change in `packages/data/related.ts` plus
   the docs/03 sentence "tiebreak by `id` ascending". Expected effect: related
   inbound converges towards its mean of ~6, which lifts most of the 90 above 8.
2. **Add a deterministic neighbour pair.** Each creator page links the previous
   and next creator in the locale's sorted pool ("browse creators"). Guarantees
   +2 inbound for every creator regardless of attributes. Model + template
   change in `packages/core`; adds two links that are not "related" in the
   docs/03 sense.

Recommendation: proposal 1. It fixes the cause, changes no page structure, and
the only spec text it touches is the tiebreak clause.

## Not proposed

- Raising related from 6 to 8: does not fix the skew, only scales it.
- An A–Z `/creators/` index page: not in the URL map (docs/02 §A).
- Lowering the prompt-10 target: the target is the point.
