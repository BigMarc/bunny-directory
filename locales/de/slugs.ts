// prompts/11-de.md §Slug map + docs/06 §E. The shared table is the source of truth so cross-locale
// alternates can be built; DE previously hand-copied all ten values with only a comment holding the
// invariant, on the one locale that has neither a `check` script nor a locale regression test.
import { SLUG_TABLE } from '@directory/core/site/slug-table.ts';

export const slugs = SLUG_TABLE.de;
