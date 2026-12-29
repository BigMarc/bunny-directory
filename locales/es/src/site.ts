// The one place the Spanish decks meet the engine. Route files only pick views from here.
// `countries` switches the country-hub template on (prompts/13: the only locale with it in v1).
import { loadSnapshot } from '@directory/core/site/load.ts';
import { createSite } from '@directory/core/site/model.ts';
import { categories } from '../categories.ts';
import { cities } from '../cities.ts';
import { copy } from '../copy.ts';
import { countries } from '../countries.ts';
import { keywords } from '../keywords.ts';
import { statics } from '../legal.ts';
import { articles } from '../magazine.ts';
import { config } from '../site.config.ts';
import { slugs } from '../slugs.ts';

export const site = createSite({ config, copy, keywords, slugs, cities, categories, countries, articles, statics, ...loadSnapshot(config.locale) });
