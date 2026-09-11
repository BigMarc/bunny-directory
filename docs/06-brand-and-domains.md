# 06 — Brand, Domains & the "Best" Hub

Revision 2. This document is authoritative where it contradicts docs 00–05.
Two things are now settled: the domain architecture, and the site names.

---

## A. Domain decision — settled

`freeonlyfanscreator.com` is **the network**. Option A from `docs/00-seo-audit.md`
§D is now the plan: EN at the root, the other five locales in subfolders, six
Railway workers behind the Caddy router service.

```
freeonlyfanscreator.com/          → web-en   (x-default)
freeonlyfanscreator.com/de/       → web-de
freeonlyfanscreator.com/fr/       → web-fr
freeonlyfanscreator.com/es/       → web-es
freeonlyfanscreator.com/hu/       → web-hu
freeonlyfanscreator.com/cs/       → web-cs
```

`bestonlyfanscreator.com` **301s to the network apex, permanently, at DNS+edge
level.** Do not build a second site on it.

The temptation is to run it as a parallel property. Don't: same source data, same
templates, same six languages produces near-identical pages on two domains, which
is a duplicate-content problem no canonical or hreflang set will cleanly solve,
and it splits every link you earn across two zero-authority domains.

The intent behind "best" is real and worth capturing — so it gets captured *on the
main network* as the `/best/` hub template (§D below). Once that hub ranks, the
second domain has nothing left to do except redirect.

**Revisit at month 6.** If `/best/` is pulling meaningful impressions on
"best onlyfans creators"-type queries, `bestonlyfanscreator.com` becomes a
candidate for a genuinely different second-wave property — editorial ranked lists,
not a directory clone. Not before.

## B. Portability requirements (because the domain is rented)

These are build gates, not suggestions. A UDRP loss or a registrar takedown must
cost you a config change, not a rebuild.

1. **No hardcoded domain, anywhere.** `SITE_URL` env var only. Add a gate that
   greps the whole repo — including copy decks, JSON-LD builders, magazine
   articles and legal pages — for the literal string `freeonlyfanscreator` and
   fails on any hit outside `.env.example`.
2. **Brand strings live in `locales/<code>/copy.ts` under a single `siteName`
   key.** Never inline the site name in a component, a title pattern or an
   article body.
3. **Slugs are domain-independent and immutable** (already specified in
   `docs/02-url-and-data-model.md`). A domain move keeps every path identical, so
   the 301 map is one rewrite rule, not 2,000 lines.
4. **Register a fallback brand domain now and park it.** `fanora.com` or
   `freeva.com` from the earlier shortlist. It costs almost nothing and it is the
   difference between a bad week and a dead project.
5. **Keep a current export of the sitemap index** so a migration has a complete
   URL inventory on day one.

## C. Site names per locale

The site name is the localised rendering of "Free OnlyFans Creator". It is a
descriptive phrase, not a coined brand — which has consequences for schema and
titles, handled below.

| Locale | `siteName` | Notes |
|---|---|---|
| EN | **Free OnlyFans Creators** | Plural. Singular reads as a job title, not a site. |
| DE | **Kostenlose OnlyFans Models** | German market says *Models*, not *Creator*. "Free OnlyFans" is also used as a loan phrase and can appear in copy — but the site name uses *Kostenlose*. |
| FR | **Créatrices OnlyFans Gratuites** | Feminine plural, agreeing with the roster. |
| ES | **Creadoras OnlyFans Gratis** | *Gratis* is invariable; do not pluralise it. |
| HU | **Ingyenes OnlyFans Modellek** | |
| CS | **OnlyFans Modelky Zdarma** | Czech word order puts *zdarma* last. *Zdarma OnlyFans modelky* is wrong. |

### Schema consequence

A descriptive phrase is a weak entity. Do not model six different Organizations —
that fragments the entity across the network and gives you six weak publishers
instead of one.

```
Organization   → ONE entity, the operating company (your Wyoming LLC or FZCO),
                 same name and same @id on every page in every locale.
                 This is what carries E-E-A-T.
WebSite        → per locale. name = siteName from the table above.
                 inLanguage = the locale. Same publisher @id across all six.
```

