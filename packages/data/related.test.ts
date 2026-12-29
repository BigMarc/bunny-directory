import { describe, expect, it } from 'vitest';
import { relatedCreators, relatedScore } from './related.ts';
import type { Creator } from './types.ts';

const make = (over: Partial<Creator>): Creator => ({
  id: 'x', slug: 'x-x', name: 'X', handle: 'x', platform: 'onlyfans',
  verified_adult: true, verification_source: 'agency-roster', suppressed: false, consent: '2026-01-01',
  languages: [], tags: [], links: {}, images: [], first_seen: '2026-01-01', last_verified: '2026-08-01',
  locales: ['en'], completeness: 0, ...over,
});

const target = make({ id: 't', city: 'Berlin', country: 'DE', tags: ['fit', 'blonde'], languages: ['de', 'en'] });

describe('relatedScore', () => {
  it('adds +5 city, +3 per shared tag, +2 shared language, +1 country, +1 activity known', () => {
    expect(relatedScore(target, make({ id: 'a', city: 'Berlin' }))).toBe(5);
    expect(relatedScore(target, make({ id: 'a', tags: ['fit', 'fit', 'blonde', 'goth'] }))).toBe(6);
    expect(relatedScore(target, make({ id: 'a', languages: ['en', 'de'] }))).toBe(2);
    expect(relatedScore(target, make({ id: 'a', country: 'DE' }))).toBe(1);
    expect(relatedScore(target, make({ id: 'a', activity: 'online' }))).toBe(1);
    expect(relatedScore(target, make({ id: 'a', activity: 'unknown' }))).toBe(0);
    expect(relatedScore(target, make({ id: 'a', city: 'Berlin', country: 'DE', tags: ['fit'], languages: ['de'], activity: 'recent' }))).toBe(12);
  });
});

describe('relatedCreators', () => {
  it('excludes the target, ranks by score, tiebreaks by id ascending, takes six', () => {
    const pool = [
      target,
      make({ id: 'z-low' }),
      make({ id: 'b-city', city: 'Berlin' }),
      make({ id: 'a-city', city: 'Berlin' }),
      make({ id: 'c-tags', tags: ['fit', 'blonde'] }),
      make({ id: 'd-lang', languages: ['de'] }),
      make({ id: 'e-country', country: 'DE' }),
      make({ id: 'f-act', activity: 'online' }),
      make({ id: 'g-zero' }),
    ];
    expect(relatedCreators(target, pool).map((c) => c.id)).toEqual(['c-tags', 'a-city', 'b-city', 'd-lang', 'e-country', 'f-act']);
  });

  it('never returns a non-renderable creator', () => {
    const pool = [target, make({ id: 'bad', city: 'Berlin', verification_source: '' }), make({ id: 'unrelated' }), make({ id: 'ok', city: 'Berlin' })];
    expect(relatedCreators(target, pool).map((c) => c.id)).toEqual(['ok']);
  });

  it('is deterministic across 1,000 randomised fixtures regardless of pool order', () => {
    let seed = 12345;
    const rnd = () => (seed = (seed * 1664525 + 1013904223) >>> 0) / 2 ** 32;
    const pick = <T,>(arr: T[]) => arr[Math.floor(rnd() * arr.length)]!;
    const cities = ['Berlin', 'Wien', 'Zürich', 'Hamburg', undefined];
    const tags = ['fit', 'blonde', 'goth', 'milf', 'petite', 'alt'];
    const langs = ['de', 'en', 'fr'];
    const pool: Creator[] = Array.from({ length: 1000 }, (_, i) =>
      make({
        id: `c${i}`,
        city: pick(cities),
        country: pick(['DE', 'AT', 'CH']),
        tags: [pick(tags), pick(tags)].filter((t, j, a) => a.indexOf(t) === j),
        languages: [pick(langs)],
        activity: pick(['online', 'recent', 'unknown', undefined]),
      }),
    );
    const shuffle = <T,>(arr: T[]) => [...arr].sort(() => rnd() - 0.5);
    for (let i = 0; i < 1000; i += 7) {
      const t = pool[i]!;
      const first = relatedCreators(t, pool).map((c) => c.id);
      const second = relatedCreators(t, shuffle(pool)).map((c) => c.id);
      expect(second, t.id).toEqual(first);
      expect(first).toHaveLength(6);
      expect(first).not.toContain(t.id);
    }
  });
});
