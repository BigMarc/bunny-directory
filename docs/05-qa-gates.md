# 05 — QA Gates, Launch & Links

## A. Automated build gates

These run in `pnpm verify` and must exit non-zero on failure. No warnings-only mode.

| # | Gate | Fails when |
|---|---|---|
| 1 | Banned patterns | any tag/slug/title/meta/body matches the banned list |
| 2 | Adult verification | any rendered creator lacks `verified_adult` + source |
| 3 | Suppression | any suppressed handle appears in HTML or sitemap |
| 4 | Title uniqueness | two indexable pages share a `<title>` |
| 5 | Meta uniqueness | two indexable pages share a meta description |
| 6 | Meta length | description outside 120–160 chars |
| 7 | Canonical | missing, relative, non-absolute, or not self-referencing |
| 8 | hreflang symmetry | any alternate 404s, is noindexed, or doesn't link back |
| 9 | Near-duplicate | two creator pages >80% 5-gram similarity |
| 10 | Word count | indexable page under 150 words of body copy |
| 11 | Orphans | an indexable URL with zero internal inbound links |
| 12 | Depth | any indexable URL more than 3 clicks from the locale home |
| 13 | Index gates | a page below threshold missing `noindex,follow` |
| 14 | Sitemap purity | a noindexed or 404/410 URL present in any sitemap |
| 15 | JSON-LD | fails schema validation for its declared type |
| 16 | Images | missing width/height, or missing/duplicate alt text |
| 17 | Budgets | HTML/CSS/JS over the budgets in `CLAUDE.md` |
| 18 | Broken links | any internal link not returning 200 |
| 19 | Trailing slash | any internal link inconsistent with canonical form |
| 20 | Legal pages | any required legal page missing for the locale |
| 21 | Title token repeat | a `<title>` repeats a ≥4-char token from the site name |
| 22 | Hardcoded domain | the literal `freeonlyfanscreator` appears outside `.env.example` |

Gates 21 and 22 exist because the site name is a keyword phrase and the domain
contains a third-party trademark — see `docs/06-brand-and-domains.md` §B and §D.
Gate 22 is what keeps a domain migration cheap.

Gate 11 (orphans) and gate 12 (depth) are the two that quietly kill programmatic
sites. Run them on the built `dist/`, not on the route definitions.

## B. Pre-launch checklist, per locale

- [ ] All legal pages live: privacy, terms, cookies, DMCA, removal form, contact,
      verification methodology, update policy. **Imprint/Impressum for DE.**
- [ ] Removal form actually writes to the suppression list, tested end to end
- [ ] `Organization` schema with a real named editorial entity
- [ ] GSC property verified, sitemap submitted, Bing Webmaster verified
- [ ] `robots.txt` allows everything except `/*?*` and `/api/`
- [ ] IndexNow key file served and returning 200
- [ ] 404 returns 404, 410 returns 410, `/index.html` 301s to `/`
- [ ] 18+ notice renders after paint and never blocks content in the HTML source
- [ ] Zero cookies set on first load — verify in a clean profile
- [ ] Mobile LCP under 1.2 s on a throttled run, CLS exactly 0
- [ ] Every outbound creator link `rel="nofollow sponsored noopener"`

## C. Compliance notes worth a lawyer's hour

Not legal advice — flagging what applies so you can scope it.

- **DE:** JMStV youth-protection rules and KJM enforcement. The mitigation posture
  is: non-explicit imagery only, no hosted adult media, outbound links only, clear
  18+ labelling, `meta name="rating" content="adult"` and an RTA label. Impressum
  is separately mandatory under §5 DDG.
- **FR:** Arcom age-verification enforcement has been expanding and is the most
  aggressive of the six. Get a French-qualified opinion before FR launch — this is
  the one market where I would not proceed on assumption.
- **ES / HU / CZ:** lighter, but same non-explicit posture applies.
- **EU-wide:** GDPR. The zero-third-party-scripts rule means no consent banner is
  needed, which is also worth real CWV points. Keep it that way.
- **Trademark:** platform names appear as descriptive references in titles and
  copy, never in domains, never with their logos or wordmark styling, always with
  the non-affiliation disclaimer in the footer. This is the posture freefans.de
  uses and it is the correct one.

## D. Link plan — the part structure can't do for you

Structure wins HU, CZ and probably DE on its own. FR and ES need a push. EN needs
a real campaign. Ranked by effort-to-return:

1. **Your own creator link-in-bio pages.** Every bink.bio profile links to that
   creator's directory page. Mostly nofollow, but it drives real referral traffic
   and — more importantly — gets pages discovered and crawled on day one.
2. **Agency site network cross-links.** The six existing market sites already have
   authority. Contextual links from relevant pages, not a footer blast.
3. **Creator socials.** Creators linking their own directory page is natural, and
   there's an obvious ask: their page is a free promo asset that ranks for their
   own name. Give them a share kit.
4. **The magazine layer.** 3–5 articles per locale at launch, targeting the
   informational queries in each locale prompt. These are what earn organic links
   from forums, aggregators and Reddit — the commercial pages never will.
5. **Directory and aggregator listings** in each language market.
6. **Telegram + existing audience** for the initial traffic burst. Engagement
   signals on a brand-new domain are worth more than they look.

**Do not buy links into these domains.** In a niche where competitors get reported
routinely, a spammy backlink profile is the fastest route to a manual action, and
it is exactly what a competitor will point Google at.

## E. What to measure, weeks 1–12

Not sessions. In GSC, per locale:

- **Coverage: indexed vs discovered-not-indexed.** If the second number grows
  faster than the first, index gates are too loose or copy is too thin. Fix before
  adding pages.
- **Average crawl requests/day** — should climb steadily on a fast static host.
  Flat crawl on a new site means the internal link mesh isn't working.
- **Impressions on 4+ word queries** — the long tail is the leading indicator and
  moves 3–6 weeks before head terms.
- **Pages with impressions ÷ pages indexed.** Under 40% at week 8 means facet
  inventory is too thin; raise the gate thresholds rather than adding more pages.
