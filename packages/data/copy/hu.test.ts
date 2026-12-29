import { describe, expect, it } from 'vitest';
import { containsBannedPattern } from '../index-gates.ts';
import { similarity } from '../similarity.ts';
import type { Creator } from '../types.ts';
import { hu } from './hu.ts';
import { BLOCKS, buildCreatorProse, buildSlots, wordCount } from './index.ts';

const make = (over: Partial<Creator>): Creator => ({
  id: 'hu-1', slug: 'vivien-vivien_k', name: 'Vivien', handle: 'vivien_k', platform: 'onlyfans',
  verified_adult: true, verification_source: 'agency-roster', suppressed: false,
  languages: [], tags: [], links: {}, images: [{ hash: 'h', w: 640, h: 853, primary: true }],
  first_seen: '2026-03-14', last_verified: '2026-08-02', locales: ['hu'], completeness: 0, ...over,
});

const full = make({
  city: 'Budapest', country: 'HU', languages: ['hu', 'en'], tags: ['blonde', 'fit', 'tattooed'],
  links: { free: 'f', trial: 't', vip: 'v', socials: [{ platform: 'instagram', url: 'i' }, { platform: 'x', url: 'x' }] },
  activity: 'online',
});

const DIMS: Record<string, Partial<Creator>> = {
  place: { city: 'Győr', country: 'HU' },
  languages: { languages: ['hu'] },
  tags: { tags: ['fit'] },
  links: { links: { free: 'f' } },
  socials: { links: { socials: [{ platform: 'instagram', url: 'i' }] } },
  activity: { activity: 'recent' },
};

describe('Hungarian deck', () => {
  it('produces at least 150 words for a fully populated creator, from the real fields', () => {
    const prose = buildCreatorProse(full, 'hu')!;
    expect(wordCount(prose)).toBeGreaterThanOrEqual(150);
    expect(prose).toContain('Vivien');
    expect(prose).toContain('Budapest');
    expect(prose).not.toContain('Budapest, Magyarország'); // homeCountry: city alone
    expect(prose).toContain('tetovált');
    expect(prose).toContain('az OnlyFans platformon');
  });

  it('clears 150 words for every combination of exactly three varying fields', () => {
    const keys = Object.keys(DIMS);
    for (let a = 0; a < keys.length; a++)
      for (let b = a + 1; b < keys.length; b++)
        for (let c = b + 1; c < keys.length; c++) {
          const patch = { ...DIMS[keys[a]!], ...DIMS[keys[b]!], ...DIMS[keys[c]!] };
          if (keys.slice(a).includes('links') && keys.slice(a).includes('socials') && 'links' in patch) {
            patch.links = { ...DIMS.links!.links, ...DIMS.socials!.links };
          }
          for (let seed = 0; seed < 12; seed++) {
            const prose = buildCreatorProse(make({ ...patch, id: `hu-${seed}` }), 'hu');
            expect(prose, `${keys[a]}+${keys[b]}+${keys[c]}`).not.toBeNull();
            expect(wordCount(prose!), `${keys[a]}+${keys[b]}+${keys[c]} seed ${seed}`).toBeGreaterThanOrEqual(150);
          }
        }
  });

  it('keeps two creators that differ only in city, tags and link types under 80% 5-gram similarity', () => {
    const other = { ...full, city: 'Debrecen', tags: ['curvy', 'goth'], links: { vip: 'v', socials: full.links.socials } };
    expect(similarity(buildCreatorProse(full, 'hu')!, buildCreatorProse(other, 'hu')!)).toBeLessThan(0.8);
  });

  it('keeps two otherwise identical creators with different ids well under 80%', () => {
    expect(similarity(buildCreatorProse(full, 'hu')!, buildCreatorProse({ ...full, id: 'hu-2' }, 'hu')!)).toBeLessThan(0.8);
  });

  it('never emits a Hungarian or base banned pattern, for any variant', () => {
    for (let i = 0; i < 200; i++) {
      const prose = buildCreatorProse({ ...full, id: `seed-${i}` }, 'hu')!;
      expect(containsBannedPattern(prose, 'hu'), prose).toBe(false);
    }
  });

  // Both article arms, on purpose: `az` before a vowel, `a` before a consonant. Swept over two slot sets rather
  // than left to whichever tag the fixture happens to produce — that dependence is what made this go red before.
  const VOWEL_INITIAL = make({ ...full, tags: ['alt', 'asian', 'ebony'], city: 'Eger' }); // Alternatív, Ázsiai, Ebony
  it.each([
    ['consonant-initial slots', full, 'szőke'],
    ['vowel-initial slots', VOWEL_INITIAL, 'alternatív'],
  ])('ships 12 authored variants per block and every variant renders, with %s', (_label, creator, expectedFirstTag) => {
    const s = buildSlots(creator, hu);
    expect(s.firstTag).toBe(expectedFirstTag);
    for (const block of BLOCKS) {
      expect(hu.blocks[block], block).toHaveLength(12);
      for (const v of hu.blocks[block]) {
        const text = v(s);
        expect(text.trim().length).toBeGreaterThan(40);
        expect(text.charAt(0), text).toBe(text.charAt(0).toUpperCase()); // sentence-initial slots are capitalised
        // Only the "a" + vowel direction is assertable: `az` is also a demonstrative pronoun ("ha ez nem pont az
        // lenne"), so "az" before a consonant is often correct and cannot be distinguished by a regex.
        expect(text, text).not.toMatch(/\b[aA] [aáeéiíoóöőuúüű]/); // never "a apró"
      }
    }
  });

  it('bakes Hungarian display strings: dates, lists, tenure, articles', () => {
    const s = buildSlots(full, hu);
    expect(s.place).toBe('Budapest');
    expect(buildSlots(make({ city: 'Wien', country: 'AT' }), hu).place).toBe('Wien, Ausztria');
    expect(buildSlots(make({ country: 'HU' }), hu).place).toBe('Magyarország');
    expect(s.listedSince).toBe('2026. március');
    expect(s.verifiedOn).toBe('2026. augusztus');
    expect(s.tenurePhrase).toBe('öt hónapja');
    expect(s.languageList).toBe('magyar és angol');
    expect(s.tagList).toBe('szőke, fitness és tetovált');
    expect(s.linkPhrase).toBe('ingyenes oldal, ingyenes próba és VIP oldal');
    expect(s.socialList).toBe('Instagram és X');
    expect(s.platform).toBe('az OnlyFans');
    expect(buildSlots(make({ platform: 'fansly' }), hu).platform).toBe('a Fansly');
    expect(buildSlots(make({ first_seen: '2026-08-01' }), hu).tenurePhrase).toBe('kevesebb mint egy hónapja');
    expect(buildSlots(make({ first_seen: '2026-07-01' }), hu).tenurePhrase).toBe('egy hónapja');
    expect(buildSlots(make({ first_seen: '2025-06-01' }), hu).tenurePhrase).toBe('14 hónapja');
    expect(buildSlots(make({ tags: ['milf'] }), hu).tagList).toBe('MILF');
  });
});
