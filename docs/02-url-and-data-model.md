# 02 — URL Map & Data Model

## A. Localised URL map

Slug segments are localised — a German URL must read as German. Slugs are ASCII:
transliterate diacritics (`č`→`c`, `ő`→`o`, `ü`→`u`, `ñ`→`n`) and keep the
localised label for display and for the H1.

| Template | EN | DE | FR | ES | HU | CS |
|---|---|---|---|---|---|---|
| Home | `/` | `/de/` | `/fr/` | `/es/` | `/hu/` | `/cs/` |
| Free hub | `free-onlyfans/` | `free-onlyfans/` | `onlyfans-gratuit/` | `onlyfans-gratis/` | `ingyenes-onlyfans/` | `onlyfans-zdarma/` |
| Trials hub | `free-trials/` | `gratis-testzugang/` | `essais-gratuits/` | `pruebas-gratis/` | `ingyenes-probak/` | `zkusebni-verze-zdarma/` |
| Creator | `creators/{slug}/` | `models/{slug}/` | `createurs/{slug}/` | `creadoras/{slug}/` | `modellek/{slug}/` | `modelky/{slug}/` |
| City hub | `city/{slug}/` | `stadt/{slug}/` | `ville/{slug}/` | `ciudad/{slug}/` | `varos/{slug}/` | `mesto/{slug}/` |
| Category hub | `category/{slug}/` | `kategorie/{slug}/` | `categorie/{slug}/` | `categoria/{slug}/` | `kategoria/{slug}/` | `kategorie/{slug}/` |
| Combo | `category/{cat}/{city}/` | `kategorie/{cat}/{city}/` | `categorie/{cat}/{city}/` | `categoria/{cat}/{city}/` | `kategoria/{cat}/{city}/` | `kategorie/{cat}/{city}/` |
| New | `new/` | `neu/` | `nouveau/` | `nuevas/` | `uj/` | `nove/` |
| Magazine | `magazine/{slug}/` | `magazin/{slug}/` | `magazine/{slug}/` | `revista/{slug}/` | `magazin/{slug}/` | `magazin/{slug}/` |
| Method | `how-we-verify/` | `so-pruefen-wir/` | `notre-verification/` | `como-verificamos/` | `hogyan-ellenorzunk/` | `jak-overujeme/` |
| Removal | `removal/` | `entfernung/` | `suppression/` | `eliminar-perfil/` | `eltavolitas/` | `odstraneni/` |

Prefixes above are relative to the locale root. Under Option A (recommended in
`00-seo-audit.md` §D), EN sits at the domain root and the other five under
`/de/`, `/fr/`, `/es/`, `/hu/`, `/cs/`.

Creator slug: `{ascii-name}-{handle}` — e.g. `elisabeth-eelisabeth`. Never bare
`{name}`; collisions are guaranteed at scale and slug changes cost rankings.
**Slugs are immutable once emitted.** The ingest keeps a `slug_history` map and
301s any retired slug.

## B. Creator record (normalised)

```ts
type Creator = {
  id: string;                    // stable UUID from source, or sha256(platform+handle)
  slug: string;                  // immutable
  name: string;
  handle: string;
  platform: 'onlyfans' | 'fansly' | 'other';

  verified_adult: true;          // literal true. no other value renders.
  verification_source: string;   // e.g. 'agency-roster' | 'manual-2026-08'
  suppressed: false;             // true → never rendered, never in sitemap

  bio?: string;                  // source bio, sanitised, never used verbatim as meta description
  city?: string;
  country?: string;              // ISO-3166-1 alpha-2
  languages: string[];           // ISO-639-1
  tags: string[];                // canonical IDs from the whitelist below

  links: {
    free?: string;               // free page
    trial?: string;              // time-limited trial
    vip?: string;                // paid page
    socials?: { platform: string; url: string }[];
  };

  images: { hash: string; w: number; h: number; primary: boolean }[];
  activity?: 'online' | 'recent' | 'unknown';
  first_seen: string;            // ISO date, drives /new/ and freshness copy
  last_verified: string;         // ISO date the entry last changed, drives dateModified. Shown as "Entry last changed"

  // Permissions. packages/data/public-record.ts applies them before anything is rendered.
  consent?: string;              // ISO date the creator agreed. Without it the record is never rendered
  city_ok?: boolean;             // may the city be shown? Hidden unless true
  photo_ok?: boolean;            // may the photo be shown? Hidden unless true
  links_checked?: string;        // ISO date the links were last opened. A trial link is hidden after 30 days

  locales: string[];             // computed
  completeness: number;          // computed 0-100
  global?: boolean;              // agency roster — appears in every locale
};
```

