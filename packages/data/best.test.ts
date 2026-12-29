import { describe, expect, it } from 'vitest';
import { bestRanking, bestScore } from './best.ts';
import type { Creator } from './types.ts';

const make = (over: Partial<Creator>): Creator => ({
  id: 'c', slug: 'anna-anna', name: 'Anna', handle: 'anna', platform: 'onlyfans', verified_adult: true, verification_source: 'x', suppressed: false, consent: '2026-01-01',
  bio: 'b'.repeat(40), city: 'Budapest', country: 'HU', languages: ['hu'], tags: ['fit', 'blonde'], links: { free: 'f', socials: [{ platform: 'x', url: 'u' }] },
  images: [{ hash: 'h', w: 640, h: 853, primary: true }], activity: 'online', first_seen: '2024-01-01', last_verified: '2026-09-01', locales: ['hu'], completeness: 0, ...over,
});

describe('bestScore', () => {
  it('weights completeness 0.4, activity 0.3, verification recency 0.2, tenure 0.1', () => {
    expect(bestScore(make({}), '2026-09-01')).toBeCloseTo(100 * 0.4 + 100 * 0.3 + 100 * 0.2 + 100 * 0.1);
    expect(bestScore(make({ activity: 'recent' }), '2026-09-01')).toBeCloseTo(40 + 18 + 20 + 10);
    expect(bestScore(make({ activity: 'unknown', first_seen: '2026-09-01' }), '2026-09-01')).toBeCloseTo(97 * 0.4 + 0 + 20 + 0);
    expect(bestScore(make({ last_verified: '2025-09-01' }), '2026-09-01')).toBeCloseTo(40 + 30 + 0 + 10);
    expect(bestScore(make({ last_verified: '2027-01-01' }), '2026-09-01')).toBeCloseTo(100); // future dates clamp, never go negative
  });
});

describe('bestRanking', () => {
  const pool = [make({ id: 'b', activity: 'recent' }), make({ id: 'a', activity: 'recent' }), make({ id: 'z' }), make({ id: 'thin', images: [], tags: [], bio: undefined })];
  it('ranks indexable creators by score, tiebreaks by id, and caps the list', () => {
    expect(bestRanking(pool, '2026-09-01').map((c) => c.id)).toEqual(['z', 'a', 'b']);
    expect(bestRanking(pool, '2026-09-01', 2).map((c) => c.id)).toEqual(['z', 'a']);
  });
  it('is deterministic across shuffled input', () => {
    const shuffled = [...pool].reverse();
    expect(bestRanking(shuffled, '2026-09-01').map((c) => c.id)).toEqual(bestRanking(pool, '2026-09-01').map((c) => c.id));
  });
});
