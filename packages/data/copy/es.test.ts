import { describe, expect, it } from 'vitest';
import { containsBannedPattern } from '../index-gates.ts';
import { similarity } from '../similarity.ts';
import type { Creator } from '../types.ts';
import { es } from './es.ts';
import { BLOCKS, buildCreatorProse, buildSlots, wordCount } from './index.ts';

const make = (over: Partial<Creator>): Creator => ({
  id: 'es-1', slug: 'lucia-lucia_mx', name: 'Lucía', handle: 'lucia_mx', platform: 'onlyfans',
  verified_adult: true, verification_source: 'agency-roster', suppressed: false,
  languages: [], tags: [], links: {}, images: [{ hash: 'h', w: 640, h: 853, primary: true }],
  first_seen: '2026-03-14', last_verified: '2026-08-02', locales: ['es'], completeness: 0, ...over,
});

const full = make({
  city: 'Madrid', country: 'ES', languages: ['es', 'en'], tags: ['blonde', 'fit', 'tattooed'],
  links: { free: 'f', trial: 't', vip: 'v', socials: [{ platform: 'instagram', url: 'i' }, { platform: 'x', url: 'x' }] },
  activity: 'online',
});

const DIMS: Record<string, Partial<Creator>> = {
  place: { city: 'Bogotá', country: 'CO' },
  languages: { languages: ['es'] },
  tags: { tags: ['fit'] },
  links: { links: { free: 'f' } },
  socials: { links: { socials: [{ platform: 'instagram', url: 'i' }] } },
  activity: { activity: 'recent' },
};

describe('Spanish deck', () => {
  it('produces at least 150 words for a fully populated creator, from the real fields', () => {
    const prose = buildCreatorProse(full, 'es')!;
    expect(wordCount(prose)).toBeGreaterThanOrEqual(150);
    expect(prose).toContain('Lucía');
    expect(prose).toContain('Madrid, España');
    expect(prose).toContain('tatuada');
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
            const prose = buildCreatorProse(make({ ...patch, id: `es-${seed}` }), 'es');
            expect(prose, `${keys[a]}+${keys[b]}+${keys[c]}`).not.toBeNull();
            expect(wordCount(prose!), `${keys[a]}+${keys[b]}+${keys[c]} seed ${seed}`).toBeGreaterThanOrEqual(150);
          }
        }
  });

  it('keeps two creators that differ only in city, tags and link types under 80% 5-gram similarity', () => {
    const other = { ...full, city: 'Ciudad de México', country: 'MX', tags: ['curvy', 'goth'], links: { vip: 'v', socials: full.links.socials } };
    expect(similarity(buildCreatorProse(full, 'es')!, buildCreatorProse(other, 'es')!)).toBeLessThan(0.8);
  });

  it('keeps two otherwise identical creators with different ids well under 80%', () => {
    expect(similarity(buildCreatorProse(full, 'es')!, buildCreatorProse({ ...full, id: 'es-2' }, 'es')!)).toBeLessThan(0.8);
  });

  it('never emits a Spanish or base banned pattern, for any variant', () => {
    for (let i = 0; i < 200; i++) {
      const prose = buildCreatorProse({ ...full, id: `seed-${i}` }, 'es')!;
      expect(containsBannedPattern(prose, 'es'), prose).toBe(false);
    }
  });

  it('ships 12 authored variants per block and every variant renders', () => {
    const s = buildSlots(full, es);
    for (const block of BLOCKS) {
      expect(es.blocks[block], block).toHaveLength(12);
      for (const v of es.blocks[block]) {
        const text = v(s);
        expect(text.trim().length).toBeGreaterThan(40);
        expect(text.charAt(0), text).toBe(text.charAt(0).toUpperCase()); // sentence-initial slots are capitalised
      }
    }
  });

  it('bakes Spanish display strings: dates, lists with y/e, tenure', () => {
    const s = buildSlots(full, es);
    expect(s.listedSince).toBe('marzo de 2026');
    expect(s.verifiedOn).toBe('agosto de 2026');
    expect(s.tenurePhrase).toBe('cinco meses');
    expect(s.languageList).toBe('español e inglés');
    expect(s.tagList).toBe('rubia, fitness y tatuada');
    expect(s.linkPhrase).toBe('una página gratis, una prueba gratuita y una página VIP');
    expect(s.socialList).toBe('Instagram y X');
    expect(s.platform).toBe('OnlyFans');
    expect(es.list(['X', 'Instagram'])).toBe('X e Instagram');
    expect(es.list(['agua', 'hielo'])).toBe('agua y hielo');
    expect(buildSlots(make({ platform: 'fansly' }), es).platform).toBe('Fansly');
    expect(buildSlots(make({ first_seen: '2026-08-01' }), es).tenurePhrase).toBe('menos de un mes');
    expect(buildSlots(make({ first_seen: '2026-07-01' }), es).tenurePhrase).toBe('un mes');
    expect(buildSlots(make({ first_seen: '2025-06-01' }), es).tenurePhrase).toBe('14 meses');
    expect(buildSlots(make({ tags: ['milf'] }), es).tagList).toBe('MILF');
  });
});