## C. Source adapters

`packages/ingest/adapters/` — one file per source, each exporting
`fetchRaw(): Promise<unknown[]>` and `toCreator(raw): Partial<Creator>`.
Adapters are the **only** place that knows a source's shape.

- `hoppybunny.ts` — the GitHub repo (currently private / 404 on public fetch).
  Ship this adapter against a **schema fixture** in
  `packages/ingest/adapters/__fixtures__/hoppybunny.sample.json`. Write the mapping
  defensively: unknown fields ignored, missing fields → `undefined`, never throw.
  Confirm the real schema before first production run.
- `checkmygirls.ts` — the live directory (canonical host `creator.bink.bio`).
  Observable fields on the public page: name, handle, city, country, tags,
  languages, verified badge, activity status, and separate `trial` / `vip` link
  types. Prefer a JSON endpoint over HTML parsing — this is your own stack, so
  read its API rather than scraping the rendered page.

**Merge rule:** join on `platform + handle`. On conflict, prefer the record with
higher completeness; for `links`, union them; for `last_verified`, take the newest.

## D. Completeness score (index gate for creator pages)

| Signal | Points |
|---|---|
| ≥1 usable image | 30 |
| name + handle | 15 |
| ≥1 outbound link | 15 |
| city | 12 |
| ≥2 tags | 10 |
| bio ≥ 40 chars | 10 |
| ≥1 social link | 5 |
| activity known | 3 |

City, category, combo, free and new pages are indexable from 10 creators, `/best/` from 20
(`THRESHOLDS` in `packages/data/index-gates.ts`). The whole site stays noindex until `X_ROBOTS_TAG=all` is set for the build.

**≥ 60 → indexable.** Below 60 → the page still renders (users arriving from a
list should not hit a 404) but is `noindex,follow` and excluded from sitemaps.
Recompute every ingest; pages cross the threshold automatically as data improves.

## E. Tag whitelist

Canonical IDs, shared across locales. Localised labels live in
`locales/<code>/categories.ts`. **Adding a tag means adding it here first** —
free-text tags from sources are mapped to a canonical ID or dropped.

```
blonde, brunette, redhead, curvy, petite, fit, tattooed, alt, goth,
milf, latina, asian, ebony, cosplay, gamer, girl-next-door, feet,
couples, bbw, fetish, natural, glamour
```

### Banned patterns — build fails on match

Enforced as a regex check in `packages/data/index-gates.ts`, applied to tags,
slugs, titles, meta descriptions and body copy. Non-zero exit, no override flag.

```
teen, teenager, young, youngest, schoolgirl, school, student, pupil,
barely legal, jailbait, underage, child, kid, minor, lolita, preteen,
babysitter, daughter, niece, "18yo", "18 year", "just turned"
+ locale equivalents:
  DE: jung, junge, schülerin, schulmädchen, teenager, tochter
  FR: jeune, lycéenne, écolière, étudiante, fille de
  ES: joven, colegiala, estudiante, hija
  HU: fiatal, diáklány, iskolás, lánya
  CS: mladá, studentka, školačka, dcera
```

This is a hard product boundary, not a filter to tune. If a source record trips it,
drop the record — do not sanitise it and keep the creator.

## F. Suppression

`data/suppression.json` — an array of `sha256(platform + ':' + handle)`. Applied
after merge and before every other step. Never cleared, never rebuilt from source,
committed to the repo, backed up. The removal form writes to it via a PR or an
append-only endpoint. A suppressed creator's URL is no longer built, so the static
host answers 404, and it is removed from the sitemap on the next build.
