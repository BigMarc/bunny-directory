import { describe, expect, it } from 'vitest';
import { slugify } from './slug.ts';

describe('slugify', () => {
  it('transliterates every Hungarian accent (prompts/14: Győr → gyor, Nyíregyháza → nyiregyhaza)', () => {
    expect(slugify('Győr')).toBe('gyor');
    expect(slugify('Nyíregyháza')).toBe('nyiregyhaza');
    expect(slugify('Székesfehérvár')).toBe('szekesfehervar');
    expect(slugify('Vörös hajú')).toBe('voros-haju');
    expect(slugify('őűáéíóöúü')).toBe('ouaeioouu');
  });
  it('handles letters that do not decompose, and trims separators', () => {
    expect(slugify('Straße')).toBe('strasse');
    expect(slugify('Łódź')).toBe('lodz');
    expect(slugify(' München / Ost ')).toBe('munchen-ost');
    expect(slugify('Ærø')).toBe('aero');
    expect(slugify('Đakovo')).toBe('dakovo');
    expect(slugify('Œuvre')).toBe('oeuvre');
  });
});
