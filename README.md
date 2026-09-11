# Free OnlyFans Creator — Network

Six-locale creator discovery directory (EN, DE, FR, ES, HU, CZ). Static Astro,
Railway-hosted, one worker per locale behind a single domain.

**Revision 2** — domains and site names are settled. Where docs 00–05 conflict
with `docs/06-brand-and-domains.md`, doc 06 wins.

## Domains

| Domain | Role |
|---|---|
| `freeonlyfanscreator.com` | The network. EN at root, five locale subfolders. |
| `bestonlyfanscreator.com` | 301 to the apex, path-preserving. Hosts nothing. |

Do not build a second site on the `best` domain — same data, same templates, same
six languages is a duplicate-content problem across two zero-authority domains.
The "best" intent is captured by the `/best/` hub on the main network instead.
Revisit at month 6 (`docs/06` §A).

```
freeonlyfanscreator.com/          → web-en   (x-default)
freeonlyfanscreator.com/de/       → web-de
freeonlyfanscreator.com/fr/       → web-fr
freeonlyfanscreator.com/es/       → web-es
freeonlyfanscreator.com/hu/       → web-hu
freeonlyfanscreator.com/cs/       → web-cs
```

## Site names

Localised renderings of "Free OnlyFans Creator". These are keyword phrases, not a
coined brand — read `docs/06-brand-and-domains.md` §C–D before writing any title.

| Locale | Site name |
|---|---|
| EN | Free OnlyFans Creators |
| DE | Kostenlose OnlyFans Models |
| FR | Créatrices OnlyFans Gratuites |
| ES | Creadoras OnlyFans Gratis |
| HU | Ingyenes OnlyFans Modellek |
| CS | OnlyFans Modelky Zdarma |

One `Organization` entity (the operating company) across all six. Only
`WebSite.name` localises.

## The domain is rented — build for portability

The domain contains a live third-party trademark. That is a deliberate,
eyes-open trade: real exact-match relevance for the head term, real UDRP and
registrar exposure. The engineering answer is to make a move cheap:

- No hardcoded domain anywhere. `SITE_URL` only. **Gate 22 greps for it.**
- Brand strings only in `locales/<code>/copy.ts`.
- Slugs immutable and domain-independent — a migration is one 301 rewrite rule.
- **Register a fallback brand domain now** (`fanora.com` / `freeva.com`) and park it.
- Keep a current sitemap export as a URL inventory.

Full detail in `docs/06-brand-and-domains.md` §B.

## Order of operations

| # | Step | Prompt |
|---|---|---|
| 0 | Register domains, set the 301, park the fallback | — |
| 1 | Core engine — data + core packages, gates 1–10, 15–17, 21–22 | `prompts/01-core-engine.md` |
| 2 | Ingest pipeline — adapters, normalise, images, triggers | `prompts/02-ingest-pipeline.md` |
| 3 | **HU pilot** — validate gates on the smallest market | `prompts/14-hu.md` |
| 4 | Watch GSC Coverage 10 days. Fix what the pilot exposed. | — |
| 5 | CZ | `prompts/15-cs.md` |
| 6 | DE | `prompts/11-de.md` |
| 7 | FR (blocked on legal opinion) | `prompts/12-fr.md` |
| 8 | ES | `prompts/13-es.md` |
| 9 | EN (last — hardest market) | `prompts/10-en.md` |

`prompts/00-master-context.md` goes at the top of every session, or rely on
`CLAUDE.md` being auto-loaded.

The single domain makes this order more valuable than it was under the ccTLD
plan: authority earned in HU and CZ now compounds into the FR, ES and EN pages
rather than being stranded on separate properties.

## Docs

| File | What it settles |
|---|---|
| `docs/00-seo-audit.md` | Competitor teardown, the nine ranking levers |
| `docs/01-architecture.md` | Stack, monorepo, build pipeline, images |
| `docs/02-url-and-data-model.md` | URL map ×6, creator schema, index gates, banned tags |
| `docs/03-page-templates.md` | Every template: titles, schema, copy, linking |
| `docs/04-railway-deploy.md` | Services, env, router, cron, IndexNow |
| `docs/05-qa-gates.md` | 22 build gates, launch checklist, link plan, compliance |
| `docs/06-brand-and-domains.md` | **Domains, site names, title rules, `/best/` hub** |

## Railway

Project `811d434f-32b6-4d4a-853f-0d29b758808d`. Eight services: `ingest` (cron),
six `web-*`, one `router`. Caddy configs in `railway/`. Set
`APEX_HOST=freeonlyfanscreator.com` on the router.

## Two open blockers

1. **`github.com/BigMarc/hoppybunny` returns 404 unauthenticated.** The ingest
   adapter is built against a fixture and flagged `UNVERIFIED SCHEMA`. Drop a real
   payload into `packages/ingest/adapters/__fixtures__/` before the first
   production run.
2. **`checkmygirls.com` canonicals to `creator.bink.bio`** — your own stack. Point
   prompt 02 at its JSON endpoint so ingest reads the API rather than parsing
   rendered HTML.
