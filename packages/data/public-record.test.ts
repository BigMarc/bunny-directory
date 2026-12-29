import { describe, expect, it } from 'vitest';
import { publicRecord } from './public-record.ts';
import type { Creator } from './types.ts';

const TODAY = '2026-12-29';
const c = (over: Partial<Creator> = {}): Creator => ({
  id: 'c', slug: 'anna-anna', name: 'Anna', handle: 'anna', platform: 'onlyfans', verified_adult: true, verification_source: 'x', suppressed: false,
  consent: '2026-12-01', city_ok: true, photo_ok: true, links_checked: '2026-12-20', city: 'Berlin', languages: [], tags: [], activity: 'online',
  links: { free: 'f', trial: 't' }, images: [{ hash: 'h', w: 1, h: 1, primary: true }], first_seen: '2026-01-01', last_verified: '2026-08-01', locales: ['en'], completeness: 0, ...over,
});

describe('publicRecord', () => {
  it('keeps what the creator allowed and drops the activity status', () => {
    const r = publicRecord(c(), TODAY)!;
    expect([r.city, r.images.length, r.links.trial, r.activity]).toEqual(['Berlin', 1, 't', undefined]);
    expect(r.completeness).toBeGreaterThan(0);
  });
  it('hides the city and the photo without permission', () => {
    const r = publicRecord(c({ city_ok: undefined, photo_ok: false }), TODAY)!;
    expect([r.city, r.images]).toEqual([undefined, []]);
  });
  it('shows a trial link for 30 days after someone opened it, and never without a date', () => {
    const trial = (links_checked?: string) => publicRecord(c({ links_checked }), TODAY)!.links.trial;
    expect([trial('2026-11-29'), trial('2026-11-28'), trial('2026-12-30'), trial('soon'), trial()]).toEqual(['t', undefined, undefined, undefined, undefined]);
  });
  it('drops a record with no page link left', () => {
    expect(publicRecord(c({ links: { trial: 't' }, links_checked: undefined }), TODAY)).toBeNull();
    expect(publicRecord(c({ links: { trial: 't' } }), TODAY)).not.toBeNull();
    expect(publicRecord(c({ links: { vip: 'v' } }), TODAY)).not.toBeNull();
  });
});
