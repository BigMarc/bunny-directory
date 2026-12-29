import type { Creator } from './types.ts';

// docs/02-url-and-data-model.md §D
export function score(c: Partial<Creator>): number {
  let s = 0;
  if (c.images?.some((i) => i.hash !== '' && i.w > 0 && i.h > 0)) s += 30;
  if (c.name?.trim() && c.handle?.trim()) s += 15;
  if (c.links?.free || c.links?.trial || c.links?.vip) s += 15;
  if (c.city) s += 12;
  if ((c.tags?.length ?? 0) >= 2) s += 10;
  if ((c.bio?.length ?? 0) >= 40) s += 10;
  if (c.links?.socials?.length) s += 5;
  if (c.activity === 'online' || c.activity === 'recent') s += 3;
  return s;
}
