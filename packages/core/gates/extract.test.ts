import { describe, expect, it } from 'vitest';
import { extractPage, pathToUrl } from './extract.ts';

const HTML = `<!DOCTYPE html><html lang="en"><head>
<meta charset="utf-8">
<title>Anna (@anna_x) — OnlyFans Berlin | Free Creators</title>
<meta name="description" content="Anna on OnlyFans, Berlin.">
<link rel="canonical" href="https://x.test/creators/anna-anna/">
<link rel="alternate" hreflang="en" href="https://x.test/creators/anna-anna/">
<link rel="alternate" hreflang="de" href="https://x.test/de/models/anna-anna/">
<link rel="alternate" hreflang="x-default" href="https://x.test/creators/anna-anna/">
<meta name="robots" content="index,follow,max-image-preview:large,max-snippet:-1">
<script type="application/ld+json">{"@context":"https://schema.org","@graph":[{"@type":"ProfilePage","dateModified":"2026-08-02","mainEntity":{"@type":"Person","name":"Anna"}},{"@type":"BreadcrumbList","itemListElement":[]}]}</script>
<script type="application/ld+json">{"@type":"Organization","name":"O","url":"u"}</script>
<style>.x{content:"<not a tag>"}</style>
</head><body>
<header><a href="/">Home &amp; more</a><nav><a href="/city/">City nav words ignored</a></nav></header>
<main data-template="combo" data-count="7" data-page="2" data-parents="/category/fit/ /city/berlin/">
<nav aria-label="Breadcrumb"><ol><li><a href="/">Home</a></li><li>Berlin</li></ol></nav>
<h1>Anna (@anna_x)</h1>
<img src="/img/h-640.webp" width="640" height="853" alt="Anna, creator from Berlin">
<p>First paragraph of prose &amp; text.</p>
<ul class="grid" data-nocopy><li><a href="/creators/b-b/"><img src="/img/b-320.webp" alt="B, creator" width="320" height="427">B (@b_b) <span>Berlin</span></a></li></ul>
<details><summary>Question one?</summary><p>Answer one.</p></details>
<script>var ignored = "<b>not text</b>";</script>
<img src="/img/nodims.webp" alt="">
<img src="/img/noalt.webp" width="1" height="1">
</main>
<footer><p>Footer words ignored</p></footer>
<!-- comment <p>ignored</p> -->
</body></html>`;

describe('pathToUrl', () => {
  it('maps dist paths to trailing-slash URLs under the site URL', () => {
    expect(pathToUrl('index.html', 'https://x.test')).toBe('https://x.test/');
    expect(pathToUrl('creators/anna-anna/index.html', 'https://x.test/')).toBe('https://x.test/creators/anna-anna/');
    expect(pathToUrl('index.html', 'https://x.test/de')).toBe('https://x.test/de/'); // base is a URL prefix, not an output path
    expect(pathToUrl('404.html', 'https://x.test')).toBe('https://x.test/404.html');
  });
});

