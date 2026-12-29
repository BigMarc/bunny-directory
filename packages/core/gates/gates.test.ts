import { describe, expect, it } from 'vitest';
import { sha256 } from '@directory/data/hash.ts';
import type { Creator } from '@directory/data/types.ts';
import type { PageRecord } from './extract.ts';
import { BUDGETS, buildOriginMismatch, parseHreflangPartners, type GateContext, clickDepths, findHardcodedDomain, gate1, gate10, gate11, gate12, gate13, gate14, gate15, gate16, gate17, gate18, gate19, gate2, gate20, gate21, gate23, gate3, gate4, gate5, gate6, gate7, gate8, gate9, internalLinks, runGates } from './gates.ts';

const page = (over: Partial<PageRecord>): PageRecord => ({
  path: 'p/index.html', url: 'https://x.test/p/', title: 'Title', description: 'd'.repeat(130), canonical: 'https://x.test/p/',
  robots: 'index,follow', indexable: true, alternates: [], jsonld: [], images: [], bodyText: 'word '.repeat(160), wordCount: 160,
  links: [], handles: [], htmlGzipBytes: 1000, isCreatorPage: false, template: null, count: null, pageNumber: null, parents: [], ...over,
});
const creator = (over: Partial<Creator>): Creator => ({
  id: 'c', slug: 'anna-anna', name: 'Anna', handle: 'anna', platform: 'onlyfans', verified_adult: true, verification_source: 'agency-roster',
  suppressed: false, consent: '2026-01-01', languages: [], tags: [], links: {}, images: [], first_seen: '2026-01-01', last_verified: '2026-08-01', locales: ['en'], completeness: 0, ...over,
});
const ctx = (over: Partial<GateContext>): GateContext => ({
  locale: 'en', siteName: 'Free OnlyFans Creators', pages: [], snapshot: [], suppression: new Set(),
  assets: { cssGzipBytes: 0, jsGzipBytes: 0 }, siteUrl: 'https://x.test', served: new Set(), sitemapUrls: [], requiredPages: [], forbidden: [], ...over,
});

describe('gate 1 — banned patterns', () => {
  it('checks page title, description, path and body, and snapshot fields', () => {
    const c = ctx({
      pages: [page({ title: 'A teen model' }), page({ path: 'category/schoolgirl/index.html' }), page({ bodyText: 'just turned', description: 'x' })],
      snapshot: [creator({ tags: ['blonde', 'jailbait'] }), creator({ id: 'ok' })],
    });
    expect(gate1(c).map((v) => v.message)).toEqual([
      'p/index.html title contains banned pattern "teen"',
      'category/schoolgirl/index.html path contains banned pattern "schoolgirl"',
      'p/index.html body contains banned pattern "just turned"',
      'creator c tags contains banned pattern "jailbait"',
    ]);
  });
  it('applies the locale list', () => {
    expect(gate1(ctx({ locale: 'de', pages: [page({ title: 'Schülerin' })] }))).toHaveLength(1);
    expect(gate1(ctx({ locale: 'en', pages: [page({ title: 'Schülerin' })] }))).toHaveLength(0);
  });
});

describe('gate 2 — adult verification', () => {
  it('flags unverified snapshot records and creator pages whose slug is not a verified creator', () => {
    const c = ctx({
      snapshot: [creator({ id: 'u', verification_source: '' }), creator({ id: 'v' })],
      pages: [page({ path: 'creators/anna-anna/index.html', isCreatorPage: true }), page({ path: 'creators/ghost-ghost/index.html', isCreatorPage: true }), page({})],
    });
    expect(gate2(c).map((v) => v.message)).toEqual(['creator u lacks verified_adult + verification_source', 'creators/ghost-ghost/index.html renders a creator page for a slug with no verified, consenting record']);
  });
  it('flags every trace of a creator who has not agreed to be listed', () => {
    const c = ctx({ snapshot: [creator({ consent: undefined }), creator({ id: 'b', slug: 'bea-bea', handle: 'bea' })], pages: [page({ path: 'creators/anna-anna/index.html', isCreatorPage: true, handles: ['anna', 'bea'] })] });
    expect(gate2(c).map((v) => v.message)).toEqual([
      'creators/anna-anna/index.html renders a creator page for a slug with no verified, consenting record',
      'creators/anna-anna/index.html shows @anna, who has not agreed to be listed',
    ]);
  });
});

