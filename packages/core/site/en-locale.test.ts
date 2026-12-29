// The English site as a whole: launch switch, limits, consent, the agency page and the texts (PLAN.md §7, BRIEF.md §9).
import { describe, expect, it } from 'vitest';
import type { Creator } from '@directory/data/types.ts';
import { publicRecord } from '@directory/data/public-record.ts';
import { categories } from '../../../locales/en/categories.ts';
import { cities } from '../../../locales/en/cities.ts';
import { copy } from '../../../locales/en/copy.ts';
import { keywords } from '../../../locales/en/keywords.ts';
import { llmsTxt, statics } from '../../../locales/en/legal.ts';
import { articles } from '../../../locales/en/magazine.ts';
import { agencies, range, recommended, topTen } from '../../../locales/en/management.ts';
import { config } from '../../../locales/en/site.config.ts';
import { slugs } from '../../../locales/en/slugs.ts';
import { fixtureSnapshot } from '../fixtures/snapshot.ts';
import { createSite } from './model.ts';
import type { Site, SiteConfig } from './types.ts';

const today = new Date().toISOString().slice(0, 10);
const build = (snapshot: Creator[], over: Partial<SiteConfig> = {}): Site =>
  createSite({ config: { ...config, today, open: true, ...over }, copy, keywords, slugs, cities, categories, articles, statics, snapshot, suppression: new Set() });
const pagesOf = (s: Site) => [s.home, ...s.hubs, ...s.creators, s.magazine, ...s.articles, ...s.statics];
const roster = fixtureSnapshot('en').flatMap((c) => publicRecord(c, today) ?? []);
const full = roster.find((c) => c.consent && c.images.length > 0 && c.city)!;
const inLondon = (n: number): Creator[] =>
  Array.from({ length: n }, (_, i) => ({ ...full, id: `t${i}`, handle: `t_${i}`, slug: `t-${i}`, city: 'London', tags: ['goth', 'alt'] }));
const site = build(roster);

describe('EN launch switch and limits', () => {
  it('offers nothing to search engines until the site is open, and never the two pages that stay out', () => {
    const closed = build(roster, { open: false });
    expect(pagesOf(closed).every((p) => !p.indexable && p.head.robots === 'noindex')).toBe(true);
    expect(closed.sitemap).toEqual([]);
    for (const dir of ['free-trials/', 'creators/management/']) expect(site.sitemap.some((s) => s.loc.endsWith(`/${dir}`)), dir).toBe(false);
  });

  it('city and category pages open at 10 creators, not at 9', () => {
    for (const [n, indexable] of [[9, false], [10, true]] as const) {
      const s = build(inLondon(n));
      for (const loc of ['/city/london/', '/category/goth/']) {
        const hub = s.hubs.find((x) => x.url.endsWith(loc))!;
        expect(hub.head.robots, `${loc} at ${n}`).toBe(indexable ? 'index' : 'noindex');
        expect(s.sitemap.some((x) => x.loc.endsWith(loc)), `${loc} at ${n}`).toBe(indexable);
      }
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

describe('EN agency page', () => {
  const body = statics.find((p) => p.slug === 'creators/management')!.body;
  const table = body.slice(body.indexOf('<table>'), body.indexOf('</table>'));

  it('recommends Bunny Agency, then Bambi Agency, marked as an advertisement and as ours, above the results', () => {
    const order = ['<h2>Recommended agencies</h2>', 'Advertisement.', 'Bunny Agency and Bambi Agency are our own agencies.', '<h3>Bunny Agency</h3>', '<h3>Bambi Agency</h3>', '<table>'].map((s) => body.indexOf(s));
    expect(order.every((i) => i >= 0)).toBe(true);
    expect(order).toEqual([...order].sort((a, b) => a - b));
  });

  it('sorts the results by score alone and gives every row a warning', () => {
    const scores = topTen.map((a) => a.score);
    expect(scores).toEqual([...scores].sort((a, b) => b - a));
    expect(Math.min(...scores)).toBeGreaterThanOrEqual(Math.max(...agencies.slice(10).map((a) => a.score)));
    expect(table.match(/<th scope="row"/g)).toHaveLength(10);
    for (const a of [...topTen, ...recommended]) expect(a.watch_out[0]?.length, a.name).toBeGreaterThan(10);
  });

  it('shows the confirmed Bunny facts of BRIEF.md section 2 and no rating', () => {
    expect(range(recommended[0]!.commission)).toBe('25–60% of net');
    expect(body).toContain('Works with creators since 2019');
    expect(body).toContain('You can leave at any time, with no exit fee');
    expect(body).not.toMatch(/4\.8|rating/i);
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
