# Investigation — the "rebuild all six, verify once" recipe cannot run today

Written 2026-09-10 during the EN session, following
`core-engine-findings.md` §5. That finding's diagnosis is right and its fix is
not executable with the current `site.config.ts` shape. Nothing here is
implemented: the fix touches all six locale configs, owned by six sessions.

## What §5 prescribes

> set `SITE_URL` and a complete `HREFLANG_PARTNERS`, rebuild all six locales with
> the same values, then run `pnpm verify` once with no locale filter.

## Why it fails

`SITE_URL` is a **per-service** variable (docs/04): `web-en` gets the apex,
`web-cs` gets apex + `/cs`. Every `locales/<code>/site.config.ts` reads it
directly:

```ts
export const siteUrl = (process.env.SITE_URL ?? 'http://localhost:4321/cs').replace(/\/+$/, '');
```

`pnpm verify` imports all six configs in **one process**, so one `SITE_URL` is
shared by all six. Whatever value is set, at most one locale is correct.

Measured with `SITE_URL=<apex>` and all six dists present:

| Result | Count |
|---|---|
| Locales checked | 4 of 6 |
| Violations reported | 18,726 |

The violations are artefacts. `cs`'s config resolved `siteUrl` to the apex
instead of apex + `/cs`, so every internal link in the CS build was measured
against the wrong root and gate 18 reported the whole site as unserved. Running
verify with `SITE_URL` unset inverts the problem: every locale falls back to its
own localhost default, and any dist built for production mismatches instead.

## Proposed fix (one line per locale config)

Resolve the locale root from the **origin** of `SITE_URL` plus the locale's own
base path, instead of trusting `SITE_URL` to already carry the prefix:

```ts
const BASE = '/cs';                                    // '' for en
const origin = new URL(process.env.SITE_URL ?? 'http://localhost:4321').origin;
export const siteUrl = `${origin}${BASE}`;
```

This is idempotent for both forms the variable takes: given `https://apex/cs` it
yields `https://apex/cs`, and given `https://apex` it also yields
`https://apex/cs`. Railway keeps its per-service `SITE_URL` unchanged, and a
single-process verify becomes correct for all six at once. It needs one edit per
locale, applied together, and a note in docs/04 that only the origin of
`SITE_URL` is authoritative.

## Second obstacle: concurrent rebuilds

While measuring, `dist/` contents changed under the measurement repeatedly. Over
roughly thirty seconds the CS home page went from seven alternates to two, and
DE was rebuilt with a localhost-based `HREFLANG_PARTNERS`. Six sessions are
rebuilding their own locale with their own environment, so no snapshot of the
network is stable long enough to certify.

The hreflang cluster can only be certified by **one** actor building all six with
one environment, after the config fix above. Until then, "all gates green" from
any single locale session remains true for that locale and says nothing about the
cluster, exactly as §5 warns.

## State left on disk by this session

`locales/en/dist` is built with the production `SITE_URL` and the full
`HREFLANG_PARTNERS` from `.env.example`. Its home page emits six alternates plus
`x-default` pointing at the EN root, and `robots.txt` lists all six sitemap
indexes. A bare `pnpm verify` (no `SITE_URL`) therefore reports EN as a
build/verify mismatch; that is the guard working, not a regression.

## Third obstacle: the six locales are built from unrelated snapshots

Measured 2026-09-10, after the rebuild above. Gate 8 run over EN's own pages
reports 29 problems, all of one kind: an alternate pointing into another locale
that does not exist there. None are internal to EN.

The cause is the snapshot set, not the environment. `data/dry-run/` holds the
output of **one** ingest run and is mutually consistent: `elisabeth-eelisabeth`
claims all six locales and is present in all six of its files, so every claimed
twin resolves. EN is the only locale still built from it.

| Locale | Records in the build snapshot | Source |
|---|---|---|
| en | 6 | the dry-run ingest set |
| de | 320 | synthetic fixture |
| es | 300 | synthetic fixture |
| fr | 150 | synthetic fixture |
| hu | 48 | synthetic fixture |
| cs | 48 | synthetic fixture |

Each fixture locale is generated independently from its own name profile, so the
six share no slugs. A creator claiming a twin in another locale can therefore
never resolve, whatever `SITE_URL` and `HREFLANG_PARTNERS` are set to.

### On the proposal to make the generator emit `locales: [locale]`

**Corrected 2026-09-10 after measurement. The first version of this section
overstated the effect and was wrong.** It claimed every page would declare only
itself and that the "6 alternates + `x-default`" set would appear in no build.
Measured on the EN dist, built with a complete `HREFLANG_PARTNERS`:

