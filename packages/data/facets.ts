import { score } from './completeness.ts';
import { isCategoryHubIndexable, isCityHubIndexable, isComboIndexable, isCountryHubIndexable, isCreatorIndexable, isRenderable } from './index-gates.ts';
import type { Creator } from './types.ts';

export type FacetEntry = { key: string; creators: Creator[]; indexableCount: number; indexable: boolean };
export type ComboEntry = { category: string; city: string; creators: Creator[]; indexableCount: number };
/** `countries` is keyed by ISO code; only locales with country hubs (prompts/13) render it. */
export type Facets = { cities: FacetEntry[]; categories: FacetEntry[]; combos: ComboEntry[]; countries: FacetEntry[] };

const ACTIVITY_RANK = { online: 0, recent: 1, unknown: 2 } as const;

/** Deterministic list order: activity, completeness desc, first_seen desc, id asc. */
export function sortCreators(list: Creator[]): Creator[] {
  return [...list].sort(
    (a, b) =>
      ACTIVITY_RANK[a.activity ?? 'unknown'] - ACTIVITY_RANK[b.activity ?? 'unknown'] ||
      score(b) - score(a) ||
      b.first_seen.localeCompare(a.first_seen) ||
      a.id.localeCompare(b.id),
  );
}

function group(list: Creator[], keysOf: (c: Creator) => string[]): Map<string, Creator[]> {
  const map = new Map<string, Creator[]>();
  for (const c of list) for (const k of new Set(keysOf(c))) {
    const group = map.get(k);
    if (group) group.push(c);
    else map.set(k, [c]);
  }
  return map;
}

function entries(map: Map<string, Creator[]>, gate: (n: number) => boolean): FacetEntry[] {
  return [...map.keys()].sort().map((key) => {
    const creators = sortCreators(map.get(key)!);
    const indexableCount = creators.filter(isCreatorIndexable).length;
    return { key, creators, indexableCount, indexable: gate(indexableCount) };
  });
}

/**
 * Snapshot → city set, category set, country set, and ONLY the category×city combos that pass the gate.
 * `cityKey` decides which city bucket a creator lands in (default: the raw city string); a locale whose deck
 * has two cities of the same name (Córdoba AR / ES) passes a key that folds in the country.
 */
export function buildFacets(snapshot: Creator[], cityKey: (c: Creator) => string | undefined = (c) => c.city): Facets {
  const pool = snapshot.filter(isRenderable);
  const cities = entries(group(pool, (c) => { const k = cityKey(c); return k ? [k] : []; }), isCityHubIndexable);
  const categories = entries(group(pool, (c) => c.tags), isCategoryHubIndexable);
  const countries = entries(group(pool, (c) => (c.country ? [c.country] : [])), isCountryHubIndexable);

  const combos: ComboEntry[] = [];
  for (const cat of categories) {
    for (const city of cities) {
      const creators = cat.creators.filter((c) => cityKey(c) === city.key);
      const indexableCount = creators.filter(isCreatorIndexable).length;
      if (isComboIndexable(indexableCount, city.indexable, cat.indexable)) {
        combos.push({ category: cat.key, city: city.key, creators, indexableCount });
      }
    }
  }
  return { cities, categories, combos, countries };
}
