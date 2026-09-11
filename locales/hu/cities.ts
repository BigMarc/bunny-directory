// City deck with hand-authored inflections (prompts/14: never generate Hungarian case endings).
// `locative` = "in {city}" (superessive or inessive, whichever the name takes); `adjective` = the -i form.
// Slugs are the ASCII transliteration of the label; the test in packages/core/site/hu-locale.test.ts enforces it.
import type { CityEntry } from '@directory/core/site/types.ts';

export const cities: CityEntry[] = [
  { label: 'Budapest', slug: 'budapest', locative: 'Budapesten', adjective: 'budapesti' },
  { label: 'Debrecen', slug: 'debrecen', locative: 'Debrecenben', adjective: 'debreceni' },
  { label: 'Szeged', slug: 'szeged', locative: 'Szegeden', adjective: 'szegedi' },
  { label: 'Miskolc', slug: 'miskolc', locative: 'Miskolcon', adjective: 'miskolci' },
  { label: 'Pécs', slug: 'pecs', locative: 'Pécsett', adjective: 'pécsi' },
  { label: 'Győr', slug: 'gyor', locative: 'Győrben', adjective: 'győri' },
  { label: 'Nyíregyháza', slug: 'nyiregyhaza', locative: 'Nyíregyházán', adjective: 'nyíregyházi' },
  { label: 'Kecskemét', slug: 'kecskemet', locative: 'Kecskeméten', adjective: 'kecskeméti' },
  { label: 'Székesfehérvár', slug: 'szekesfehervar', locative: 'Székesfehérváron', adjective: 'székesfehérvári' },
  { label: 'Szombathely', slug: 'szombathely', locative: 'Szombathelyen', adjective: 'szombathelyi' },
  { label: 'Szolnok', slug: 'szolnok', locative: 'Szolnokon', adjective: 'szolnoki' },
  { label: 'Tatabánya', slug: 'tatabanya', locative: 'Tatabányán', adjective: 'tatabányai' },
  { label: 'Kaposvár', slug: 'kaposvar', locative: 'Kaposváron', adjective: 'kaposvári' },
  { label: 'Békéscsaba', slug: 'bekescsaba', locative: 'Békéscsabán', adjective: 'békéscsabai' },
  { label: 'Veszprém', slug: 'veszprem', locative: 'Veszprémben', adjective: 'veszprémi' },
  { label: 'Zalaegerszeg', slug: 'zalaegerszeg', locative: 'Zalaegerszegen', adjective: 'zalaegerszegi' },
  { label: 'Eger', slug: 'eger', locative: 'Egerben', adjective: 'egri' },
  { label: 'Sopron', slug: 'sopron', locative: 'Sopronban', adjective: 'soproni' },
  { label: 'Dunaújváros', slug: 'dunaujvaros', locative: 'Dunaújvárosban', adjective: 'dunaújvárosi' },
  { label: 'Nagykanizsa', slug: 'nagykanizsa', locative: 'Nagykanizsán', adjective: 'nagykanizsai' },
];
