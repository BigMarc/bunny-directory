# Report 1.23: plan for freeonlyfanscreator.com (2026-12-29)

The audit and plan are done. No site code was changed; nothing was pushed or deployed.

## Main findings

- **The missing repository is found:** `BigMarc/bunny-directory`. It matches the live version, its 308 tests pass, and a test import into this folder worked. `network/MANIFEST.md` still says "not confirmed"; I did not edit it.
- **The whole site is blocked from Google** by a server setting. Leave it that way until the fixes are live.
- **The site is a frozen copy from 2026-09-11.** The refresh job is stopped, although the site promises daily updates.
- **Creators have no way to ask for removal,** because no contact address is published.
- **"Verified" and "checked by hand" are not backed by the code,** and no consent record exists.
- **The Spanish edition is wrong:** it presents creators from US cities as posting in Spanish.

## What I propose

- This site covers free trials, free pages and safety for fans.
- checkmygirls.com takes the platform guide and the listing form, as its own plan suggests. This differs from the site prompt.
- Three of five articles and the Spanish edition go.

## Open

- 32 questions at the end of PLAN.md. Without answers to 3 to 6 (operator, consent, client relationship, contact address), the site cannot launch.
- Question 7 is urgent: publish a contact address now, or take the site offline.
- The dataset now has its first export, but many platform facts are unknown and four fields this site needs are missing. I planned against its schema.
- Not checked: whether the trial links still work, Lighthouse, Search Console, search volumes and the photos.

To start the build, create `MARC-OK.md` with `APPROVED` as its first line and your answers below it.