The Organization's `name`, `url`, `logo` and `sameAs` are identical everywhere.
The `WebSite.name` is what localises. Get this backwards and every locale looks
like an unrelated site to a crawler.

## D. Title rules — the collision problem

The site name now contains "OnlyFans", and so does nearly every title pattern in
`docs/03-page-templates.md`. Appending `| {siteName}` produces:

> `Kostenlose OnlyFans Models — 340 Accounts (2026) | Kostenlose OnlyFans Models`

**Rules:**

1. **"OnlyFans" appears at most once per `<title>`.** No exceptions.
2. The `| {siteName}` suffix is **omitted** on any page whose title already
   contains the site name's head noun phrase — which in practice means the home
   page, both hubs, the `/best/` hub, and every city, category and combo page.
3. It is **kept** on creator pages and magazine articles, where the title is
   entity-led and the suffix adds the site identity a searcher needs to recognise
   the source in a SERP.
4. Where the suffix is dropped, the page still needs a brand signal — put it in
   the `WebSite` schema and the header, not the title.

### Gate 21 — title token repetition

Fails the build if any `<title>` contains a repeated token of ≥4 characters drawn
from the site name (case-insensitive, diacritic-insensitive). Catches
`OnlyFans … OnlyFans`, `Kostenlose … Kostenlose`, `Gratis … Gratis`. Add it to
`pnpm verify` alongside the other twenty.

### Meta description

Same principle, looser: the site name may appear once in a meta description, and
should on the home page and both hubs, because the domain matches it and the
match is visible in the SERP. Twice is stuffing.

## E. The `/best/` hub — new template

This is where "best onlyfans creators" intent lands, and the reason the second
domain can just redirect.

| Locale | Slug | Title pattern |
|---|---|---|
| EN | `best/` | `Best OnlyFans Creators — Top {n} ({year})` |
| DE | `beste/` | `Beste OnlyFans Models — Top {n} ({year})` |
| FR | `meilleures/` | `Meilleures créatrices OnlyFans — Top {n} ({year})` |
| ES | `mejores/` | `Mejores creadoras OnlyFans — Top {n} ({year})` |
| HU | `legjobb/` | `Legjobb OnlyFans modellek — Top {n} ({year})` |
| CS | `nejlepsi/` | `Nejlepší OnlyFans modelky — Top {n} ({year})` |

**Spec:**

- Ranked `ItemList` with explicit `position`, top 30, `CollectionPage` +
  `BreadcrumbList` + `FAQPage` (3 Q).
- **Ranking is deterministic and the methodology is stated on the page.** Score:
  completeness (0–100) × 0.4, activity recency × 0.3, verification recency × 0.2,
  tenure since `first_seen` × 0.1. Tiebreak by `id` ascending.
- **State plainly what the ranking is.** It is a data-quality and freshness sort,
  not a judgement of the people on it. Write that in one sentence near the top and
  link `/how-we-verify/`. Presenting a completeness sort as an objective quality
  ranking of individuals is both dishonest and the kind of thing a reviewer
  penalises — and the honest version reads better anyway.
- 200–300 words of copy: what the ranking measures, what it does not, how often it
  refreshes, which cities and categories are represented in the current top 30.
  Regenerated each build from live inventory.
- **Gate: ≥ 20 indexable creators in the locale.** Below that a "top 30" is
  absurd and the page is `noindex,follow` until inventory catches up.
- Rank movement is a genuine freshness signal — if a creator's position changes,
  the page's content hash changes and `lastmod` updates honestly.
- Links: the 30 ranked creators, all category hubs, the top 6 city hubs, both
  free/trial hubs.

Build it as a generic template in `packages/core`, enabled for every locale.

## F. What this changes in the earlier docs

- `docs/00-seo-audit.md` §D — Option B (six ccTLDs) is off the table. Ignore it.
  The registry-residency notes are moot.
- `docs/04-railway-deploy.md` — the router service is now required, not optional.
  `APEX_HOST=freeonlyfanscreator.com`.
- `docs/03-page-templates.md` — add the `/best/` hub as template 9, and apply the
  title rules in §D above to every existing template.
- `docs/05-qa-gates.md` — add gates 21 (title token repetition) and 22 (hardcoded
  domain grep). The list is now 22 gates.
- Each locale prompt — see the "Brand & the best hub" section appended to each.