describe('gate 3 — suppression', () => {
  it('flags suppressed handles in the snapshot and in rendered HTML', () => {
    const suppression = new Set([sha256('onlyfans:gone')]);
    const c = ctx({ suppression, snapshot: [creator({ id: 's', handle: 'gone' }), creator({})], pages: [page({ handles: ['anna', 'gone'] })] });
    expect(gate3(c).map((v) => v.message)).toEqual(['creator s is on the suppression list', 'p/index.html renders suppressed handle @gone']);
  });
});

describe('gates 4/5/6 — title and meta', () => {
  it('flags duplicate titles and descriptions among indexable pages only', () => {
    const c = ctx({ pages: [page({ path: 'a/index.html' }), page({ path: 'b/index.html' }), page({ path: 'c/index.html', indexable: false })] });
    expect(gate4(c).map((v) => v.message)).toEqual(['title "Title" shared by a/index.html, b/index.html']);
    expect(gate5(c).map((v) => v.message)).toEqual([`description shared by a/index.html, b/index.html`]);
  });
  it('flags missing or out-of-range descriptions on indexable pages', () => {
    const c = ctx({ pages: [page({ description: 'short' }), page({ path: 'n/index.html', description: null }), page({ path: 'l/index.html', description: 'x'.repeat(161) }), page({ path: 'q/index.html', indexable: false, description: 'x' })] });
    expect(gate6(c).map((v) => v.message)).toEqual(['p/index.html description is 5 chars (need 120–160)', 'n/index.html has no meta description', 'l/index.html description is 161 chars (need 120–160)']);
  });
  it('flags a missing title', () => {
    expect(gate4(ctx({ pages: [page({ title: null })] })).map((v) => v.message)).toEqual(['p/index.html has no <title>']);
  });
});

describe('gate 7 — canonical', () => {
  it('requires an absolute, self-referencing canonical on every page, noindex included', () => {
    const c = ctx({ pages: [page({}), page({ path: 'a/index.html', canonical: null }), page({ path: 'b/index.html', url: 'https://x.test/b/', canonical: '/b/' }), page({ path: 'c/index.html', url: 'https://x.test/c/', canonical: 'https://x.test/other/', indexable: false })] });
    expect(gate7(c).map((v) => v.message)).toEqual(['a/index.html has no canonical', 'b/index.html canonical "/b/" is not absolute', 'c/index.html canonical "https://x.test/other/" is not self-referencing (https://x.test/c/)']);
  });
});

describe('gate 8 — hreflang symmetry', () => {
  it('delegates to checkSymmetry across every page passed', () => {
    const a = page({ path: 'a/index.html', url: 'https://x.test/a/', alternates: [{ hreflang: 'en', href: 'https://x.test/a/' }, { hreflang: 'de', href: 'https://x.test/de/a/' }, { hreflang: 'x-default', href: 'https://x.test/a/' }] });
    expect(gate8([a]).map((v) => v.message)).toEqual(['https://x.test/a/ → hreflang de https://x.test/de/a/ does not exist']);
  });
});

describe('gate 9 — near-duplicate creator pages', () => {
  it('flags indexable creator pages above 80% 5-gram similarity', () => {
    const text = 'one two three four five six seven eight nine ten eleven twelve';
    const c = ctx({
      pages: [
        page({ path: 'a/index.html', isCreatorPage: true, bodyText: text }),
        page({ path: 'b/index.html', isCreatorPage: true, bodyText: text + ' thirteen' }),
        page({ path: 'c/index.html', isCreatorPage: true, bodyText: 'totally different words in this creator page body here' }),
        page({ path: 'd/index.html', isCreatorPage: true, bodyText: text, indexable: false }),
        page({ path: 'e/index.html', isCreatorPage: false, bodyText: text }),
      ],
    });
    expect(gate9(c).map((v) => v.message)).toEqual(['a/index.html and b/index.html are 88.9% similar (5-gram, max 80%)']);
  });
});

describe('gate 10 — word count', () => {
  it('flags indexable pages under 150 words', () => {
    const c = ctx({ pages: [page({ wordCount: 149 }), page({ path: 'ok/index.html', wordCount: 150 }), page({ path: 'n/index.html', wordCount: 3, indexable: false })] });
    expect(gate10(c).map((v) => v.message)).toEqual(['p/index.html has 149 words of body copy (need 150)']);
  });
});

describe('gate 15 — JSON-LD', () => {
  it('validates every node on every page', () => {
    const c = ctx({ pages: [page({ jsonld: [{ '@type': 'Organization', name: 'O', url: 'u' }, { '@type': 'WebSite', name: 'W' }] })] });
    expect(gate15(c).map((v) => v.message)).toEqual(['p/index.html JSON-LD: WebSite: missing url', 'p/index.html JSON-LD: WebSite: missing inLanguage']);
  });
});

