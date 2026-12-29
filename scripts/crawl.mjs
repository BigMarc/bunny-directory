// Fixture-only HTTP check, run via check-site.mjs. Never follow an external or redirected URL.
import assert from 'node:assert/strict';
import { readdirSync } from 'node:fs';
import { WIDTHS } from '../packages/core/images/picture.ts';
import { extractPage } from '../packages/core/gates/extract.ts';

export async function crawl(base, chromium, redirects) {
  assert.equal(process.env.FIXTURES, '1');
  const { site } = await import('../locales/en/src/site.ts');
  const { llmsTxt } = await import('../locales/en/legal.ts');
  assert.equal(site.config.siteUrl, base);
  assert.equal(site.config.open, false);
  const views = [site.home, ...site.hubs, ...site.creators, site.magazine, ...site.articles, ...site.statics];
  const output = readdirSync('dist', { recursive: true });
  const files = output.filter((f) => f.endsWith('.html'));
  const images = new Set();
  for (const { image } of site.creators) if (image) {
    for (const w of WIDTHS) for (const ext of ['avif', 'webp']) images.add(`img/${image.hash}-${w}.${ext}`);
  }
  assert.deepEqual(new Set(output.filter((p) => p.startsWith('img/'))), images, 'Unexpected or missing creator assets');
  const comparison = '/agency-comparison/';
  const comparisonFile = 'agency-comparison/index.html';
  assert.deepEqual(files.sort(), [...views.map((p) => p.path), site.notFound.path, comparisonFile].sort());

  async function get(path, status = 200, location) {
    const url = new URL(path, base);
    assert.equal(url.origin, base);
    const res = await fetch(url, { redirect: 'manual' });
    assert.equal(res.status, status, `Unexpected HTTP status for ${path}`);
    assert.match(res.headers.get('x-robots-tag') ?? '', /^noindex,\s*nofollow$/);
    if (location) assert.equal(res.headers.get('location'), location);
    return res.text();
  }
  const queue = new Map([['/', 0]]);
  const inbound = new Map();
  const robots = await get('/robots.txt');
  assert.match(robots, /User-agent: \*[\s\S]*Allow: \/\nDisallow: \/\*\?\*\nDisallow: \/api\//);
  const maps = [...robots.matchAll(/^Sitemap: (\S+)/gm)].map((m) => m[1]);
  assert.deepEqual(maps, [base + '/sitemap-index.xml']);
  const xml = await get(maps[0]);
  assert.match(xml, /<sitemapindex .*<\/sitemapindex>/s);
  assert.doesNotMatch(xml, /<loc>/); // A held build has no URLs or child sitemaps.
  assert.equal(site.sitemap.length, 0);
  const facts = await get('/llms.txt');
  assert.equal(facts, llmsTxt(site));
  for (const [, href] of facts.matchAll(/\]\(([^)]+)\)/g)) {
    const link = new URL(href);
    if (link.origin === base) assert(views.some((v) => v.url === href));
  }

  const titles = new Set(), descriptions = new Set(), ids = new Map(), anchors = [];
  let links = 0, graphs = 0;
  const browser = await chromium.launch();
  try {
    for (const javaScriptEnabled of [false, true]) {
      const tab = await browser.newPage({ javaScriptEnabled, viewport: { width: 375, height: 812 } });
      await tab.route('**/*', (r) => new URL(r.request().url()).origin === base ? r.continue() : r.abort());
      assert.equal((await tab.goto(base + comparison)).status(), 200);
      await tab.locator('#age').waitFor({ state: 'visible' });
      if (javaScriptEnabled) await tab.keyboard.press('Escape');
      assert(await tab.locator('#age').isVisible());
      assert(await tab.locator('main').isHidden());
      await tab.locator('#age button[value=yes]').click();
      await tab.locator('main').waitFor({ state: 'visible' });
      assert(await tab.locator('#age').isHidden());
      if (javaScriptEnabled) {
        await tab.locator('#open').click();
        assert(await tab.locator('dialog[aria-labelledby="compare-title"]').isVisible());
        await tab.reload();
        assert(await tab.locator('#age').isHidden());
      }
      await tab.close();
    }
    const page = await browser.newPage({ javaScriptEnabled: false });
    await page.route('**/*', (r) => r.abort());
    for (const [path, depth] of queue) {
      const html = await get(path);
      if (path === comparison) {
        const info = extractPage(html, comparisonFile, base);
        assert.equal(info.canonical, base + comparison);
        assert.equal(info.robots, 'noindex,nofollow');
        assert(html.includes(`property="og:url" content="${info.canonical}"`));
        assert.match(html, /<meta name="rating" content="adult">/);
        assert.match(html, /<meta name="rating" content="RTA-5042-1996-1400-1577-RTA">/);
        assert.match(html, /<dialog class="age" id="age" open/);
        assert.match(html, /<form method="dialog">/);
        assert.match(html, /Recommended agencies[^]*?Bunny Agency[^]*?Bambi Agency[^]*?id="ranking"/);
        ids.set(path, new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1])));
        for (const link of info.links) {
          const u = new URL(link, info.canonical);
          if (u.origin !== base) continue;
          assert(u.pathname === path || views.some((v) => v.url === base + u.pathname));
          if (u.hash) anchors.push([u.pathname, u.hash.slice(1)]);
          links++;
        }
        continue;
      }
      const view = views.find((v) => v.url === base + path);
      assert(view, 'Missing route in source');
      const p = extractPage(html, view.path, base);
      assert.equal(p.canonical, view.url);
      assert.equal(p.robots, 'noindex,nofollow');
      assert.deepEqual(p.alternates, []);
      assert.equal(p.title, view.head.title);
      assert.equal(p.description, view.head.description);
      if (site.preview && (view.cards || p.isCreatorPage)) {
        assert.match(p.title, /^Preview: /);
        assert.match(p.description, /^Preview only/);
        assert.doesNotMatch(html, /property="og:(?:image"|type" content="profile")/);
      }
      assert(!titles.has(p.title) && !descriptions.has(p.description), `Duplicate metadata on ${path}`);
      titles.add(p.title);
      descriptions.add(p.description);
      // Parse the unhydrated HTML independently of the gate tokenizer, including every JSON-LD script.
      const doc = await page.evaluate(({ html, url }) => {
        const d = new DOMParser().parseFromString(html, 'text/html');
        const all = (q) => [...d.querySelectorAll(q)];
        const href = (el) => {
          const raw = el.getAttribute('href');
          return raw.startsWith('/') ? new URL(url).origin + raw : raw;
        };
        const trail = all('.crumbs li > *').map((el, i) => ({
          '@type': 'ListItem', name: el.textContent.trim(), position: i + 1, item: el.matches('a') ? href(el) : url,
        }));
        const items = all('.articles li a, software-directory tbody th a').map((el, i) => ({
          '@type': 'ListItem', name: el.textContent.trim(), position: i + 1, url: href(el),
        }));
        return {
          nodes: all('script[type="application/ld+json"]').flatMap((t) => JSON.parse(t.textContent)['@graph']),
          ids: all('[id]').map((e) => e.id), h1: all('main h1').map((h) => h.textContent.trim()),
          og: all('[property="og:url"]').map((e) => e.content), lang: d.documentElement.lang,
          ratings: all('meta[name=rating]').map((e) => e.content), trail, items,
          dates: all('.dateline time').map((e) => e.dateTime), author: d.querySelector('.dateline a')?.textContent,
          authorUrl: d.querySelector('.dateline a') ? href(d.querySelector('.dateline a')) : undefined,
          cards: all('li.card > a').map(href),
          sized: all('img').every((i) => Number(i.getAttribute('width')) > 0 && Number(i.getAttribute('height')) > 0),
          eager: all('img[loading=eager]').length,
          preloads: all('link[rel=preload][as=image]').map((l) => [l.imageSrcset, l.imageSizes]),
          priority: all('img[fetchpriority=high]').map((i) => {
            const source = i.closest('picture').querySelector('source[type="image/avif"]');
            return [source.srcset, source.sizes, i.loading];
          }),
          pager: ['prev', 'next'].map((rel) => all(`[rel="${rel}"]`).map(href)),
        };
      }, { html, url: view.url });
      assert.deepEqual(doc.h1, [view.h1]);
      assert.deepEqual(doc.og, [view.url]);
      assert.equal(doc.lang, 'en');
      assert.deepEqual(doc.ratings, ['adult', 'RTA-5042-1996-1400-1577-RTA']);
      assert.equal(new Set(doc.ids).size, doc.ids.length);
      ids.set(path, new Set(doc.ids));
      assert.deepEqual(doc.pager, [view.head.prev, view.head.next].map((link) => link ? [link, link] : []));
      if (view.cards) assert.deepEqual(doc.cards, view.cards.map((c) => base + c.href));
      assert(doc.sized);
      if (['/', '/free-onlyfans/', '/free-trials/'].includes(path)) assert.equal(doc.eager, 0);
      assert.deepEqual(doc.preloads, view.head.lcp ? [[view.head.lcp.imagesrcset, view.head.lcp.imagesizes]] : []);
      assert.deepEqual(doc.priority, doc.preloads.map((pair) => [...pair, 'eager']));
      assert.deepEqual(doc.nodes, p.jsonld);
      graphs += doc.nodes.length;
      const node = (type) => doc.nodes.find((n) => n['@type'] === type);
      assert.equal(node('WebSite')['@id'], base + '/#website');
      assert(!doc.nodes.some((n) => ['ProfilePage','FAQPage','Review','AggregateRating'].includes(n['@type'])));
      assert.deepEqual(node('BreadcrumbList')?.itemListElement ?? [], doc.trail);
      assert.deepEqual(node('ItemList')?.itemListElement ?? [], doc.items);
      const collection = node('CollectionPage');
      if (collection) assert.deepEqual([collection.url, collection['@id'], collection.name], [view.url, view.url, view.h1]);
      if (p.template === 'article') {
        const a = node('Article');
        assert.deepEqual([a.url, a.mainEntityOfPage, a['@id'], a.headline, a.description], [view.url, view.url, view.url + '#article', view.h1, p.description]);
        assert.deepEqual([a.datePublished, a.dateModified], doc.dates);
        assert.deepEqual([a.author.name, a.author.url, a.author['@id']], [doc.author, doc.authorUrl, doc.authorUrl]);
      }
      for (const link of p.links) {
        const u = new URL(link, view.url);
        if (u.origin !== base) continue;
        links++;
        if (u.hash) anchors.push([u.pathname, u.hash.slice(1)]);
        if (u.pathname === '/llms.txt') continue;
        assert(!u.search && u.pathname.endsWith('/'), 'Noncanonical internal link');
        if (u.pathname !== path) {
          if (!inbound.has(u.pathname)) inbound.set(u.pathname, new Set());
          inbound.get(u.pathname).add(path);
        }
        if (!queue.has(u.pathname)) queue.set(u.pathname, depth + 1);
      }
    }
  } finally { await browser.close(); }
  for (const [path, id] of anchors) assert(ids.get(path)?.has(id), `Broken fragment #${id}`);
  assert(queue.has(comparison), 'Missing link to agency comparison');
  assert.equal(queue.size, views.length + 1, 'Orphan pages');
  assert(Math.max(...queue.values()) <= 3);
  assert.equal(redirects.size, 6);
  for (const [from, to] of redirects) {
    assert(!queue.has(from) && queue.has(to));
    await get(from, 301, to);
  }
  for (const path of ['/es', '/es/', '/es/magazine/']) await get(path, 410);
  for (const path of ['/api/', '/admin/', '/_manifest.json', '/_indexnow.json', '/creators/missing-example/', '/free-onlyfans/1/', '/free-trials/9999/', '/category/unknown/']) {
    assert.match(await get(path, 404), /href="\/removal\/"/);
  }
  for (const path of ['/software/', '/free-onlyfans/', '/magazine/', comparison]) {
    await get(path.slice(0, -1), 301, path);
    for (const suffix of ['index.html', '?q=example&sort=desc']) {
      const variant = extractPage(await get(path + suffix), 'index.html', base);
      assert.equal(variant.canonical, base + path);
      assert.equal(variant.robots, 'noindex,nofollow');
    }
  }
  const belowThree = [...inbound.values()].filter((from) => from.size < 3).length;
  console.log({ belowThree, reachable: queue.size, maxDepth: Math.max(...queue.values()), links, fragments: anchors.length, nodes: graphs });
}
