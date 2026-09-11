import { describe, expect, it } from 'vitest';
import { containsBannedPattern } from '../index-gates.ts';
import { similarity } from '../similarity.ts';
import type { Creator } from '../types.ts';
import { fr } from './fr.ts';
import { BLOCKS, buildCreatorProse, buildSlots, wordCount } from './index.ts';

const make = (over: Partial<Creator>): Creator => ({
  id: 'fr-1', slug: 'lea-lea_paris', name: 'Léa', handle: 'lea_paris', platform: 'onlyfans',
  verified_adult: true, verification_source: 'agency-roster', suppressed: false,
  languages: [], tags: [], links: {}, images: [{ hash: 'h', w: 640, h: 853, primary: true }],
  first_seen: '2026-03-14', last_verified: '2026-08-02', locales: ['fr'], completeness: 0, ...over,
});

const full = make({
  city: 'Paris', country: 'FR', languages: ['fr', 'en'], tags: ['blonde', 'fit', 'tattooed'],
  links: { free: 'f', trial: 't', vip: 'v', socials: [{ platform: 'instagram', url: 'i' }, { platform: 'x', url: 'x' }] },
  activity: 'online',
});

const DIMS: Record<string, Partial<Creator>> = {
  place: { city: 'Lyon', country: 'FR' },
  languages: { languages: ['fr'] },
  tags: { tags: ['fit'] },
  links: { links: { free: 'f' } },
  socials: { links: { socials: [{ platform: 'instagram', url: 'i' }] } },
  activity: { activity: 'recent' },
};

describe('French deck', () => {
  it('produces at least 150 words for a fully populated creator, from the real fields', () => {
    const prose = buildCreatorProse(full, 'fr')!;
    expect(wordCount(prose)).toBeGreaterThanOrEqual(150);
    expect(prose).toContain('Léa');
    expect(prose).toContain('Paris, France');
    expect(prose).toContain('tatouée');
    expect(prose).toContain('OnlyFans');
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
            const prose = buildCreatorProse(make({ ...patch, id: `fr-${seed}` }), 'fr');
            expect(prose, `${keys[a]}+${keys[b]}+${keys[c]}`).not.toBeNull();
            expect(wordCount(prose!), `${keys[a]}+${keys[b]}+${keys[c]} seed ${seed}`).toBeGreaterThanOrEqual(150);
          }
        }
  });

  it('keeps two creators that differ only in city, tags and link types under 80% 5-gram similarity', () => {
    const other = { ...full, city: 'Marseille', tags: ['curvy', 'goth'], links: { vip: 'v', socials: full.links.socials } };
    expect(similarity(buildCreatorProse(full, 'fr')!, buildCreatorProse(other, 'fr')!)).toBeLessThan(0.8);
  });

  it('keeps two otherwise identical creators with different ids well under 80%', () => {
    expect(similarity(buildCreatorProse(full, 'fr')!, buildCreatorProse({ ...full, id: 'fr-2' }, 'fr')!)).toBeLessThan(0.8);
  });

  it('never emits a French or base banned pattern, for any variant', () => {
    for (let i = 0; i < 200; i++) {
      const prose = buildCreatorProse({ ...full, id: `seed-${i}` }, 'fr')!;
      expect(containsBannedPattern(prose, 'fr'), prose).toBe(false);
    }
    for (const label of Object.values(fr.tagLabels)) expect(containsBannedPattern(label, 'fr'), label).toBe(false);
  });

  it('ships 12 authored variants per block, every variant renders and is at least 35 words', () => {
    const s = buildSlots(full, fr);
    for (const block of BLOCKS) {
      expect(fr.blocks[block], block).toHaveLength(12);
      for (const v of fr.blocks[block]) {
        const text = v(s);
        expect(wordCount(text), text).toBeGreaterThanOrEqual(35);
        expect(text.charAt(0), text).toBe(text.charAt(0).toUpperCase());
      }
    }
  });

  it('bakes French display strings: dates, lists, tenure, platform', () => {
    const s = buildSlots(full, fr);
    expect(s.listedSince).toBe('mars 2026');
    expect(s.verifiedOn).toBe('août 2026');
    expect(s.tenurePhrase).toBe('cinq mois');
    expect(s.languageList).toBe('français et anglais');
    expect(s.tagList).toBe('blonde, fitness et tatouée');
    expect(s.linkPhrase).toBe('une page gratuite, un essai gratuit et une page VIP');
    expect(s.socialList).toBe('Instagram et X');
    expect(s.platform).toBe('OnlyFans');
    expect(s.place).toBe('Paris, France');
    expect(buildSlots(make({ platform: 'other' }), fr).platform).toBe('sa plateforme');
    expect(buildSlots(make({ first_seen: '2026-08-01' }), fr).tenurePhrase).toBe("moins d'un mois");
    expect(buildSlots(make({ first_seen: '2026-07-01' }), fr).tenurePhrase).toBe('un mois');
    expect(buildSlots(make({ first_seen: '2025-06-01' }), fr).tenurePhrase).toBe('14 mois');
    expect(buildSlots(make({ tags: ['milf', 'girl-next-door'] }), fr).tagList).toBe("MILF et fille d'à côté");
  });
});
