// Four launch articles (prompts/13 §Magazine). Authored in Spanish. Bodies are HTML; every article links 4+ hubs.
// Hub hrefs are the ES slugs under the locale root; only pages that always exist are linked (static hubs, country hubs,
// legal pages) so gate 18 never depends on the day's inventory. The model does not rewrite article bodies.
import type { Article } from '@directory/core/site/types.ts';

const base = new URL((process.env.SITE_URL ?? 'http://localhost:4321/es').replace(/\/+$/, '') + '/').pathname;
const h = (slug: string): string => `${base}${slug}/`;
const AUTHOR = 'El equipo editorial';

export const articles: Article[] = [
  {
    slug: 'como-encontrar-creadoras-onlyfans',
    title: 'Cómo encontrar creadoras de OnlyFans en español',
    description: 'Por qué el buscador de la plataforma no encuentra creadoras hispanohablantes, y cómo buscar por país, ciudad, categoría y tipo de enlace sin perder tiempo.',
    excerpt: 'El buscador de la plataforma funciona por nombre de usuario y no distingue el español de ningún otro idioma. Esta guía explica cómo buscar por país, ciudad, categoría y tipo de enlace, y en qué fijarte cuando encuentres a alguien.',
    published: '2026-09-01',
    modified: '2026-09-10',
    author: AUTHOR,
    body: `
<p>Quien ha intentado alguna vez encontrar creadoras de OnlyFans en español con el buscador de la propia plataforma ya sabe por qué existe este sitio. El buscador funciona por nombre de usuario: si no sabes exactamente cómo se llama la cuenta, no la encuentras. No filtra por país, por ciudad, por idioma ni por estilo, y nada separa a las cuentas hispanohablantes de los millones de cuentas en inglés. No es un fallo, es una decisión de negocio: la plataforma quiere que descubras creadoras desde fuera, en redes sociales y en sitios como este, no dentro de ella.</p>

<h2>Dónde busca la gente, y por qué ninguna opción funciona del todo</h2>
<p>La mayoría prueba tres caminos. El primero es el buscador de la plataforma, del que ya hemos hablado. El segundo son las redes sociales: buscar en Instagram, TikTok o Reddit con etiquetas o palabras clave. Funciona, pero es lento, la mitad de los resultados son publicidad y una parte de los enlaces están caducados. El tercero son los grandes buscadores internacionales de creadoras, que listan cientos de miles de cuentas pero cuyo filtro de "español" o "latina" mezcla a cualquiera que haya escrito esa palabra en su biografía con quien de verdad publica en español.</p>
<p>Lo que falta en los tres casos es siempre lo mismo: el país y el idioma como datos fiables, el tipo de enlace indicado por adelantado y la garantía de que la cuenta existe y pertenece a una persona adulta. Un directorio pone en orden esas tres cosas; si no lo hace, es solo una lista más.</p>

<h2>Buscar por país</h2>
<p>En español, el país es el primer filtro, no la ciudad. Quien está en Madrid busca creadoras españolas; quien está en Guadalajara busca mexicanas; quien está en Medellín busca colombianas. La forma más habitual de escribirlo en el buscador es con el gentilicio, y por eso cada país del directorio tiene su propia página con ese gentilicio como título: <a href="${h('pais/espana')}">creadoras españolas</a>, <a href="${h('pais/mexico')}">mexicanas</a>, <a href="${h('pais/colombia')}">colombianas</a>, <a href="${h('pais/argentina')}">argentinas</a>, y así con cada mercado. La página de país lista a todas las creadoras verificadas del país, sus ciudades con página propia y las categorías más frecuentes allí.</p>
<p>Un detalle importante: el país sale de los datos públicos que cada creadora indica en la fuente, no de una suposición nuestra. Si una cuenta no indica país, no aparece en ninguna página de país, aunque publique en español. Preferimos una lista corta y exacta a una larga con la mitad de las creadoras mal ubicadas.</p>

<h2>Buscar por ciudad</h2>
<p>Dentro de cada país, las ciudades con suficientes creadoras verificadas tienen página propia. La ciudad importa por dos motivos: cercanía, para quien quiere conocer la escena local, y precisión, porque "OnlyFans Madrid" o "OnlyFans Bogotá" son búsquedas muy distintas de "OnlyFans españolas". Las páginas de ciudad se abren solo cuando hay perfiles suficientes; una lista de dos creadoras no ayuda a nadie y se retira de los buscadores hasta que crece.</p>
<p>Hay ciudades que existen en dos países, y Córdoba es el caso típico: hay una en Argentina y otra en España. En el directorio son dos páginas distintas, con el país en el nombre, y cada creadora va a la suya según el país que indica en sus datos. Si solo indica la ciudad, sin país, no adivinamos.</p>

<h2>Buscar por categoría</h2>
<p>La categoría sirve cuando lo que importa no es el lugar sino el estilo. Las categorías del directorio vienen de una lista fija y las asignamos nosotros a partir del contenido público, no de los hashtags de la creadora. Los hashtags son herramientas de marketing: todo el mundo pone todos, para que le encuentren. Una etiqueta editorial describe lo que la cuenta publica de verdad, y significa lo mismo en todos los perfiles. Donde se juntan suficientes creadoras, la categoría y la ciudad tienen una página combinada, como creadoras rubias en Madrid o tatuadas en Bogotá. Esas son las listas más precisas del sitio, y precisamente por eso solo existen cuando hay al menos cinco perfiles verificados detrás; las combinaciones vacías no se fabrican.</p>
<p>Una nota sobre la categoría "latina": en un directorio en español, casi todo el roster encajaría, así que la etiqueta apenas dice nada. Está fuera de los menús, aunque su página sigue existiendo, y la recomendación es usar las páginas de país en su lugar.</p>

<h2>Buscar por tipo de enlace</h2>
<p>El tercer criterio es cuánto quieres gastar, si es que quieres gastar algo. Hay tres tipos de enlace. La página gratis se puede seguir sin pagar y muestra el contenido habitual, normalmente con publicaciones de pago aparte. La prueba gratuita es acceso por tiempo limitado a la página completa, que suele ser de pago. La página VIP es una suscripción de pago sin nivel gratuito. En el directorio, cada tarjeta lleva una etiqueta con el tipo de acceso disponible, y hay dos listas dedicadas: <a href="${h('onlyfans-gratis')}">páginas gratis</a> y <a href="${h('pruebas-gratis')}">pruebas gratuitas</a>, ambas con todas las creadoras del directorio que ofrecen ese tipo de acceso.</p>

<h2>En qué fijarte cuando encuentres a alguien</h2>
<p>Primero, en la fecha. Cada ficha dice cuándo comprobamos la cuenta por última vez; una fecha de hace meses significa que el enlace funcionaba entonces, pero que la creadora puede haber cambiado cosas desde entonces. Segundo, en la actividad: "en línea" o "activa hace poco" describe el momento de la última comprobación, no un estado en vivo. Tercero, en las redes sociales: una cuenta con redes públicas que coinciden y que publican con regularidad es una cuenta real, y puedes comprobarlo sin pagar nada.</p>
<p>Y lo más importante: todos los enlaces del directorio llevan a la página oficial de la creadora. Si en cualquier otro sitio ves una página que promete el contenido de pago "gratis", es un fraude o es contenido robado. Este sitio no aloja nada, y a las creadoras no les perjudica aparecer aquí; al contrario, la ficha es publicidad de su propia página. Si alguna no quiere aparecer, se retira con una sola petición.</p>

<h2>Cómo sacar el máximo partido al directorio</h2>
<p>Si no sabes a quién buscas, empieza por el ranking de <a href="${h('mejores')}">mejores creadoras</a>: allí están las fichas más completas, recientes y activas, en un orden automático y transparente. Si el país importa, entra en su página y desde ahí baja a la ciudad y a la categoría. Si el dinero importa, la lista de páginas gratis es el punto de partida. Si buscas caras nuevas, la lista de <a href="${h('nuevas')}">nuevas creadoras</a> muestra las últimas incorporaciones por fecha de alta.</p>
<p>El directorio se reconstruye cada día. Si hoy no encuentras a quien buscas, mañana puede estar; y si falta tu propia cuenta, puedes decírnoslo desde la página de contacto del pie. Cómo seleccionamos y comprobamos, paso a paso, está en <a href="${h('como-verificamos')}">Cómo verificamos</a>.</p>
`,
  },
  {
    slug: 'onlyfans-gratis-como-funciona',
    title: 'OnlyFans gratis: cómo funciona y qué esperar',
    description: 'Qué obtienes en una página gratis, en qué se diferencia de la prueba gratuita, dónde están los costes ocultos y cómo evitar pagar sin querer.',
    excerpt: 'La página gratis no es lo mismo que la prueba gratuita, y ninguna de las dos es lo mismo que la suscripción de pago. Este artículo repasa qué obtienes con cada una, qué cuesta dinero y qué hay que cancelar para no pagar sin querer.',
    published: '2026-09-01',
    modified: '2026-09-10',
    author: AUTHOR,
    body: `
<p>"OnlyFans gratis" es la búsqueda más frecuente sobre este tema y también la mayor fuente de confusión. Con esa expresión se nombran tres cosas distintas: la página gratis, la prueba gratuita y la idea de ver contenido de pago sin pagar. Las dos primeras existen y son legítimas; la tercera no. Este artículo habla de las dos reales: qué obtienes, qué cuesta dinero y qué tienes que hacer para que un enlace gratuito no se convierta en un cargo.</p>

<h2>La página gratis</h2>
<p>Una página gratis es una cuenta cuya suscripción cuesta cero. La sigues y el contenido habitual aparece de inmediato: fotos, vídeos cortos, publicaciones de texto. No es un truco ni una versión recortada; la creadora ha decidido de forma consciente que su página sea abierta y ganar dinero por otras vías. ¿Cuáles? Normalmente tres: publicaciones de pago individuales, que aparecen en el propio muro con el precio a la vista y bloqueadas hasta que pagas; mensajes privados de pago, que funcionan igual; y propinas, que son voluntarias.</p>
<p>Conviene saber que en una página gratis parte del contenido está a propósito en las publicaciones de pago. Es el modelo de negocio de la creadora, no un engaño. Quien espera ver en la página gratis todo lo que vería con una suscripción de pago se va a llevar una decepción. La página gratis sirve para conocer a la creadora, su estilo y su ritmo de publicación, y para decidir si quieres gastar algo con ella; no para sustituir a la suscripción.</p>
<p>La ventaja práctica es enorme: puedes seguir a diez creadoras sin gastar un céntimo, ver quién publica de verdad y quién responde, y elegir con datos en lugar de con una foto de perfil. En el directorio, la lista de <a href="${h('onlyfans-gratis')}">páginas gratis</a> reúne a todas las creadoras verificadas que tienen una.</p>

<h2>La prueba gratuita</h2>
<p>La prueba gratuita es otra cosa. Es una función de la plataforma con la que la creadora genera un enlace especial: quien entra por él accede sin pagar, durante un número de días determinado, a la página completa, que normalmente es de pago. Durante la prueba ves exactamente lo mismo que un suscriptor que paga. Por eso es la mejor manera de decidir si una suscripción merece la pena: la pruebas de verdad, no una versión reducida.</p>
<p>Las pruebas tienen dos peculiaridades. La primera es que están limitadas: la creadora decide para cuántas personas vale el enlace y hasta cuándo, así que un enlace que funcionaba ayer puede estar agotado hoy. En el directorio, la lista de <a href="${h('pruebas-gratis')}">pruebas gratuitas</a> se comprueba más a menudo que ninguna otra por esta razón, y lo caducado se retira en la siguiente actualización. La segunda peculiaridad es la que más problemas causa, y merece su propio apartado.</p>

<h2>Qué pasa cuando la prueba termina</h2>
<p>Lo habitual es que, al terminar la prueba, la suscripción se renueve de forma automática al precio normal de la página, salvo que la canceles antes. No es un engaño: la plataforma lo muestra al aceptar la prueba y lo repite en los ajustes. Pero es fácil olvidarlo, sobre todo si has aceptado varias pruebas seguidas.</p>
<p>La solución es sencilla y conviene convertirla en costumbre: en cuanto entres por una prueba, ve a los ajustes de la suscripción y desactiva la renovación automática. No pierdes nada: sigues viendo la página hasta que la prueba termina, y si al final quieres quedarte, la activas otra vez. Si prefieres esperar, apunta la fecha de vencimiento en el calendario. Y si ya te han cobrado una renovación que no querías, la única vía es el soporte de la plataforma; el directorio no interviene en ningún pago.</p>

<h2>La página VIP y por qué también aparece aquí</h2>
<p>La página VIP es la suscripción de pago sin nivel gratuito. Aparece en el directorio porque muchas creadoras solo tienen ese tipo de página, y porque la ficha te dice lo que cuesta antes de entrar: saber de antemano que una página es de pago evita sorpresas. En las tarjetas del directorio, cada tipo de acceso tiene su propia etiqueta, así que no hace falta entrar para saber qué te vas a encontrar.</p>

<h2>Los costes que no se ven a primera vista</h2>
<p>Aunque la página sea gratis, hay tres sitios donde se puede gastar dinero sin darse cuenta. El primero son las publicaciones de pago del muro, que se compran de una en una. El segundo son los mensajes privados: muchas creadoras envían contenido de pago por mensaje, con el precio indicado, y basta con un toque para comprarlo. El tercero son las propinas, que son voluntarias pero que algunas cuentas piden con insistencia. Ninguno de los tres se cobra sin tu acción; todos requieren que confirmes una compra. Lo que sí conviene es revisar el historial de pagos de la plataforma de vez en cuando, porque las compras pequeñas se acumulan.</p>

<h2>Lo que no es "gratis"</h2>
<p>Ninguna página que prometa el contenido de pago de una creadora sin pagar es legítima. Son estafas, malware o contenido robado, y en los tres casos el perjudicado acaba siendo el usuario o la creadora. Este directorio no aloja contenido, no enlaza a nada que no sea la página oficial de cada creadora y marca todos los enlaces salientes como patrocinados, para que también los buscadores vean qué son. Si eres creadora y encuentras tu contenido en otro sitio, la plataforma tiene su propio procedimiento de reclamación; si el problema está aquí, la página <a href="${h('dmca')}">DMCA</a> explica cómo actuar.</p>

<h2>Una forma razonable de empezar</h2>
<p>Sigue varias páginas gratis del directorio, sin gastar. Mira durante una semana quién publica, quién responde y qué proporción del contenido está detrás de un pago. Acepta alguna prueba gratuita de quien te convenza y desactiva la renovación el mismo día. Al terminar, suscríbete solo a quien de verdad te haya interesado. Es el mismo criterio con el que ordenamos el ranking de <a href="${h('mejores')}">mejores creadoras</a>: datos completos y actividad real, no promesas. Y si tienes dudas sobre cómo comprobamos cada perfil, está todo en <a href="${h('como-verificamos')}">Cómo verificamos</a>.</p>
`,
  },
  {
    slug: 'onlyfans-privacidad-pago-anonimo',
    title: 'Privacidad en OnlyFans: cómo pagar y suscribirte con discreción',
    description: 'Qué aparece en el extracto bancario, qué ve la creadora de ti, qué datos pide la plataforma y qué medidas reales protegen tu privacidad como suscriptor.',
    excerpt: 'El pago y la discreción son las dos preguntas que más gente se hace antes de suscribirse. Este artículo repasa qué aparece en el extracto, qué ve la creadora, qué datos pide la plataforma y cómo reducir el riesgo sin caer en trucos que no funcionan.',
    published: '2026-09-01',
    modified: '2026-09-10',
    author: AUTHOR,
    body: `
<p>Antes de suscribirse a cualquier creadora, casi todo el mundo se hace las mismas dos preguntas: qué va a aparecer en el extracto de la tarjeta y qué va a saber la creadora de mí. Son preguntas razonables, y las respuestas son más tranquilizadoras de lo que la gente teme, siempre que se entienda cómo funciona el sistema. Este artículo lo explica sin exagerar en ninguna dirección: ni prometer un anonimato que no existe, ni asustar con riesgos que no son reales.</p>

<h2>Qué aparece en el extracto</h2>
<p>La plataforma procesa los pagos a través de un intermediario y el cargo aparece en el extracto con un nombre comercial genérico, no con el nombre de la creadora ni con una descripción del contenido. El nombre concreto cambia con el tiempo y según el país del banco, pero nunca identifica a la creadora ni el tipo de servicio. Si compartes cuenta o alguien revisa tus movimientos, lo que verá es un cargo con un nombre poco descriptivo, como el de cualquier servicio en línea.</p>
<p>Lo que sí es visible es el importe y la frecuencia. Una suscripción mensual aparece cada mes, y varias compras pequeñas seguidas llaman más la atención que una sola. Si esto te preocupa, la solución más limpia es usar una tarjeta separada con saldo limitado: muchos bancos permiten crear tarjetas virtuales para compras en línea, y las tarjetas prepago funcionan igual. Además de discreción, ganas un límite de gasto real.</p>

<h2>Qué ve la creadora de ti</h2>
<p>La creadora ve tu nombre de usuario en la plataforma, tu foto de perfil si la pones y lo que le escribas. No ve tu nombre legal, ni tu dirección, ni los datos de la tarjeta; eso lo gestiona la plataforma. Si eliges un nombre de usuario que no sea tu nombre real y no subes foto, la creadora no tiene forma de saber quién eres. Tampoco ve si has abierto una publicación concreta, aunque sí sabe que estás suscrito y puede ver estadísticas agregadas de su página.</p>
<p>La regla práctica es la misma que en cualquier red: lo que escribas en un mensaje deja de estar bajo tu control. No compartas datos personales por mensaje privado, ni fotos que te identifiquen, si quieres que la relación siga siendo anónima. Esto no es desconfianza hacia las creadoras, que en su inmensa mayoría son profesionales; es una precaución básica frente a cuentas comprometidas y suplantaciones.</p>

<h2>Qué datos pide la plataforma</h2>
<p>Para suscribirte como usuario, la plataforma pide un correo electrónico y una forma de pago. A diferencia de las creadoras, que sí tienen que verificar su identidad con documentación, los suscriptores no suelen tener que hacerlo, aunque en algunos países se exige una comprobación de edad adicional. Los datos de pago los conserva el procesador, no la creadora. Usa una dirección de correo que no compartas con nadie y una contraseña única; la mayoría de los problemas de privacidad reales no vienen de la plataforma sino de contraseñas repetidas.</p>

<h2>Lo que no funciona</h2>
<p>Circulan muchos "trucos" para pagar de forma anónima y la mayoría son malas ideas. Pagar con la tarjeta de otra persona es un fraude. Comprar cuentas ya creadas o tarjetas regalo de dudosa procedencia es la forma más rápida de perder el dinero. Usar servicios que prometen acceso "sin tarjeta" a cambio de datos es entregar tu información a desconocidos. Y las páginas que ofrecen el contenido de pago de una creadora sin pagar son estafas, malware o contenido robado: en ningún caso protegen tu privacidad, y en muchos la comprometen más que cualquier suscripción legítima.</p>

<h2>Medidas que sí ayudan</h2>
<ul>
<li>Una tarjeta virtual o prepago dedicada, con límite de gasto y sin vínculo con tu cuenta principal.</li>
<li>Un correo electrónico exclusivo para la plataforma, sin tu nombre en la dirección.</li>
<li>Un nombre de usuario que no sea tu nombre ni el que usas en otras redes, y sin foto de perfil.</li>
<li>La renovación automática desactivada en las suscripciones que no quieras mantener, para que no aparezcan cargos que no esperas.</li>
<li>Nada de datos personales ni de fotos identificativas en los mensajes privados.</li>
<li>Una revisión periódica del historial de pagos dentro de la plataforma, que es más detallado que el extracto del banco.</li>
</ul>

<h2>Y la privacidad de las creadoras</h2>
<p>La discreción va en los dos sentidos. Las creadoras publican bajo un nombre artístico y muchas no quieren que se conozca su nombre legal, su dirección ni su entorno. Buscar esos datos, difundirlos o usar el contenido fuera de la plataforma no solo es una falta de respeto: en la mayoría de los países es ilegal. Este directorio solo muestra datos que la propia creadora ha hecho públicos, no publica ningún dato privado, y retira cualquier perfil a petición de su titular, como se explica en la página de <a href="${h('eliminar-perfil')}">eliminación</a>.</p>

<h2>En resumen</h2>
<p>Suscribirse con discreción es fácil si se hacen tres cosas: un medio de pago separado, una identidad en la plataforma que no sea la tuya y cuidado con lo que escribes. Todo lo demás son detalles. Si quieres empezar sin gastar, las listas de <a href="${h('onlyfans-gratis')}">páginas gratis</a> y <a href="${h('pruebas-gratis')}">pruebas gratuitas</a> permiten conocer a las creadoras antes de introducir ninguna tarjeta, y el ranking de <a href="${h('mejores')}">mejores creadoras</a> muestra las fichas más completas y activas. Este sitio, por su parte, no instala cookies ni carga scripts de terceros, como se detalla en la <a href="${h('privacidad')}">política de privacidad</a>: navegar por aquí no deja rastro en ningún sitio ajeno.</p>
`,
  },
  {
    slug: 'creadoras-onlyfans-por-pais',
    title: 'Creadoras de OnlyFans por país: España y Latinoamérica',
    description: 'Cómo es el mercado de creadoras hispanohablantes país por país, qué ciudades concentran la actividad y por qué el gentilicio es la búsqueda que importa.',
    excerpt: 'El mundo hispanohablante no es un solo mercado sino diez, con vocabulario, ciudades y hábitos distintos. Un recorrido país por país, de España a Uruguay, con lo que hay en cada uno y el enlace a su página en el directorio.',
    published: '2026-09-01',
    modified: '2026-09-10',
    author: AUTHOR,
    body: `
<p>Un directorio en español tiene un problema que uno en alemán o en húngaro no tiene: el idioma se habla en veinte países, y quien busca creadoras rara vez busca "en español". Busca españolas, mexicanas, colombianas o argentinas. Por eso este sitio no es un directorio por idioma sino un directorio por país, y por eso cada país tiene su propia página con el gentilicio como título. Este artículo recorre esos países uno a uno: qué caracteriza a cada mercado, qué ciudades concentran la actividad y por dónde empezar.</p>

<h2>Por qué el gentilicio y no el nombre del país</h2>
<p>La forma natural de buscar es "OnlyFans mexicanas", no "OnlyFans México". El gentilicio dice quién es la creadora; el nombre del país dice dónde está, y no siempre coinciden: hay muchas creadoras venezolanas o colombianas que publican desde otro país. En el directorio, el país de cada ficha es el que la creadora indica en sus datos públicos, y la página de país usa el gentilicio en el título porque es lo que la gente escribe. Si una cuenta no indica país, no aparece en ninguna página de país; no adivinamos.</p>

<h2>España</h2>
<p>El mercado español es el más maduro en proporción a su población, con la actividad repartida entre Madrid, Barcelona y la costa mediterránea: Valencia, Málaga, Alicante y Palma. Es también el mercado con más creadoras que ofrecen página gratis, lo que lo hace un buen punto de partida para quien no quiere gastar. El vocabulario es el del español peninsular, con pruebas gratuitas frecuentes pero cortas. La página de <a href="${h('pais/espana')}">creadoras españolas</a> lista a todas las verificadas y sus ciudades.</p>

<h2>México</h2>
<p>México es el mercado hispanohablante más grande de la plataforma, y también el más repartido: Ciudad de México concentra la mayor parte, pero Guadalajara y Monterrey tienen escenas propias con estilos distintos. Las creadoras mexicanas suelen combinar la página con una presencia fuerte en redes sociales, así que las fichas con redes públicas son especialmente útiles para comprobar actividad antes de suscribirse. Todo en la página de <a href="${h('pais/mexico')}">creadoras mexicanas</a>.</p>

<h2>Colombia</h2>
<p>Colombia tiene una de las comunidades más activas de la región y una de las que más crece. Bogotá, Medellín y Cali concentran casi toda la actividad, y Medellín en particular tiene una escena muy identificable. Las pruebas gratuitas son habituales, y muchas creadoras colombianas publican también en inglés para llegar al público de Estados Unidos, así que el campo de idiomas de la ficha importa más aquí que en otros países. La página de <a href="${h('pais/colombia')}">creadoras colombianas</a> lo reúne todo.</p>

<h2>Argentina</h2>
<p>Argentina aporta un roster amplio desde Buenos Aires, Córdoba y Rosario. Es el país con el vocabulario más particular: el voseo y las expresiones propias se notan en las biografías y en los mensajes, algo a tener en cuenta si buscas conversación. Córdoba merece una nota aparte: hay una Córdoba argentina y otra española, y en el directorio son dos páginas distintas, con el país en el nombre, para que nadie acabe en la lista equivocada. Todo en <a href="${h('pais/argentina')}">creadoras argentinas</a>.</p>

<h2>Chile, Perú y Venezuela</h2>
<p>Los tres son mercados medianos con perfiles muy distintos. Chile es estable y concentrado casi por completo en Santiago; la página de <a href="${h('pais/chile')}">creadoras chilenas</a> es corta pero fiable. Perú crece deprisa, con Lima como centro absoluto, y las <a href="${h('pais/peru')}">creadoras peruanas</a> tienen una proporción alta de páginas gratis. Venezuela es un caso especial: la comunidad es numerosa y repartida, con muchas creadoras que publican desde fuera del país; en el directorio aparecen como <a href="${h('pais/venezuela')}">creadoras venezolanas</a> solo cuando indican Venezuela como país, y quienes indican otro país aparecen en el que corresponde.</p>

<h2>Ecuador y Uruguay</h2>
<p>Ecuador se reparte entre Quito y Guayaquil, dos ciudades con escenas diferentes, y el roster de <a href="${h('pais/ecuador')}">creadoras ecuatorianas</a> sigue creciendo. Uruguay es el mercado más pequeño del directorio, concentrado en Montevideo, pero con una proporción alta de fichas completas; la página de <a href="${h('pais/uruguay')}">creadoras uruguayas</a> es breve y fácil de recorrer entera. En los dos casos, si la página de país está aún por debajo del umbral de creadoras verificadas, se publica igualmente pero no se muestra a los buscadores hasta que crece.</p>

<h2>Estados Unidos</h2>
<p>Estados Unidos entra en esta edición por su público hispanohablante, el segundo del mundo por tamaño. La página de <a href="${h('pais/estados-unidos')}">creadoras estadounidenses</a> lista a las creadoras con sede allí que forman parte de esta edición; parte de ellas publican en inglés, así que el campo de idiomas de cada ficha es el dato a mirar. Miami es, con diferencia, la ciudad más representada.</p>

<h2>Cómo se ordena cada página de país</h2>
<p>Todas las páginas de país funcionan igual. Arriba, las creadoras verificadas del país, ordenadas por actividad en la última comprobación y después por lo completa que está la ficha. Debajo, las ciudades del país con página propia, los demás países y las categorías más frecuentes. Una página de país se muestra a los buscadores solo cuando reúne al menos diez creadoras verificadas, un umbral más alto que el de las ciudades, porque una página de país con seis perfiles parece vacía. Por debajo de ese número la página existe y se puede visitar, pero espera.</p>
<p>Si prefieres cruzar países por tipo de acceso, las listas de <a href="${h('onlyfans-gratis')}">páginas gratis</a> y <a href="${h('pruebas-gratis')}">pruebas gratuitas</a> reúnen a todas las creadoras del directorio, y el ranking de <a href="${h('mejores')}">mejores creadoras</a> mezcla todos los países en un solo orden por calidad de datos. Cómo se verifica cada perfil, con independencia del país, está en <a href="${h('como-verificamos')}">Cómo verificamos</a>.</p>
`,
  },
];
