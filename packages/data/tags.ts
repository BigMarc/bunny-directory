// docs/02-url-and-data-model.md §E — canonical tag IDs, shared across locales.
// Adding a tag means adding it here first. Free-text source tags map to one of these or are dropped.
export const TAGS = [
  'blonde', 'brunette', 'redhead', 'curvy', 'petite', 'fit', 'tattooed', 'alt', 'goth',
  'milf', 'latina', 'asian', 'ebony', 'cosplay', 'gamer', 'girl-next-door', 'feet',
  'couples', 'bbw', 'fetish', 'natural', 'glamour',
] as const;
export type Tag = (typeof TAGS)[number];

const set: ReadonlySet<string> = new Set(TAGS);
export const isTag = (value: string): value is Tag => set.has(value);
