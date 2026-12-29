import { fold } from './index-gates.ts';

// docs/02 §A: slugs are ASCII; diacritics transliterated, display labels keep every accent.
const NO_DECOMPOSE: Record<string, string> = { ß: 'ss', ł: 'l', đ: 'd', æ: 'ae', ø: 'o', œ: 'oe' };

export function slugify(label: string): string {
  return fold(label)
    .replace(/[ßłđæøœ]/g, (ch) => NO_DECOMPOSE[ch]!)
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}
