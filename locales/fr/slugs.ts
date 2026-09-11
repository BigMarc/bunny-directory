// docs/02 §A, FR row. The shared table is the source of truth so cross-locale alternates can be built.
// Slugs stay ASCII (`createurs`, `geneve`, `montreal`); display labels keep their accents.
import { SLUG_TABLE } from '@directory/core/site/slug-table.ts';

export const slugs = SLUG_TABLE.fr;
