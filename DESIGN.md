# Design 2027: admission tickets

Branch `design/2027`. Visual redesign only: no address, title, description, canonical, robots rule, sitemap entry or
structured data changed. Pictures: `design-previews/<this domain>/before` and `after`, 27 pages at 1280 and 375 px, light and dark.
`after` also holds the age gate and four pages in German (`de-*`), the longest-worded language here. No language here runs right to left.

## 1. Review: what was weak before

| Page type | What was weak | Why it hurt |
|---|---|---|
| Every page | Name as plain text, no logo, no current page in the menu; the menu wrapped to 2–3 lines on phones | Nothing to recognise, no sense of place |
| Every page | One 68-character column on the left, 40% of the desktop empty, no drawing or diagram; h1 at most 36 px, h2 20 px | Every page looked like the same unstyled document |
| Every page | Footer was one run of 16 links; light mode was ignored | Hard to scan |
| Age notice | Two lines and two buttons on black, no name | Looked like an error, not like this site |
| Home | Three thin boxes; trial and paid shared one pink | The site's main distinction was invisible |
| Creator cards | Text down to 11.5 px, the check date broke over three lines, the paid mark was nearly invisible | Cards could not be compared at a glance |
| Lists | City and category links sat below up to 48 cards; the ranking showed no rank | The filters were never found |
| Creator profile | Photo, a full-width button, a loose table and seven equal paragraphs | No first answer |
| Agency page | Seven columns squeezed into 68 characters; scores only as numbers | Unreadable table, no comparison |
| Free page, How we verify, refund guide | Prices, weights and loss shares only as plain tables | The point of the numbers was not visible |
| Articles | No table of contents | Long pages without orientation |
| Magazine, 404, legal | Underlined lists and bare text | Looked unfinished |
| Software | Grey table from the shared package, long cards on phones | Belonged to another site |
| Agency comparison board | Own cream look | Another job owns it; see section 4 |

## 2. The system

**Idea.** Free page, free trial and paid page are three kinds of admission. The site is drawn as tickets: stubs, tear lines
and punched holes. Each kind has one colour and one icon everywhere: free is mint with a tick, trial is amber with a
clock, paid is pink with a card.

**Logo.** A tilted mint ticket with an F cut out, beside the existing name (`components/Mark.astro`). The favicon is inline in
`seo/head.astro`. The share image is `locales/en/public/social.png`.

**Colours** (`packages/core/styles/site.css`, `:root`; `light-dark()` follows the device, older browsers get dark):

| Variable | Light | Dark |
|---|---|---|
| `--bg` / `--panel` / `--panel-2` | #eee9f3 / #ffffff / #e2dae9 | #15101a / #221a2a / #2f2539 |
| `--fg` / `--fg-2` | #1d1524 / #574b62 | #f7f2ea / #beb3c8 |
| `--line` / `--control` | #cbbfd5 / #7d6f8a | #45384f / #8d7f9a |
| `--accent` | #0a6638 | #8ff0b5 |
| `--amber-text` / `--pink-text` | #7a4a00 / #a9134a | #ffc857 / #ff9dbb |
| tickets `--mint` / `--amber` / `--pink` | #8ff0b5 / #ffc857 / #ff9dbb | the same |

Header, page header and footer stay dark in both modes, so the site keeps its dark look.

**Type.** Sofia Sans Extra Condensed 800 for headings, names and figures; Sofia Sans 400–750 for text. Both are under the
SIL Open Font License (`styles/fonts/OFL.txt`), self-hosted and cut to Latin and Latin Extended. The two Latin files are
preloaded and the fallbacks are size-adjusted, so nothing jumps. Body 17 px, small text 15 px, lines at most 75 characters.
Cyrillic, Greek or other scripts need one more file per family and one more `@font-face` each; until then they use the system font.

**Parts.**

| Part | File | Rule |
|---|---|---|
| Page header | `Stage.astro`, `Art.astro`, `images/art.ts` | The drawing is chosen by address. Add a line in `art.ts` for a new page |
| Long text | `Prose.astro` | Every h2 with what follows is one ticket: heading on the stub, text beside it (below it under 72rem). The stub heading stays in view in long sections. The contents list appears from three h2 on: open beside the text on desktop, folded on phones |
| Opening paragraph | `Article.astro`, `MagazineIndex.astro` | The first paragraph of a text page stands in the page header |
| Numbered steps | `.prose > section ol` | Numbers are small tickets |
| Short lists | `.grid` in `site.css` | Up to four cards are larger; a single card lies on its side |
| Creator card | `CreatorCard.astro` | A stub per kind of access; on the ranking a rank flag |
| Access filter | `CreatorGrid.astro` | CSS only, no script. Shown only where the page holds the complete list |
| Bars | `style="--v:0…100"` on a table cell | Draws the number already in that cell |
| Phone menu | `layouts/Base.astro` | Native popover. Without support the links stay visible |
| Age gate | `AgeNotice.astro`, `styles/gate.css` | Fills the screen, works without JavaScript; the page stays in the HTML |

Style by component, never by page language. The German, Hungarian and English builds were checked at 320 to 1280 px (300 views): no overflow,
no cut-off label. Words of 15 letters and more may be hyphenated on a stub.

**Do not add.** A ring with a lock or any other platform mark, photos from outside, scroll animations, a second accent colour.

## 3. What changed in the HTML besides layout

- Added: contents links with ids on the sections (a heading that had an id gives it to its section; every old `#` link still works), the site name in gate and footer, filter labels (the wording of the card links).
- Added: `og:image` on pages that had none, because a share image was ordered. Preview builds still carry none.
- Production build: no sentence, link or link text is gone on any page. Heading "Recommended agencies", Bunny first, Bambi second
  and the order of all lists are the same.
