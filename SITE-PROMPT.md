# freeonlyfanscreator.com — fix the basics, then add a platform directory for fans

**Role today (2026-12-28):** "OnlyFans Finder": directory of free OnlyFans pages and free trials by city and category, 5 creators across 4 cities and 6 categories, 0 free pages and 5 free trials. Footer shows a template placeholder: "Directory operator (ORG_NAME not set)".
**What to add:** a fan-facing directory of platforms and free trials across platforms, plus a creator section.
**Main intents:** "free OnlyFans", "OnlyFans free trial", "free Fansly", "free OnlyFans accounts [city]" (only with real listings).
**Repo:** existing repo. Copy BRIEF.md, pin the dataset.

---

```
Read BRIEF.md completely first and follow its session flow (section 11).

## Fix first

- Replace "ORG_NAME not set" with the real operator on every page and add /about with the OwnershipNote. A visible template placeholder destroys trust and tells Google the site is unfinished.
- 18+ age gate.
- With 5 creators, city and category pages are thin. Noindex every city/category page with fewer than 10 creators, and remove them from the sitemap until they qualify. The title "Search 5 Creators" undersells the site: show the count only once it is meaningful.
- Every listed creator has consented (record kept), links only to official profiles, never leaked content.
- Claims like "verified" must say what was verified.

## New pages

1. /free-trials: how free trials work on OnlyFans, Fansly, Fanvue, LoyalFans and others (sourced from each platform's help pages, dated), and the listed creators currently offering one.
2. /free-pages: free vs paid pages explained for fans; listed free pages.
3. /platforms and /platforms/[slug]: fan-oriented platform guide (how to subscribe, billing privacy where sourced, messaging, refunds policy), facts from the dataset, link to only-creators.com.
4. /safety-for-fans: avoiding scams (fake "free OnlyFans" sites, leaked-content sites with malware), paying safely, privacy.
5. /creators: get listed for free (form, consent, verification via a code in the creator's bio); /creators/grow: short guides linking to creatortraffic.co and onlyfans-traffic.com; /creators/management: OwnershipNote, "Our agencies" box, short agency table.
6. /magazine: keep only articles with a real purpose for fans or creators; noindex or remove thin ones.

## Design

Keep the existing look; make the directory cards consistent; no explicit imagery.

## Extra gates

- No placeholder text anywhere (test: grep rendered HTML for "not set", "lorem", "TODO", "ORG_NAME").
- Noindex rule for thin city/category pages tested.
```
