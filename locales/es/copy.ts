// Every user-facing string of the Spanish locale (docs/01: no hardcoded text anywhere else).
// `tú`, neutral Spanish that reads naturally in Spain and in Latin America; written, not translated (prompts/13).
// Prose functions may return HTML; FAQ answers are plain text. `s.variant` picks a deterministic opener per page.
import type { CategoryEntry, CityEntry, Faq, SiteCopy } from '@directory/core/site/types.ts';

const cap = (s: string): string => s.charAt(0).toUpperCase() + s.slice(1);
const lower = (s: string): string => (s === s.toUpperCase() ? s : s.toLowerCase());
/** `y` becomes `e` before an /i/ sound ("español e inglés"). */
const and = (next: string): string => (/^h?i(?!e)/i.test(next.normalize('NFD').replace(/\p{M}/gu, '')) ? 'e' : 'y');
const list = (items: string[]): string => (items.length < 2 ? items.join('') : `${items.slice(0, -1).join(', ')} ${and(items[items.length - 1]!)} ${items[items.length - 1]}`);
const n = (count: number, one: string, many: string): string => `${count} ${count === 1 ? one : many}`;
const pl = (c: CategoryEntry): string => c.plural ?? lower(c.label);
const pickBy = <T>(variants: T[], v: number): T => variants[v % variants.length]!;

