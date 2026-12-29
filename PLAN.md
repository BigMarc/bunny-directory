# Plan: freeonlyfanscreator.com

**Agency directories.** Reserve the first two featured slots for Bunny Agency and Bambi Agency, in that order. Use the heading “Recommended agencies” in the site language and keep results separate. BRIEF.md sections 3–4 supersede earlier placement instructions.

Phase 1, 2026-12-29. Nothing is built until Marc approves this. The findings behind it are in AUDIT.md.

## 1. Main search intent

**"Free OnlyFans": what is really free, and who offers it.** The reader is a fan.

Not targeted here, because other sites of ours cover it: where to find creators, platform guides, OnlyFans alternatives, promotion, best agencies.

## 2. Pages

All in English and static. Existing addresses stay as they are. Word counts are targets, not minimums.

### For fans

| URL | Intent | Primary keyword | Data source | Words | Indexed |
|---|---|---|---|---|---|
| `/` | What is free, and current offers | free OnlyFans | Roster | 700 | Yes |
| `/free-trials/` | How trials work on each platform, and who offers one | OnlyFans free trial | Platform help pages via dataset, roster | 1,200 + table | Yes |
| `/free-onlyfans/` | Free and paid pages explained, listed free pages | free OnlyFans accounts | Same | 1,000 | From 10 free pages |
| `/safety-for-fans/` | Fake "free" sites, leak sites, safe payment | free OnlyFans scams | Platform help pages, consumer protection agencies | 1,400 | Yes |
| `/creators/[slug]/` | One creator | [name] OnlyFans | Roster | 150–250 | With consent and complete data |
| `/city/…`, `/category/…` | Local or by type | free OnlyFans accounts [city] | Roster | 200 | From 10 creators |
| `/new/` | Latest additions | none | Roster | 100 | From 10 creators |
| `/best/` | Most complete profiles | none | Roster | 200 | From 20 creators, as today |

- `/free-onlyfans/` is the `/free-pages` of the site prompt. The address exists and matches the search better.
- "Free Fansly" is a section on `/free-trials/` and `/free-onlyfans/`. It gets its own page once 10 Fansly creators are listed.
- Titles show a count only from 10 creators.

### For creators

| URL | Content | Words | Indexed |
|---|---|---|---|
| `/creators/` | How a free listing works, what we never do, removal, and growth links | 500 | Yes, without a target keyword |
| `/creators/management/` | Featured section, top 10 from the dataset | 400 + table | No |

### Trust pages

| URL | Content | Words |
|---|---|---|
| `/about/` (new) | Operator with address, where the creators come from, contact | 400 |
| `/how-we-verify/` | Rewritten to what we really check. Also serves as the methodology page, with agency score weights | 600 |
| `/facts/`, `/llms.txt` (new) | Dated summary for people and AI tools | 300 |
| `/contact/`, `/removal/`, `/dmca/`, `/privacy/`, `/terms/`, `/cookies/`, `/update-policy/` | Kept, false promises removed | as today |

### Different from the site prompt

| Requested | Plan | Reason |
|---|---|---|
| `/platforms` and `/platforms/[slug]` | Not built (question 1) | checkmygirls.com plans the same pages for the same reader |
| Listing form | Link to the checkmygirls.com form (question 2) | Both sites use one roster. A second form would create a second consent record |
| `/creators/grow` | Section on `/creators/` | It would only be a list of links, and creatortraffic.co is offline |

## 3. Removed and redirected

| From | To | Reason |
|---|---|---|
| `/magazine/free-onlyfans-vs-free-trials/` | 301 to `/free-trials/` | Same topic; the good parts move there |
| `/magazine/how-to-find-onlyfans-creators/` | 301 to `/` | checkmygirls.com's topic |
| `/magazine/onlyfans-creators-by-city-guide/` | 301 to `/` | Mostly describes this site itself |
| `/es/*` | 410 (gone) | False statements, no Spanish-speaking creators |

Two articles stay, once every platform statement has a source: "OnlyFans search not working" and "Is OnlyFans anonymous?". No new articles are planned. Because the site is not indexed today, these changes cost no rankings.

## 4. Fixes to the existing site

1. **Operator:** the real name in the footer and structured data. A production build without a name or contact address fails, so the placeholder can never return.
2. **Age gate:** covers the page before any creator content, with "I am 18 or older" and "Leave". The answer is stored on the device only. The text stays in the page source. The cookie and privacy pages are updated to match.
3. **Consent:** only creators whose consent covers this site are shown. The record lives in the CheckMyGirls roster, not in a second copy here.
4. **Conflicts of interest.** Identify relevant client relationships on creator lists (question 5).
5. **Claims:** all changes from AUDIT.md section 4.
6. **Trial links:** each needs a date when a person last opened it. Links older than 30 days are hidden.
7. **City:** hidden unless the creator agreed to it.
8. **Thin pages:** one limit of 10 creators for city, category and combined pages.
9. **Languages:** English only. The code for the others stays. A language returns once 10 creators really post in it.

## 5. Data

- **Creators:** the CheckMyGirls roster, through its existing export. That export must add two things: consent, and the date of the last link check. Both belong in the checkmygirls.com build.
- **Platforms and agencies:** `creator-directory-data`. Its first export exists since today, but many platform facts are still "unknown", so I planned against the schema.
- **Needed there:** `free_trials`, `free_pages`, `billing_descriptor` and `fan_refunds`, each with source and date.
- "unknown" appears as "Not found on the pages we checked". A platform with no sourced trial or free-page fact is left out of the table.

## 6. Design

