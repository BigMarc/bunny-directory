# Investigation — FR launch readiness

Written 2026-09-10 during the prompt 12 session (French locale). `locales/fr` is built and
every automated gate is green; this file records what is **not** settled, because one item is
a hard launch blocker.

## 1. Legal opinion on age verification — NOT RECEIVED (blocker)

`prompts/12-fr.md` and `docs/05-qa-gates.md` §C both require a French-qualified legal opinion
on age verification before FR goes live, and the prompt for this session asked for its status
to be recorded here.

**The status supplied to this session was an unfilled template:**

```
Legal opinion status on age verification: <received on <date>, conclusion: <summary>>
```

No date and no conclusion were given. Nothing in the repo records an opinion either. So the
status is **not received**, and **FR must not launch**. This was not inferred from silence —
the placeholder was passed through verbatim, so the answer was simply never filled in.

**What is needed before launch:** the date the opinion was received, the name of the
French-qualified adviser or firm, and the conclusion in one line — specifically whether the
current posture (non-explicit imagery only, no hosted media, outbound links only, clear 18+
labelling, `meta name="rating" content="adult"` plus the RTA label) is sufficient under Arcom
enforcement, or whether a hard age gate is required.

**If a hard age gate is required**, `prompts/12-fr.md` is explicit that it must be server-side
and must not block crawler access to indexable HTML. That is not built and is not designable
without the opinion's specifics: it decides whether the gate is a full interstitial or a
double-anonymity flow, whether it applies to hub pages or only to outbound clicks, and which
verification provider is acceptable. Expect it to touch the router (`railway/Caddyfile.router`)
rather than the static builds, so that `dist/` stays crawlable and cacheable.

**Cost of waiting:** none to the other five locales. FR is complete and verifies clean; it can
sit unreleased behind the router with no impact on HU, CS, DE, ES or EN.

## 2. Organization name still a placeholder (blocker for every locale, not just FR)

`packages/core/site/organization.ts` ships `ORG_NAME_PLACEHOLDER` until `ORG_NAME` is set.
`docs/05-qa-gates.md` §B requires a named editorial entity with `Organization` schema before
launch, so the FR `Organization` node is currently unshippable — as is every other locale's.
Set `ORG_NAME`, `ORG_URL` and `ORG_SAME_AS`, plus `ORG_ADDRESS`, `CONTACT_EMAIL`, `HOST_NAME`
and `PUBLICATION_DIRECTOR`, which `locales/fr/legal.ts` reads for the LCEN-mandated
`/mentions-legales/` page. Until then that page names no editor, which is exactly the
disclosure the LCEN requires.

## 3. What could not be measured in this session

- **LCP and CLS.** `docs/05-qa-gates.md` §B wants mobile LCP under 1.2 s and CLS exactly 0 on
  a throttled run. No browser was driven here, and the FR snapshot is synthetic, so no real
  image renditions exist to serve. Structurally the page should hold — zero JS shipped
  (`js 0 B gz`), a 1.8 KB gzipped stylesheet, explicit `width`/`height` on every image, one
  preloaded LCP candidate — but it is unverified and must be measured against real images.
- **Zero cookies on first load.** Nothing in the output sets one (no third-party scripts, no
  client islands on any FR route, the 18+ notice is a native `<details>`), but this was
  reasoned from the source rather than checked in a clean browser profile.
- **Gate 8 across the network.** See §4.

## 4. Gate 8 (hreflang symmetry) — FR is clean, resolved late in the session

**Update, end of session.** All six locales were rebuilt on one `SITE_URL` and a complete
`HREFLANG_PARTNERS`, and the first whole-network verify ran: 1297 pages across cs, de, en, es,
fr and hu. **FR contributes zero violations**, and a `fr`-only run is clean as well. The FR
snapshot was regenerated with the corrected fixture generator, so the 27 phantom EN twins
described below are gone. Remaining network violations belong to other locales' dists.

