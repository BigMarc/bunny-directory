import { describe, expect, it } from 'vitest';
import { containsBannedPattern } from '../index-gates.ts';
import { similarity } from '../similarity.ts';
import type { Creator } from '../types.ts';
import { de } from './de.ts';
import { BLOCKS, buildCreatorProse, buildSlots, wordCount } from './index.ts';

const make = (over: Partial<Creator>): Creator => ({
  id: 'de-1', slug: 'lena-lena_b', name: 'Lena', handle: 'lena_b', platform: 'onlyfans',
  verified_adult: true, verification_source: 'agency-roster', suppressed: false,
  languages: [], tags: [], links: {}, images: [{ hash: 'h', w: 640, h: 853, primary: true }],
  first_seen: '2026-03-14', last_verified: '2026-08-02', locales: ['de'], completeness: 0, ...over,
});

const full = make({
  city: 'Berlin', country: 'DE', languages: ['de', 'en'], tags: ['blonde', 'fit', 'tattooed'],
  links: { free: 'f', trial: 't', vip: 'v', socials: [{ platform: 'instagram', url: 'i' }, { platform: 'x', url: 'x' }] },
  activity: 'online',
});

const DIMS: Record<string, Partial<Creator>> = {
  place: { city: 'Köln', country: 'DE' },
  languages: { languages: ['de'] },
  tags: { tags: ['fit'] },
  links: { links: { free: 'f' } },
  socials: { links: { socials: [{ platform: 'instagram', url: 'i' }] } },
  activity: { activity: 'recent' },
};

describe('German deck', () => {
  it('produces at least 150 words for a fully populated creator, from the real fields', () => {
    const prose = buildCreatorProse(full, 'de')!;
    expect(wordCount(prose)).toBeGreaterThanOrEqual(150);
    expect(prose).toContain('Lena');
    expect(prose).toContain('Berlin');
    expect(prose).not.toContain('Berlin, Deutschland'); // homeCountry DE — the country is redundant for a German city
    expect(prose).toContain('tattoos');
    expect(prose).toContain('auf OnlyFans');
  });

  it('clears 150 words for every combination of exactly three varying fields, for every seed', () => {
    const keys = Object.keys(DIMS);
    for (let a = 0; a < keys.length; a++)
      for (let b = a + 1; b < keys.length; b++)
        for (let c = b + 1; c < keys.length; c++) {
          const patch = { ...DIMS[keys[a]!], ...DIMS[keys[b]!], ...DIMS[keys[c]!] };
          if (keys.slice(a).includes('links') && keys.slice(a).includes('socials') && 'links' in patch) {
            patch.links = { ...DIMS.links!.links, ...DIMS.socials!.links };
          }
          for (let seed = 0; seed < 12; seed++) {
            const prose = buildCreatorProse(make({ ...patch, id: `de-${seed}` }), 'de');
            expect(prose, `${keys[a]}+${keys[b]}+${keys[c]}`).not.toBeNull();
            expect(wordCount(prose!), `${keys[a]}+${keys[b]}+${keys[c]} seed ${seed}`).toBeGreaterThanOrEqual(150);
          }
        }
  });

  it('keeps two creators that differ only in city, tags and link types under 80% 5-gram similarity', () => {
    const other = { ...full, city: 'München', tags: ['curvy', 'goth'], links: { vip: 'v', socials: full.links.socials } };
    expect(similarity(buildCreatorProse(full, 'de')!, buildCreatorProse(other, 'de')!)).toBeLessThan(0.8);
  });

  it('keeps two otherwise identical creators with different ids well under 80%', () => {
    expect(similarity(buildCreatorProse(full, 'de')!, buildCreatorProse({ ...full, id: 'de-2' }, 'de')!)).toBeLessThan(0.8);
  });

  it('never emits a German or base banned pattern, for any variant', () => {
    for (let i = 0; i < 200; i++) {
      const prose = buildCreatorProse({ ...full, id: `seed-${i}` }, 'de')!;
      expect(containsBannedPattern(prose, 'de'), prose).toBe(false);
    }
  });

  it('ships 12 authored variants per block, every variant renders and starts with a capital', () => {
    const s = buildSlots(full, de);
    for (const block of BLOCKS) {
      expect(de.blocks[block], block).toHaveLength(12);
      for (const v of de.blocks[block]) {
        const text = v(s);
        expect(wordCount(text), text).toBeGreaterThanOrEqual(30);
        expect(text.charAt(0), text).toBe(text.charAt(0).toUpperCase());
      }
    }
  });

  it('bakes German display strings: dates, lists, tenure, activity predicates', () => {
    const s = buildSlots(full, de);
    expect(s.listedSince).toBe('März 2026');
    expect(s.verifiedOn).toBe('August 2026');
    expect(s.tenurePhrase).toBe('fünf Monaten');
    expect(s.languageList).toBe('Deutsch und Englisch');
    expect(s.tagList).toBe('blond, fitness und tattoos');
    expect(s.linkPhrase).toBe('eine kostenlose Seite, ein Probeabo und eine VIP-Seite');
    expect(s.socialList).toBe('Instagram und X');
    expect(s.platform).toBe('OnlyFans');
    expect(s.activityPhrase).toBe('war bei unserer letzten Prüfung online');
    expect(buildSlots(make({ first_seen: '2026-08-01' }), de).tenurePhrase).toBe('weniger als einem Monat');
    expect(buildSlots(make({ first_seen: '2026-07-01' }), de).tenurePhrase).toBe('einem Monat');
    expect(buildSlots(make({ first_seen: '2025-06-01' }), de).tenurePhrase).toBe('14 Monaten');
    expect(buildSlots(make({ tags: ['milf'] }), de).tagList).toBe('MILF');
    expect(buildSlots(make({ country: 'CH' }), de).place).toBe('Schweiz');
    expect(buildSlots(make({ city: 'Zürich', country: 'CH' }), de).place).toBe('Zürich, Schweiz'); // non-home country stays named
    expect(buildSlots(make({ city: 'Berlin', country: 'DE' }), de).place).toBe('Berlin');
  });
});
