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
  const [text, display] = [...home.matchAll(/<link rel="preload" as="font"[^>]*href="([^"]+)"/g)].map((m) => m[1]);
  const face = (family, weight, url) => `@font-face{font-family:${family};font-weight:${weight};font-display:swap;src:url(${url}) format("woff2")}`;
  const gate = await readFile(new URL(import.meta.resolve('@directory/core/styles/gate.css')), 'utf8');
  const style = `<style>${face('Text', '400 750', text)}${face('Display', 800, display)}${gate}</style>`;
  const result = comparison
    .replace(/<meta name="robots"[^>]*>/, '<meta name="robots" content="noindex,nofollow">')
    // Keep the canonical, social image and structured data on the same origin.
    .replaceAll(new URL(source).origin + '/', new URL(root).origin + '/')
    .replace('</head>', () => ratings.join('') + style + '</head>')
    .replace('</body>', () => notice + '</body>');
  await writeFile(file, result);
}
