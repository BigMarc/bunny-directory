import { readFile, writeFile } from 'node:fs/promises';

// The standalone comparison bypasses Base.astro. Reuse this build's AgeNotice,
// including its no-script form, storage lifetime and cancellation handling.
export async function protectComparison({ dir }) {
  const file = new URL('agency-comparison/index.html', dir);
  const [home, comparison] = await Promise.all([
    readFile(new URL('index.html', dir), 'utf8'),
    readFile(file, 'utf8'),
  ]);
  const notice = home.match(/<dialog class="age"[^>]*>[^]*?<\/dialog>\s*<script>[^]*?<\/script>/)?.[0];
  const ratings = home.match(/<meta name="rating"[^>]*>/g);
  const root = home.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
  if (!notice || ratings?.length !== 2 || !root || !comparison.includes('</body>') || comparison.includes('id="age"')) {
    throw new Error('Review the comparison page and its age notice before building');
  }
  const source = comparison.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
  if (!source) throw new Error('Missing comparison canonical');
  // The comparison script uses the first dialog for its table. Keep the two
  // dialogs separate and hide the rest of the page even with JS disabled.
  const style = `<style>
    body:has(#age[open]) > :not(#age) { visibility: hidden }
    #age { position: fixed; inset: 0; z-index: 20; width: 100%; height: 100%;
      max-height: none; margin: 0; border-radius: 0; padding: 1.25rem }
    #age[open] { display: grid; place-items: center }
    #age form { max-width: 26rem; display: flex; flex-wrap: wrap; align-items: center; gap: 1rem }
    #age p { flex-basis: 100%; font-size: 1.125rem }
    #age a { padding: .75rem }
  </style>`;
  const result = comparison
    .replace(/<meta name="robots"[^>]*>/, '<meta name="robots" content="noindex,nofollow">')
    // Keep the canonical, social image and structured data on the same origin.
    .replaceAll(new URL(source).origin + '/', new URL(root).origin + '/')
    .replace('</head>', () => ratings.join('') + style + '</head>')
    .replace('</body>', () => notice + '</body>');
  await writeFile(file, result);
}
