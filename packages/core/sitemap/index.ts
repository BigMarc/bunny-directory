// Split sitemap index (docs/03 §Sitemaps). lastmod is passed in per URL — derived from the
// content-hash manifest by resolveLastmod — never from Date.now().

export type SitemapEntry = { loc: string; lastmod: string; indexable: boolean };
export type SitemapFile = { path: string; xml: string };

const XML_HEAD = '<?xml version="1.0" encoding="UTF-8"?>\n';
const NS = 'http://www.sitemaps.org/schemas/sitemap/0.9';
const esc = (s: string): string => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

export function buildSitemapFiles(opts: { siteUrl: string; groups: Record<string, SitemapEntry[]>; cap?: number }): SitemapFile[] {
  const cap = opts.cap ?? 5000;
  const base = opts.siteUrl.replace(/\/+$/, '');
  const children: { path: string; lastmod: string }[] = [];
  const files: SitemapFile[] = [];
  for (const [group, entries] of Object.entries(opts.groups)) {
    const urls = entries.filter((e) => e.indexable);
    for (let i = 0; i * cap < urls.length; i++) {
      const chunk = urls.slice(i * cap, (i + 1) * cap);
      const path = `sitemap-${group}-${i + 1}.xml`;
      const body = chunk.map((e) => `<url><loc>${esc(e.loc)}</loc><lastmod>${e.lastmod}</lastmod></url>`).join('\n');
      files.push({ path, xml: `${XML_HEAD}<urlset xmlns="${NS}">\n${body}\n</urlset>\n` });
      children.push({ path, lastmod: chunk.map((e) => e.lastmod).sort().at(-1)! });
    }
  }
  const index = children.map((c) => `<sitemap><loc>${base}/${c.path}</loc><lastmod>${c.lastmod}</lastmod></sitemap>`).join('\n');
  files.push({ path: 'sitemap-index.xml', xml: `${XML_HEAD}<sitemapindex xmlns="${NS}">\n${index}\n</sitemapindex>\n` });
  return files;
}

export type Manifest = Record<string, { hash: string; lastmod: string }>;

/** Unchanged content keeps its previous lastmod; new or changed content gets `today` (injected, not read from the clock here). */
export function resolveLastmod(prev: Manifest, url: string, hash: string, today: string): string {
  const p = prev[url];
  return p && p.hash === hash ? p.lastmod : today;
}

/** robots.txt lives at the host root only, so the root locale lists every locale's sitemap index. */
export function buildRobotsTxt(opts: { sitemapIndexUrls: string[]; userAgents?: string[] }): string {
  // One group: every named agent (e.g. SeznamBot for CS, prompts/15) shares the same Allow/Disallow lines as `*`.
  const agents = (opts.userAgents ?? ['*']).map((ua) => `User-agent: ${ua}`).join('\n');
  return `${agents}\nAllow: /\nDisallow: /*?*\nDisallow: /api/\n\n${opts.sitemapIndexUrls.map((u) => `Sitemap: ${u}`).join('\n')}\n`;
}
