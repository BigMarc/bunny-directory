// City deck (prompts/10 §City deck). English needs no inflection: `locative` = "in {city}", `adjective` = the plain
// attributive form ("{city} creators"). Slugs are the ASCII transliteration of the label.
import type { CityEntry } from '@directory/core/site/types.ts';

const city = (label: string, slug = label.toLowerCase().replace(/[^a-z0-9]+/g, '-')): CityEntry => ({ label, slug, locative: `in ${label}`, adjective: label });

export const cities: CityEntry[] = [
  // US
  city('New York'), city('Los Angeles'), city('Chicago'), city('Houston'), city('Miami'), city('Atlanta'), city('Dallas'), city('Phoenix'),
  city('Philadelphia'), city('San Diego'), city('Las Vegas'), city('Denver'), city('Seattle'), city('Austin'), city('Tampa'), city('Orlando'),
  city('Boston'), city('Portland'), city('Nashville'), city('Charlotte'), city('Washington'), city('Richmond'),
  // UK + IE
  city('London'), city('Manchester'), city('Birmingham'), city('Leeds'), city('Glasgow'), city('Liverpool'), city('Bristol'), city('Dublin'),
  // CA
  city('Toronto'), city('Vancouver'), city('Montreal'),
  // AU + NZ
  city('Sydney'), city('Melbourne'), city('Brisbane'), city('Auckland'),
];
