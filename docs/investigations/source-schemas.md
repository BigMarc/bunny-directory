# Investigation — ingest source schemas

Written 2026-09-10 during the prompt 02 session, before any adapter code.
Verified = observed in a real payload this session. UNVERIFIED = assumed.

## Credentials

There is no `.env` in the repo and none of `SOURCE_*`, `SNAPSHOT_*`,
`RAILWAY_API_TOKEN` are set in the shell. Only `.env.example` exists, with every
value empty. Consequences:

- Source A (hoppybunny) could not be fetched. `github.com/BigMarc/hoppybunny`
  and `api.github.com/repos/BigMarc/hoppybunny` both return 404 unauthenticated.
  The adapter is built against a fixture and every field is UNVERIFIED.
- Source B (checkmygirls) is public and was fetched for real. Its schema is
  verified from a live payload of 7 records.

## Source B — checkmygirls.com → creator.bink.bio (VERIFIED)

### What exists

| Probe | Result |
|---|---|
| `https://checkmygirls.com/` | 200, `<link rel=canonical href="https://creator.bink.bio">`, same HTML as below |
| `https://creator.bink.bio/` | 200, Next.js (App Router, Turbopack). 7 creators server-rendered |
| `/api/creators`, `/api/profiles`, `/api/search`, `/api/models`, `/api/directory`, `/api/listings`, `/api/v1/creators`, `/creators`, `/search` | **307 → `/`** — no JSON listing endpoint exists |
| `/api/health` | 200 `{"ok":true}` |
| `/api/track` | POST-only analytics (405 on GET). The only `fetch()` in the client bundles |
| `/api/images/{imageId}/card` | 200 `image/webp`, 760×908, `cache-control: immutable`, etag = `{id}-card-{bytes}` |
| `/api/images/{imageId}/full` | 200 `image/webp`, full size (e.g. 1440×1720) |
| `/?page=2` | 200, same page — no pagination, all records on `/` |
| `/robots.txt` | `User-Agent: * Allow: /`, disallows `/admin`, `/api/track`, `/out`. Cloudflare content-signal block also disallows ClaudeBot/GPTBot etc. — irrelevant to our ingest UA |
| `/sitemap.xml` | one URL, the home page. No per-creator pages |
| Client JS chunks | no server actions, no `/api/` route besides `/api/track`. Filters (`Filter by country, language, status & tags`) are client-side over the server-rendered list |

**There is no JSON API.** The closest thing is the React Server Components
flight payload: `GET / ` with header `RSC: 1` returns `text/x-component`
(26 KB) whose `$L13` component props are literally
`{"creators":[…],"intent":{"scope":"global"},"kicker":…,"heading":…}`.
The same JSON is embedded in the HTML in `self.__next_f.push(...)`.

The adapter therefore:

1. Uses `SOURCE_CHECKMYGIRLS_API` when set, expecting a JSON array of the
   record shape below (this is the recommended fix — add an export route to
   bink.bio that serialises the same rows; the adapter needs no change).
2. Otherwise **falls back to the RSC flight payload** of the canonical host:
   fetch `/` with `RSC: 1`, find the flight line containing `"creators":[`,
   extract the balanced JSON array. This is structured JSON extraction, not
   HTML parsing, but it depends on a Next.js internal wire format and on the
   prop name `creators`. Said loudly: **this is a fallback and will break on a
   bink.bio refactor.** The fixture `adapters/__fixtures__/checkmygirls.sample.json`
   is the real 7-record array captured this session.

Note: the page key in the flight payload is
`__PAGE__?{"__hb_bypass":"mtv8pnwk"}` — some middleware injects a bypass
token. The plain fetch with a browser UA passed, so no action needed, but if
the ingest gets a 403 later this is where to look.

### Record shape (all 36 keys observed on all 7 records)

