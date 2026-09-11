# Investigation — banned patterns vs Czech declension

Written 2026-09-10 during the CS locale session (prompt 15). **Nothing here is
implemented.** `packages/data/index-gates.ts` is unchanged; docs/02 §E is unchanged.
This is an index-gate change under hard constraint 8 and needs a decision first.

Raised by the HU pilot, which found the same class of gap in Hungarian and proposed a
fix. **That fix does not transfer to Czech.** The measurements below say why, and why
no mechanical rule solves Czech cleanly.

## The gap

`containsBannedPattern` matches a whole word with no letters after it
(core-engine findings §3). Czech nouns and adjectives decline, so the listed form is
one of six or more. Measured against 27 real inflected forms of the four Czech
entries in docs/02 §E:

| Rule | Forms blocked |
|---|---|
| Today: exact word | **5 of 27** |

`studentka` is blocked; `studentky`, `studentku`, `studentce`, `studentkou`,
`studentek`, `studentkám`, `studentkami` all pass. prompts/15 names `studentka` as a
common tag in this market, so in practice the entry blocks one spelling out of eight.
`dcera` blocks; `dcery`, `dceru`, `dceři`, `dcerou`, `dcer`, `dcerám` pass.

## Why the Hungarian fix does not transfer

The pilot's proposal is to allow a short letter suffix **after** each existing entry.
That works for Hungarian because Hungarian is agglutinative — it appends to an
unchanged stem (`diáklány` → `diáklányok`, `diáklányt`), so the entry is still a
prefix of every inflected form.

Czech is fusional: it **replaces** the ending rather than appending to it. `studentka`
→ `studentky` is not `studentka` plus anything. Measured:

| Rule | Forms blocked | New false positives |
|---|---|---|
| A — today, exact word | 5 of 27 | — |
| B — allow ≤3 letters after the entry (the HU proposal) | **8 of 27** | `kidney`, `minorita` |
| C — drop the final vowel, allow ≤3 letters | 23 of 27 | see below |

Rule B buys three forms and costs two false positives. It is not worth adding for CS.

Note the false positives under B and C come from applying the relaxation to the
**shared base list**, where `kid` → `kidney` and `minor` → `minorita`. Any relaxation
must be per-entry and opt-in, never blanket. That is true for every locale, not just
this one.

## What a stem rule would actually cost

Rule C scoped to the four Czech entries only, against the live CS site's own
vocabulary plus a list of terms that must never trip the build:

| Ending length | Forms blocked | Words wrongly blocked |
|---|---|---|
| ≤2 | 20 of 27 | `mládež` |
| ≤3 | 23 of 27 | `mládež`, `mladina`, `dceřiná` |
| ≤4 | 23 of 27 | `mládež`, `mladina`, `dceřiná` |

None of them hit any word currently on the CS site, but two of the three are words
this project will foreseeably need:

- **`mládež`** — "youth". `ochrana mládeže` is the standard Czech phrase for youth
  protection, which is precisely the subject of the compliance posture in docs/05 §C.
  A Czech legal page that describes the site's own youth-protection stance would fail
  the build.
- **`dceřiná`** — as in `dceřiná společnost`, "subsidiary company". Ordinary wording
  for a terms or imprint page.
- `mladina` is a brewing term and harmless, listed for completeness.

**How the stem is chosen changes the answer completely.** The measurements above drop
only the final vowel, so `školačka` becomes `školačk-`, which reaches `školačka` and
`školačky` and nothing else. A shorter, more intuitive root is a disaster: `škol-`
reaches `škola`, `školní` and `školáci`, and `mlad-` reaches `mládež` and `mladina`.
The core-engine session reached the same conclusion independently from the other
direction. If option 3 is ever chosen, the stems must be written out and reviewed, never
derived by a rule, and never shortened to "the obvious root".

Four forms still escape at every setting: `studentce`, `studentek`, `školačce`,
`školaček`. Czech palatalises the stem (`studentk-` → `studentc-`) and inserts a
vowel in the genitive plural (`studentek`), so no fixed-stem rule reaches them.

So the best available mechanical rule blocks 23 of 27, misses four, and breaks two
phrases the site needs. That is not a good trade for a hard product boundary.

## Options

1. **Do nothing.** The entry blocks the citation form only. Cheapest, and wrong: the
   inflected forms are the ones a source will actually carry.
2. **Add every inflected form to `BANNED_PATTERNS.byLocale.cs` explicitly.** Roughly
   30 entries for the four Czech terms. Verbose, and each is exact, so there are no
   false positives at all and no escapes. It is also auditable by a Czech speaker,
   which a regex is not.
3. **Per-entry stem matching**, opt-in, written as an explicit stem in the list
   (`studentk*`, `dcer*`) rather than derived by rule, with the two collision words
   above added as explicit exceptions. Fewer lines than option 2, but introduces an
   exception mechanism to a list whose whole value is having none.

**Recommendation: option 2.** The list is a hard product boundary, not a heuristic. An
explicit form list cannot surprise anyone, cannot swallow `ochrana mládeže`, and a
native reviewer can check it line by line. The cost is thirty lines of data in a file
that is meant to be read.

Whichever option is chosen, apply the same reasoning per language rather than
globally: HU and CS need different mechanisms, and the shared English base list needs
neither.

## Decision needed

Before CS or HU takes real ingest data. Both markets carry these tags today; EN, FR
and ES do not have the same exposure because their entries inflect far less.

Changing this means editing docs/02 §E and `packages/data/index-gates.ts`, and per
prompt 00 rule 6 the list may only ever get stricter — so the change is safe to make
in one direction and must not be softened later to fix a build.
