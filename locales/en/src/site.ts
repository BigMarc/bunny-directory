// The one place the English decks meet the engine. Route files only pick views from here.
import { loadSnapshot } from '@directory/core/site/load.ts';
import { createSite } from '@directory/core/site/model.ts';
import { categories } from '../categories.ts';
import { cities } from '../cities.ts';
import { copy } from '../copy.ts';
import { keywords } from '../keywords.ts';
import { statics } from '../legal.ts';
import { articles } from '../magazine.ts';
import { config } from '../site.config.ts';
import { slugs } from '../slugs.ts';

const { snapshot, suppression } = loadSnapshot(config.locale);

if (config.open && snapshot.some(c => c.verification_source.startsWith('fixture:'))) throw new Error('Cannot open a synthetic preview to indexing');

export const site = createSite({ config, copy, keywords, slugs, cities, categories, articles, statics, snapshot, suppression });
