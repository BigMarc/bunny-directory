import { describe, expect, it } from 'vitest';
import { buildRobotsTxt, buildSitemapFiles, resolveLastmod } from './index.ts';

const e = (loc: string, lastmod = '2026-08-01', indexable = true) => ({ loc, lastmod, indexable });

describe('buildSitemapFiles', () => {
  it('dates the URLs but never uses a page date for its containing sitemap file', () => {
    const files = buildSitemapFiles({
      siteUrl: 'https://x.test/de',
      groups: { creators: [e('https://x.test/de/models/a/', '2026-08-02'), e('https://x.test/de/models/b/', '2026-07-01')], cities: [e('https://x.test/de/stadt/berlin/')] },
    });
    expect(files.map((f) => f.path)).toEqual(['sitemap-creators-1.xml', 'sitemap-cities-1.xml', 'sitemap-index.xml']);
    expect(files[0]!.xml).toBe(
      '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
        '<url><loc>https://x.test/de/models/a/</loc><lastmod>2026-08-02</lastmod></url>\n' +
        '<url><loc>https://x.test/de/models/b/</loc><lastmod>2026-07-01</lastmod></url>\n</urlset>\n',
    );
    expect(files[2]!.xml).toBe(
      '<?xml version="1.0" encoding="UTF-8"?>\n<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
        '<sitemap><loc>https://x.test/de/sitemap-creators-1.xml</loc></sitemap>\n' +
        '<sitemap><loc>https://x.test/de/sitemap-cities-1.xml</loc></sitemap>\n</sitemapindex>\n',
    );
  });

  it('drops non-indexable URLs and empty groups entirely', () => {
    const files = buildSitemapFiles({ siteUrl: 'https://x.test/', groups: { creators: [e('https://x.test/creators/a/', '2026-01-01', false)], cities: [] } });
    expect(files.map((f) => f.path)).toEqual(['sitemap-index.xml']);
    expect(files[0]!.xml).not.toContain('<sitemap>');
  });

  it('splits a group at the cap', () => {
    const many = Array.from({ length: 7 }, (_, i) => e(`https://x.test/creators/c${i}/`));
    const files = buildSitemapFiles({ siteUrl: 'https://x.test', groups: { creators: many }, cap: 3 });
    expect(files.map((f) => f.path)).toEqual(['sitemap-creators-1.xml', 'sitemap-creators-2.xml', 'sitemap-creators-3.xml', 'sitemap-index.xml']);
    expect(files[2]!.xml.match(/<url>/g)).toHaveLength(1);
  });

  it('escapes XML special characters in locs', () => {
    const files = buildSitemapFiles({ siteUrl: 'https://x.test', groups: { s: [e('https://x.test/a?b=1&c=<2>')] } });
    expect(files[0]!.xml).toContain('<loc>https://x.test/a?b=1&amp;c=&lt;2&gt;</loc>');
  });
});

describe('resolveLastmod', () => {
  it('uses today only for a change since a previous observation', () => {
    const prev = { 'https://x.test/a/': { hash: 'h1', lastmod: '2026-05-01' } };
    expect(resolveLastmod(prev, 'https://x.test/a/', 'h1', '2026-08-10')).toBe('2026-05-01');
    expect(resolveLastmod(prev, 'https://x.test/a/', 'h2', '2026-08-10')).toBe('2026-08-10');
    expect(resolveLastmod(prev, 'https://x.test/new/', 'h1', '2026-08-10')).toBeUndefined();
    expect(resolveLastmod(prev, 'https://x.test/a/', 'h2', 'invalid')).toBeUndefined();
  });

  it('rejects invalid and future dates in both the manifest and the article', () => {
    const url = 'https://x.test/article/';
    for (const lastmod of ['unknown', '2026-2-1', '2026-02-29', '2026-13-01', '2026-12-31']) {
      const prev = { [url]: { hash: 'same', lastmod } };
      expect(resolveLastmod(prev, url, 'same', '2026-12-30', lastmod)).toBeUndefined();
      expect(resolveLastmod(prev, url, 'same', '2026-12-30', '2026-12-29')).toBe('2026-12-29');
    }
  });
});

describe('buildRobotsTxt', () => {
  it('allows everything except query strings and /api/, and lists every sitemap index', () => {
    expect(buildRobotsTxt({ sitemapIndexUrls: ['https://x.test/sitemap-index.xml', 'https://x.test/de/sitemap-index.xml'] })).toBe(
      'User-agent: *\nAllow: /\nDisallow: /*?*\nDisallow: /api/\n\nSitemap: https://x.test/sitemap-index.xml\nSitemap: https://x.test/de/sitemap-index.xml\n',
    );
  });
  it('lists every named user agent in the one group, so SeznamBot gets the same rules as *', () => {
    expect(buildRobotsTxt({ sitemapIndexUrls: ['https://x.test/cs/sitemap-index.xml'], userAgents: ['*', 'SeznamBot'] })).toBe(
      'User-agent: *\nUser-agent: SeznamBot\nAllow: /\nDisallow: /*?*\nDisallow: /api/\n\nSitemap: https://x.test/cs/sitemap-index.xml\n',
    );
  });
});