describe('gate 16 — images', () => {
  it('flags missing dimensions, missing alt, and duplicate alt on different images', () => {
    const c = ctx({
      pages: [page({ images: [
        { src: '/a.webp', alt: 'A', width: '1', height: '1' },
        { src: '/b.webp', alt: 'A', width: '1', height: '1' },
        { src: '/a.webp', alt: 'A', width: '1', height: '1' },
        { src: '/c.webp', alt: null, width: '1', height: '1' },
        { src: '/d.webp', alt: 'D', width: null, height: '1' },
        { src: '/e.webp', alt: '', width: '1', height: '1' },
        { src: '/f.webp', alt: '', width: '1', height: '1' },
      ] })],
    });
    expect(gate16(c).map((v) => v.message)).toEqual(['p/index.html img /b.webp repeats alt text "A"', 'p/index.html img /c.webp has no alt attribute', 'p/index.html img /d.webp lacks width/height']);
  });
});

describe('gate 17 — budgets', () => {
  it('uses the CLAUDE.md budgets', () => {
    expect(BUDGETS).toEqual({ htmlGzip: 45 * 1024, cssGzip: 14 * 1024, jsGzip: 12 * 1024 });
    const c = ctx({ pages: [page({ htmlGzipBytes: 45 * 1024 + 1 }), page({ path: 'ok/index.html', htmlGzipBytes: 45 * 1024 })], assets: { cssGzipBytes: 14 * 1024 + 1, jsGzipBytes: 12 * 1024 + 1 } });
    expect(gate17(c).map((v) => v.message)).toEqual(['p/index.html is 46081 bytes gzipped (budget 46080)', 'CSS is 14337 bytes gzipped (budget 14336)', 'JS is 12289 bytes gzipped (budget 12288)']);
  });
});

describe('gate 21 — title token repeat', () => {
  it('flags any ≥4-char site-name token appearing twice in a title, case- and diacritic-insensitively', () => {
    const c = ctx({ siteName: 'Kostenlose OnlyFans Models', pages: [
      page({ path: 'a/index.html', title: 'Kostenlose OnlyFans Models — 340 Accounts (2026) | Kostenlose OnlyFans Models' }),
      page({ path: 'b/index.html', title: 'Anna (@anna) — OnlyFans aus Berlin | Kostenlose OnlyFans Models' }),
      page({ path: 'c/index.html', title: 'Anna (@anna) — Onlyfans Berlin, KOSTENLOSE Seite | Köstenlose Models' }),
      page({ path: 'd/index.html', title: 'OnlyFans Berlin — 12 Models aus Berlin (2026)' }),
      page({ path: 'n/index.html', title: 'OnlyFans OnlyFans', indexable: false }),
    ] });
    expect(gate21(c).map((v) => v.message)).toEqual([
      'a/index.html title repeats "kostenlose"',
      'a/index.html title repeats "onlyfans"',
      'a/index.html title repeats "models"',
      'b/index.html title repeats "onlyfans"',
      'c/index.html title repeats "kostenlose"',
    ]);
  });
  it('ignores short site-name tokens', () => {
    expect(gate21(ctx({ siteName: 'Top of the Top', pages: [page({ title: 'Top and top of the of' })] }))).toEqual([]);
  });
});

describe('gate 22 — hardcoded domain', () => {
  it('flags any file containing the forbidden label, case-insensitively', () => {
    expect(findHardcodedDomain([{ path: 'a.ts', content: 'const x = "https://RentedBrand.com/"' }, { path: 'b.ts', content: 'clean' }], 'rentedbrand')).toEqual([
      { gate: 22, page: 'a.ts', message: 'a.ts contains the domain literal "rentedbrand"' },
    ]);
  });
});

describe('runGates', () => {
  it('runs every per-locale gate and tags violations with the gate number', () => {
    const c = ctx({ pages: [page({ title: null, description: null, canonical: null, wordCount: 1 })] });
    const gates = runGates(c).map((v) => v.gate);
    expect(gates).toEqual([4, 6, 7, 10, 11, 12, 14]);
  });
});

// ---------------------------------------------------------------------------
// Link-graph gates (dist/), added with the HU pilot.
// ---------------------------------------------------------------------------