export const copy: SiteCopy = {
  siteName: 'Creadoras OnlyFans Gratis',
  toc: 'En esta página',
  skip: 'Ir al contenido',
  navLabel: 'Menú principal',
  footerNavLabel: 'Páginas legales e informativas',
  crumbsLabel: 'Ruta de navegación',
  homeLabel: 'Inicio',
  nav: { free: 'Páginas gratis', trials: 'Pruebas gratuitas', new: 'Nuevas', best: 'Mejores', magazine: 'Revista' },
  disclaimer:
    'Este sitio es un directorio independiente que reúne enlaces a las páginas oficiales de las creadoras. No tiene relación con OnlyFans, con su operador ni con ninguna otra plataforma; los nombres de las plataformas aparecen solo como referencia descriptiva. No alojamos ni publicamos contenido. Solo para mayores de 18 años.',
  copyright: (year, org) => `© ${year} ${org}`,
  age: {
    text: 'Este sitio lista perfiles con contenido para adultos. Continúa solo si tienes 18 años o más y este tipo de contenido es legal donde vives.',
    confirm: 'Tengo 18 años o más',
    leave: 'Salir',
  },
  linkLabels: { free: 'Página gratis', trial: 'Prueba gratuita', vip: 'Página VIP' },
  platform: { onlyfans: 'OnlyFans', fansly: 'Fansly', other: 'Otra plataforma' },
  activity: { online: 'En línea en la última comprobación', recent: 'Activa hace poco', unknown: 'Sin datos' },
  cardAlt: (name, handle, city) => `${name} (@${handle})${city ? `, ${city}` : ''}`,
  mainAlt: (name, handle) => `Foto de perfil de ${name} (@${handle})`,
  monthYear: (iso) => new Date(iso).toLocaleDateString('es', { month: 'long', year: 'numeric', timeZone: 'UTC' }),
  descriptionPad: 'Comprobamos cada enlace a mano y no alojamos contenido.',
  pager: { nav: 'Paginación', prev: 'Página anterior', next: 'Página siguiente', current: (n, total) => `Página ${n} de ${total}` },
  headings: {
    creators: 'Creadoras',
    combosInCity: (c) => `Categorías ${c.locative}`,
    combosInCategory: (c) => `${c.label} por ciudad`,
    otherCities: 'Otras ciudades',
    otherCategories: 'Otras categorías',
    cities: 'Ciudades',
    categories: 'Categorías',
    faq: 'Preguntas frecuentes',
    related: 'Creadoras relacionadas',
    socials: 'Redes sociales',
    data: 'Datos',
    ranked: 'El ranking',
    articles: 'Artículos',
    newest: 'Perfiles más recientes',
  },
  rows: { platform: 'Plataforma', city: 'Ciudad', country: 'País', languages: 'Idiomas', tags: 'Categorías', activity: 'Actividad', firstSeen: 'En el directorio desde', lastVerified: 'Última comprobación' },
  removal: { text: '¿Eres esta creadora y no quieres aparecer aquí? Retiramos el perfil de forma permanente a petición tuya y no volvemos a incluirlo.', label: 'Solicitar la eliminación' },

  // --- home -------------------------------------------------------------------------------------
  home: {
    h1: 'Creadoras OnlyFans en español',
    lead: (s) => `${n(s.count, 'creadora verificada', 'creadoras verificadas')} de ${n(s.countries ?? 0, 'país', 'países')}, ${n(s.cities, 'ciudad', 'ciudades')} y ${n(s.categories, 'categoría', 'categorías')}, con enlaces comprobados a mano.`,
    intro: (s) => [
      `Este directorio reúne en un solo sitio a las creadoras de OnlyFans que publican en español: ahora mismo ${n(s.count, 'perfil verificado', 'perfiles verificados')}, ordenados por país, por ciudad y por categoría. Cada creadora tiene su propia página con los datos que importan, los enlaces oficiales y perfiles parecidos. No alojamos contenido y no queremos hacerlo: cuando encuentres a alguien, el botón te lleva a su página oficial y a partir de ahí todo ocurre allí.`,
      `${s.freeCount} creadoras tienen página gratis, ${s.trialCount} ofrecen una prueba gratuita y el resto funcionan solo con suscripción VIP. Las categorías más frecuentes ahora mismo: ${s.topTags.length ? list(s.topTags.map(lower)) : 'variadas'}. La lista se reconstruye cada día y los enlaces se vuelven a comprobar con regularidad, para que no acabes en una página muerta.`,
    ],
    sections: (s) => [
      {
        heading: 'Por qué el buscador de la plataforma no sirve',
        html: [
          '<p>El buscador de la plataforma funciona por nombre de usuario: si no sabes exactamente a quién buscas, no lo encuentras. No filtra por país, por ciudad, por idioma ni por estilo, y nada separa a las creadoras hispanohablantes de los millones de cuentas internacionales. Este directorio hace justo lo que la plataforma no hace: ordena por país, ciudad y categoría, en español, y en cada perfil te dice de antemano si la página es gratis, de prueba o de pago.</p>',
        ],
      },
      {
        heading: 'España y Latinoamérica en un solo sitio',
        html: [
          `<p>El español se busca de dos maneras distintas: quien está en España busca creadoras españolas, y quien está en México, Colombia o Argentina busca las de su país. Por eso el directorio tiene una página por país, entre la portada y las ciudades: ${n(s.countries ?? 0, 'país', 'países')} con creadoras verificadas ahora mismo. Cada página de país lista a sus creadoras, sus ciudades y las categorías más frecuentes, y desde ahí bajas a la ciudad o a la combinación de categoría y ciudad que te interese.</p>`,
        ],
      },
      {
        heading: 'Cómo seleccionamos',
        html: [
          `<ul><li>Solo entran creadoras cuya cuenta pasó una verificación de mayoría de edad registrada por la fuente.</li><li>Cada enlace se abre a mano al incluir el perfil y se vuelve a comprobar con regularidad.</li><li>La ciudad, el país y el idioma salen de los datos públicos de la propia creadora; no los adivinamos.</li><li>Las categorías vienen de una lista fija de ${s.categories} etiquetas, para que la misma palabra signifique lo mismo en todas partes.</li><li>Los perfiles incompletos pueden aparecer en las listas, pero solo las fichas completas se muestran a los buscadores.</li><li>El método completo está en <a href="${s.hrefs.method}">Cómo verificamos</a>.</li></ul>`,
        ],
      },
      {
        heading: 'Sin filtraciones',
        html: [
          '<p>En este sitio no hay ni habrá contenido filtrado, descargado ni republicado. No guardamos fotos ni vídeos de las creadoras más allá de la imagen de perfil que ves en la ficha, que nunca pasa del nivel de una foto en bañador. Lo que quieras ver está en la página oficial de la creadora, con sus condiciones. Si una creadora no quiere aparecer aquí, la retiramos de forma permanente con una sola petición.</p>',
        ],
      },
      {
        heading: '¿Gratis, prueba o VIP?',
        html: [
          `<p>La <a href="${s.hrefs.free}">página gratis</a> se puede seguir sin pagar, muestra el contenido habitual y suele tener publicaciones de pago aparte. La <a href="${s.hrefs.trials}">prueba gratuita</a> es acceso por tiempo limitado a la página completa, que normalmente es de pago: cuando termina, decides si te quedas. La página VIP es una suscripción de pago sin nivel gratuito. En cada perfil marcamos con un botón distinto qué tipo de acceso hay, y en el ranking de <a href="${s.hrefs.best}">mejores creadoras</a> reunimos los perfiles más completos y recientes.</p>`,
        ],
      },
    ],
    faq: (s) => [
      { q: '¿Usar el directorio es gratis de verdad?', a: 'Sí. Navegar por el directorio no cuesta nada, no hace falta registrarse y no pedimos datos. Solo se paga, si tú lo decides, en la página oficial de la creadora.' },
      { q: '¿Cuántas creadoras de OnlyFans en español hay en la lista?', a: `Ahora mismo ${n(s.count, 'perfil verificado', 'perfiles verificados')} de ${n(s.countries ?? 0, 'país', 'países')} y ${n(s.cities, 'ciudad', 'ciudades')}. El número cambia a diario porque la lista se reconstruye en cada actualización.` },
      { q: '¿Cómo sé que un perfil es real?', a: 'Cada perfil entra después de la verificación de mayoría de edad de la fuente, los enlaces se abren a mano y se vuelven a comprobar con regularidad. En la ficha ves cuándo fue la última comprobación.' },
      { q: '¿El sitio guarda fotos o vídeos de las creadoras?', a: 'No. Mostramos una sola imagen de perfil no explícita; todo lo demás está en la página oficial de la creadora. Aquí no hay contenido filtrado ni lo habrá.' },
      { q: '¿Qué diferencia hay entre página gratis y prueba gratuita?', a: 'La página gratis es un seguimiento permanente sin coste, con contenido de pago aparte. La prueba gratuita es acceso temporal a la página completa de pago, que se cobra al terminar si no la cancelas.' },
    ],
  },

  // --- country hub (prompts/13: between the home page and the city hubs, gentilicio as H1) ----------
  country: {
    h1: (c) => `OnlyFans ${c.gentilicio}`,
    lead: (s) =>
      s.count === 0
        ? `Todavía no hay creadoras verificadas de ${s.country.label} en el directorio; esta página se llena en cuanto la fuente incluya perfiles del país.`
        : `${n(s.count, 'creadora verificada', 'creadoras verificadas')} de ${s.country.label}, con páginas gratis, pruebas gratuitas y perfiles VIP, ordenadas por ciudad y categoría.`,
    prose: (s) => {
      const c = s.country;
      if (s.count === 0) {
        return [
          `${c.blurb ? `${c.blurb} ` : ''}Aún no tenemos ninguna creadora ${c.locative} que haya pasado la verificación de mayoría de edad de la fuente, así que esta página existe pero está vacía. No la rellenamos con perfiles de otros países ni con suposiciones: el país sale siempre de los datos públicos de cada creadora.`,
          `En cuanto la fuente incluya perfiles ${c.locative}, aparecerán aquí de forma automática con la siguiente reconstrucción diaria, y la página empezará a mostrarse a los buscadores cuando reúna suficientes creadoras verificadas. Mientras tanto, las listas de <a href="${s.hrefs.free}">páginas gratis</a>, <a href="${s.hrefs.trials}">pruebas gratuitas</a> y <a href="${s.hrefs.best}">mejores creadoras</a> cubren todos los países del directorio, y en <a href="${s.hrefs.method}">Cómo verificamos</a> está explicado qué comprobamos.`,
        ];
      }
      const tags = s.topTags.length ? list(s.topTags.map(lower)) : 'variadas';
      const cities = s.cities.length ? list(s.cities.slice(0, 4).map((x) => `${x.label} (${x.count})`)) : '';
      const openers = [
        `${c.blurb ? `${c.blurb} ` : ''}${cap(c.locative)} listamos ahora ${n(s.count, 'creadora', 'creadoras')} con cuenta verificada y enlaces comprobados a mano; el país sale de los datos públicos de cada creadora, nunca de una suposición nuestra.`,
        `Esta es la lista de creadoras ${c.gentilicio}: ${n(s.count, 'perfil verificado', 'perfiles verificados')} ${c.locative}, ordenados por actividad y después por lo completa que está la ficha. ${c.blurb ?? ''}`,
        `${cap(n(s.count, 'creadora', 'creadoras'))} ${c.gentilicio} aparecen ahora en esta página, todas con verificación de mayoría de edad registrada por la fuente. ${c.blurb ? `${c.blurb} ` : ''}La página de país está entre la portada y las ciudades: desde aquí bajas a la ciudad que te interese.`,
        `Buscar OnlyFans ${c.gentilicio} es la forma más habitual de buscar en este mercado, y por eso existe esta página: ${n(s.count, 'creadora verificada', 'creadoras verificadas')} ${c.locative}, sin mezclarlas con las de otros países. ${c.blurb ?? ''}`,
      ];
      return [
        pickBy(openers, s.variant),
        `${cities ? `Las ciudades con más creadoras ${c.gentilicio} son ${cities}; cada una tiene su propia página, enlazada más abajo. ` : `Las creadoras de esta lista solo indican el país, no la ciudad; en cuanto una ciudad reúna suficientes perfiles tendrá su propia página. `}Las categorías más frecuentes ${c.locative} son ${tags}. ${s.freeCount} creadoras tienen página gratis, ${s.trialCount} ofrecen una prueba gratuita por tiempo limitado y el resto funcionan con suscripción VIP; la etiqueta de cada tarjeta te lo dice antes de entrar.`,
        `El orden de la lista es el mismo en todo el directorio: primero las cuentas que estaban en línea o habían publicado hace poco en la última comprobación, después las fichas más completas. Si prefieres filtrar por tipo de acceso, en <a href="${s.hrefs.free}">páginas gratis</a> y <a href="${s.hrefs.trials}">pruebas gratuitas</a> están todas las creadoras del directorio, y en <a href="${s.hrefs.best}">mejores creadoras</a> las fichas más completas y recientes de todos los países. Qué comprobamos y con qué frecuencia está explicado en <a href="${s.hrefs.method}">Cómo verificamos</a>.`,
      ];
    },
    faq: (s) => [
      { q: `¿Cuántas creadoras ${s.country.gentilicio} hay en OnlyFans?`, a: `En este directorio, ${n(s.count, 'perfil verificado', 'perfiles verificados')} ${s.country.locative} ahora mismo. Es la parte del mercado que hemos podido verificar, no el total de la plataforma; el número cambia con la reconstrucción diaria.` },
      { q: `¿Las creadoras ${s.country.gentilicio} tienen página gratis?`, a: `${s.freeCount} tienen página gratis y ${s.trialCount} ofrecen prueba gratuita; el resto funcionan con suscripción VIP. En cada tarjeta se indica el tipo de acceso.` },
      { q: '¿Cómo se comprueba el país de una creadora?', a: 'El país sale de los datos públicos de la propia creadora y se revisa en cada comprobación. Si una cuenta no indica país, no aparece en ninguna página de país.' },
    ],
    headings: { all: 'Países', cities: (c) => `Ciudades de ${c.label}`, others: 'Otros países' },
  },

  // --- city hub ----------------------------------------------------------------------------------
  city: {
    h1: (c) => `OnlyFans ${c.label}`,
    lead: (s) => `${n(s.count, 'creadora verificada', 'creadoras verificadas')} ${s.city.locative}, con páginas gratis, pruebas gratuitas y perfiles VIP.`,
    prose: (s) => {
      const c = s.city;
      const tags = s.topTags.length ? list(s.topTags.map(lower)) : 'variadas';
      const openers = [
        `${cap(c.locative)} listamos ahora ${n(s.count, 'creadora', 'creadoras')} que pasaron la verificación de mayoría de edad y cuyos enlaces hemos abierto a mano. La lista de creadoras ${c.adjective} está ordenada por actividad: primero las que estaban en línea o habían publicado hace poco en la última comprobación, después los perfiles con la ficha más completa.`,
        `Si buscas creadoras ${c.adjective}, esta lista es el camino más corto: ${n(s.count, 'perfil verificado', 'perfiles verificados')}, todos ${c.locative} según los datos que la propia creadora hace públicos. El orden no es aleatorio: se construye con la actividad y con lo completa que está la ficha, así que en la primera fila están las cuentas más recientes.`,
        `${cap(n(s.count, 'creadora verificada', 'creadoras verificadas'))} aparecen ahora en la página de ${c.label}. La ubicación sale de los datos públicos de cada creadora y se revisa en cada comprobación; la lista se ordena por actividad y después por lo completa que está la ficha.`,
        `La página de ${c.label} reúne a ${n(s.count, 'creadora', 'creadoras')} con cuenta verificada y enlaces comprobados a mano. Es una lista corta a propósito: solo entra quien indica ${c.name ?? c.label} en sus propios datos públicos, no quien nosotros creemos que vive allí.`,
      ];
      return [
        pickBy(openers, s.variant),
        `Entre los perfiles ${c.adjective}, las categorías más frecuentes son ${tags}. ${s.freeCount} tienen página gratis, ${s.trialCount} ofrecen una prueba gratuita por tiempo limitado y el resto funcionan con suscripción VIP; en cada tarjeta una etiqueta indica qué tipo de acceso hay, así que no tienes que entrar para averiguarlo.${s.combos.length ? ` ${cap(c.locative)} hay además página propia para las creadoras ${list(s.combos.map(lower))}, porque en esas categorías hay suficientes perfiles para una lista independiente.` : ''}`,
        `Si ${c.locative} no encuentras lo que buscas, las demás listas de ciudad funcionan igual, y en <a href="${s.hrefs.free}">páginas gratis</a> y <a href="${s.hrefs.trials}">pruebas gratuitas</a> están todas las creadoras del directorio ordenadas por tipo de enlace. La lista se reconstruye cada día; qué comprobamos exactamente y cómo lo explicamos en <a href="${s.hrefs.method}">Cómo verificamos</a>.`,
      ];
    },
    faq: (s) => [
      { q: `¿Cuántas creadoras de OnlyFans hay ${s.city.locative}?`, a: `Ahora mismo ${n(s.count, 'perfil verificado', 'perfiles verificados')} en la lista de ${s.city.label}. El número cambia en cada actualización porque el directorio se reconstruye a diario.` },
      { q: `¿Las creadoras ${s.city.adjective} tienen página gratis?`, a: `${s.freeCount} tienen página gratis, ${s.trialCount} ofrecen prueba gratuita y el resto son de suscripción VIP. En las tarjetas ves cuál es cuál.` },
      { q: `¿Cómo se comprueba que una creadora está de verdad ${s.city.locative}?`, a: 'La ubicación sale de los datos públicos de la propia creadora y se revisa en cada comprobación. No adivinamos: si solo indica país, solo mostramos el país.' },
    ],
  },

  // --- category hub ------------------------------------------------------------------------------
  category: {
    h1: (c) => `OnlyFans ${pl(c)}`,
    lead: (s) => `${n(s.count, 'creadora verificada', 'creadoras verificadas')} en la categoría ${lower(s.category.label)}, con enlaces gratis y de prueba.`,
    prose: (s) => {
      const c = s.category;
      const cities = s.topCities.length ? list(s.topCities) : 'varias ciudades';
      const openers = [
        `${c.blurb ? `${c.blurb} ` : ''}En esta categoría hay ${n(s.count, 'creadora verificada', 'creadoras verificadas')}; la etiqueta la ponemos nosotros a partir del contenido público, no de los hashtags de la creadora, así que ${lower(c.label)} significa lo mismo en todos los perfiles.`,
        `En la categoría ${lower(c.label)} listamos ahora ${n(s.count, 'creadora', 'creadoras')}. ${c.blurb ? `${c.blurb} ` : ''}La clasificación es editorial: miramos el contenido público y elegimos de una lista fija, por eso las páginas de categoría son coherentes de un perfil a otro.`,
        `${cap(n(s.count, 'creadora verificada', 'creadoras verificadas'))} aparecen ahora en la lista de creadoras ${pl(c)}. ${c.blurb ? `${c.blurb} ` : ''}Las etiquetas vienen de un conjunto corto y mantenido a mano; una creadora lleva normalmente entre dos y cuatro, y cada una enlaza a su página de categoría.`,
      ];
      return [
        pickBy(openers, s.variant),
        `La mayoría de las creadoras ${pl(c)} están en ${cities}. ${s.freeCount} tienen página gratis, ${s.trialCount} ofrecen una prueba gratuita y el resto funcionan con suscripción VIP. La lista se ordena por actividad y después por lo completa que está la ficha, así que en la primera fila van las cuentas activas y completas en la última comprobación.${s.combos.length ? ` Donde se juntan suficientes creadoras hay también página por ciudad: ${list(s.combos)}.` : ''}`,
        `Si esta categoría se acerca a lo que buscas pero no es exactamente eso, las demás categorías de abajo funcionan igual. En <a href="${s.hrefs.free}">páginas gratis</a> y <a href="${s.hrefs.trials}">pruebas gratuitas</a> están todas las creadoras ordenadas por tipo de enlace, y en el ranking de <a href="${s.hrefs.best}">mejores creadoras</a>, los perfiles más completos y recientes. El método está explicado en <a href="${s.hrefs.method}">Cómo verificamos</a>.`,
      ];
    },
    faq: (s) => [
      { q: `¿Qué significa la categoría ${lower(s.category.label)}?`, a: `${s.category.blurb ?? `La etiqueta ${lower(s.category.label)} se asigna a partir del contenido público.`} La ponemos nosotros; los hashtags de la propia creadora no cuentan.` },
      { q: `¿Cuántas creadoras hay en la categoría ${lower(s.category.label)}?`, a: `Ahora mismo ${s.count}. El número cambia con la reconstrucción diaria, cuando entran perfiles nuevos o cambian las etiquetas.` },
      { q: '¿Hay páginas gratis entre ellas?', a: `${s.freeCount} tienen página gratis y ${s.trialCount} ofrecen prueba gratuita. En las tarjetas ves qué opción tiene cada perfil.` },
    ],
  },

  // --- combo ---------------------------------------------------------------------------------------
  combo: {
    h1: (s) => `OnlyFans ${pl(s.category)} ${s.city.locative}`,
    lead: (s) => `${n(s.count, 'creadora verificada', 'creadoras verificadas')} ${pl(s.category)} ${s.city.locative}.`,
    prose: (s) => {
      const c = s.category;
      const openers = [
        `Esta página es el cruce entre la <a href="${s.hrefs.category}">categoría ${lower(c.label)}</a> y la <a href="${s.hrefs.city}">lista de ${s.city.label}</a>: ${n(s.count, 'creadora', 'creadoras')} que están ${s.city.locative} y llevan esta etiqueta. Solo existe una página así cuando se juntan suficientes perfiles; las combinaciones no se fabrican vacías.`,
        `${cap(s.city.locative)} listamos ${n(s.count, 'creadora', 'creadoras')} ${pl(c)}, todas con cuenta verificada. La página es la parte común de la <a href="${s.hrefs.city}">lista de ${s.city.label}</a> y de la <a href="${s.hrefs.category}">categoría ${lower(c.label)}</a>, y existe solo porque aquí hay de verdad suficientes perfiles para una lista propia.`,
        `${cap(n(s.count, 'creadora', 'creadoras'))} ${pl(c)} ${s.city.locative}: esos son los perfiles que cumplen a la vez con la etiqueta <a href="${s.hrefs.category}">${lower(c.label)}</a> y con la ubicación <a href="${s.hrefs.city}">${s.city.label}</a>. Las dos páginas madre se pueden recorrer por separado si el cruce te resulta demasiado estrecho.`,
      ];
      return [
        pickBy(openers, s.variant),
        `${c.blurb ? `${c.blurb} ` : ''}${s.freeCount} tienen página gratis, ${s.trialCount} ofrecen una prueba gratuita y el resto funcionan con suscripción VIP. El orden lo marcan la actividad y después lo completa que está la ficha, y cada enlace lleva a la página oficial de la creadora.`,
        `La lista se reconstruye cada día con los datos recientes; si a una creadora le cambia la etiqueta o la ciudad, sale o entra de aquí de forma automática. El método está en <a href="${s.hrefs.method}">Cómo verificamos</a>, y todas las cuentas gratuitas del directorio, en <a href="${s.hrefs.free}">páginas gratis</a>.`,
      ];
    },
    faq: (s) => [
      { q: `¿Cuántas creadoras ${pl(s.category)} hay ${s.city.locative}?`, a: `Ahora mismo ${n(s.count, 'perfil verificado cumple', 'perfiles verificados cumplen')} las dos condiciones. Si el número baja del umbral, la página no desaparece: solo deja de mostrarse a los buscadores.` },
      { q: '¿Por qué no hay una página así para cada ciudad y categoría?', a: 'Solo se crea una página combinada donde hay suficientes creadoras verificadas. No fabricamos páginas vacías ni de dos o tres perfiles.' },
    ],
  },

  // --- free hub --------------------------------------------------------------------------------------
  free: {
    h1: 'OnlyFans gratis',
    lead: (s) => `${n(s.count, 'creadora hispanohablante', 'creadoras hispanohablantes')} con página gratis, con enlaces comprobados a mano.`,
    prose: (s) => [
      `En esta página están las creadoras del directorio que tienen una página gratis: ahora mismo ${n(s.count, 'perfil verificado', 'perfiles verificados')}. Una página gratis es una cuenta cuya suscripción cuesta cero: la sigues y el contenido habitual aparece de inmediato. Es el mejor punto de partida si todavía no sabes a quién quieres apoyar: sin pagar puedes ver el estilo, el ritmo de publicación y si la creadora responde a los mensajes.`,
      `Conviene entender qué hay detrás de una página gratis. El contenido habitual no cuesta nada, pero las creadoras suelen enviar además publicaciones de pago individuales, y parte de los mensajes privados también puede ser de pago. Nada es obligatorio: si solo sigues, no gastas. La trampa es creer que la página gratis es lo mismo que la suscripción de pago y llevarse una decepción. No es lo mismo: el contenido completo de la página de pago no se ve en la gratuita.`,
      `¿En qué se diferencia la prueba gratuita? La <a href="${s.hrefs.trials}">prueba gratuita</a> es acceso por tiempo limitado a la página completa, que normalmente es de pago. Durante la prueba ves todo lo que ve un suscriptor que paga, pero al terminar la suscripción puede empezar a cobrarse si no la cancelas. La página gratis, en cambio, es permanente y nunca se vuelve de pago por sí sola. Los dos tipos llevan etiquetas distintas en las tarjetas para que no tengas que adivinar.`,
      `La lista está ordenada por actividad: primero las creadoras que estaban en línea o habían publicado hace poco en la última comprobación, después las fichas más completas y por último las cuentas recién incorporadas. Las categorías más frecuentes ahora: ${s.topTags.length ? list(s.topTags.map(lower)) : 'variadas'}${s.topCities.length ? `; la mayoría de las páginas gratis están en ${list(s.topCities.slice(0, 3))}` : ''}. Por país, ciudad o categoría puedes afinar con las listas de abajo.`,
      `Cada enlace lleva a la página oficial de la creadora y está marcado como patrocinado y nofollow, para que también los buscadores vean con claridad qué es. Los enlaces se abren a mano al incluir el perfil y se vuelven a comprobar con regularidad; si una página gratis desaparece o pasa a ser de pago, sale de aquí en la siguiente actualización. Si aun así encuentras un enlace muerto, puedes avisarnos desde la página de contacto del pie, y se corrige en la siguiente reconstrucción.`,
      `Lo que no vas a encontrar aquí: contenido filtrado, imágenes descargadas ni material de pago "para ver gratis". Este sitio es un directorio, no un almacén, y eso también protege a las creadoras: la página gratis es su herramienta para mostrarse antes de que nadie pague. Cómo seleccionamos y comprobamos está explicado en <a href="${s.hrefs.method}">Cómo verificamos</a>; los perfiles más completos y recientes están en el ranking de <a href="${s.hrefs.best}">mejores creadoras</a>.`,
    ],
    faq: (s) => [
      { q: '¿Qué es una página gratis de OnlyFans?', a: 'Una cuenta cuya suscripción no cuesta nada y que muestra el contenido habitual de inmediato. La creadora puede enviar publicaciones de pago aparte, pero nada es obligatorio.' },
      { q: '¿De verdad no tengo que pagar nada?', a: 'Por seguir, no. Algunas publicaciones y mensajes pueden ser de pago; la plataforma siempre los ofrece por adelantado con el precio a la vista.' },
      { q: '¿Cuántas creadoras tienen página gratis?', a: `Ahora mismo ${n(s.count, 'perfil verificado', 'perfiles verificados')} en esta lista. El número cambia a diario porque el directorio se reconstruye en cada actualización.` },
      { q: '¿Qué diferencia hay entre página gratis y prueba gratuita?', a: 'La página gratis es permanente y sin coste. La prueba es acceso temporal a la página de pago, que puede empezar a cobrarse al terminar si no la cancelas.' },
    ],
  },

  // --- trials hub ----------------------------------------------------------------------------------
  trials: {
    h1: 'Prueba gratis de OnlyFans',
    lead: (s) => `${n(s.count, 'enlace de prueba activo', 'enlaces de prueba activos')} de creadoras hispanohablantes, comprobados a mano.`,
    prose: (s) => [
      `Esta lista reúne a las creadoras que ofrecen una prueba gratuita: ahora mismo ${n(s.count, 'perfil verificado', 'perfiles verificados')}. La prueba es una función de la propia plataforma: la creadora genera un enlace con el que entras sin pagar, durante un tiempo determinado, a su página completa, que normalmente es de pago. Durante la prueba ves exactamente lo que ve un suscriptor que paga, y por eso es la mejor manera de decidir sin gastar si la suscripción merece la pena.`,
      `Las pruebas son el tipo de enlace más delicado del directorio, porque las creadoras suelen limitarlas: un enlace vale para un número concreto de personas o hasta una fecha. Por eso esta lista se comprueba más a menudo que ninguna otra, y lo que ha caducado se retira en la siguiente actualización. Si aun así te encuentras con un enlace caducado, en la ficha de la creadora suele haber también una página gratis o VIP con la que llegar a ella.`,
      `La regla más importante: mira qué pasa cuando la prueba termina. Lo habitual es que se convierta de forma automática en una suscripción de pago si no la cancelas antes de que venza. No es un engaño, la plataforma lo muestra de antemano, pero es fácil olvidarlo. Apunta la fecha de vencimiento y, si no quieres quedarte, cancela desde los ajustes; después de cancelar sigues viendo la página hasta que la prueba termine.`,
      `La lista está ordenada por actividad, con las cuentas activas en la última comprobación al principio. Las categorías más frecuentes entre las creadoras con prueba: ${s.topTags.length ? list(s.topTags.map(lower)) : 'variadas'}${s.topCities.length ? `; la mayoría de las pruebas vienen de ${list(s.topCities.slice(0, 3))}` : ''}. Por país, ciudad o categoría puedes afinar con las listas de abajo, y todas las cuentas gratuitas están en <a href="${s.hrefs.free}">páginas gratis</a>.`,
      `¿A qué prestar atención durante la prueba? A lo mismo que mirarías en una página de pago: cuánto y con qué regularidad publica la creadora, si responde a los mensajes y cuánto contenido de pago aparte hay en comparación con lo que incluye la suscripción. Para eso sirve la prueba: la decisión se toma con datos, no con una foto de perfil. Cada enlace lleva a la página oficial de la creadora y el directorio no aloja ningún contenido.`,
      `Si eres creadora y tu enlace de prueba ha caducado o ha cambiado, puedes avisarnos desde la página de contacto del pie; se actualiza en la siguiente reconstrucción. Qué comprobamos exactamente y cómo está explicado en <a href="${s.hrefs.method}">Cómo verificamos</a>, y los perfiles más completos y recientes están en el ranking de <a href="${s.hrefs.best}">mejores creadoras</a>.`,
    ],
    faq: (s) => [
      { q: '¿Qué es una prueba gratuita de OnlyFans?', a: 'Acceso sin coste y por tiempo limitado a la página completa de una creadora, que normalmente es de pago. Durante la prueba ves todo lo que ve un suscriptor.' },
      { q: '¿Qué pasa cuando termina la prueba?', a: 'Lo habitual es que la plataforma la convierta en una suscripción de pago si no la cancelas antes del vencimiento. Después de cancelar sigues viendo la página hasta que la prueba termine.' },
      { q: '¿Por qué no funciona un enlace de prueba?', a: 'Las creadoras pueden limitar el enlace a un número de personas o a una fecha. Los enlaces caducados se retiran en la siguiente actualización; mientras tanto, la ficha suele tener otra forma de acceso.' },
      { q: '¿Cuántas creadoras ofrecen prueba ahora mismo?', a: `Ahora mismo ${n(s.count, 'perfil verificado', 'perfiles verificados')}. El número cambia a menudo porque las pruebas duran poco.` },
    ],
  },

  // --- new -------------------------------------------------------------------------------------------
  new: {
    h1: 'Nuevas creadoras OnlyFans en español',
    lead: (s) => `Los ${s.count} perfiles más recientes, incorporados entre ${s.from} y ${s.to}.`,
    prose: (s) => [
      `Esta página muestra las creadoras incorporadas más recientemente al directorio, por fecha de alta y de más nueva a más antigua. Ahora mismo hay ${n(s.count, 'perfil', 'perfiles')}, incorporados entre ${s.from} y ${s.to}. Un perfil nuevo entra cuando aparece en la fuente, pasa la verificación de mayoría de edad y hemos abierto sus enlaces a mano.`,
      `Las fichas de los perfiles nuevos suelen estar menos completas que las antiguas, porque parte de las creadoras añade la ciudad o el idioma más tarde. No pasa nada: el perfil ya se puede encontrar desde aquí, y a medida que los datos se completan entra de forma automática en las páginas de país, ciudad y categoría. Las categorías más frecuentes entre las altas recientes: ${s.topTags.length ? list(s.topTags.map(lower)) : 'variadas'}.`,
      `${s.freeCount} de las creadoras nuevas tienen página gratis y ${s.trialCount} ofrecen una prueba gratuita. Si buscas un perfil más antiguo, las listas de país, ciudad y categoría de abajo están completas; las fichas más completas y recientes están en el ranking de <a href="${s.hrefs.best}">mejores creadoras</a>. Cómo seleccionamos está explicado en <a href="${s.hrefs.method}">Cómo verificamos</a>.`,
    ],
  },

  // --- best ------------------------------------------------------------------------------------------
  best: {
    h1: 'Mejores creadoras OnlyFans',
    note: (s) => `Este ranking se calcula con la calidad de los datos y la frescura de cada ficha, no con una opinión sobre las creadoras: cuentan lo completa que está la ficha, la actividad reciente, la fecha de la última comprobación y el tiempo en el directorio. El método exacto está en <a href="${s.hrefs.method}">Cómo verificamos</a>.`,
    lead: (s) => `Las ${s.shown} fichas más completas y recientes del directorio en español, recalculadas cada día.`,
    prose: (s) => [
      `El ranking se compone de cuatro cosas con pesos fijos: lo completa que está la ficha (40 %), la actividad medida en la última comprobación (30 %), la frescura de esa comprobación (20 %) y el tiempo que el perfil lleva en el directorio (10 %). En caso de empate decide el identificador, para que el orden no salte de un día a otro sin motivo. El cálculo es automático y transparente: con los mismos datos sale siempre la misma lista.`,
      `Lo que el ranking no mide: la calidad del contenido, el precio ni a la persona. Sobre eso esta página no puede opinar y tampoco quiere. Para lo que sirve es para mostrar qué cuentas tienen la ficha completa, fresca y activa, es decir, dónde hay menos riesgo de dar con datos viejos o con un enlace muerto. Juzgar a la creadora es cosa tuya, en su página oficial.`,
      `El top ${s.shown} actual ${s.cities.length ? `se reparte entre estas ciudades: ${list(s.cities)}` : 'se reparte entre varias ciudades'}${s.categories.length ? `; las categorías más frecuentes son ${list(s.categories.map(lower))}` : ''}. ${s.freeCount} de las creadoras del ranking tienen página gratis y ${s.trialCount} ofrecen prueba. La lista se recalcula cada día; si una ficha cambia de posición, la página también cambia, así que lo que ves es el estado de hoy.`,
      `Solo entran en el ranking los perfiles que también cuentan como completos para los buscadores: cuenta verificada, imagen, al menos un enlace oficial y suficientes datos reales. Las fichas incompletas no quedan fuera como castigo, sino porque no hay nada que ordenar en ellas; cuando los datos se completan, entran de forma automática. Todas las cuentas gratuitas están en <a href="${s.hrefs.free}">páginas gratis</a> y las pruebas en <a href="${s.hrefs.trials}">pruebas gratuitas</a>.`,
    ],
    faq: (s) => [
      { q: '¿Con qué criterio se hace el ranking de mejores creadoras?', a: 'Con lo completa que está la ficha (40 %), la actividad (30 %), la frescura de la comprobación (20 %) y el tiempo en el directorio (10 %). No mide la calidad del contenido ni el precio.' },
      { q: '¿Cada cuánto se actualiza el ranking?', a: 'Cada día, cuando se reconstruye el directorio. Si una ficha cambia de posición, la página cambia con ella.' },
      { q: '¿Cuántas creadoras entran en el ranking?', a: `Como máximo 30; ahora mismo ${s.shown}. Solo entran perfiles verificados con la ficha completa.` },
    ],
  },

  // --- magazine --------------------------------------------------------------------------------------
  magazine: {
    h1: 'Revista',
    intro: [
      'La revista responde a las preguntas que las fichas del directorio no pueden responder: cómo buscar creadoras en español, qué significan exactamente la página gratis y la prueba, cómo funciona el pago y qué ve de él tu banco o tu entorno, y qué hay en cada país. Los artículos los escribimos nosotros, en español, desde la experiencia; no son traducciones ni textos publicitarios.',
      'Cada artículo está conectado con alguna lista del directorio y se puede llegar a él desde allí. Si no encuentras respuesta a tu pregunta, puedes hacerla desde la página de contacto del pie; de las preguntas que se repiten salen artículos nuevos. La revista crece cada mes y los artículos antiguos se actualizan cuando cambia el funcionamiento de la plataforma.',
    ],
  },

  notFound: {
    title: 'Página no encontrada',
    h1: 'Esta página no existe',
    description: 'La página que buscas no existe o se ha retirado. Usa la portada, las listas de país, ciudad o categoría para seguir navegando.',
    body: '<p>La dirección que buscas no existe, está mal escrita o el perfil se ha retirado a petición de la creadora. Desde el menú de la cabecera llegas a las páginas gratis, las pruebas gratuitas, las creadoras nuevas y el ranking de mejores; en la portada están todos los países, ciudades y categorías.</p>',
  },
};

export type { CityEntry, Faq };
