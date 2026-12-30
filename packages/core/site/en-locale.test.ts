// The English site as a whole: launch switch, limits, consent, the agency page and the texts (PLAN.md §7, BRIEF.md §9).
import { createRequire } from 'node:module';
import { describe, expect, it } from 'vitest';
import type { Creator } from '@directory/data/types.ts';
import { score } from '@directory/data/completeness.ts';
import { varyingFieldCount } from '@directory/data/index-gates.ts';
import { publicRecord } from '@directory/data/public-record.ts';
import { categories } from '../../../locales/en/categories.ts';
import { cities } from '../../../locales/en/cities.ts';
import { copy } from '../../../locales/en/copy.ts';
import { keywords } from '../../../locales/en/keywords.ts';
import { llmsTxt, statics } from '../../../locales/en/legal.ts';
import { articles } from '../../../locales/en/magazine.ts';
import { agencies, range, recommended, topTen, weights } from '../../../locales/en/management.ts';
import { config } from '../../../locales/en/site.config.ts';
import { slugs } from '../../../locales/en/slugs.ts';
import { fixtureSnapshot } from '../fixtures/snapshot.ts';
import { createSite } from './model.ts';
import { buildOutputs } from './integration.ts';
import type { Site, SiteConfig } from './types.ts';

const today = process.env.BUILD_DATE ?? new Date().toISOString().slice(0, 10);
const build = (snapshot: Creator[], over: Partial<SiteConfig> = {}): Site =>
  createSite({ config: { ...config, today, open: true, ...over }, copy, keywords, slugs, cities, categories, articles, statics, snapshot, suppression: new Set() });
const pagesOf = (s: Site) => [s.home, ...s.hubs, ...s.creators, s.magazine, ...s.articles, ...s.statics];
const roster = fixtureSnapshot('en').flatMap((c) => publicRecord(c, today) ?? []);
const full = roster.find((c) => c.consent && c.images.length > 0 && c.city)!;
const inLondon = (n: number): Creator[] =>
  Array.from({ length: n }, (_, i) => ({
    ...full, id: `t${i}`, handle: `t_${i}`, name: `Test ${i}`, slug: `t-${i}`, city: 'London', country: 'GB', tags: ['goth', 'alt'],
    platform: 'onlyfans', links: { free: `https://onlyfans.com/t_${i}`, trial: `https://onlyfans.com/t_${i}/trial/example` },
  }));
const site = build(roster);