const site = 'https://x.test/hu';
const at = (p: string, over: Partial<PageRecord> = {}): PageRecord => page({ path: p === '' ? 'index.html' : `${p}index.html`, url: `${site}/${p}`, canonical: `${site}/${p}`, ...over });
const linkCtx = (pages: PageRecord[], over: Partial<GateContext> = {}): GateContext =>
  ctx({ siteUrl: site, pages, served: new Set(pages.map((p) => p.url)), sitemapUrls: pages.filter((p) => p.indexable).map((p) => p.url), ...over });

describe('internalLinks', () => {
  it('resolves root-relative, relative and absolute same-origin hrefs; drops external, mailto and fragments', () => {
    const p = at('a/', { links: ['/hu/b/', 'c/', 'https://x.test/hu/d/?tag=x#frag', 'https://other.test/', 'mailto:x@y', '#main', 'tel:1', 'http://x.test/hu/e/', 'https://x.test/'] });
    expect(internalLinks(p, site).map((l) => [l.url, l.query])).toEqual([
      ['https://x.test/hu/b/', false], ['https://x.test/hu/a/c/', false], ['https://x.test/hu/d/', true], ['https://x.test/', false],
    ]);
  });
});

describe('gate 11 — orphans', () => {
  it('flags indexable pages with no inbound internal link from another page', () => {
    const pages = [at('', { links: ['/hu/a/'] }), at('a/', { links: ['/hu/a/'] }), at('b/', { links: [] }), at('n/', { indexable: false })];
    expect(gate11(linkCtx(pages)).map((v) => v.message)).toEqual(['index.html is an orphan: no internal inbound links', 'b/index.html is an orphan: no internal inbound links']);
  });
});

describe('gate 12 — depth', () => {
  it('flags indexable pages deeper than 3 clicks or unreachable from the locale home', () => {
    const pages = [at('', { links: ['/hu/1/'] }), at('1/', { links: ['/hu/2/'] }), at('2/', { links: ['/hu/3/'] }), at('3/', { links: ['/hu/4/'] }), at('4/', { links: [] }), at('x/', {}), at('nx/', { indexable: false })];
    expect(gate12(linkCtx(pages)).map((v) => v.message)).toEqual(['4/index.html is 4 clicks from the locale home (max 3)', 'x/index.html is unreachable from the locale home']);
    expect(clickDepths(pages, site).get(`${site}/3/`)).toBe(3);
  });
  it('treats every page as unreachable when the home page is missing', () => {
    expect(gate12(linkCtx([at('a/')]))).toHaveLength(1);
  });
});

describe('gate 13 — index gates', () => {
  const full = creator({ slug: 'full-full', city: 'B', bio: 'x'.repeat(40), languages: ['hu'], tags: ['fit', 'alt'], links: { free: 'f' }, images: [{ hash: 'h', w: 1, h: 1, primary: true }], activity: 'online' });
  it('recomputes creator indexability from the snapshot', () => {
    const pages = [at('m/full-full/', { isCreatorPage: true, indexable: false }), at('m/anna-anna/', { isCreatorPage: true }), at('m/ghost/', { isCreatorPage: true })];
    expect(gate13(linkCtx(pages, { snapshot: [full, creator({})] })).map((v) => v.message)).toEqual([
      'm/full-full/index.html is noindex but the creator gate says index',
      'm/anna-anna/index.html is indexable but the creator gate says noindex,follow',
    ]);
  });
  it('applies the hub thresholds to the declared count, and parent indexability to combos', () => {
    const pages = [
      at('v/a/', { template: 'city', count: 9 }), at('v/b/', { template: 'city', count: 10 }), at('v/c/', { template: 'city', count: 10, indexable: false }),
      at('k/x/', { template: 'category', count: 9 }), at('k/y/', { template: 'category', count: 10 }), at('f/', { template: 'free', count: 9 }), at('n/', { template: 'new', count: 10 }),
      at('l/', { template: 'best', count: 19 }), at('p/a/', { template: 'country', count: 9 }), at('p/b/', { template: 'country', count: 10 }),
      at('k/y/b/', { template: 'combo', count: 10, parents: ['/hu/k/y/', '/hu/v/b/'] }),
      at('k/y/c/', { template: 'combo', count: 10, parents: ['/hu/k/y/', '/hu/v/c/'] }), at('k/x/b/', { template: 'combo', count: 9, parents: ['/hu/k/x/'] }),
      at('v/b/2/', { template: 'city', count: 10, pageNumber: 2 }), at('v/b/3/', { template: 'city', count: 10, pageNumber: 3, indexable: false }),
    ];
    expect(gate13(linkCtx(pages)).map((v) => v.message)).toEqual([
      'v/a/index.html is indexable but the city gate says noindex,follow',
      'v/c/index.html is noindex but the city gate says index',
      'k/x/index.html is indexable but the category gate says noindex,follow',
      'f/index.html is indexable but the free gate says noindex,follow',
      'l/index.html is indexable but the best gate says noindex,follow',
      'p/a/index.html is indexable but the country gate says noindex,follow',
      'k/y/c/index.html is indexable but the combo gate says noindex,follow',
      'k/x/b/index.html combo page does not declare two existing parent hubs',
      'k/x/b/index.html is indexable but the combo gate says noindex,follow',
      'v/b/2/index.html is pagination page 2 and must be noindex,follow',
    ]);
  });
  it('allows no indexable page on a closed site, and none on the config list of an open one', () => {
    const pages = [at('v/b/', { template: 'city', count: 10 }), at('t/', {}), at('v/c/', { template: 'city', count: 10, indexable: false })];
    expect(gate13(linkCtx(pages, { open: false })).map((v) => v.page)).toEqual(['v/b/index.html', 't/index.html']);
    expect(gate13(linkCtx(pages.slice(0, 2), { open: true, noindex: ['t'] })).map((v) => v.page)).toEqual(['t/index.html']);
  });
});