describe('extractPage', () => {
  const page = extractPage(HTML, 'creators/anna-anna/index.html', 'https://x.test');

  it('reads the head contract', () => {
    expect(page.url).toBe('https://x.test/creators/anna-anna/');
    expect(page.title).toBe('Anna (@anna_x) — OnlyFans Berlin | Free Creators');
    expect(page.description).toBe('Anna on OnlyFans, Berlin.');
    expect(page.canonical).toBe('https://x.test/creators/anna-anna/');
    expect(page.robots).toBe('index,follow,max-image-preview:large,max-snippet:-1');
    expect(page.indexable).toBe(true);
    expect(page.alternates).toEqual([
      { hreflang: 'en', href: 'https://x.test/creators/anna-anna/' },
      { hreflang: 'de', href: 'https://x.test/de/models/anna-anna/' },
      { hreflang: 'x-default', href: 'https://x.test/creators/anna-anna/' },
    ]);
  });

  it('flattens every ld+json script, @graph or single node', () => {
    expect(page.jsonld.map((n) => (n as { '@type': string })['@type'])).toEqual(['ProfilePage', 'BreadcrumbList', 'Organization']);
    expect(page.isCreatorPage).toBe(true);
    expect([page.template, page.count, page.pageNumber, page.parents]).toEqual(['combo', 7, 2, ['/category/fit/', '/city/berlin/']]);
  });

  it('counts body copy inside <main> only, skipping nav, script, style, comments and data-nocopy subtrees', () => {
    expect(page.bodyText).toBe('Anna (@anna_x) First paragraph of prose & text. Question one? Answer one.');
    expect(page.wordCount).toBe(11);
  });

  it('collects every <img> with its dimensions and alt', () => {
    expect(page.images).toEqual([
      { src: '/img/h-640.webp', alt: 'Anna, creator from Berlin', width: '640', height: '853' },
      { src: '/img/b-320.webp', alt: 'B, creator', width: '320', height: '427' },
      { src: '/img/nodims.webp', alt: '', width: null, height: null },
      { src: '/img/noalt.webp', alt: null, width: '1', height: '1' },
    ]);
  });

  it('collects internal hrefs and @handles from the whole document', () => {
    expect(page.links).toEqual(['/', '/city/', '/', '/creators/b-b/']);
    expect(page.handles).toEqual(['anna_x', 'b_b']);
  });

  it('records the gzipped size', () => {
    expect(page.htmlGzipBytes).toBeGreaterThan(100);
    expect(page.htmlGzipBytes).toBeLessThan(HTML.length);
  });

  it('handles pages with nothing in them', () => {
    const empty = extractPage('<html><head></head><body></body></html>', 'x/index.html', 'https://x.test');
    expect(empty.title).toBeNull();
    expect(empty.description).toBeNull();
    expect(empty.canonical).toBeNull();
    expect(empty.robots).toBeNull();
    expect(empty.indexable).toBe(true);
    expect(empty.jsonld).toEqual([]);
    expect(empty.bodyText).toBe('');
    expect(empty.wordCount).toBe(0);
    expect(empty.isCreatorPage).toBe(false);
    expect([empty.template, empty.count, empty.pageNumber, empty.parents]).toEqual([null, null, null, []]);
  });

  it('treats noindex robots as not indexable and tolerates malformed ld+json', () => {
    const p = extractPage('<html><head><meta name="robots" content="noindex,follow"><script type="application/ld+json">{oops</script></head><body><main><p>a b</p></main></body></html>', 'x/index.html', 'https://x.test');
    expect(p.indexable).toBe(false);
    expect(p.jsonld).toEqual([]);
    expect(p.wordCount).toBe(2);
  });

  it('survives unbalanced closing tags and void elements without a slash', () => {
    const p = extractPage('<main><p>one</p></div><br><img src="a" alt="a" width="1" height="1"><p>two</main>', 'x/index.html', 'https://x.test');
    expect(p.bodyText).toBe('one two');
    expect(p.images).toHaveLength(1);
  });
});

describe('extractPage edge cases', () => {
  it('decodes numeric entities, ignores non-hreflang alternates, anchors without href, and non-ld scripts', () => {
    const p = extractPage(
      '<head><link rel="alternate" type="application/rss+xml" href="/feed.xml"><script src="/x.js"></script></head><main><a name="top">It&#39;s &#x27;quoted&#x27; &unknown; text</a></main>',
      'x/index.html', 'https://x.test',
    );
    expect(p.alternates).toEqual([]);
    expect(p.links).toEqual([]);
    expect(p.jsonld).toEqual([]);
    expect(p.bodyText).toBe("It's 'quoted' &unknown; text");
  });
  it('tolerates an unclosed raw element and self-closing tags', () => {
    const p = extractPage('<main><p>a</p><div/><p>b</p><style>.x{}', 'x/index.html', 'https://x.test');
    expect(p.bodyText).toBe('a b');
  });
});