| Field | Type / observed values | → `Creator` | Status |
|---|---|---|---|
| `id` | UUID | not used; `id` = `sha256(platform + handle)` so the id is source-independent and survives merge | verified |
| `name` | string | `name` | verified |
| `username` | string, OnlyFans handle (`eelisabeth`, `eszter.szelepcsenyi`) | `handle`; `platform` = `'onlyfans'` (every URL is `onlyfans.com/…`) | verified |
| `slug` | string (bink.bio's own slug) | ignored — ours is `{ascii-name}-{handle}` per docs/02 | verified |
| `bio` | string, may be `""` (4 of 7 empty) | `bio`, trimmed, whitespace-collapsed | verified |
| `freeOfUrl` | `https://onlyfans.com/{handle}/trial/{token}` on all 7 | `links.trial` when the path contains `/trial/`, else `links.free` | verified |
| `paidOfUrl` | `https://onlyfans.com/{handle}` or `/{handle}/c7`-style campaign path | `links.vip` | verified |
| `country` | ISO-3166 alpha-2 or `""` (`"US"` ×4, `""` ×3) | `country` when `/^[A-Z]{2}$/` | verified |
| `city` | string or `""` (`Washington`, `Chicago`, `Richmond`, `Tampa`, `""`) | `city` when non-empty | verified |
| `languages` | array of **display names** (`["English"]` or `[]`) | mapped to ISO-639-1 via a name table (`English→en`, `German→de`, …); unknown names dropped and logged | verified |
| `creatorTags` | `[]` on all 7 | tags candidate | verified (always empty so far) |
| `build` | `curvy` \| `petite` \| `""` | tags candidate | verified |
| `hairColor` | `blonde` \| `brunette` \| `""` | tags candidate | verified |
| `vibe` | `girl-next-door` \| `alt` \| `""` | tags candidate | verified |
| ↳ tags | `creatorTags ∪ build ∪ hairColor ∪ vibe`, lower-cased, **kept only if on the docs/02 §E whitelist**. Every observed value is on it | `tags` | verified |
| `activityStatus` | `online` \| `recently_active` \| `""` (bundles also know `offline`, `hidden`) | `online→online`, `recently_active→recent`, anything else → `unknown` | verified |
| `verified` | `true` on all 7 | `verified_adult: true`; `false`/missing → record dropped at verify-adult | verified (see open question 1) |
| `syncSource` | `manual` on all 7 | `verification_source = 'checkmygirls:' + syncSource` | verified |
| `status` | `published` on all 7 | anything but `published` is dropped in the adapter | verified |
| `createdAt` / `updatedAt` | ISO timestamps | `first_seen` / `last_verified` | verified |
| `images[]` | `{id, creatorId, altText, sortOrder, cardWidth, cardHeight, fullWidth, fullHeight, blurDataUrl}`; exactly 1 per record | source URL `https://creator.bink.bio/api/images/{id}/full`, `w/h` = `fullWidth/fullHeight`, `primary` = `sortOrder === 0` | verified |
| `socialLinks` | `[]` on all 7 — element shape unknown | `links.socials` from `{platform,url}` if that is the shape; else dropped | shape UNVERIFIED |
| `badgeLabel`, `accentColor`, `promoted`, `isNew`, `offersCustoms`, `offersVideoCalls`, `featured`, `sortOrder`, `lastSeenLabel`, `terminalClientId`, `terminalSourceUpdatedAt`, `terminalSyncedAt`, `terminalSyncError`, `metrics{offerImpressions,offerClicks,paidClicks,freeClicks,socialClicks,profileViews}` | present | ignored | verified, unused |

Nothing in the record says `global`. checkmygirls records get `global: false`.

### Data facts that affect later prompts

- **All 7 creators are `country: US` or empty, `languages: ["English"]` or
  empty.** Eszter Szelepcsényi — the "Hungarian creator" prompt 14 relies on —
  has `country: ""`, `languages: []`. She lands in **no locale** until
  bink.bio records `HU` / `Hungarian` for her. That is a data fix on bink.bio,
  not code.
- `paidOfUrl` sometimes carries a campaign suffix (`/c5`, `/c7`). Kept as-is;
  it is the creator's chosen link.
- The `terminalSync*` fields suggest bink.bio itself syncs from another
  system ("terminal"). If that system is hoppybunny, Source A may be
  redundant with Source B. Worth confirming before wiring A for real.

## Source A — hoppybunny (UNVERIFIED — 404, no credentials)

Nothing is known. Two guesses were avoided by design: the adapter does not
assume a repo layout (it fetches `SOURCE_HOPPYBUNNY_REPO` as a raw JSON URL with
`Authorization: Bearer $SOURCE_HOPPYBUNNY_TOKEN`; for GitHub use the
`raw.githubusercontent.com` URL of the export file, or the Contents API with
`Accept: application/vnd.github.raw`), and it assumes the **least surprising
export shape** — the normalised `Creator` fields themselves — so that when the
export is written, it can simply emit that and the adapter becomes a validator.

Assumed record (`adapters/__fixtures__/hoppybunny.sample.json`), every field
UNVERIFIED:

```
{ handle, platform?, name, bio?, city?, country?, languages?: string[] (ISO-639-1),
  tags?: string[], links?: { free?, trial?, vip?, socials?: [{platform,url}] },
  images?: string[] (URLs), verified_adult?: boolean, verification_source?: string,
  activity?: 'online'|'recent'|'unknown', first_seen?, last_verified?, global?: boolean }
```

Mapping rules in the adapter are defensive: unknown keys ignored, missing keys
→ `undefined`, never throws. `global` defaults to `true` for this source
because docs/01 describes the agency roster as the `global: true` set — flip
that default if the export turns out to carry a per-record flag.

The adapter file carries `// UNVERIFIED SCHEMA` at the top. Remove it only
after replacing the fixture with a real payload and re-running the tests.

## Open questions (need an answer before the first production run)

1. **Does bink.bio's `verified: true` mean 18+ identity-verified?** The badge
   text is "Verified profile". OnlyFans itself ID-verifies every creator, so
   any live OnlyFans page is 18+ by platform policy, but hard constraint 4
   wants an explicit `verification_source`. The adapter records
   `checkmygirls:manual`. If the badge means something weaker, that source
   string should become the name of whatever check actually happened.
2. **`socialLinks` element shape** — never observed non-empty.
3. **hoppybunny export format and location** — everything above.
4. **Slug for `Eszter` + `eszter.szelepcsenyi`** becomes
   `eszter-eszter-szelepcsenyi` under the docs/02 rule `{ascii-name}-{handle}`.
   The rule is followed literally (the doc's own example `elisabeth-eelisabeth`
   has the same overlap). Changing it is a URL-map change → its own
   investigation, and slugs are immutable once emitted, so decide before the
   HU build emits anything.

---

# Source A — hoppybunny: REAL schema confirmed 2026-09-10

The prompt-02 session could not reach this source and built the adapter against a
guessed fixture. The repo is now readable (the `gh` CLI is authenticated as the
owning account, `repo` scope), and the real contract is below. **The guess was
wrong in ways that matter.** `packages/ingest/adapters/hoppybunny.ts` still
carries its `UNVERIFIED SCHEMA` banner and must not lose it until it is rewritten
against this and the tests pass.

## What hoppybunny actually is

`github.com/BigMarc/hoppybunny` is a Next.js app over Postgres, not a data
export. It is the **CheckMyGirls / HoppyBunny master roster** (its own words), and
it publishes to `checkmygirls.com`. The 5 records already in `data/dry-run/`
marked `checkmygirls:manual` came from this same system, so Sources A and B are
one system, not two.

## The connection path — verified live

`GET /api/bink-sync` is a purpose-built, read-only export of the published
roster, written for exactly this use ("Bink polls this once a day and mirrors the
creators"). Auth is a shared secret in `x-bink-sync-secret` or as a Bearer token,
matched against `BINK_SYNC_SECRET`, and it is **fail-closed** — dead until that
env var is set. Confirmed live on both hosts, both returning
`401 {"ok":false,"error":"Unauthorized"}` without a secret and `200` on
`/api/health`:

```
https://checkmygirls.com/api/bink-sync     401 (live, fail-closed)
https://creator.bink.bio/api/bink-sync     401 (live, fail-closed)
```

**Blocked on one value:** `BINK_SYNC_SECRET`, which lives in the HoppyBunny
Railway service. Reading it was refused by this environment's permission layer.
With it, `SOURCE_HOPPYBUNNY_REPO` should be repointed at the endpoint URL and
`SOURCE_HOPPYBUNNY_TOKEN` set to the secret; the adapter already sends a Bearer
header, which this endpoint accepts.

## Payload contract (`buildMatchPayload`)

```
{ syncedAt, source: "hoppybunny", creators: [{
    sourceId, slug, displayName, bio, age: null, country, city,
    languages[], tags[], priority, verified, featured, promoted,
    activityStatus, active, sourceUpdatedAt,
    images:       [{ url, alt, sortOrder, sourceKey }],
    destinations: [{ type, url, isPrimary, sortOrder, sourceKey }],
}] }
```

`destinations` carry `sourceKey: "paid" | "free" | "social:<id>"`; `images` are
absolute URLs to the app's own `/api/images/<id>/full`, so the ingest downloads
from there as normal.

## Where the guess was wrong

| Adapter assumes | Reality |
|---|---|
| `handle` / `username` | **absent** — only `slug` and `displayName` |
| `links.free` / `.vip` / `.socials` | `destinations[]`, split by `sourceKey` |
| `images: [url]` | `images: [{url, alt, sortOrder, sourceKey}]` |
| `verified_adult: true` | `verified: boolean` — a site badge, see below |
| `verification_source` | absent (payload-level `source: "hoppybunny"` only) |
| `first_seen`, `last_verified` | **absent** — only `sourceUpdatedAt` |
| `activity: online\|recent\|unknown` | `activityStatus` free-form; `"offline"` is meaningful, plus a separate `active` |
| `global: true` | absent |

## Three decisions this forces

1. **`verified` is not adult verification — this is a product boundary.**
   `CLAUDE.md` constraint 4 requires `verified_adult: true` **and** a
   `verification_source` before a creator renders anywhere. The export's
   `verified` is a site badge on the master roster; nothing in the payload states
   an age check was performed. Mapping it straight onto `verified_adult` would
   satisfy the gate on paper while asserting something the data does not say.
   Either confirm that `verified` in HoppyBunny means an age check was done and
   record that as the `verification_source`, or no record from this source may be
   rendered. **Do not map it silently.**

2. **There is no handle, and the URL map depends on one.** `docs/02` fixes the
   creator slug as `{ascii-name}-{handle}` and `docs/03` puts `(@{handle})` in the
   H1 and title. The realistic derivation is the OnlyFans URL in `destinations`
   (`onlyfans.com/<handle>`), falling back to the source `slug`. Slugs are
   immutable once emitted, so this must be settled **before** the first
   production run, not after.

3. **The categories are not in `tags`.** The `creators` table carries
   `hair_color`, `vibe` and `build` as separate columns, and the export sends only
   `creator_tags`. Most of the whitelist in `docs/02` §E — blonde, brunette,
   redhead, curvy, petite, fit, alt, goth — lives in those three columns, which
   never leave the app. So category coverage from this source will be thin until
   either the export includes them or the adapter is given another way to read
   them. This is the direct answer to "make the creators show in each category":
   the data that would put them there is not currently sent.

## Implemented 2026-09-11

The adapter was rewritten against a live payload of `GET /api/bink-sync`
(7 published creators) and `hoppybunny.sample.json` replaced with that payload.
The `UNVERIFIED SCHEMA` banner is gone. How each decision above was answered:

1. **`verified` is still not adult verification.** It is not mapped. Instead
   `adultVerification()` in `normalise.ts` admits a record only when the operator
   has set `ADULT_VERIFICATION_SOURCE`, and stores that string as the
   `verification_source` on every record it admits. Unset, nothing renders — the
   safe default. Both adapters route through it, so `checkmygirls.ts` no longer
   asserts `checkmygirls:<syncSource>` on its own either. **The value is still
   owed:** somebody has to state what the badge attests before this source ships.
2. **The handle comes from the destination URL.** `handleFromUrl()` takes the
   first path segment of the paid page, falling back to the free page and then to
   the source `slug`. It agrees with `checkmygirls.ts`'s `username` on all 7
   records, which is what lets `merge()` join the two sources instead of doubling
   them — `eszter-szelepcsenyi` (slug) and `eszter.szelepcsenyi` (handle) are the
   case that proves it.
3. **The categories come from the other adapter, not this one.** The export still
   sends `tags: []` for all 7. `checkmygirls.ts` reads the same records off the
   public page, where `hairColor`, `vibe` and `build` are present, and `merge()`
   unions the two tag lists. That is the only reason any category exists:
   `curvy`, `brunette`, `petite`, `blonde`, `girl-next-door`, `alt`, across 4 of
   the 7 creators. Three creators carry no category at all.

   Reading them off the public page is a workaround. The root fix is three lines
   in the roster's own `lib/match-sync-out.ts` — add `hairColor`, `vibe` and
   `build` to `buildOutCreator` — after which the export is self-sufficient and
   the RSC scrape can be deleted.

`extractCreators()` also had to be fixed: the live page now embeds the flight rows
escaped (`\"creators\":[{`), so the scan unescapes before searching. It had been
throwing `changed shape` against the live site.

## What the live roster actually contains

| | |
|---|---|
| published creators | 7 |
| with any category | 4 |
| with a bio | 2 |
| with a country | 5 |
| with a city | 5 |
| images (one each) | 7 |
| destinations | paid + free trial, both, on all 7 |
| assigned to `en` | 5 |
| assigned to `es` | 4 (US counts as US-Hispanic, prompts/13) |
| assigned to `de`, `fr`, `hu`, `cs` | 0 |
| no locale at all | 2 |

The two locale-less records have neither country nor language. `de`, `fr`, `hu`
and `cs` have nothing to build, so `scripts/build-site.mjs` now skips a locale
whose snapshot is empty rather than shipping hollow hubs and magazine links to
city pages that do not exist.