- Builds without operator or contact details used to print "Operator not named yet" and similar. Those lines are now left out.
  A public build still refuses to start without these details.

## 4. Values for the agency comparison board

`agency-board.css`, `agency-board.js` and the board page were not touched, except that the build gives the board's age gate the new look.
To match this design, set:

```css
--ink:#1d1524; --accent:#0a6638; --a:#8ff0b5; --b:#ffc857; --c:#ff9dbb; --line:#cbbfd5; --soft:#4a3f55;
```

`--soft` is darker than the site's own `--fg-2`, because the board prints it on the pink card, where #574b62 reaches only 4.2:1.
With #4a3f55 it is 5.1:1. `--accent` on `--a` is 5.2:1, and `--ink` is at least 9:1 on all three.

Until then the board keeps text of 12.8 to 13.8 px and lines of up to 103 characters. Both sit in files this round must not touch.

## 5. Sign-off review

Second look at every page beside its old picture, as an art director who did not build it.

| Page type | Verdict on the first version | What changed |
|---|---|---|
| Free page, trials, articles, legal, safety, contact, for creators | Tidier, but still a document: same sections, right third empty, only a title in the header | Redone: one ticket per section, opening paragraph in the header, step tickets; the email address is large on Contact and Remove a listing |
| Magazine | Title only in the header, fifth card alone in its row | Opening text in the header; with an odd number of guides the first is a full-width story |
| Agency page | Good table under a half-empty introduction | Introduction in three columns, table in a ticket; on desktop the contents list stands beside the opening paragraph |
| Software | Plain table on the background | Table on its own panel with a header row, the two notes side by side, shorter lines |
| Profile | Blank space under the details, a squeezed heading | Details on a panel that stays in view; heading on one line |
| City with one creator | One small card in an empty row | One wide card |
| Cards and lists | The paid mark was pale, unlike the home page | Full pink everywhere, 9:1 with its text |
| Home, 404 | Strong | Equal box heights on Home, and its short texts fill the row in two columns on desktop; the way back stands in the header of the 404 |
| Age gate | Strong | Nothing |

## 6. Checks

- 349 tests, lint and type check pass. `check-site.mjs` finds no problems.
- axe (WCAG 2.2 A and AA) on 21 pages, light and dark, 375 and 1280 px: no violations.
- Build passes for English, and for German and Hungarian with example data.
- Text and link comparison of every page before and after (production build): nothing lost in sentences, links, link texts, titles, descriptions or
  structured data. The only addition is the share image. The preview build lost only the old placeholder lines.
- Agency order: "Recommended agencies" first, Bunny first, Bambi second, the ten scores in the same order.
- Lighthouse mobile, before and after (performance / accessibility / best practices / SEO):

| Page | Before | After | LCP before | LCP after |
|---|---|---|---|---|
| Home | 100/100/100/100 | 100/100/100/100 | 0.8 s | 1.2 s |
| Article (refund guide) | 100/100/100/100 | 100/100/100/100 | 0.8 s | 1.2 s |
| List (free pages) | 100/100/100/63 | 100/100/100/63 | 0.8 s | 1.2 s |
| Agencies compared | 100/100/100/63 | 100/100/100/63 | 0.8 s | 1.2 s |
| Software | 100/100/100/63 | 100/100/100/63 | 0.9 s | 1.2 s |
| Profile (example data) | 100/100/96/63 | 100/100/96/63 | 0.9 s | 1.3 s |

  SEO 63 is the noindex these pages carry on purpose. Best practices 96 is an error in the browser console on the example profile. LCP rose because of
  the two fonts. CLS and blocking time are 0 on every page.
- CSS 12.3 of 14 KB. After a fixture build, `FIXTURES=1 npm run verify` reports four older violations: gate 15 on the board, and gate 22 on `.git`, `GO-LIVE.md` and the board.
- Older and not part of this round: `check-site.mjs crawl` stops at the "Is this email real" guide, because the description in its structured data is
  longer than its meta description. Everything else in the crawl passes.

## 7. What is still weak

- The agency comparison board has its own cream look, small text and long lines (section 4).
- The site lists no creators yet, so Free pages, Best and New are mostly text there. Cards, profiles, city and category pages were designed with example data.
  Look at them again when real photos arrive.
- The largest element appears about 0.4 s later than before, because of the fonts. It is still well under the 1.8 s limit.
- Hungarian and German were checked with example data. Languages in other scripts need more font files (section 2).
- The four older `verify` violations and the crawl stop named in section 6 remain.

## 8. How to ship

**A merge alone changes nothing on the live site.** The repository's workflow starts only by hand, and the live app runs an image that is built by hand
(`LANDING.md`, "Deploy path is open"; `GO-LIVE.md`, "Published").

1. Look at the preview pictures, or run `FIXTURES=1 node scripts/build-site.mjs` and open `dist/`.
2. Merge the pull request from `design/2027` into `network/2027` with a merge commit, no squash. It also brings `network/2027` level with the guides that are
   already on `main`.
3. Open a pull request from `network/2027` into `main` and merge it with a merge commit, as in the earlier publishing round.
4. Build the image from that commit of `main` and deploy it the way the current one was: same build variables, `FIXTURES=` empty, then set the new image tag on
   the web app. `bunny up` and `bunny deploy` cannot reach this app until it has a BunnyHost binding.
5. Open the home page, one guide and the agency page on a phone.

To go back, set the previous image tag again and revert the merge commit.
