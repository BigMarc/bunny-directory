// docs/06 §E — the /best/ ranking. Deterministic: same snapshot + same `today` → same order.
// It is a data-quality and freshness sort, not a judgement of the people listed; the page says so.
import { score } from './completeness.ts';
import { isCreatorIndexable } from './index-gates.ts';
import type { Creator } from './types.ts';

const DAY = 86_400_000;
const daysBetween = (fromIso: string, toIso: string): number => Math.max(0, (Date.parse(toIso) - Date.parse(fromIso)) / DAY);

export function bestScore(c: Creator, today: string): number {
  const activity = c.activity === 'online' ? 100 : c.activity === 'recent' ? 60 : 0;
  const verification = Math.max(0, 100 - (daysBetween(c.last_verified, today) / 365) * 100);
  const tenure = Math.min(100, (daysBetween(c.first_seen, today) / 730) * 100);
  return score(c) * 0.4 + activity * 0.3 + verification * 0.2 + tenure * 0.1;
}

export function bestRanking(pool: Creator[], today: string, take = 30): Creator[] {
  return pool
    .filter(isCreatorIndexable)
    .map((c) => ({ c, s: bestScore(c, today) }))
    .sort((a, b) => b.s - a.s || (a.c.id < b.c.id ? -1 : 1))
    .slice(0, take)
    .map((x) => x.c);
}
