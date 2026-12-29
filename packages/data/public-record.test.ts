import { describe, expect, it } from 'vitest';
import { publicRecord } from './public-record.ts';
import type { Creator } from './types.ts';

const TODAY = '2026-12-29';
const free = 'https://onlyfans.com/anna';
const trial = `${free}/trial/example-token`;
const vip = `${free}/c1`;
const c = (over: Partial<Creator> = {}): Creator => ({
  id: 'c', slug: 'anna-anna', name: 'Anna', handle: 'anna', platform: 'onlyfans', verified_adult: true, verification_source: 'x', suppressed: false,
  consent: '2026-12-01', city_ok: true, photo_ok: true, links_checked: '2026-12-20', city: 'Berlin', languages: [], tags: [], activity: 'online',
  links: { free, trial }, images: [{ hash: '0'.repeat(16), w: 1, h: 1, primary: true }], first_seen: '2026-01-01', last_verified: '2026-08-01', locales: ['en'], completeness: 0, ...over,
});

describe('publicRecord', () => {
  it('keeps what the creator allowed and drops the activity status', () => {
    const r = publicRecord(c(), TODAY)!;
    expect([r.city, r.images.length, r.links.trial, r.activity]).toEqual(['Berlin', 1, trial, undefined]);
    expect(r.completeness).toBeGreaterThan(0);
  });
  it('hides the city and the photo without permission', () => {
    const r = publicRecord(c({ city_ok: undefined, photo_ok: false }), TODAY)!;
    expect([r.city, r.images]).toEqual([undefined, []]);
    const invalid = publicRecord(c({ city_ok: 'false', photo_ok: 'false' } as unknown as Creator), TODAY)!;
    expect([invalid.city, invalid.images]).toEqual([undefined, []]);
  });
  it('shows a trial link for 30 days after someone opened it, and never without a date', () => {
    expect(publicRecord(c(), 'invalid')).toBeNull();
    const recent = (links_checked?: string) => publicRecord(c({ links_checked }), TODAY + 'T23:59:59Z')!.links.trial;
    expect([recent('2026-11-29'), recent('2026-11-28'), recent('2026-12-30'), recent('soon'), recent()]).toEqual([trial, undefined, undefined, undefined, undefined]);
    for (const links_checked of ['2026-12-30', '2026-11-31', '2026-00-00', 'soon']) {
      expect(publicRecord(c({ links_checked }), TODAY)?.links_checked).toBeUndefined();
    }
  });
  it('drops a record with no page link left', () => {
    expect(publicRecord(c({ links: { trial }, links_checked: undefined }), TODAY)).toBeNull();
    expect(publicRecord(c({ links: { trial } }), TODAY)).not.toBeNull();
    expect(publicRecord(c({ links: { vip } }), TODAY)).not.toBeNull();
  });
  it('rejects invalid permission records, prohibited fields and broken identifiers', () => {
    for (const patch of [
      { consent: undefined }, { consent: '2026-02-31' }, { consent: '2027-01-01' }, { consent: true },
      { age: 17 }, { age: '18' }, { age: 18.5 }, { verified_adult: false }, { verification_source: undefined }, { verification_source: ' ' }, { suppressed: true },
      { first_seen: '' }, { last_verified: 'bad' }, { name: 'Student' }, { tags: ['teen'] }, { bio: 'jung' },
      { platform: 'other' }, { slug: '../test' }, { handle: 'bad name' },
    ]) expect(publicRecord(c(patch as Partial<Creator>), TODAY)).toBeNull();
  });
  it('accepts only direct platform destinations and cannot show a trial in a different slot', () => {
    for (const bad of [
      'example', 'javascript:void(0)', 'http://onlyfans.com/anna', 'https://onlyfans.com.invalid/anna',
      'https://x@onlyfans.com/anna', 'https://onlyfans.com:444/anna', 'https://fansly.com/anna',
      'https://onlyfans.com/', 'https://onlyfans.com/elsewhere', trial, free + '?private=1', free + '#token',
    ]) expect(publicRecord(c({ links: { free: bad } }), TODAY)).toBeNull();
    expect(publicRecord(c({ links: { trial: free } }), TODAY)).toBeNull();
    for (const same of [free, free + '/', free + '#offer', 'https://www.onlyfans.com/ANNA/?x=1']) {
      expect(publicRecord(c({ links: { free, vip: same } }), TODAY)).toBeNull();
    }
    expect(publicRecord(c({ links: { free, vip }, country: 'UK?' }), TODAY)).toMatchObject({ links: { free, vip }, country: undefined });
    expect(publicRecord(c({ platform: 'fansly', links: { free: 'https://www.fansly.com/anna/' } }), TODAY)).not.toBeNull();
    const social = { platform: 'instagram', url: 'https://instagram.com/anna' };
    const r = publicRecord(c({
      links: { free, socials: [social, { ...social, url: social.url + '?private=1' }, { ...social, url: 'javascript:void(0)' }, { ...social, url: 'https://other.invalid/anna' }] },
      tags: ['fit', 'fit', 'unknown'], languages: ['en', 'en', 'unknown'],
    }), TODAY)!;
    expect(r.links.socials).toEqual([social]);
    expect(r.tags).toEqual(['fit']);
    expect(r.languages).toEqual(['en']);
  });
});
