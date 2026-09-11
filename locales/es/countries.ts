// Country deck (prompts/13 §Country + city decks). The gentilicio is the H1 and the head keyword
// ("onlyfans mexicanas"), not the country name; `locative` = "en {país}". `blurb` is one authored sentence
// about that market, so two country hubs with similar counts still read differently.
// US = the US-Hispanic market. The prompt gives it no gentilicio; "estadounidenses" is the factual one —
// the snapshot has no Hispanic flag, so the hub lists every US-based creator assigned to this locale.
import type { CountryEntry } from '@directory/core/site/types.ts';

export const countries: CountryEntry[] = [
  { code: 'ES', label: 'España', slug: 'espana', gentilicio: 'españolas', locative: 'en España', blurb: 'España es el mercado hispanohablante con más creadoras verificadas por habitante, repartidas entre Madrid, Barcelona y la costa mediterránea.' },
  { code: 'MX', label: 'México', slug: 'mexico', gentilicio: 'mexicanas', locative: 'en México', blurb: 'México es el mercado más grande de habla hispana en la plataforma, con Ciudad de México, Guadalajara y Monterrey como los tres focos principales.' },
  { code: 'CO', label: 'Colombia', slug: 'colombia', gentilicio: 'colombianas', locative: 'en Colombia', blurb: 'Colombia tiene una de las comunidades de creadoras más activas de la región, concentrada en Bogotá, Medellín y Cali.' },
  { code: 'AR', label: 'Argentina', slug: 'argentina', gentilicio: 'argentinas', locative: 'en Argentina', blurb: 'Argentina aporta un roster amplio desde Buenos Aires, Córdoba y Rosario, con una proporción alta de cuentas que ofrecen página gratis.' },
  { code: 'CL', label: 'Chile', slug: 'chile', gentilicio: 'chilenas', locative: 'en Chile', blurb: 'Chile es un mercado más pequeño pero estable, con casi toda la actividad concentrada en Santiago.' },
  { code: 'PE', label: 'Perú', slug: 'peru', gentilicio: 'peruanas', locative: 'en Perú', blurb: 'Perú crece rápido en la plataforma, y Lima reúne a la gran mayoría de las creadoras verificadas del país.' },
  { code: 'VE', label: 'Venezuela', slug: 'venezuela', gentilicio: 'venezolanas', locative: 'en Venezuela', blurb: 'Venezuela tiene una comunidad de creadoras numerosa y repartida, parte de ella en Caracas y parte fuera del país pero publicando en español.' },
  { code: 'EC', label: 'Ecuador', slug: 'ecuador', gentilicio: 'ecuatorianas', locative: 'en Ecuador', blurb: 'Ecuador se reparte entre Quito y Guayaquil, dos ciudades con escenas distintas y un roster que sigue creciendo.' },
  { code: 'UY', label: 'Uruguay', slug: 'uruguay', gentilicio: 'uruguayas', locative: 'en Uruguay', blurb: 'Uruguay es el mercado más pequeño del índice, casi todo en Montevideo, con una proporción alta de perfiles completos.' },
  { code: 'US', label: 'Estados Unidos', slug: 'estados-unidos', gentilicio: 'estadounidenses', locative: 'en Estados Unidos', blurb: 'Estados Unidos entra en esta edición por su público hispanohablante: creadoras con sede allí que llegan a lectores en español.' },
];