describe('EN launch switch and limits', () => {
  it.skipIf(process.env.ORG_NAME)('leaves the line out when the operator or contact is missing, never a placeholder', () => {
    const closed = build(roster, { open: false });
    expect(closed.chrome.footer.copyright).toBe('');
    const printed = JSON.stringify([closed.chrome, closed.statics]) + llmsTxt(closed);
    expect(printed).not.toMatch(/not (?:been )?named|unavailable in this preview|This is a preview|undefined/);
  });

  it('offers nothing to search engines until the site is open, and keeps held pages out at launch', () => {
    const closed = build(roster, { open: false });
    expect(pagesOf(closed).every((p) => !p.indexable && p.head.robots === 'noindex')).toBe(true);
    expect(closed.sitemap).toEqual([]);
    for (const dir of ['free-trials/', 'creators/management/', 'software/']) expect(site.sitemap.some((s) => s.loc.endsWith(`/${dir}`)), dir).toBe(false);
  });

  it('keeps content hashes stable across builds on consecutive dates with unchanged lists', () => {
    const nextDay = new Date(Date.parse(today) + 86_400_000).toISOString().slice(0, 10);
    const withoutBest = (s: typeof site.sitemap) => s.filter((e) => !e.loc.endsWith('/best/'));
    expect(withoutBest(build(roster, { today: nextDay }).sitemap)).toEqual(withoutBest(site.sitemap));
  });

  it('requires 60 completeness points and three different fields after projection', () => {
    const row = inLondon(1)[0]!;
    const bare = { ...row, links: { free: row.links.free }, city: undefined, bio: undefined, tags: [] };
    const lower = { ...row, images: [], bio: undefined, links: { ...row.links, socials: [{ platform: 'x', url: 'https://x.com/t_0' }] } };
    for (const [creator, points, fields, passes] of [[lower, 57, 5, false], [{ ...bare, country: undefined }, 60, 2, false], [bare, 60, 3, true]] as const) {
      const entry = publicRecord(creator, today)!;
      expect([score(entry), varyingFieldCount(entry)]).toEqual([points, fields]);
      const s = build([entry]);
      expect(s.creators[0]!.indexable).toBe(passes);
      expect(s.sitemap.some((item) => item.loc === s.creators[0]!.url)).toBe(passes);
    }
  });

  it('requires ten creators for free, new, city, category and combined hubs, and twenty for best', () => {
    for (const [n, indexable] of [[9, false], [10, true]] as const) {
      const s = build(inLondon(n).map((c) => ({ ...c, tags: [...c.tags, 'goth'] })));
      expect(s.hubs.find((h) => h.url.endsWith('/category/goth/'))!.cards).toHaveLength(n);
      expect(s.hubs.some((h) => h.url.endsWith('/category/goth/london/') && h.indexable)).toBe(indexable);
      expect(s.sitemap.some((item) => item.loc.endsWith('/category/goth/london/'))).toBe(indexable);
      for (const loc of ['/city/london/', '/category/goth/', '/new/', '/free-onlyfans/']) {
        const hub = s.hubs.find((x) => x.url.endsWith(loc))!;
        expect(hub.head.robots, `${loc} at ${n}`).toBe(indexable ? 'index' : 'noindex');
        expect(s.sitemap.some((x) => x.loc.endsWith(loc)), `${loc} at ${n}`).toBe(indexable);
      }
    }
    for (const n of [19, 20]) expect(build(inLondon(n)).hubs.find((h) => h.kind === 'best')!.indexable).toBe(n === 20);
  });

  it('keeps pages disjoint, self-canonical and reachable, with no second pages in the sitemap', () => {
    const s = build(inLondon(61));
    for (const path of ['free-onlyfans', 'free-trials', 'new', 'category/goth', 'city/london', 'category/goth/london']) {
      const base = s.hubs.find((h) => new URL(h.url).pathname === `/${path}/`)!;
      const next = s.hubs.find((h) => h.url === `${base.url}2/`)!;
      expect(base.head.next).toBe(next.url);
      expect(Boolean(base.head.lcp)).toBe(!['free', 'trials'].includes(base.kind));
      expect(next.head.lcp?.imagesrcset).toContain('320w');
      expect(next.head.prev).toBe(base.url);
      expect(next.head.next).toBeUndefined();
      expect(next.head.title.length).toBeLessThanOrEqual(60);
      expect(next.head.canonical).toBe(next.url);
      expect(next.crumbs.at(-2)?.href).toBe(new URL(base.url).pathname);
      expect(next.crumbs.at(-1)?.label).toBe('Page 2 of 2');
      expect(next.head.jsonld.find((n) => n['@type'] === 'BreadcrumbList')?.itemListElement)
        .toEqual(next.crumbs.map((crumb, i) => ({ '@type': 'ListItem', name: crumb.label, position: i + 1, item: new URL(crumb.href ?? next.url, next.url).href })));
      expect(next.head.robots).toBe('noindex');
      expect(next.head.description).not.toBe(base.head.description);
      expect(s.sitemap.some((item) => item.loc === next.url)).toBe(false);
      expect(base.cards).toHaveLength(48);
      expect(new Set([...base.cards, ...next.cards].map((c) => c.href)).size).toBe(path === 'new' ? 60 : 61);
    }
    expect(s.hubs.find((h) => h.kind === 'best')!.cards).toHaveLength(30);
    const second = s.hubs.find((h) => h.kind === 'new' && h.pager?.current === 2)!;
    const firstOnSecond = s.creators.find((c) => new URL(c.url).pathname === second.cards[0]!.href)!;
    const first = s.hubs.find((h) => h.kind === 'new')!;
    expect(firstOnSecond.byDate?.items.map((i) => i.href)).toEqual([first.cards.at(-1)!.href, '/new/2/#listings', second.cards[1]!.href]);
    for (const c of s.creators) {
      expect(new Set(c.related.map((r) => r.href)).size).toBe(6);
      expect(c.related.some((r) => r.href === new URL(c.url).pathname)).toBe(false);
    }
  });

  it('does not publish synthetic offers as facts and only describes permitted profile fields', () => {
    expect(site.preview).toContain('examples');
    for (const p of [site.home, ...site.hubs, ...site.creators]) {
      expect(p.head.title).toMatch(/^Preview: /);
      expect(p.head.description).toMatch(/^Preview only/);
      expect(p.head.og.image).toBeUndefined();
      expect(p.head.og.type).not.toBe('profile');
      expect(p.head.jsonld.map((node) => node['@type'])).not.toContain('ProfilePage');
      expect(p.head.jsonld.map((node) => node['@type'])).not.toContain('ItemList');
      expect(p.head.jsonld.map((node) => node['@type'])).not.toContain('FAQPage');
    }
    const row = publicRecord({ ...full, verification_source: 'mock-source', city_ok: false, photo_ok: false }, today)!;
    const projected = build([row]);
    const creator = projected.creators[0]!;
    expect(creator.head.jsonld).toContainEqual({ '@type': 'WebPage', '@id': creator.url, url: creator.url, name: creator.h1, inLanguage: 'en' });
    expect(JSON.stringify(creator.head.jsonld)).not.toMatch(/ProfilePage|Person|sameAs/);
    const narrow = build([{ ...full, verification_source: 'mock-source', images: [{ ...full.images[0]!, w: 240 }] }]).creators[0]!;
    expect(narrow.head.jsonld.find((n) => n['@type'] === 'WebPage')?.image).toBe(narrow.head.og.image);
    expect(projected.home.head.jsonld.find((n) => n['@type'] === 'ItemList')).toMatchObject({ numberOfItems: 1 });
  });

  it('keeps older paid-only entries reachable without putting them in a capped or ranked list', () => {
    const rows = inLondon(80).map((c, i) => ({
      ...c, name: 'Same display name', id: String(i).padStart(3, '0'), tags: [], city: undefined, images: i % 2 ? [] : c.images,
      first_seen: '2026-01-01', links: { vip: c.links.free },
    }));
    const s = build(rows);
    expect(new Set(s.creators.map((p) => p.head.description)).size).toBe(rows.length);
    const newest = s.hubs.filter((h) => h.kind === 'new');
    expect(newest.flatMap((h) => h.cards)).toHaveLength(60);
    const extra = newest[0]!.facets.find((f) => f.heading === copy.headings.otherEntries)!;
    expect(extra.items.length).toBeGreaterThan(0);
    const cards = new Set([s.home, ...s.hubs].flatMap((p) => p.cards.map((c) => c.href)));
    expect(extra.items.every((i) => !cards.has(i.href))).toBe(true);
    expect(new Set([...cards, ...extra.items.map((it) => it.href)]).size).toBe(s.creators.length);
  });

  it('isolates launch metadata, matches sitemap XML to eligible pages and keeps English self-only', () => {
    const s = build(roster, { today: '2026-12-30' });
    const pages = pagesOf(s);
    const { files, manifest } = buildOutputs({ items: s.sitemap, prev: {}, today: s.config.today, siteUrl: s.config.siteUrl });
    const urls = files.filter((f) => f.content.includes('<urlset ')).flatMap((f) => [...f.content.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1]));
    expect(urls.sort()).toEqual(pages.filter((p) => p.indexable).map((p) => p.url).sort());
    for (const p of pages) {
      expect(p.head.alternates).toEqual([]);
      expect(p.head.canonical).toBe(p.url);
      expect(p.head.nofollow).toBeUndefined();
      expect(p.head.robots).toBe(p.indexable ? 'index' : 'noindex');
    }
    for (const [i, a] of s.articles.entries()) expect(manifest[a.url]?.lastmod).toBe(articles[i]!.modified);
    expect(build([]).home.head.jsonld).not.toContainEqual(expect.objectContaining({ '@type': 'FAQPage' }));
  });

  it('keeps real list links and positions literal, even on page two', () => {
    const s = build(inLondon(61).map((c) => ({ ...c, verification_source: 'mock-source' })));
    for (const page of [s.home, ...s.hubs]) {
      const expected = page.cards.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.name, url: new URL(c.href, page.url).href }));
      const list = page.head.jsonld.find((node) => node['@type'] === 'ItemList');
      expect(list?.itemListElement ?? []).toEqual(expected);
    }
  });

  it('shows nobody without consent, and builds with nobody at all', () => {
    const { consent: _drop, ...without } = full;
    expect(JSON.stringify(build([{ ...without, name: 'Nemo Nobody' }, ...inLondon(1)]))).not.toContain('Nemo Nobody');
    const empty = build([]);
    expect(empty.creators).toEqual([]);
    expect(empty.home.intro.join(' ')).toContain('Nobody is listed at the moment');
  });
});