describe('gate 14 — sitemap purity', () => {
  it('flags unserved, noindexed and duplicated sitemap URLs, and indexable pages missing from every sitemap', () => {
    const pages = [at(''), at('a/'), at('n/', { indexable: false })];
    const c = linkCtx(pages, { sitemapUrls: [`${site}/`, `${site}/n/`, `${site}/ghost/`, `${site}/`] });
    expect(gate14(c).map((v) => v.message)).toEqual([
      `sitemap lists ${site}/n/, which is noindex`,
      `sitemap lists ${site}/ghost/, which is not served`,
      `sitemap lists ${site}/ 2 times`,
      'a/index.html is indexable but in no sitemap',
    ]);
  });
});

describe('gate 18 — broken links', () => {
  it('flags internal links to URLs dist does not serve, once per target', () => {
    const pages = [at('', { links: ['/hu/a/', '/hu/gone/', '/hu/gone/', '/hu/site.css', 'https://other.test/x'] }), at('a/')];
    const c = linkCtx(pages, { served: new Set([`${site}/`, `${site}/a/`, `${site}/site.css`]) });
    expect(gate18(c).map((v) => v.message)).toEqual([`index.html links to ${site}/gone/, which is not served`]);
  });
});

describe('gate 19 — trailing slash / canonical link form', () => {
  it('flags query strings, index.html, missing trailing slash, uppercase and relative hrefs; allows files and absolute URLs', () => {
    const pages = [at('', { links: ['/hu/a', '/hu/b/index.html', '/hu/c/?x=1', '/hu/D/', 'e/', '/hu/ok/', '/hu/sitemap-index.xml', `${site}/abs/`] })];
    expect(gate19(linkCtx(pages)).map((v) => v.message)).toEqual([
      'index.html link "/hu/a" lacks the trailing slash',
      'index.html link "/hu/b/index.html" points at index.html',
      'index.html link "/hu/c/?x=1" carries a query string',
      'index.html link "/hu/D/" is not lowercase',
      'index.html link "e/" is relative',
    ]);
  });
});

describe('gate 20 — legal pages', () => {
  it('flags required pages missing from dist', () => {
    const c = linkCtx([at(''), at('adatvedelem/')], { requiredPages: ['adatvedelem/', 'dmca/'] });
    expect(gate20(c).map((v) => v.message)).toEqual(['required page dmca/ is missing from dist']);
  });
});

describe('gate 23 — foreign copy-deck strings and per-locale forbidden patterns', () => {
  it('flags title, description and body matches with the reason, on noindex pages too', () => {
    const forbidden = [
      { re: /(?<![\p{L}])this page collects the details(?![\p{L}])/iu, why: 'copy deck "en"' },
      { re: /(?<![\p{L}\p{N}])[5-9] modelka(?![\p{L}\p{N}])/u, why: 'pluralCs' },
    ];
    const c = ctx({ forbidden, pages: [
      page({ path: 'a/index.html', bodyText: 'Lea est sur OnlyFans. This page collects the details we could verify.' }),
      page({ path: 'b/index.html', title: 'THIS PAGE COLLECTS THE DETAILS' }),
      page({ path: 'c/index.html', description: `${'x'.repeat(120)} 7 modelka`, indexable: false }),
      page({ path: 'ok/index.html', bodyText: 'Cette page rassemble ce que nous avons pu verifier.' }),
    ] });
    expect(gate23(c).map((v) => v.message)).toEqual([
      'a/index.html body matches forbidden pattern (copy deck "en")',
      'b/index.html title matches forbidden pattern (copy deck "en")',
      'c/index.html description matches forbidden pattern (pluralCs)',
    ]);
  });

  it('passes when there are no patterns, and skips missing titles and descriptions', () => {
    expect(gate23(ctx({ pages: [page({ title: null, description: null })] }))).toEqual([]);
  });
});

