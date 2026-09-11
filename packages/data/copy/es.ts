// Spanish copy deck for the uniqueness engine. Written, not translated (prompts/13-es.md).
// Tone: `tú`, neutral Spanish that reads naturally in Spain and in Latin America — no Spain-only
// (`vale`, `chaval`) or Mexico-only (`chido`) vocabulary. The roster is framed as `creadoras`, matching
// the site name and every title pattern of this locale.

import type { Deck } from './index.ts';

const NUMBER_WORDS = ['cero', 'un', 'dos', 'tres', 'cuatro', 'cinco', 'seis', 'siete', 'ocho', 'nueve', 'diez', 'once', 'doce'];
const cap = (s: string): string => s.charAt(0).toUpperCase() + s.slice(1);
/** `y` becomes `e` before an /i/ sound: "español e inglés", "X e Instagram" — but "agua y hielo". */
const and = (next: string): string => (/^h?i(?!e)/i.test(next.normalize('NFD').replace(/\p{M}/gu, '')) ? 'e' : 'y');

export const es: Deck = {
  locale: 'es',

  tagLabels: {
    blonde: 'Rubia', brunette: 'Morena', redhead: 'Pelirroja', curvy: 'Curvy', petite: 'Petite', fit: 'Fitness',
    tattooed: 'Tatuada', alt: 'Alternativa', goth: 'Gótica', milf: 'MILF', latina: 'Latina', asian: 'Asiática', ebony: 'Ebony',
    cosplay: 'Cosplay', gamer: 'Gamer', 'girl-next-door': 'Chica de al lado', feet: 'Pies', couples: 'Parejas',
    bbw: 'BBW', fetish: 'Fetiche', natural: 'Natural', glamour: 'Glamour',
  },

  platformLabels: { onlyfans: 'OnlyFans', fansly: 'Fansly', other: 'su plataforma' },

  linkLabels: { free: 'una página gratis', trial: 'una prueba gratuita', vip: 'una página VIP' },

  linkDetail: {
    free: 'La página gratis no cuesta nada de seguir y muestra el contenido habitual, así que es el sitio sensato por donde empezar antes de comprometerte con algo de pago.',
    trial: 'La prueba es acceso por tiempo limitado a la página completa; cuando se acaba, decides si te quedas, así que es una forma de bajo riesgo de ver qué incluye de verdad una suscripción.',
    vip: 'La página VIP es una suscripción de pago sin nivel gratuito, así que sabes exactamente a qué vas antes de entrar.',
    'free+trial': 'La página gratis muestra el contenido habitual sin coste, y la prueba añade acceso por tiempo limitado a la página completa, así que puedes mirar antes de pagar nada en absoluto.',
    'free+vip': 'La página gratis es la vista previa sin coste; la página VIP es la suscripción de pago con todo el contenido detrás.',
    'trial+vip': 'La prueba te da acceso por tiempo limitado a la página completa; el enlace VIP es la suscripción de pago continua para cuando la prueba termine.',
    'free+trial+vip': 'Es el conjunto completo: un contenido gratis que seguir, una prueba por tiempo limitado de la página completa y la suscripción VIP de pago para todo el contenido.',
  },

  socialLabels: {
    instagram: 'Instagram', x: 'X', twitter: 'Twitter', tiktok: 'TikTok', telegram: 'Telegram', reddit: 'Reddit',
    youtube: 'YouTube', snapchat: 'Snapchat', twitch: 'Twitch',
  },

  activityPhrases: {
    online: 'estaba en línea en nuestra última comprobación',
    recent: 'había publicado hace poco en nuestra última comprobación',
    unknown: 'no mostraba señal de actividad reciente en nuestra última comprobación',
  },

  list: (items) => (items.length < 2 ? items.join('') : `${items.slice(0, -1).join(', ')} ${and(items[items.length - 1]!)} ${items[items.length - 1]}`),

  monthYear: (iso) => new Date(iso).toLocaleDateString('es', { month: 'long', year: 'numeric', timeZone: 'UTC' }),

  tenure: (m) => (m === 0 ? 'menos de un mes' : m === 1 ? 'un mes' : m <= 12 ? `${NUMBER_WORDS[m]} meses` : `${m} meses`),

  blocks: {
    opening: [
      (s) => `${s.name} está en ${s.platform} como @${s.handle}. En esta página reunimos los datos que pudimos verificar sobre la cuenta: dónde está, hacia dónde va el contenido y qué enlaces funcionan ahora mismo, para que decidas antes de salir del sitio.`,
      (s) => `Esta es la ficha de ${s.name}, que publica en ${s.platform} bajo el nombre @${s.handle}. Todo lo que verás abajo sale de la propia cuenta o de nuestras comprobaciones, no de una biografía copiada, y el registro forma parte de este índice desde ${s.listedSince}.`,
      (s) => `@${s.handle} es el usuario de ${s.name} en ${s.platform}. Mantenemos una página por creadora con los datos que de verdad ayudan a elegir: ubicación, idiomas, estilo de contenido y los enlaces exactos que funcionaban cuando hicimos la última comprobación, en ${s.verifiedOn}.`,
      (s) => `${s.name} publica en ${s.platform} como @${s.handle}, y esta página es la versión corta y objetiva de esa cuenta. Sin filtraciones ni contenido republicado: solo un resumen de lo que ofrece el perfil y un enlace directo a la página oficial.`,
      (s) => `¿Buscas a ${s.name} en ${s.platform}? La cuenta es @${s.handle}. Abajo tienes lo que sabemos de ella, revisado a mano y no copiado de un agregador, así que los detalles deberían coincidir con lo que encuentres al entrar.`,
      (s) => `La página de ${s.name} (@${s.handle}) en ${s.platform} está en nuestro directorio desde ${s.listedSince}. La incluimos porque la cuenta pasó la verificación de mayoría de edad y tenía información real suficiente para describirla: el resumen que sigue se construye con esos datos.`,
      (s) => `${s.name} usa el nombre @${s.handle} en ${s.platform}. En lugar de repetir la biografía de la cuenta, esta página se limita a los puntos que se pueden comprobar, como la ubicación, el estilo de contenido y los tipos de enlace, y te manda a la página oficial para todo lo demás.`,
      (s) => `Aquí tienes la entrada del directorio de ${s.name}, cuyo usuario en ${s.platform} es @${s.handle}. La última vez que confirmamos que la cuenta estaba activa fue en ${s.verifiedOn}, y todos los enlaces de esta página se revisaron en esa misma fecha.`,
      (s) => `${s.name} es una creadora verificada de ${s.platform} que aparece aquí como @${s.handle}. Piensa en esta página como una ficha: lo esencial de un vistazo, un bloque de enlaces oficiales y algunas creadoras parecidas por si esta no es exactamente lo que buscabas.`,
      (s) => `En ${s.platform}, ${s.name} publica como @${s.handle}. Esta entrada se añadió en ${s.listedSince} y se vuelve a revisar con regularidad; lo que lees aquí refleja el estado de la cuenta en ${s.verifiedOn}.`,
      (s) => `Has llegado a la página de perfil de ${s.name}, una creadora de ${s.platform} que usa el nombre @${s.handle}. No alojamos nada de su contenido: esta página describe la cuenta y te lleva hasta ella, nada más.`,
      (s) => `${s.name} (@${s.handle}) es una de las creadoras de este índice, listada en ${s.platform}. Los párrafos que siguen se escriben a partir del registro que tenemos, así que cambian cuando la cuenta cambia y se quedan igual cuando no lo hace.`,
    ],

    location: [
      (s) => `La cuenta tiene su base en ${s.place}. La ubicación es una de las primeras cosas que la gente busca, así que la mantenemos en el registro; si quieres creadoras cerca de ti, las páginas de ciudad y de país enlazadas desde aquí agrupan todo el directorio por zona.`,
      (s) => `${s.name} está en ${s.place}, según los datos de la cuenta que verificamos. Eso la coloca en las mismas listas regionales que el resto de creadoras de la zona, que puedes recorrer desde los enlaces de más abajo.`,
      (s) => `La base de esta cuenta es ${s.place}. Indicamos la ubicación porque de verdad sirve para búsquedas locales, y para nada más: la página enlaza a la cuenta oficial y no revela ninguna dirección privada.`,
      (s) => `Si buscas una creadora cercana, ${s.name} está en ${s.place}. La página regional de esa zona lista las demás cuentas que hemos verificado allí, ordenadas por actividad, así que es un buen sitio para seguir si este perfil se acerca pero no es exactamente lo que querías.`,
      (s) => `${cap(s.place)} es el lugar desde el que trabaja esta creadora. La ubicación sale de los datos públicos de la propia cuenta y solo se actualiza cuando volvemos a revisar el registro, así que una mudanza reciente puede tardar en verse aquí.`,
      (s) => `Esta es una cuenta con base en ${s.place}. En el directorio agrupamos a las creadoras por ciudad y por país, y ${s.name} aparece en la lista de esa zona junto a todos los demás perfiles verificados de allí.`,
      (s) => `${s.name} trabaja desde ${s.place}. Poder filtrar por ubicación es la razón principal por la que la mayoría usa un directorio en vez del buscador de la plataforma, y por eso cada perfil verificado lleva ciudad o país cuando podemos confirmarlo.`,
      (s) => `En cuanto a la ubicación, la cuenta pertenece a ${s.place}. Las listas regionales de este sitio se construyen con los mismos registros, así que si llegaste desde una página de ciudad o de país, este perfil está allí por este dato y no por una suposición.`,
      (s) => `La creadora detrás de @${s.handle} está en ${s.place}. Cuando una cuenta indica ciudad, la registramos tal cual; cuando solo indica país, registramos el país y dejamos el resto en blanco en lugar de inventarlo.`,
      (s) => `Ubicación registrada: ${s.place}. Ese dato conecta este perfil con la página local de la zona, donde encontrarás cuentas parecidas de la misma región y las combinaciones de categoría y ciudad que tienen suficientes creadoras para merecer una página propia.`,
      (s) => `Encontrarás a ${s.name} en la sección de ${s.place} del directorio. Esa lista se actualiza con la misma frecuencia que esta página, así que el número de creadoras locales que ves allí refleja el índice actual y no una copia antigua.`,
      (s) => `${s.name} indica ${s.place} como su lugar de residencia. Las búsquedas locales son una parte importante de cómo la gente encuentra creadoras, así que el campo de ubicación se revisa con el mismo cuidado que los enlaces: si está en esta página, coincidía con la cuenta en el momento de la verificación.`,
    ],

    languages: [
      (s) => `La cuenta se comunica en ${s.languageList}. Importa más de lo que parece: los pies de foto, los mensajes y cualquier contenido personalizado estarán en los idiomas que la creadora usa de verdad, así que una coincidencia aquí te ahorra una página que no puedes seguir.`,
      (s) => `El contenido y los mensajes de esta creadora están en ${s.languageList}. Registramos los idiomas porque los suscriptores preguntan por ellos constantemente y porque el buscador de la plataforma no permite filtrar por este dato.`,
      (s) => `${s.name} publica y responde en ${s.languageList}. Si prefieres una creadora con la que puedas escribirte en tu idioma, el filtro de idioma de las páginas de listado usa exactamente este campo, así que lo que ves aquí es lo que ve el filtro.`,
      (s) => `Idiomas de este perfil: ${s.languageList}. El dato sale de la información de la propia cuenta y de lo que pudimos ver en la página pública, y es uno de los campos que tienen que estar presentes para que consideremos completa una entrada.`,
      (s) => `Puedes esperar ${s.languageList} en esta cuenta, tanto en las publicaciones como en los mensajes directos. El idioma es un filtro práctico y no decorativo, y por eso está en la tabla de datos de esta página en lugar de enterrado en una biografía.`,
      (s) => `Esta creadora trabaja en ${s.languageList}. En todo el directorio, el idioma es uno de los tres o cuatro detalles que más pesan en si una suscripción acaba mereciendo la pena, así que lo mantenemos visible y lo mantenemos al día.`,
      (s) => `Los mensajes y los textos de @${s.handle} están escritos en ${s.languageList}. Si no es lo que necesitas, las creadoras relacionadas al final de esta página se eligen en parte por idioma compartido, así que puede que alguna encaje mejor.`,
      (s) => `Los idiomas de la creadora son ${s.languageList}. No los deducimos de la ubicación; se registran por separado, de modo que una creadora con base en un país pero que publica en otro idioma muestra el idioma que usa de verdad.`,
      (s) => `Espera ${s.languageList} en esta página. En las creadoras que usan más de un idioma, el primero de la lista suele ser el principal en las publicaciones, y los demás aparecen en respuestas y peticiones personalizadas.`,
      (s) => `${s.name} figura como creadora que publica en ${s.languageList}. Cuando es posible lo confirmamos con el contenido público en lugar de fiarnos solo de un campo del perfil, porque el idioma es un detalle del que la gente depende al elegir a quién seguir.`,
      (s) => `Conviene mirar el idioma antes de suscribirse, y aquí es ${s.languageList}. Se guarda como un dato más del registro, igual que la ciudad y el estilo de contenido, para que las páginas de listado puedan ordenar y filtrar por él.`,
      (s) => `La comunicación en esta cuenta ocurre en ${s.languageList}. Es un campo pequeño con un efecto enorme en que la suscripción se sienta cercana, y es una de las razones por las que listamos a las creadoras una a una en lugar de como una lista plana de nombres.`,
    ],

    style: [
      (s) => `En cuanto al estilo, esta cuenta está etiquetada como ${s.tagList}. Las etiquetas salen de una lista fija que mantenemos nosotros, así que la misma palabra significa lo mismo en cada perfil, y cada una enlaza a una página de categoría con más creadoras parecidas.`,
      (s) => `El contenido va por la línea de ${s.tagList}. Son las categorías que asignamos después de mirar el contenido público, no los hashtags de la propia creadora, y eso mantiene las páginas de categoría coherentes de un perfil al siguiente.`,
      (s) => `${s.name} está clasificada en ${s.tagList}. Cada etiqueta de este sitio es una categoría real con su propio listado, así que si lo que te llamó la atención fue ${s.firstTag}, esa página de categoría es el camino más corto hacia más cuentas del mismo tipo.`,
      (s) => `Categorías de este perfil: ${s.tagList}. Limitamos las etiquetas a un conjunto corto y cuidado a propósito; un directorio con cientos de etiquetas vagas no es mejor que el buscador de la plataforma, que es justo lo que viniste a evitar.`,
      (s) => `En cuanto al estilo, espera ${s.tagList}. Las etiquetas describen la dirección general de la cuenta y no una publicación concreta, así que tómalas como una guía de cómo es la mayor parte del contenido, no como una promesa sobre cada publicación.`,
      (s) => `El contenido de esta creadora se describe mejor como ${s.tagList}. Las etiquetas las asignamos nosotros y se revisan cuando volvemos a comprobar el registro, que es también cuando se añaden categorías nuevas si la cuenta ha cambiado de rumbo.`,
      (s) => `Etiquetada como ${s.tagList}, esta cuenta ocupa un rincón concreto del directorio. Las páginas de categoría de cada una de esas etiquetas muestran cuántas creadoras verificadas comparten la etiqueta y cuántas de ellas están en la misma ciudad.`,
      (s) => `El contenido público sitúa a ${s.name} en las categorías ${s.tagList}. Si has estado navegando por categoría, esta es la conexión del perfil con esas páginas; la combinación de categoría y ciudad es la base de la mayoría de nuestros listados más específicos.`,
      (s) => `Para el estilo de contenido, el registro dice ${s.tagList}. Preferimos unas pocas etiquetas precisas a una lista larga de etiquetas sueltas, así que una cuenta suele llevar entre dos y cuatro, elegidas del mismo vocabulario fijo que cualquier otro perfil.`,
      (s) => `${cap(s.firstTag)} es la categoría principal aquí, y el conjunto completo de etiquetas es ${s.tagList}. La asignación de categorías forma parte de la verificación, así que refleja lo que la cuenta publicaba de verdad la última vez que la revisamos.`,
      (s) => `Categorías de contenido de este perfil: ${s.tagList}. Son etiquetas editoriales que ponemos nosotros, y las mismas se usan en las seis ediciones del directorio, así que una página de categoría en un idioma lista las mismas creadoras que su equivalente en otro.`,
      (s) => `Si quieres una lectura rápida del contenido, las etiquetas son ${s.tagList}. Deciden en qué listados de categoría y de categoría por ciudad aparece este perfil, que es también la forma en que la mayoría de visitantes llega a esta página.`,
    ],

    links: [
      (s) => `${s.name} ofrece ahora mismo ${s.linkPhrase}. ${s.linkDetail} Todos los enlaces de esta página llevan a la página oficial de la creadora en ${s.platform}, se abren en una pestaña nueva y se comprobaron en la última verificación del registro.`,
      (s) => `Los enlaces disponibles en este momento son ${s.linkPhrase}. ${s.linkDetail} Solo listamos los tipos de enlace que la cuenta tiene de verdad; si aquí falta alguno, es porque la creadora no lo ofrece, no porque lo hayamos omitido.`,
      (s) => `En cuanto al acceso, esta cuenta ofrece ${s.linkPhrase}. ${s.linkDetail} No gestionamos ninguna de esas páginas y aquí no se aloja nada: cada botón te pasa a la página oficial, y es allí donde se toma cualquier decisión.`,
      (s) => `Puedes llegar a la cuenta a través de ${s.linkPhrase}. ${s.linkDetail} Los tipos de enlace son de los campos que más cambian, así que se vuelven a comprobar en cada verificación y los botones de arriba reflejan el último estado que conocemos.`,
      (s) => `Formas de entrar: ${s.linkPhrase}. ${s.linkDetail} Cada uno de los botones de arriba es un enlace directo a la página oficial en ${s.platform}, marcado como patrocinado y configurado para abrirse aparte, así que nada del clic queda oculto para ti ni para los buscadores.`,
      (s) => `Las opciones de acceso registradas para ${s.name} son ${s.linkPhrase}. ${s.linkDetail} Si un enlace deja de funcionar entre comprobaciones, las páginas de contacto y de eliminación del pie de página son la forma más rápida de avisarnos, y el registro se corrige en la siguiente actualización.`,
      (s) => `Esta creadora pone a disposición ${s.linkPhrase}. ${s.linkDetail} Describimos los tipos de enlace con palabras sencillas en lugar de con las etiquetas de la plataforma, así que una página gratis aquí significa siempre lo mismo que en cualquier otro perfil del directorio.`,
      (s) => `Ahora mismo la cuenta ofrece ${s.linkPhrase}. ${s.linkDetail} La diferencia entre acceso gratis, de prueba y de pago se explica con detalle en las páginas de cuentas gratis y de pruebas, que listan a todas las creadoras verificadas que ofrecen ese tipo de acceso.`,
      (s) => `Lo que obtienes es ${s.linkPhrase}. ${s.linkDetail} Nada en este sitio te pide iniciar sesión ni pagar; todo eso ocurre en la página oficial, que es el único lugar donde debería ocurrir.`,
      (s) => `Disponible desde este perfil: ${s.linkPhrase}. ${s.linkDetail} La disponibilidad de enlaces forma parte de la puntuación de completitud que decide si un perfil se lista en un lugar destacado, así que las cuentas con enlaces que funcionan suelen aparecer más arriba en las páginas de listado.`,
      (s) => `Las rutas oficiales hacia esta cuenta son ${s.linkPhrase}. ${s.linkDetail} Verificamos cada una de ellas en ${s.verifiedOn}; si encuentras alguna que ya no funciona, se retirará de la página en cuanto la siguiente comprobación lo confirme.`,
      (s) => `Para entrar, ${s.name} ofrece ${s.linkPhrase}. ${s.linkDetail} Cada botón de salida lleva los mismos atributos y el mismo aviso: conduce fuera de este sitio, a una página que no controlamos, donde se aplican las condiciones de la propia plataforma.`,
    ],

    socials: [
      (s) => `Además de ${s.platform}, ${s.name} también está en ${s.socialList}. Las redes se listan como enlaces sencillos, sin seguimiento, a las cuentas públicas de la creadora, y suelen ser la forma más rápida de ver actividad reciente antes de pasar a la página principal.`,
      (s) => `También puedes encontrar a esta creadora en ${s.socialList}. Incluimos las redes sociales porque son la manera más fácil de confirmar que un perfil es real y está activo; una página de ${s.platform} con redes que coinciden y se mueven es buena señal.`,
      (s) => `Fuera de la plataforma, la cuenta enlaza a ${s.socialList}. Esos perfiles son públicos y pertenecen a la creadora; los listamos tal cual y no incrustamos nada de ellos en esta página.`,
      (s) => `${s.name} mantiene también cuentas públicas en ${s.socialList}. Si quieres hacerte una idea del ritmo de publicación de la creadora sin suscribirte a nada, las redes son el primer sitio donde mirar.`,
      (s) => `Redes registradas: ${s.socialList}. Los enlaces a redes cuentan para la puntuación de completitud que decide en qué lugar se lista un perfil, así que las cuentas que las mantienen al día suelen aparecer más arriba en las páginas de listado.`,
      (s) => `Además de la página principal, esta creadora está activa en ${s.socialList}. Cada enlace a una red abre el perfil público de la creadora en una pestaña nueva; no registramos el clic y no hay nada entre tú y el destino.`,
      (s) => `Este perfil también incluye ${s.socialList}. Sirven como segunda opinión: si las redes publican con regularidad, la página principal normalmente también, y te permiten comprobarlo sin gastar nada.`,
      (s) => `Los otros espacios públicos de la creadora son ${s.socialList}. Comprobamos que sigan funcionando cuando verificamos el registro y retiramos los que dejan de responder, para que la lista de esta página se mantenga honesta.`,
      (s) => `A ${s.name} también se la puede seguir en ${s.socialList}. Los perfiles en redes se listan solo por verificación y comodidad; el directorio no copia ni vuelve a publicar su contenido.`,
      (s) => `Las cuentas públicas en redes de esta creadora incluyen ${s.socialList}. Se enlazan de forma directa, sin redirecciones, así que lo que ves en la barra de direcciones después de hacer clic es el destino real.`,
      (s) => `Junto a la cuenta de ${s.platform}, ${s.name} tiene presencia en ${s.socialList}. Los enlaces a redes son uno de los campos que separan un perfil completo de uno escaso, y esta cuenta los tiene.`,
      (s) => `También encontrarás a @${s.handle} en ${s.socialList}. Esas cuentas son de la propia creadora y se enlazan aquí para que puedas confirmar quién está detrás de la página antes de comprometerte con una suscripción.`,
    ],

    activity: [
      (s) => `La cuenta ${s.activityPhrase}, en ${s.verifiedOn}. Lleva listada aquí ${s.tenurePhrase}, desde ${s.listedSince}, y cada perfil del directorio se vuelve a revisar según un calendario rotatorio en lugar de dejarse envejecer.`,
      (s) => `Estado de actividad: la cuenta ${s.activityPhrase}. Esa comprobación se hizo en ${s.verifiedOn}; el registro en sí data de ${s.listedSince}, lo que convierte esta entrada en una ficha con ${s.tenurePhrase} de antigüedad.`,
      (s) => `Cuando verificamos el registro por última vez, en ${s.verifiedOn}, la cuenta ${s.activityPhrase}. La actividad se registra como una señal y no como una promesa, porque cada creadora publica a su ritmo y la plataforma no ofrece marcas de tiempo exactas.`,
      (s) => `A fecha de ${s.verifiedOn}, esta cuenta ${s.activityPhrase}. Entró en el índice en ${s.listedSince}, así que el registro tiene ${s.tenurePhrase} de historial, y cada revisión confirma los datos o los actualiza.`,
      (s) => `Esta creadora ${s.activityPhrase}. Lo verificamos en ${s.verifiedOn}, y la entrada se mantiene desde hace ${s.tenurePhrase}; si una comprobación posterior descubre que la cuenta ya no existe, la página se retira en lugar de dejarla publicada.`,
      (s) => `La frescura importa, así que este es el estado del registro: la cuenta ${s.activityPhrase}, y la última revisión completa fue en ${s.verifiedOn}. El perfil está en el directorio desde ${s.listedSince}.`,
      (s) => `Última verificación: ${s.verifiedOn}, momento en el que la cuenta ${s.activityPhrase}. La entrada lleva publicada ${s.tenurePhrase}; una página que se ha revisado varias veces es mejor señal que una nueva que todavía no.`,
      (s) => `En el apartado de actividad, la cuenta ${s.activityPhrase} a fecha de ${s.verifiedOn}. Añadimos la fecha a cada perfil para que juzgues por tu cuenta lo actuales que son los datos, en lugar de fiarte de un vago "actualizado hace poco".`,
      (s) => `Este registro se añadió en ${s.listedSince} y se confirmó por última vez en ${s.verifiedOn}, cuando la cuenta ${s.activityPhrase}. Nada en la página es anterior a esa comprobación, y la comprobación se repite con regularidad.`,
      (s) => `Estado en la última comprobación (${s.verifiedOn}): la cuenta ${s.activityPhrase}. Con ${s.tenurePhrase} en el índice, esta es una entrada asentada y no una recién llegada, lo que normalmente significa que los datos se han confirmado más de una vez.`,
      (s) => `La cuenta ${s.activityPhrase}, y lo registramos en ${s.verifiedOn}. Una entrada de ${s.tenurePhrase}, que data de ${s.listedSince}, suele haber pasado por varias verificaciones, y esta página refleja la más reciente.`,
      (s) => `Nuestra comprobación más reciente, en ${s.verifiedOn}, encontró que la cuenta ${s.activityPhrase}. La actividad es de los pocos campos que cambian solos entre comprobaciones, así que léela como el estado en esa fecha y no como un indicador en vivo.`,
    ],

    closing: [
      (s) => `Si ${s.name} parece lo que buscabas, usa los enlaces oficiales de arriba; van directos a la página de ${s.platform}. Si no, las creadoras relacionadas de más abajo se eligen por ciudad, etiquetas e idioma compartidos, así que suelen quedar cerca.`,
      (s) => `Para seguir a ${s.name}, entra en la página oficial de ${s.platform} con cualquiera de los botones de esta página. Todo lo demás, desde la tabla de datos hasta los perfiles relacionados, existe para ayudarte a decidir si ese clic merece la pena.`,
      (s) => `Ese es el registro completo de @${s.handle}. Aquí no se aloja nada, así que el siguiente paso es siempre el mismo: abre la página oficial, decide allí y vuelve a las páginas de listado si quieres seguir mirando.`,
      (s) => `Este directorio existe para llevarte rápido a la página oficial correcta. En el caso de ${s.name}, eso son los enlaces de ${s.platform} de arriba; para todo lo demás, las páginas de país, ciudad, categoría y cuentas gratis enlazadas a lo largo de esta página.`,
      (s) => `Una última nota: cualquier creadora puede pedir que se retire una página como esta en cualquier momento, y el enlace de eliminación del pie de página explica cómo. Por lo demás, los enlaces oficiales de arriba son la forma de llegar a ${s.name} directamente.`,
      (s) => `Usa los botones de arriba para visitar a ${s.name} en ${s.platform}. Las creadoras relacionadas de abajo se eligieron con los mismos campos que acabas de leer, así que si esta casi encaja, probablemente alguna de ellas lo haga.`,
      (s) => `Todo lo que hay en esta página es un resumen; lo de verdad está a un clic en ${s.platform}. Si llegaste desde una página de listado, las migas de pan de arriba te devuelven a la lista de la que venías.`,
      (s) => `Para ${s.name}, la página oficial es donde está el contenido, y los botones de arriba te llevan allí sin rodeos. Esta entrada se volverá a revisar según el calendario, y los datos se corregirán si algo ha cambiado.`,
      (s) => `Esto es lo que sabemos de @${s.handle}. Los enlaces son oficiales, los datos están verificados y el resto depende de ti; si sigues sin decidirte, los perfiles de creadoras relacionadas son las coincidencias más cercanas del índice.`,
      (s) => `¿Quieres ver la cuenta en sí? Los enlaces de ${s.platform} de arriba son los oficiales. ¿Prefieres seguir navegando? Las páginas de categoría y de ciudad de este perfil listan a todas las demás creadoras verificadas del mismo rincón del directorio.`,
      (s) => `Aquí termina el registro de ${s.name}. Mantenemos estas páginas cortas a propósito: lo justo para decidir y una ruta directa a la página oficial una vez que lo hayas hecho. Las páginas de listado del pie cubren todo lo demás.`,
      (s) => `Decidas lo que decidas sobre ${s.name}, los enlaces oficiales de ${s.platform} de arriba son los únicos que listamos, y se comprueban antes de cada actualización. Abajo tienes creadoras relacionadas para quien quiera una segunda opción.`,
    ],
  },
};
