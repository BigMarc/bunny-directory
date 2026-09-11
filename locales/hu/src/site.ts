// The one place the Hungarian decks meet the engine. Route files only pick views from here.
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

export const site = createSite({ config, copy, keywords, slugs, cities, categories, articles, statics, ...loadSnapshot(config.locale) });
