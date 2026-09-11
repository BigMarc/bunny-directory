// The one place the German decks meet the engine. Route files only pick views from here.
import { loadSnapshot } from '@directory/core/site/load.ts';
import { createSite } from '@directory/core/site/model.ts';
import { categories } from '../categories.ts';
import { cities } from '../cities.ts';
import { copy } from '../copy.ts';
import { keywords } from '../keywords.ts';
import { statics } from '../legal.ts';
import { articlesFor } from '../magazine.ts';
import { config } from '../site.config.ts';
import { slugs } from '../slugs.ts';

const data = loadSnapshot(config.locale);
// Article bodies link city and category hubs only where inventory gives them a URL (gate 18), so they take the snapshot.
export const site = createSite({ config, copy, keywords, slugs, cities, categories, articles: articlesFor(data.snapshot, data.suppression), statics, ...data });
