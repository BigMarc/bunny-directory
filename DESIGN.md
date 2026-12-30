# Design 2027: admission tickets

Branch `design/2027`. Visual redesign only: no address, title, description, canonical, robots rule, sitemap entry or
structured data changed. Pictures: `design-previews/<this domain>/before` and `after`, 27 pages at 1280 and 375 px, light and dark.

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
preloaded and the fallbacks are size-adjusted, so nothing jumps. Body 17 px, small text 15 px, lines at most about 75 characters.
Cyrillic, Greek or other scripts need one more file per family and one more `@font-face` each; until then they use the system font.

**Parts.**

| Part | File | Rule |
|---|---|---|
| Page header | `Stage.astro`, `Art.astro`, `images/art.ts` | The drawing is chosen by address. Add a line in `art.ts` for a new page |
| Long text | `Prose.astro` | The contents list appears from three h2 on: open beside the text on desktop, folded on phones |
| Creator card | `CreatorCard.astro` | A stub per kind of access; on the ranking a rank flag |
| Access filter | `CreatorGrid.astro` | CSS only, no script. Shown only where the page holds the complete list |
| Bars | `style="--v:0…100"` on a table cell | Draws the number already in that cell |
| Phone menu | `layouts/Base.astro` | Native popover. Without support the links stay visible |
| Age gate | `AgeNotice.astro`, `styles/gate.css` | Fills the screen, works without JavaScript; the page stays in the HTML |

Style by component, never by page language. The German build was checked at 320, 375 and 1280 px without overflow.

**Do not add.** A ring with a lock or any other platform mark, photos from outside, scroll animations, a second accent colour.

## 3. What changed in the HTML besides layout

- Added: contents links with ids on headings, the site name in gate and footer, filter labels (the wording of the card links).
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

## 5. Checks

- 349 tests, lint and type check pass. `check-site.mjs` finds no problems.
- axe (WCAG 2.2 A and AA) on 21 pages, light and dark, 375 and 1280 px: no violations.
- Lighthouse mobile on 5 live page types: 100 for performance, accessibility and best practices, LCP 1.2 s (0.8 s before, the fonts), CLS 0.
  SEO is 100, or 63 on pages that are noindex on purpose.
- CSS 11.5 of 14 KB. After a fixture build, `FIXTURES=1 npm run verify` reports four older violations: gate 15 on the board, and gate 22 on `.git`, `GO-LIVE.md` and the board.
- Older and not part of this round: `check-site.mjs crawl` stops at the "Is this email real" guide, because the description in its structured data is
  longer than its meta description. Everything else in the crawl passes.

## 6. How to merge

1. Look at the `after` pictures, or run `FIXTURES=1 node scripts/build-site.mjs` and open `dist/`.
2. Merge the pull request from `design/2027` into the default branch. That deploys to the live site by itself.
3. Open the home page, one guide and the agency page on a phone. To go back, revert the merge commit.

If `network/2027` is still in use, merge the default branch into it afterwards.