Verified on the rebuilt output: the magazine index, `notre-verification` and `suppression`
each emit six alternates plus `x-default`, as do the home page, both hubs, `/nouveau/` and
`/meilleures/`. The locale-invented legal pages, the magazine articles and the city hubs are
self-only, which is correct — no counterpart URL exists in the other five locales. Creator
pages carry only the locales that creator actually appears in.

The original analysis follows, since the underlying constraints still apply to future runs.

Verified this session, with all six partners configured, FR emits the correct sets: six
alternates plus `x-default` on the home page and the shared hubs, and on a creator page only
the locales that creator actually appears in plus `x-default`, per `docs/03` §Shared head.

Two network-level issues block a clean cross-locale gate 8, neither of them an FR defect and
neither owned by this session:

1. Every locale must be built with the same `SITE_URL` and a complete `HREFLANG_PARTNERS`.
   With `HREFLANG_PARTNERS` unset a locale declares only itself, which passes gate 8 trivially
   and vacuously. See `docs/investigations/cross-locale-verify-siteurl.md`.
2. `packages/core/fixtures/snapshot.ts` marks roughly 15% of each locale's synthetic creators
   as also living in EN, while the six snapshots are generated independently and share no
   slugs. 27 of the 150 FR records claim an EN twin that does not exist, which is most of the
   49 gate-8 violations a full-partner FR run reports. It is a fixture artefact, not a
   modelling error, and it disappears with real ingest data.

## 5. Verify CLI now takes a locale filter

`node packages/core/gates/cli.ts fr` checks one locale's `dist/`. With no argument every built
locale is checked, which is what a release run needs, since gate 8 is only meaningful across
all of them. Added because six locales are being built into one working tree and a locale
built with a different `SITE_URL` otherwise drowns the others in derived violations.

## 6. Gate 23 — foreign copy-deck strings

New, added for the `prompts/12-fr.md` acceptance criterion "no English or German strings
anywhere in the rendered output". It is generic rather than FR-specific: `foreignPatterns()`
in `packages/data/copy/foreign.ts` extracts literal fragments from every registered deck except
the locale's own, and a locale may add its own patterns via a `forbiddenPatterns` export from
its `site.config.ts` (CS uses this for a Czech plural check). Deck fragments are matched as
folded text rather than regex — roughly 900 fragments against three fields on every page, where
a folded `includes` is about eighty times cheaper than the equivalent regex union.

FR result: zero matches across 221 pages.

## 7. French plurals do not trip the banned-pattern gate (recorded, not fixed)

Verified this session, every French entry in `docs/02` §E trips in the singular, with and
without accents, inside a slug and mid-sentence: `jeune`, `lycéenne`/`lyceenne`,
`écolière`/`ecoliere`, `étudiante`/`etudiante`, `fille de`. The category label
`Fille d'à côté` correctly does **not** trip `fille de`.

But the matcher is word-boundary exact and does not handle inflections
(`docs/investigations/core-engine-findings.md` §3), and **French pluralises with a bare -s**:

| Input | Result |
|---|---|
| `étudiante` | blocked |
| `étudiantes` | **passes** |
| `jeune` | blocked |
| `jeunes` | **passes** |

So a source record tagged `étudiantes` or `jeunes` is not dropped. This matters more in FR
than in EN, where the listed terms are mostly already plural-safe, and `étudiante` is called
out in `prompts/12-fr.md` as a common tag in this market.

**Not fixed here.** Adding entries to `BANNED_PATTERNS` is a `docs/02` change and hard
constraint 8 requires an audit and approval first — this file is that audit. The fix is to add
the plural forms to the FR list (strictly additive, never looser): `jeunes`, `lycéennes`,
`écolières`, `étudiantes`, and to review the other five locales for the same gap. Do not
implement it by loosening the matcher to stem or prefix-match: that is how `minorité`,
`jeu` and `étude` start failing builds.