describe('EN texts', () => {
  it('counts overlapping access once per creator and distinguishes paid-only from unknown status', () => {
    const [both, paid] = inLondon(2);
    const vip = { ...paid!, links_checked: undefined, links: { vip: `https://onlyfans.com/${paid!.handle}` } };
    const mixed = build([both!, vip]);
    const lead = mixed.hubs.find((h) => h.kind === 'city')!.lead;
    expect(lead).toContain('1 free page and 1 trial link. 1 entry has both.');
    expect(lead).toContain('Only a paid page is listed for 1 creator.');
    const onlyPaid = build([vip]);
    expect(onlyPaid.creators[0]!.accessSummary).toContain('Link check date unknown');
    expect(onlyPaid.creators[0]!.accessSummary).toContain('We can’t confirm a free option');
    expect(onlyPaid.hubs.find((h) => h.kind === 'free')!.note).toContain('No eligible free pages');
  });

  it('compares the same purchases with zero, partial and full inclusion, even with no listings', () => {
    const html = build([]).hubs.find((h) => h.kind === 'free')!.prose.join('');
    const rows = [...html.matchAll(/<th scope="row">(\d) of 2<\/th><td[^>]*>\$(\d+)<\/td><td[^>]*>\$(\d+)<\/td>/g)];
    expect(rows.map((row) => row.slice(1).map(Number))).toEqual([[0, 12, 22], [1, 12, 16], [2, 12, 10]]);
    for (const phrase of ['costs $0', 'you save $2', 'you break even', 'saving is unknown']) expect(html).toContain(phrase);
  });

  it('have no placeholders and no claims that were taken out', () => {
    for (const s of [site, build([])]) {
      const text = JSON.stringify([pagesOf(s), s.chrome, s.notFound]) + llmsTxt(s);
      for (const bad of [/not set/i, /lorem/i, /\bTODO\b/, /ORG_NAME/, /undefined|NaN|\[object/, /independent/i, /by hand/i, /verified creator/i, /every day/i, /daily/i, /last verified/i, /real person/i, /last check\b/i]) expect(text).not.toMatch(bad);
    }
  });

  it('keep titles within 60 and descriptions within 120–155 characters', () => {
    for (const p of [site.home, ...site.hubs.filter((h) => !h.pager), site.magazine, ...site.articles, ...site.statics]) {
      expect(p.head.title.length, p.head.title).toBeLessThanOrEqual(60);
      expect(p.head.description.length, p.url).toBeGreaterThanOrEqual(120);
      expect(p.head.description.length, p.url).toBeLessThanOrEqual(155);
    }
  });

  it('mark every link to another site as nofollow', () => {
    const html = [...statics, ...articles].map((p) => p.body).join('') + site.hubs.flatMap((h) => h.prose).join('') + site.home.sections.flatMap((s) => s.html).join('');
    const links = html.match(/<a [^>]*href="https?:\/\/[^>]*>/g)!.filter((a) => !a.includes(config.siteUrl));
    expect(links.length).toBeGreaterThan(50);
    for (const a of links) expect(a).toMatch(/rel="nofollow (sponsored )?noopener"/);
  });
});

it('renders each permitted tool, its source dates and original pricing units in the same order as the software schema', () => {
  type Field<T = string> = 'unknown' | { value: T; source_url: string; checked_on: string };
  const data = createRequire(import.meta.url)('creator-directory-data/tools.json') as {
    slug: string; name: string; website: string; pricing: Field; category: Field; platforms_supported: Field<string[]>;
  }[];
  const items = data.filter((t) => t.slug !== 'bink-bio').sort((a, b) => a.name.localeCompare(b.name, 'en'));
  const html = statics.find((p) => p.slug === 'software')!.body;
  // The worked example must still match the vendor rows, dates and billing units.
  for (const [slug, cents] of [['getallmylinks', 900], ['link-me', 999]] as const) {
    const field = items.find((t) => t.slug === slug)!.pricing;
    if (field === 'unknown') throw new Error(`No current price for ${slug}`);
    expect(field.value).toContain(`$${cents / 100}`);
    expect(field.value).toContain('per month');
    const example = html.split('</details>')[0]!;
    expect(example).toContain(`$${cents * 2 / 100}`);
    expect(example).toContain(`href="${field.source_url}"`);
    expect(example).toContain(copy.linkDate!(field.checked_on));
  }
  expect(html).toContain(`difference of $${(999 - 900) * 2 / 100}`);
  const rows = html.match(/<tr data-category=[\s\S]*?<\/tr>/g)!;
  const list = JSON.parse(html.match(/application\/ld\+json">([\s\S]*?)<\/script>/)![1]!)['@graph'][0].itemListElement;
  expect(rows).toHaveLength(items.length);
  expect(list).toHaveLength(items.length);
  for (const [i, t] of items.entries()) {
    const row = rows[i]!;
    expect(row).toContain(`href="${t.website}"`);
    expect(list[i]).toMatchObject({ name: t.name, position: i + 1, url: t.website });
    expect(row).toContain(t.pricing === 'unknown' ? 'Not confirmed' : t.pricing.value);
    for (const f of [t.category, t.pricing, t.platforms_supported]) {
      if (f === 'unknown') continue;
      expect(row).toContain(`href="${f.source_url}"`);
      expect(row).toContain(`datetime="${f.checked_on}"`);
    }
  }
});

describe('EN agency page', () => {
  const body = statics.find((p) => p.slug === 'creators/management')!.body;
  const table = body.slice(body.indexOf('<table'), body.indexOf('</table>'));

  it('recommends Bunny Agency, then Bambi Agency, with a specific financial disclosure, above the results', () => {
    const order = ['<h2>Recommended agencies</h2>', 'We run both agencies and can earn commission', 'These are our recommendations.', '<h3>Bunny Agency</h3>', '<h3>Bambi Agency</h3>', '<table'].map((s) => body.indexOf(s));
    expect(body).not.toMatch(/Advertisement\.|are our own agencies/);
    expect(order.every((i) => i >= 0)).toBe(true);
    expect(order).toEqual([...order].sort((a, b) => a - b));
  });

  it('recomputes every weighted score and competition rank independently of the recommendations', () => {
    const totals = agencies.map((a) => Math.round(Object.entries(weights.weights).reduce((sum, [k, w]) => sum + Math.round(a.points[k]! * 10) * w, 0) / 10) / 10);
    for (const [i, a] of agencies.entries()) {
      expect(a.score, a.slug).toBe(totals[i]);
      expect(a.rank, a.slug).toBe(1 + totals.filter((t) => t > a.score).length);
    }
    expect([...table.matchAll(/<tr><td>(\d+)<\/td>.*?<td style="--v:[\d.]+">([\d.]+)<\/td>/g)].map(([, r, t]) => [Number(r), Number(t)])).toEqual(topTen.map((a) => [a.rank, a.score]));
  });

  it('sorts the results by score alone and gives every row a warning', () => {
    const scores = topTen.map((a) => a.score);
    expect(scores).toEqual([...scores].sort((a, b) => b - a));
    expect(Math.min(...scores)).toBeGreaterThanOrEqual(Math.max(...agencies.slice(10).map((a) => a.score)));
    expect(table.match(/<th scope="row"/g)).toHaveLength(10);
    for (const a of [...topTen, ...recommended]) expect(a.watch_out[0]?.length, a.name).toBeGreaterThan(10);
  });

  it('carries through conditional and tiered rates including their source and date', () => {
    for (const agency of [...topTen, ...recommended]) {
      const note = agency.commission.notes;
      if (!note || note === 'unknown') continue;
      expect(body).toContain(`href="${note.source_url}" rel="nofollow noopener">${note.value}</a> <span class="src">(checked ${copy.linkDate!(note.checked_on)})`);
    }
  });

  it('shows the confirmed Bunny facts of BRIEF.md section 2 and no rating', () => {
    expect(range(recommended[0]!.commission)).toBe('25–60% of net');
    expect(body).toContain('Works with creators since 2019');
    expect(body).toContain('You can leave at any time, with no exit fee');
    expect(body).not.toMatch(/\b4\.8\b|\bratings?\b/i);
  });

  it('has a source and a date behind every known value of every agency', () => {
    const facts = (v: unknown): Record<string, unknown>[] =>
      Array.isArray(v) ? v.flatMap(facts) : v && typeof v === 'object' ? ('value' in v ? [v as Record<string, unknown>] : Object.values(v).flatMap(facts)) : [];
    const all = facts(agencies);
    expect(all.length).toBeGreaterThan(500);
    for (const f of all) {
      expect(f.source_url).toMatch(/^https?:\/\//);
      expect(f.checked_on).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    }
  });

  it('writes commission ranges without guessing', () => {
    const f = (value: number) => ({ value, source_url: 'https://a.test/', checked_on: '2026-12-29' });
    expect(range({ min_pct: 'unknown', max_pct: 'unknown', base: 'unknown' })).toBeNull();
    expect(range({ min_pct: 'unknown', max_pct: f(50), base: 'unknown' })).toBe('Up to 50%');
    expect(range({ min_pct: f(40), max_pct: f(40), base: 'unknown' })).toBe('40%');
  });
});
