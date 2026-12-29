# Prompt 02 — Ingest Pipeline

Run after prompt 01. One session.

---

Build `packages/ingest`. This is the only package that touches the network. It
produces the per-locale snapshots every site build consumes.

## Before writing any adapter code

**Fetch and read the actual source schemas first.** Do not assume shapes.

- **Source A — `hoppybunny` (GitHub, private).** Returns 404 unauthenticated.
  Read `SOURCE_HOPPYBUNNY_REPO` + `SOURCE_HOPPYBUNNY_TOKEN` from env; if either is
  missing, **stop and report** rather than guessing. Build the adapter against
  `adapters/__fixtures__/hoppybunny.sample.json` and mark the mapping
  `// UNVERIFIED SCHEMA` until a real payload confirms it.
- **Source B — `checkmygirls` (canonical host `creator.bink.bio`).** This is our
  own stack. Find and use its JSON API rather than parsing rendered HTML. Fields
  observable on the public page: name, handle, city, country, tags, languages,
  verified badge, activity status, and separately-typed `trial` / `vip` links —
  the API should expose at least these. Only fall back to HTML parsing if no
  endpoint exists, and say so loudly in the report.

Write what you learn to `docs/investigations/source-schemas.md` before implementing.

## Pipeline stages, in order

```
fetch → merge → suppress → verify-adult → banned-filter → score
     → assign-locales → images → emit → hash-diff → trigger
```

1. **fetch** — per adapter, with retry and a 30 s timeout. A failing source logs
   and yields an empty array; it must never abort the run or wipe a snapshot.
   **Never write an empty snapshot over a good one** — if the merged set is more
   than 20% smaller than the previous run, abort and alert.
2. **merge** — join on `platform + handle`. Higher completeness wins on conflict,
   `links` are unioned, `last_verified` takes the newest, `first_seen` the oldest.
3. **suppress** — apply `data/suppression.json` (sha256 of `platform:handle`).
   Applied before anything else can render. Never rebuilt from source.
4. **verify-adult** — drop any record without `verified_adult === true` and a
   non-empty `verification_source`. Log the count dropped.
5. **banned-filter** — `assertNoBannedPatterns` from `packages/data` against tags,
   name, handle and bio. A tripped record is **dropped**, not sanitised.
6. **score** — completeness per `docs/02-url-and-data-model.md` §D.
7. **assign-locales** — language match, or country in the locale's country set, or
   `global: true`. A creator may land in several locales.
8. **images** — download, strip EXIF, resize to 320/640/960, encode AVIF + WebP,
   name by content hash, upload to `SNAPSHOT_BUCKET_URL`. Skip work when the hash
   already exists. **All image processing happens here, never in a site build** —
   otherwise six builds redo identical work.
9. **emit** — `data/creators.<locale>.json` plus `data/manifest.<locale>.json`
   holding a per-entity content hash.
10. **hash-diff + trigger** — compare each locale's aggregate hash to the previous
    manifest. For changed locales only, trigger a Railway redeploy of `web-<locale>`
    via the Railway API using `RAILWAY_API_TOKEN`. Unchanged locales are not rebuilt.

## Slug stability

`data/slug-history.json` maps `creator.id → slug[]`. Slugs are assigned once and
never change. If a name changes, the slug does not; the historic slug list feeds
301s in the site build. Treat a slug change as a data incident and log it at error
level.

## Acceptance criteria

- `pnpm ingest --dry-run` runs end to end against fixtures with no network
- Suppression proven: a suppressed handle present in both sources appears in
  neither snapshot — test it
- The 20% shrink guard proven with a fixture
- Adapter failure isolation proven: source A throwing still produces a snapshot
  from source B
- Image pipeline idempotent — a second run uploads nothing
- Slug stability proven across a name change
- `docs/investigations/source-schemas.md` written, with unverified fields flagged
- Report: real vs assumed schema fields, records dropped per stage with counts,
  and anything you had to guess