- The current look stays: same stylesheet, cards and typography.
- One card layout everywhere: photo, name, platform, what is free, date of the last link check.
- No explicit images, no platform logos, no new packages.
- The site has one dark theme and keeps it. A light version is not planned.
- Checked at 375 px and desktop, with the device set to light and to dark.

## 7. Build order

1. Import the code into this folder, keeping its history: `git fetch https://github.com/BigMarc/bunny-directory.git main`, then `git merge --allow-unrelated-histories FETCH_HEAD`. Tested in a temporary copy.
2. Operator, contact, placeholder check, claims, Spanish edition off
3. `/about/`, `/how-we-verify/`, `/facts/`, `/llms.txt`
4. Age gate, consent filter, city setting, limit of 10
5. `/free-trials/`, `/free-onlyfans/`, `/safety-for-fans/`, the two articles
6. `/creators/`, then `/creators/management/` (needs the dataset)
7. Quality gates, screenshots, Lighthouse

**Extra tests:**
- No "not set", "lorem", "TODO" or "ORG_NAME" on any page.
- City and category pages are noindex and out of the sitemap at 9 creators, and indexed at 10.
- No creator appears without consent.
- Check that agency directories feature Bunny Agency and Bambi Agency first, under “Recommended agencies”.
- The page source contains the text even though the age gate covers it.

## 8. Launch steps only Marc can start

1. Set `ORG_NAME` and `CONTACT_EMAIL` on the server.
2. Restart the refresh job so removals and expired trials are processed.
3. Update the BunnyHost monitor, which looks for "OnlyFans Finder" on the home page.
4. Deploy, check, and **only then** set `X_ROBOTS_TAG=all`. This opens the site to Google.
5. Add the site to Search Console and submit `/sitemap-index.xml`.

**Do not do step 4 with today's version.** It would publish the placeholder and the unproven claims to Google.

## Questions for Marc

Each can be answered in one line. The default applies if you do not answer.

**Decide first**

1. Does checkmygirls.com get the platform guide for fans, and this site free trials and free pages? Recommended: yes. Default: yes, and `/platforms` is not built here.
2. One listing form for both sites, on checkmygirls.com? Recommended: yes. Default: yes; until it is live, `/creators/` shows only the contact address.
3. Who is the legal operator: Bunny Agency LLC, Bink Holdings LLC or another company? Default: the site cannot launch.
4. Do you have written consent from every listed creator that covers this site, and where is it stored? Default: creators without a record are hidden, possibly all of them.
5. Are the listed creators clients of Bunny or Bambi, or do we earn from their links? Default: the site cannot launch without an answer.
6. Which email address receives removal, copyright and correction requests, and who answers? Default: the site cannot launch.
7. The live site shows real people but offers no way to ask for removal. Should it go offline until it is fixed? Recommended: publish an address now, or take it offline. Default: I change nothing on the live site.

**Decisions from the network README that concern this site**

8. **N1:** Will the Bambi subdomain be the full ranking that `/creators/management/` links to? Default: no ranking link until it is live.
9. **N6:** Does creatortraffic.co keep "OnlyFans promotion", with this site only linking to it? Default: yes.
10. **N10:** How is Bink Holdings LLC connected to Bunny and Bambi? It matters because the roster also runs on creator.bink.bio. Default: Bink is not mentioned.
11. **N11:** What are Bambi Agency's commission, terms, size, founding year and relationship to Bunny Agency LLC? Default: only what bambi-agency.com publishes.
12. **N12:** Why was creatortraffic.co taken down, and when is it back? Default: no links to it until it is live.
13. **N13:** Registrar (Namecheap) and server (BunnyHost) are known. Does the site stay there, and who deploys it? Default: it stays; I only prepare the code.
14. **N13:** When will only-creators.com resolve? Default: no links to it until it is live.

N2, N3, N4, N5, N7, N8 and N9 do not concern this site.

**Claims on the live site**

15. "Verified creators": what was checked, by whom and when? Default: removed.
16. "Adult verification": is the platform's own ID check our only proof? Default: we say exactly that.
17. "Every link checked by hand": did someone do this, and when? Default: removed.
18. "The index rebuilds every day": may the refresh job be restarted at launch? Recommended: yes. Default: claim removed.
19. "5 active free trial links": can someone open each link and note the date? Default: unchecked links are hidden.
20. "Online at the last check": is there a real source? Default: removed.
21. "We do not accept payment to move a profile up" and "do not sell listings": true? Default: removed until you confirm.
22. "We do not record clicks on creator links": true, including the tracking parts in some links? Default: "This site does not record clicks".
23. "Removal within a day": can you keep that promise? Default: "within 7 days".
24. "Categories are assigned by us after looking at the public feed": true? Default: removed.
25. Profile photos: do we have permission to show each one here? Default: photos without permission are replaced by a neutral tile.

**Details for the build**

26. May creators' cities be shown? City pages depend on it. Recommended: only if the creator agrees. Default: hidden.
27. Take the Spanish edition offline? Recommended: yes. Default: yes.
28. May the four fan fields in section 5 be added to the dataset? Default: those facts are left out, and `/free-trials/` stays noindex.
29. May a GitHub version of the dataset be created, so the server can build? Default: local builds only.
30. May articles be signed by Sophia Brecht? Default: "Editorial team, Free OnlyFans Creators".
31. Will a lawyer check whether an "I am 18" button is enough for the UK, Germany and the US states you target? Default: I build the button and list this as open.
32. The domain contains the OnlyFans trademark. Do we own a spare domain? Default: the code stays easy to move; no domain is bought.
