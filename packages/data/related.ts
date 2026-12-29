import { isRenderable } from './index-gates.ts';
import type { Creator } from './types.ts';

// docs/03-page-templates.md §Related — deterministic, so the link graph never churns.
export function relatedScore(target: Creator, candidate: Creator): number {
  let s = 0;
  if (target.city && target.city === candidate.city) s += 5;
  for (const t of new Set(candidate.tags)) if (target.tags.includes(t)) s += 3;
  if (candidate.languages.some((l) => target.languages.includes(l))) s += 2;
  if (target.country && target.country === candidate.country) s += 1;
  if (candidate.activity === 'online' || candidate.activity === 'recent') s += 1;
  return s;
}

export function relatedCreators(target: Creator, pool: Creator[], take = 6): Creator[] {
  return pool
    .filter((c) => c.id !== target.id && isRenderable(c))
    .map((c) => ({ c, s: relatedScore(target, c) }))
    .filter(({ s }) => s > 0)
    .sort((a, b) => b.s - a.s || (a.c.id < b.c.id ? -1 : 1))
    .slice(0, take)
    .map((x) => x.c);
}
