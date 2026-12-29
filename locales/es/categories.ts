// Tag deck: canonical IDs from docs/02 §E, Spanish labels from prompts/13, one authored sentence per category for the hub copy.
// `plural` is the form used after a plural noun ("creadoras rubias", "OnlyFans góticas en Madrid"); invariable labels repeat.
// `latina` is near-meaningless on a Spanish-language site (most of the roster qualifies): hidden from every category
// nav, still resolvable by URL and still linked from creator pages, so it keeps its canonical ID across locales.
import type { CategoryEntry } from '@directory/core/site/types.ts';

export const categories: CategoryEntry[] = [
  { id: 'blonde', label: 'Rubia', plural: 'rubias', slug: 'rubia', blurb: 'Creadoras rubias, del rubio natural al platino.' },
  { id: 'brunette', label: 'Morena', plural: 'morenas', slug: 'morena', blurb: 'Creadoras morenas, el grupo más numeroso del roster hispanohablante.' },
  { id: 'redhead', label: 'Pelirroja', plural: 'pelirrojas', slug: 'pelirroja', blurb: 'Creadoras pelirrojas, tanto naturales como teñidas.' },
  { id: 'curvy', label: 'Curvy', plural: 'curvy', slug: 'curvy', blurb: 'Creadoras de cuerpo curvy que hacen de ese estilo parte de su contenido.' },
  { id: 'petite', label: 'Petite', plural: 'petite', slug: 'petite', blurb: 'Creadoras de estatura y complexión pequeñas.' },
  { id: 'fit', label: 'Fitness', plural: 'fitness', slug: 'fitness', blurb: 'Creadoras deportistas, para las que el entrenamiento forma parte del contenido.' },
  { id: 'tattooed', label: 'Tatuada', plural: 'tatuadas', slug: 'tatuada', blurb: 'Creadoras tatuadas, desde unos pocos diseños hasta brazos y piernas completos.' },
  { id: 'alt', label: 'Alternativa', plural: 'alternativas', slug: 'alternativa', blurb: 'Creadoras de estilo alternativo: pelo de colores, piercings y estética de subcultura.' },
  { id: 'goth', label: 'Gótica', plural: 'góticas', slug: 'gotica', blurb: 'Creadoras con estética gótica y oscura.' },
  { id: 'milf', label: 'MILF', plural: 'MILF', slug: 'milf', blurb: 'Creadoras maduras, de treinta en adelante, que asumen esta categoría de forma consciente.' },
  { id: 'latina', label: 'Latina', plural: 'latinas', slug: 'latina', hidden: true, blurb: 'Creadoras de origen o estilo latino; en esta edición casi todo el roster encaja, así que las páginas de país son el filtro útil.' },
  { id: 'asian', label: 'Asiática', plural: 'asiáticas', slug: 'asiatica', blurb: 'Creadoras de origen asiático.' },
  { id: 'ebony', label: 'Ebony', plural: 'ebony', slug: 'ebony', blurb: 'Creadoras negras y afrodescendientes.' },
  { id: 'cosplay', label: 'Cosplay', plural: 'cosplay', slug: 'cosplay', blurb: 'Creadoras cuyo contenido gira en torno al cosplay, con personajes de anime y videojuegos.' },
  { id: 'gamer', label: 'Gamer', plural: 'gamer', slug: 'gamer', blurb: 'Creadoras gamer, para las que los videojuegos y el streaming son parte del contenido.' },
  { id: 'girl-next-door', label: 'Chica de al lado', plural: 'chicas de al lado', slug: 'chica-de-al-lado', blurb: 'Creadoras de estilo natural y cotidiano, con poco maquillaje y poca producción.' },
  { id: 'feet', label: 'Pies', plural: 'de pies', slug: 'pies', blurb: 'Creadoras con contenido centrado en los pies.' },
  { id: 'couples', label: 'Parejas', plural: 'en pareja', slug: 'parejas', blurb: 'Cuentas de pareja, donde las dos personas son adultas verificadas.' },
  { id: 'bbw', label: 'BBW', plural: 'BBW', slug: 'bbw', blurb: 'Creadoras de talla grande que eligen esta categoría para describirse.' },
  { id: 'fetish', label: 'Fetiche', plural: 'de fetiche', slug: 'fetiche', blurb: 'Creadoras con contenido de temática fetiche; los detalles están siempre en la página oficial.' },
  { id: 'natural', label: 'Natural', plural: 'naturales', slug: 'natural', blurb: 'Creadoras de aspecto natural, sin cirugías ni retoque intensivo.' },
  { id: 'glamour', label: 'Glamour', plural: 'glamour', slug: 'glamour', blurb: 'Creadoras de estilo glamour y fotografía de estudio, con imágenes de producción profesional.' },
];
