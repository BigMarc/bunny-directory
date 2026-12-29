import { describe, expect, it } from 'vitest';
import { containsBannedPattern } from '@directory/data/index-gates.ts';
import { isCreatorIndexable, isRenderable } from '@directory/data/index-gates.ts';
import { fixtureSnapshot } from './snapshot.ts';

describe('fixtureSnapshot', () => {
  const snap = fixtureSnapshot('hu', 48);
  it('is deterministic and renderable, with a mix of indexable and thin records', () => {
    expect(JSON.stringify(fixtureSnapshot('hu', 48))).toBe(JSON.stringify(snap));
    expect(snap).toHaveLength(48);
    expect(new Set(snap.map((c) => c.slug)).size).toBe(48);
    expect(snap.filter((c) => !isRenderable(c)).map((c) => c.consent)).toEqual([undefined, undefined, undefined, undefined]); // 4 of 48 without consent
    const indexable = snap.filter(isCreatorIndexable).length;
    expect(indexable).toBeGreaterThan(30);
    expect(indexable).toBeLessThan(48);
  });
  it('never trips a banned pattern in any field', () => {
    for (const c of snap) for (const v of [c.name, c.handle, c.slug, c.bio ?? '', ...c.tags]) expect(containsBannedPattern(v, 'hu'), v).toBe(false);
  });
  it('spreads the Spanish profile over both Córdobas and several countries, clean of banned patterns', () => {
    const es = fixtureSnapshot('es', 160);
    expect(JSON.stringify(fixtureSnapshot('es', 160))).toBe(JSON.stringify(es));
    const cordoba = new Set(es.filter((c) => c.city === 'Córdoba').map((c) => c.country));
    expect([...cordoba].sort()).toEqual(['AR', 'ES']);
    expect(new Set(es.map((c) => c.country)).size).toBeGreaterThan(5);
    expect(es.some((c) => !c.city && c.country)).toBe(true);
    for (const c of es) for (const v of [c.name, c.handle, c.slug, c.bio ?? '', ...c.tags]) expect(containsBannedPattern(v, 'es'), v).toBe(false);
  });
});
