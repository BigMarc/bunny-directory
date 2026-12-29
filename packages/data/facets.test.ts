import { describe, expect, it } from 'vitest';
import { buildFacets, sortCreators } from './facets.ts';
import type { Creator } from './types.ts';

const make = (over: Partial<Creator>): Creator => ({
  id: 'x', slug: 'x-x', name: 'X', handle: 'x', platform: 'onlyfans',
  verified_adult: true, verification_source: 'agency-roster', suppressed: false,
  languages: [], tags: [], links: {}, images: [], first_seen: '2026-01-01', last_verified: '2026-08-01',
  locales: ['en'], completeness: 0, ...over,
});
// image 30 + name/handle 15 + link 15 + city 12 + 2 tags 10 = 82; place+tags+links = 3 fields → indexable
const rich = (id: string, city: string | undefined, tags: string[], over: Partial<Creator> = {}): Creator =>
  make({ id, city, tags, images: [{ hash: 'h', w: 640, h: 853, primary: true }], links: { free: 'x' }, ...over });
const thin = (id: string, city: string | undefined, tags: string[]): Creator => make({ id, city, tags });

describe('buildFacets', () => {
  it('groups renderable creators by city and by tag, sorted by key', () => {
    const { cities, categories } = buildFacets([rich('a', 'Wien', ['fit']), rich('b', 'Berlin', ['fit', 'goth']), thin('c', 'Berlin', ['alt'])]);
    expect(cities.map((c) => [c.key, c.creators.map((x) => x.id), c.indexableCount, c.indexable])).toEqual([
      ['Berlin', ['b', 'c'], 1, false],
      ['Wien', ['a'], 1, false],
    ]);
    expect(categories.map((c) => [c.key, c.creators.map((x) => x.id), c.indexableCount])).toEqual([
      ['alt', ['c'], 0],
      ['fit', ['b', 'a'], 2],
      ['goth', ['b'], 1],
    ]);
  });

  it('never includes a non-renderable creator and skips creators without a city', () => {
    const { cities, categories } = buildFacets([
      rich('bad', 'Berlin', ['fit'], { verification_source: '' }),
      rich('nocity', undefined, ['fit']),
    ]);
    expect(cities).toEqual([]);
    expect(categories.map((c) => [c.key, c.creators.map((x) => x.id)])).toEqual([['fit', ['nocity']]]);
  });

  it('marks hubs indexable at the documented thresholds', () => {
    const six = Array.from({ length: 6 }, (_, i) => rich(`c${i}`, 'Berlin', ['fit']));
    const eight = [...six, rich('c6', 'Wien', ['fit']), rich('c7', 'Wien', ['fit'])];
    expect(buildFacets(six).cities[0]?.indexable).toBe(true);
    expect(buildFacets(six).categories[0]?.indexable).toBe(false);
    expect(buildFacets(eight).categories[0]?.indexable).toBe(true);
  });

  it('emits a combo only when it has ≥ 5 indexable creators AND both parents are indexable', () => {
    // Berlin: 6 indexable (city ok). fit: 8 indexable (category ok). fit×Berlin: 6 → passes.
    // goth: 6 indexable but 6 < 8 → category not indexable → goth×Berlin absent even though 6 ≥ 5.
    // alt×Berlin: 4 fit-less → below 5 → absent.
    const pool = [
      ...Array.from({ length: 6 }, (_, i) => rich(`b${i}`, 'Berlin', ['fit', 'goth'])),
      ...Array.from({ length: 2 }, (_, i) => rich(`w${i}`, 'Wien', ['fit'])),
      ...Array.from({ length: 4 }, (_, i) => rich(`a${i}`, 'Berlin', ['alt'])),
      thin('t', 'Berlin', ['fit']), // renders in lists but does not count toward the gate
    ];
    const { combos, cities, categories } = buildFacets(pool);
    expect(cities.find((c) => c.key === 'Berlin')?.indexableCount).toBe(10);
    expect(categories.find((c) => c.key === 'goth')?.indexableCount).toBe(6);
    expect(combos.map((c) => [c.category, c.city, c.indexableCount, c.creators.length])).toEqual([['fit', 'Berlin', 6, 7]]);
  });

  it('returns no combos when nothing passes', () => {
    expect(buildFacets([rich('a', 'Berlin', ['fit'])]).combos).toEqual([]);
  });

  it('groups renderable creators by ISO country and gates country hubs at 10 indexable creators', () => {
    const pool = [
      ...Array.from({ length: 10 }, (_, i) => rich(`m${i}`, 'Guadalajara', ['fit'], { country: 'MX' })),
      ...Array.from({ length: 9 }, (_, i) => rich(`e${i}`, 'Madrid', ['fit'], { country: 'ES' })),
      thin('t', 'Madrid', ['fit']), // no country → in no country bucket
      rich('bad', 'Lima', ['fit'], { country: 'PE', verification_source: '' }),
    ];
    expect(buildFacets(pool).countries.map((c) => [c.key, c.creators.length, c.indexableCount, c.indexable])).toEqual([
      ['ES', 9, 9, false],
      ['MX', 10, 10, true],
    ]);
  });

  it('lets a locale split same-named cities by country through cityKey, for hubs and combos alike', () => {
    const key = (c: Creator): string | undefined => (c.city ? `${c.city}|${c.country ?? ''}` : undefined);
    const pool = [
      ...Array.from({ length: 8 }, (_, i) => rich(`ar${i}`, 'Córdoba', ['fit'], { country: 'AR' })),
      ...Array.from({ length: 6 }, (_, i) => rich(`es${i}`, 'Córdoba', ['fit'], { country: 'ES' })),
      rich('nocity', undefined, ['fit']),
    ];
    const { cities, combos } = buildFacets(pool, key);
    expect(cities.map((c) => [c.key, c.creators.length, c.indexable])).toEqual([['Córdoba|AR', 8, true], ['Córdoba|ES', 6, true]]);
    expect(combos.map((c) => [c.category, c.city, c.indexableCount])).toEqual([['fit', 'Córdoba|AR', 8], ['fit', 'Córdoba|ES', 6]]);
    expect(buildFacets(pool).cities.map((c) => [c.key, c.creators.length])).toEqual([['Córdoba', 14]]); // default: raw city string
  });
});

describe('sortCreators', () => {
  it('orders by activity, then recomputed completeness desc, then first_seen desc, then id asc', () => {
    const bio = 'x'.repeat(40);
    const list = [
      make({ id: 'd', activity: 'unknown', city: 'B', bio, images: [{ hash: 'h', w: 1, h: 1, primary: true }] }), // 52
      make({ id: 'c', activity: 'recent', city: 'B', first_seen: '2026-02-01' }), // 12
      make({ id: 'b', activity: 'recent', city: 'B', first_seen: '2026-03-01' }), // 12
      make({ id: 'a', activity: 'online' }), // 3
      make({ id: 'f', activity: 'recent', city: 'B', first_seen: '2026-02-01' }), // 12
      make({ id: 'e', activity: 'recent', city: 'B', bio }), // 22
    ];
    expect(sortCreators(list).map((c) => c.id)).toEqual(['a', 'e', 'b', 'c', 'f', 'd']);
  });
});