describe('buildOriginMismatch (verify precondition)', () => {
  const p = (url: string, canonical: string | null): PageRecord => page({ url, canonical });
  const msg = (built: string, expected: string) =>
    `dist was built for ${built} but verify expects ${expected} — every canonical disagrees, so gates 7, 8, 14 and 18 would be meaningless; rebuild with a matching SITE_URL`;

  it('returns null when canonicals agree with the URLs the config computes', () => {
    expect(buildOriginMismatch([p('https://x.test/de/', 'https://x.test/de/'), p('https://x.test/de/a/', 'https://x.test/de/a/')], 'https://x.test/de')).toBeNull();
    expect(buildOriginMismatch([], 'https://x.test/de')).toBeNull();
    expect(buildOriginMismatch([p('https://x.test/', null)], 'https://x.test')).toBeNull();
  });

  it('catches a different origin', () => {
    expect(buildOriginMismatch([p('http://localhost:4321/de/', 'https://prod.test/de/')], 'http://localhost:4321/de')).toBe(msg('https://prod.test/de/', 'http://localhost:4321/de/'));
  });

  it('catches a same-origin base-path mismatch — the six-locales-one-process case', () => {
    // cs dist built for /cs/, but this verify process configured every locale with the DE root.
    expect(buildOriginMismatch([p('https://x.test/de/', 'https://x.test/cs/'), p('https://x.test/de/a/', 'https://x.test/cs/a/')], 'https://x.test/de')).toBe(msg('https://x.test/cs/', 'https://x.test/de/'));
  });

  it('catches a locale dist checked against the apex root, which prefix matching would miss', () => {
    expect(buildOriginMismatch([p('https://x.test/', 'https://x.test/cs/')], 'https://x.test')).toBe(msg('https://x.test/cs/', 'https://x.test/'));
  });

  it('stays silent when only SOME canonicals differ — those are real gate 7 violations, not a build mismatch', () => {
    const pages = [p('https://x.test/a/', 'https://x.test/a/'), p('https://x.test/b/', 'https://x.test/wrong/')];
    expect(buildOriginMismatch(pages, 'https://x.test')).toBeNull();
  });

  it('ignores pages without a canonical when judging whether the disagreement is total', () => {
    const pages = [p('https://x.test/a/', null), p('https://x.test/b/', 'https://x.test/b/')];
    expect(buildOriginMismatch(pages, 'https://x.test')).toBeNull();
  });

  it('reports the first disagreeing page and never throws on a malformed canonical', () => {
    expect(buildOriginMismatch([p('https://x.test/', 'not-a-url')], 'https://x.test')).toBe(msg('not-a-url', 'https://x.test/'));
  });
});

describe('parseHreflangPartners', () => {
  it('maps locale → root with a trailing slash, splitting on the FIRST colon so the scheme survives', () => {
    expect(parseHreflangPartners('en:https://x.test/,de:https://x.test/de/')).toEqual({ en: 'https://x.test/', de: 'https://x.test/de/' });
  });

  it('normalises spacing and missing or repeated trailing slashes', () => {
    expect(parseHreflangPartners(' en : https://x.test , de:https://x.test/de ')).toEqual({ en: 'https://x.test/', de: 'https://x.test/de/' });
    expect(parseHreflangPartners('de:https://x.test/de//')).toEqual({ de: 'https://x.test/de/' });
  });

  it('returns an empty map for undefined, empty or malformed input rather than throwing', () => {
    expect(parseHreflangPartners(undefined)).toEqual({});
    expect(parseHreflangPartners('')).toEqual({});
    expect(parseHreflangPartners('nonsense,also:')).toEqual({});
  });

  it('ignores entries that are not one of the six locales', () => {
    expect(parseHreflangPartners('en:https://x.test/,xx:https://x.test/xx/')).toEqual({ en: 'https://x.test/' });
  });
});