| Page family | Alternates emitted | Source of the set |
|---|---|---|
| Home, free hub, trials hub, `/new/` | `en de fr es hu cs x-default` | `HREFLANG_PARTNERS` + slug table |
| `/best/` hub | same, when the hub is indexable | `HREFLANG_PARTNERS` + slug table |
| Creator page, creator in six locales | `en de fr es hu cs x-default` | `creator.locales` |
| Creator page, creator in EN only | `en x-default` | `creator.locales` |
| Magazine index, method, removal, legal | `en x-default` | self only |
| City, category, combo hubs | none, these are `noindex` here | self only when indexable |

So the shared hub families never read the fixture's `locales` field and keep the
full cluster regardless of what the generator emits. The narrow point survives:
under a single-locale fixture, **creator pages** would carry `en x-default` only,
and creator pages are the only place cross-locale alternates are actually
exercised, since every other family either derives the set from configuration or
is self-only by design.

Two options keep that exercised:

1. **Build all six from one ingest run.** `data/dry-run/` already is one. Twins
   resolve and the creator-level cluster is real. Inventory is 1–6 records per
   locale, so most hubs are correctly `noindex`.
2. **Make the generator emit a coherent network.** One synthetic creator pool,
   assigned to locales by the same rules the ingest uses, with slugs shared across
   locales. This is the only option that tests creator hreflang at scale, and it is
   a change to `packages/core/fixtures/snapshot.ts`, owned by the HU session.

Option 1 is available today and costs nothing. Option 2 is the one worth building
before launch. Both were adopted: the network uses `data/dry-run/` for the
coordinated verify, and option 2 remains the end state.

### Which families carry the cluster (measured after the model fix)

Re-measured on `locales/en/dist` rebuilt against `packages/core/site/model.ts` as
of 13:33. An earlier version of this section reported the magazine index, the
method page and the removal page as self-only; that measurement was taken on a
dist built ninety seconds before the fix landed and was wrong.

| Page family | Alternates | Built from |
|---|---|---|
| Home, free hub, trials hub, `/new/`, `/best/` | `en de fr es hu cs x-default` | `HREFLANG_PARTNERS` + slug table |
| Magazine index, method, removal | `en de fr es hu cs x-default` | `HREFLANG_PARTNERS` + slug table |
| Creator page | the locales that creator claims, + `x-default` | `creator.locales` |
| Magazine articles | `en x-default` | self only, by design |
| Locale-invented legal pages, e.g. `/privacy/` | `en x-default` | self only, by design |
| City, category, combo hubs | none while `noindex` | self only when indexable |

Articles and locale-invented legal pages are authored per locale rather than
translated, so self-only is correct for them. `/best/` emits nothing here because
it is `noindex` at six records.

### Definition of Done wording

`CLAUDE.md` requires "hreflang set: 6 alternates + `x-default`" for any page
template. That is not literally true of any build, by design: creator pages carry
a per-entity subset, and articles and locale-invented legal pages are self-only.
The Definition of Done should name the families the six-alternate rule applies
to — home, both hubs, `/new/`, `/best/`, the magazine index and the shared static
pages — rather than stating it of every template.

### A hazard that survives consistent snapshots

Confirmed on the dists, and narrower than it first appeared.

```
locales/en/dist/best/index.html    robots            = noindex,follow   (6 creators, gate is 20)
locales/de/dist/beste/index.html   hreflang="en"     → /best/
                                   hreflang="x-default" → /best/
```

`x-default` pointing at a `noindex` page is the more serious half: it is the
network's designated entry point for unmatched users, and `docs/03` requires every
alternate to point at a URL that is indexable.

**Surface: `/best/` only.** Two properties have to coincide for this to happen, a
count gate and a cross-locale alternate set, and in `model.ts` they overlap on
exactly one family:

| Family | Count-gated | Alternates |
|---|---|---|
| `/best/` | yes, `isBestHubIndexable` | `staticAlternates` — **both, so affected** |
| Free, trials, `/new/`, combo, magazine index, shared statics | no, `indexable: true` | `staticAlternates` |
| Country, city, category | yes | `selfOnly`, so never cross-locale |

Measured on the current dists, the German free, trials and `/new/` hubs all point
at indexable EN pages, as expected from the table. Only `/best/` is live-affected.

Consistent snapshots hide it at pilot scale. At real inventory it returns whenever
one locale clears the twenty-creator gate and another does not, which is likely
early on, since EN is the newest market and the `x-default` target for all six.

Gate 8 cannot catch it in a single-locale run, because the `noindex` check needs
the target page present in the page set, which only happens on a full six-locale
run.

**Decision needed before launch.** Either gate each shared-hub alternate on the
partner's indexability, which is possible at build time because all six snapshots
are on disk but makes a locale build depend on its partners' inventory, or drop
`/best/` from the shared-alternate set and give it `selfOnly` like the other
count-gated families. The second is a one-line change and costs the `/best/` hub
its cross-locale cluster; the first preserves the cluster and adds a build
dependency. Either is an index-gate and hreflang change, so it needs approval
under hard constraint 8. Recorded as §7 of `core-engine-findings.md`.
