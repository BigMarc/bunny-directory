// City deck with hand-authored Czech inflections (prompts/15: never generate case endings).
// `locative` = "in {city}", preposition included because it alternates (v Praze / ve Zlíně);
// `adjective` = the feminine-plural adjective that agrees with "modelky" (pražské modelky).
// Slugs are the ASCII transliteration of the label; packages/core/site/cs-locale.test.ts enforces it.
// Native-speaker check of every locative/adjective pair: pending, recorded in the session report.
import type { CityEntry } from '@directory/core/site/types.ts';

export const cities: CityEntry[] = [
  { label: 'Praha', slug: 'praha', locative: 'v Praze', adjective: 'pražské' },
  { label: 'Brno', slug: 'brno', locative: 'v Brně', adjective: 'brněnské' },
  { label: 'Ostrava', slug: 'ostrava', locative: 'v Ostravě', adjective: 'ostravské' },
  { label: 'Plzeň', slug: 'plzen', locative: 'v Plzni', adjective: 'plzeňské' },
  { label: 'Liberec', slug: 'liberec', locative: 'v Liberci', adjective: 'liberecké' },
  { label: 'Olomouc', slug: 'olomouc', locative: 'v Olomouci', adjective: 'olomoucké' },
  { label: 'České Budějovice', slug: 'ceske-budejovice', locative: 'v Českých Budějovicích', adjective: 'českobudějovické' },
  { label: 'Hradec Králové', slug: 'hradec-kralove', locative: 'v Hradci Králové', adjective: 'hradecké' },
  { label: 'Ústí nad Labem', slug: 'usti-nad-labem', locative: 'v Ústí nad Labem', adjective: 'ústecké' },
  { label: 'Pardubice', slug: 'pardubice', locative: 'v Pardubicích', adjective: 'pardubické' },
  { label: 'Zlín', slug: 'zlin', locative: 've Zlíně', adjective: 'zlínské' },
  { label: 'Havířov', slug: 'havirov', locative: 'v Havířově', adjective: 'havířovské' },
  { label: 'Kladno', slug: 'kladno', locative: 'v Kladně', adjective: 'kladenské' },
  { label: 'Most', slug: 'most', locative: 'v Mostě', adjective: 'mostecké' },
  { label: 'Opava', slug: 'opava', locative: 'v Opavě', adjective: 'opavské' },
  { label: 'Karlovy Vary', slug: 'karlovy-vary', locative: 'v Karlových Varech', adjective: 'karlovarské' },
  { label: 'Bratislava', slug: 'bratislava', locative: 'v Bratislavě', adjective: 'bratislavské' },
  { label: 'Košice', slug: 'kosice', locative: 'v Košicích', adjective: 'košické' },
];
