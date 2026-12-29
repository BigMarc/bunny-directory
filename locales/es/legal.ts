// Legal and trust pages (prompts/13 §Legal, docs/00 lever 8). Authored Spanish, ≥150 words each so they can be indexed.
// Contact details come from env; the domain never appears in source (gate 22).
import type { StaticPage } from '@directory/core/site/types.ts';

const base = new URL((process.env.SITE_URL ?? 'http://localhost:4321/es').replace(/\/+$/, '') + '/').pathname;
const h = (slug: string): string => `${base}${slug}/`;
const email = process.env.CONTACT_EMAIL;
const contact = email ? `<a href="mailto:${email}">${email}</a>` : 'la dirección de correo indicada en la página de contacto';
const contactLine = email
  ? `<p>Correo electrónico: <a href="mailto:${email}">${email}</a></p>`
  : '<p>La dirección de correo se publica en esta página el día del lanzamiento; hasta entonces, las solicitudes de eliminación de las creadoras se atienden a través del sitio de origen.</p>';

export const statics: StaticPage[] = [
  {
    slug: 'como-verificamos',
    title: 'Cómo verificamos',
    h1: 'Cómo verificamos',
    footerLabel: 'Cómo verificamos',
    description: 'Cómo entra una creadora en el directorio, qué comprobamos a mano, con qué frecuencia, y qué decide que una página se muestre o no a los buscadores.',
    body: `
<p>Esta página describe cómo entra una creadora en el directorio, qué comprobamos y cada cuánto. No es un texto de marketing sino el proceso real; si en algo nos desviáramos de él, sería un error, y la página de <a href="${h('contacto')}">contacto</a> es el sitio para decirlo.</p>
<h2>Fuente y verificación de mayoría de edad</h2>
<p>Los datos de las creadoras proceden de fuentes en las que la titular de la cuenta se registró por sí misma y en las que la fuente dejó constancia de que la persona tiene 18 años o más. Un registro al que le falte esa marca o el nombre de la fuente no entra en el directorio en ningún caso: no se muestra en ninguna lista, en ninguna página ni en ningún mapa del sitio. No existe ninguna excepción ni ningún interruptor para saltarse esta regla.</p>
<h2>Etiquetas prohibidas</h2>
<p>Ciertas palabras y expresiones están prohibidas en las etiquetas, los nombres, las biografías y también en nuestros propios textos. Si un registro contiene alguna, el registro se descarta, no se corrige. Si apareciera en nuestro propio texto, el sitio no se construiría. Esta lista es un límite del producto, no un filtro que se ajusta.</p>
<h2>Enlaces</h2>
<p>Cada enlace oficial se abre a mano al incluir el perfil y se vuelve a comprobar con regularidad. La fecha de "última comprobación" de cada ficha indica ese momento. Solo enlazamos a las páginas oficiales de la creadora; los enlaces salientes están marcados como patrocinados y nofollow, y se abren en una pestaña nueva. No alojamos, copiamos ni republicamos contenido de ningún tipo.</p>
<h2>Qué se muestra a los buscadores</h2>
<p>Una ficha solo se muestra a los buscadores cuando el registro está suficientemente completo: hay imagen, nombre y usuario, al menos un enlace oficial y al menos tres datos que la distingan del resto de perfiles. Las fichas más incompletas también se publican, para que nadie llegue a una página de error desde una lista, pero llevan la marca noindex hasta que los datos mejoran. Las páginas de país, ciudad y categoría tienen su propio umbral de creadoras verificadas y funcionan igual.</p>
<h2>El ranking de mejores creadoras</h2>
<p>El <a href="${h('mejores')}">ranking</a> es automático y transparente: lo completa que está la ficha pesa un 40 %, la actividad un 30 %, la frescura de la comprobación un 20 % y el tiempo en el directorio un 10 %. Es un orden de calidad de datos, no un juicio sobre las creadoras, y así lo decimos en la propia página.</p>
<h2>Actualización y eliminación</h2>
<p>El directorio se reconstruye cada día con los datos frescos. Las creadoras pueden pedir su <a href="${h('eliminar-perfil')}">eliminación</a> en cualquier momento; una vez retirado, un perfil no vuelve a incluirse aunque siga apareciendo en la fuente. La <a href="${h('politica-actualizacion')}">política de actualización</a> detalla los plazos.</p>
`,
  },
  {
    slug: 'eliminar-perfil',
    title: 'Eliminar un perfil',
    h1: 'Eliminar un perfil',
    footerLabel: 'Eliminar perfil',
    description: 'Cómo pedir que un perfil de creadora se retire del directorio de forma permanente, qué necesitamos para comprobarlo y cuánto tarda.',
    body: `
<p>Si eres una de las creadoras listadas y no quieres aparecer en este directorio, retiramos tu perfil de forma permanente. No hace falta explicar el motivo. Esta página explica cómo hacerlo y qué pasa después.</p>
<h2>Qué necesitamos</h2>
<p>Solo dos cosas: la dirección de la página del directorio que quieres retirar (o tu nombre de usuario en la plataforma) y una prueba de que la cuenta es tuya. La forma más sencilla es escribirnos desde una dirección de correo o una red social vinculada a la cuenta, o publicar temporalmente un código que te enviamos en tu perfil público. No pedimos documentos de identidad ni ningún otro dato personal.</p>
<h2>Cómo enviar la solicitud</h2>
<p>Escribe a ${contact} con el asunto "Eliminación" e incluye la dirección de la página. Respondemos en un plazo máximo de dos días laborables y el perfil desaparece con la siguiente reconstrucción diaria, normalmente en menos de 24 horas desde la confirmación.</p>
<h2>Qué pasa después</h2>
<p>La eliminación es permanente: tu identificador entra en una lista de exclusión que se aplica antes que cualquier otro paso del proceso, en cada reconstrucción, y que nunca se vacía ni se regenera. Aunque tu cuenta siga apareciendo en la fuente de datos, no volverá a entrar en el directorio. La dirección antigua de tu página devuelve el código 410 (retirado de forma definitiva), no un simple error, para que los buscadores la eliminen de sus resultados cuanto antes.</p>
<h2>Correcciones sin eliminación</h2>
<p>Si prefieres seguir en el directorio pero un dato es incorrecto, como la ciudad, las etiquetas, el idioma o un enlace caducado, escríbenos por el mismo canal y lo corregimos en la siguiente actualización. Recuerda que la mayoría de los datos vienen de la fuente: si los cambias allí, el cambio llega aquí solo.</p>
<p>Las reclamaciones de derechos de autor sobre imágenes tienen su propio procedimiento en la página <a href="${h('dmca')}">DMCA</a>. Para cualquier otra cuestión, usa la página de <a href="${h('contacto')}">contacto</a>.</p>
`,
  },
  {
    slug: 'privacidad',
    title: 'Política de privacidad',
    h1: 'Política de privacidad',
    footerLabel: 'Privacidad',
    description: 'Qué datos trata este sitio, cuáles no, qué pasa cuando haces clic en un enlace externo y qué derechos tienes sobre tus datos.',
    body: `
<p>Este sitio está diseñado para tratar la menor cantidad posible de datos personales. Esta página explica qué se trata, qué no, y qué derechos tienes.</p>
<h2>Visitantes</h2>
<p>El sitio se sirve como páginas estáticas. No hay registro de usuarios, no hay cuentas, no hay formularios que guarden datos y no hay comentarios. No usamos cookies de seguimiento, ni etiquetas publicitarias, ni herramientas de análisis de terceros; por eso no hay ningún aviso de cookies que aceptar. Si en algún momento medimos visitas, será con una herramienta alojada por nosotros, sin cookies y sin identificar a nadie, y esta página se actualizará para decirlo.</p>
<p>El servidor guarda registros técnicos (dirección IP, página solicitada, fecha, navegador) durante un tiempo limitado, con el único fin de mantener el servicio y detectar abusos. No se cruzan con ningún otro dato ni se ceden a terceros.</p>
<h2>Enlaces externos</h2>
<p>Los botones de cada ficha llevan a la página oficial de la creadora en su plataforma. Al hacer clic sales de este sitio; a partir de ahí se aplican las condiciones y la política de privacidad de esa plataforma, que no controlamos. Los enlaces se abren de forma directa, sin redirecciones intermedias ni parámetros de seguimiento añadidos por nosotros.</p>
<h2>Creadoras</h2>
<p>Los datos que mostramos sobre cada creadora (nombre artístico, nombre de usuario, ciudad, país, idiomas, categorías, enlaces públicos e imagen de perfil) proceden de datos que la propia creadora ha hecho públicos en la fuente. No publicamos direcciones, teléfonos, nombres legales ni ningún dato que no sea público. Cualquier creadora puede pedir la <a href="${h('eliminar-perfil')}">eliminación</a> de su perfil en cualquier momento, y es permanente.</p>
<h2>Correo y solicitudes</h2>
<p>Si nos escribes, guardamos el mensaje el tiempo necesario para atenderlo y, en el caso de las solicitudes de eliminación, el identificador técnico necesario para que la exclusión se mantenga. No usamos las direcciones de correo para ningún otro fin.</p>
<h2>Tus derechos</h2>
<p>Puedes pedir acceso, rectificación o supresión de cualquier dato que tratemos sobre ti escribiendo a ${contact}. Respondemos en un plazo máximo de treinta días. Si consideras que no hemos atendido tu solicitud, puedes dirigirte a la autoridad de protección de datos de tu país.</p>
`,
  },
  {
    slug: 'terminos',
    title: 'Términos de uso',
    h1: 'Términos de uso',
    footerLabel: 'Términos',
    description: 'Condiciones de uso del directorio: qué es el sitio, qué no es, la responsabilidad sobre los enlaces externos y las reglas de acceso.',
    body: `
<p>Al usar este sitio aceptas estas condiciones. Son cortas a propósito; si algo no queda claro, la página de <a href="${h('contacto')}">contacto</a> es el sitio para preguntar.</p>
<h2>Qué es este sitio</h2>
<p>Un directorio independiente que reúne fichas de creadoras de contenido para adultos y enlaza a sus páginas oficiales. No alojamos, vendemos ni distribuimos contenido, y no somos parte de ninguna transacción entre tú y una creadora o su plataforma. Los nombres de las plataformas aparecen únicamente como referencia descriptiva; no tenemos relación con ellas ni con sus operadores.</p>
<h2>Acceso</h2>
<p>El sitio está dirigido exclusivamente a personas de 18 años o más, o de la mayoría de edad aplicable donde vives si es superior. Si no cumples ese requisito, o si este tipo de contenido es ilegal en tu lugar de residencia, no debes usar el sitio. Al continuar declaras que cumples ambas condiciones.</p>
<h2>Enlaces externos y responsabilidad</h2>
<p>Los enlaces a páginas de creadoras y a redes sociales llevan a sitios que no controlamos. Comprobamos a mano que existen y que pertenecen a la creadora en el momento de la verificación, pero no respondemos de su contenido, de sus precios, de su disponibilidad ni de las condiciones de las plataformas. Cualquier pago se realiza en la plataforma correspondiente y se rige por sus normas.</p>
<h2>Uso permitido</h2>
<p>Puedes navegar por el sitio y enlazar a cualquiera de sus páginas. No puedes copiar el directorio de forma masiva, extraer sus datos con herramientas automáticas para reutilizarlos, ni usar el sitio para acosar, suplantar o localizar a ninguna persona. Las fichas describen cuentas públicas, no a personas privadas.</p>
<h2>Precisión de los datos</h2>
<p>Los datos se revisan con regularidad, pero pueden quedar desfasados entre comprobaciones. Cada ficha indica la fecha de la última comprobación. Si encuentras un error, agradecemos que lo comuniques.</p>
<h2>Cambios</h2>
<p>Podemos modificar estas condiciones; la versión vigente es siempre la publicada en esta página. Los cambios importantes se anuncian en la <a href="${h('politica-actualizacion')}">política de actualización</a>.</p>
`,
  },
  {
    slug: 'cookies',
    title: 'Política de cookies',
    h1: 'Política de cookies',
    footerLabel: 'Cookies',
    description: 'Este sitio no usa cookies de seguimiento ni de terceros. Qué guarda el navegador, por qué no hay aviso de cookies y cómo comprobarlo.',
    body: `
<p>La versión corta: este sitio no instala cookies en tu navegador. Ni de seguimiento, ni de publicidad, ni de análisis de terceros. Por eso no verás ningún aviso pidiéndote que aceptes nada.</p>
<h2>Por qué no hay cookies</h2>
<p>El sitio se compone de páginas estáticas que se generan de antemano y se sirven tal cual. No hay sesiones, no hay cuentas de usuario y no hay contenido personalizado, así que no hay nada que una cookie tuviera que recordar. Tampoco cargamos scripts de terceros: ni Google Analytics, ni etiquetas publicitarias, ni botones de redes sociales que instalen rastreadores. Es una decisión de privacidad y también de velocidad: menos scripts significa páginas que cargan más rápido.</p>
<h2>Lo que sí puede guardar tu navegador</h2>
<p>El navegador puede guardar en su caché copias de las páginas, hojas de estilo e imágenes para cargarlas más deprisa la próxima vez. Eso es almacenamiento local del propio navegador, no una cookie, y no permite identificarte ni seguirte. Puedes borrarlo en cualquier momento desde los ajustes del navegador.</p>
<h2>Sitios externos</h2>
<p>Cuando haces clic en el enlace de una creadora, sales de este sitio y entras en su plataforma, que tiene su propia política de cookies y puede instalar las suyas. Lo mismo ocurre con los enlaces a redes sociales. Nada de eso ocurre mientras estás aquí; ocurre después de salir.</p>
<h2>Cómo comprobarlo</h2>
<p>Abre las herramientas de desarrollador de tu navegador, entra en la pestaña de almacenamiento o de aplicación y mira el apartado de cookies de este dominio: debería estar vacío. Si en el futuro añadimos una herramienta de medición, será alojada por nosotros y sin cookies, y esta página se actualizará antes de activarla.</p>
<p>Para cualquier duda sobre datos, consulta la <a href="${h('privacidad')}">política de privacidad</a> o escríbenos desde la página de <a href="${h('contacto')}">contacto</a>.</p>
`,
  },
  {
    slug: 'dmca',
    title: 'DMCA y derechos de autor',
    h1: 'DMCA y derechos de autor',
    footerLabel: 'DMCA',
    description: 'Cómo presentar una reclamación de derechos de autor sobre una imagen o un texto del directorio, qué debe incluir y en qué plazo actuamos.',
    body: `
<p>Este sitio no aloja contenido de las creadoras: cada ficha muestra una única imagen de perfil, no explícita, tomada de los datos públicos de la fuente, y enlaza a la página oficial. Aun así, si consideras que una imagen o un texto publicado aquí infringe tus derechos de autor, puedes presentar una reclamación y la atenderemos con rapidez.</p>
<h2>Qué debe incluir la reclamación</h2>
<ul>
<li>La dirección exacta de la página del directorio donde aparece el material.</li>
<li>Una descripción de la obra protegida y, si es posible, dónde se publicó originalmente.</li>
<li>Tus datos de contacto: nombre, correo electrónico y, si actúas en nombre de otra persona, en calidad de qué.</li>
<li>Una declaración de que crees de buena fe que el uso no está autorizado por el titular de los derechos, por su representante ni por la ley.</li>
<li>Una declaración, bajo tu responsabilidad, de que la información es exacta y de que eres el titular de los derechos o estás autorizado a actuar en su nombre.</li>
<li>Tu firma, física o electrónica.</li>
</ul>
<h2>Dónde enviarla</h2>
<p>Envía la reclamación a ${contact} con el asunto "DMCA". Acusamos recibo en un plazo máximo de dos días laborables.</p>
<h2>Qué hacemos</h2>
<p>Si la reclamación está completa, retiramos el material señalado en la siguiente reconstrucción diaria del sitio, normalmente en menos de 24 horas, y avisamos a la parte afectada cuando sea posible. Si la reclamación es incompleta, te indicamos qué falta. Las reclamaciones falsas o de mala fe pueden tener consecuencias legales para quien las presenta; te pedimos que compruebes que el material es realmente tuyo antes de enviar nada.</p>
<h2>Si eres la creadora</h2>
<p>Si la imagen de tu propia ficha es tuya y simplemente no quieres aparecer aquí, no necesitas una reclamación DMCA: la página de <a href="${h('eliminar-perfil')}">eliminación de perfil</a> es más rápida y retira la ficha completa de forma permanente.</p>
`,
  },
  {
    slug: 'contacto',
    title: 'Contacto',
    h1: 'Contacto',
    footerLabel: 'Contacto',
    description: 'Cómo contactar con el equipo del directorio: correcciones de datos, eliminación de perfiles, reclamaciones de derechos de autor y prensa.',
    body: `
<p>Este directorio lo mantiene un equipo editorial pequeño. No hay atención al cliente en tiempo real, pero leemos todos los mensajes y respondemos en un plazo máximo de dos días laborables.</p>
${contactLine}
<h2>Antes de escribir</h2>
<p>La mayoría de las consultas ya tienen respuesta en alguna página del sitio. Si quieres saber cómo entra una creadora en el directorio y qué comprobamos, lee <a href="${h('como-verificamos')}">Cómo verificamos</a>. Si eres creadora y no quieres aparecer, la página de <a href="${h('eliminar-perfil')}">eliminación de perfil</a> explica el proceso, que es permanente y no requiere justificación. Si quieres reclamar derechos de autor sobre una imagen, sigue el procedimiento de la página <a href="${h('dmca')}">DMCA</a>. Para preguntas sobre datos personales, consulta la <a href="${h('privacidad')}">política de privacidad</a>.</p>
<h2>Qué podemos atender</h2>
<ul>
<li>Correcciones de datos de una ficha: ciudad, país, idiomas, categorías o un enlace caducado.</li>
<li>Solicitudes de eliminación de creadoras, con la prueba de titularidad descrita en la página correspondiente.</li>
<li>Reclamaciones de derechos de autor completas.</li>
<li>Consultas de prensa y de colaboración editorial.</li>
</ul>
<h2>Qué no podemos atender</h2>
<p>No intermediamos entre suscriptores y creadoras: no podemos ayudarte con pagos, reembolsos, suscripciones ni mensajes en ninguna plataforma, porque no somos parte de ella. Tampoco compartimos datos de contacto privados de ninguna creadora, ni respondemos a peticiones de localizar o identificar a nadie. Este tipo de mensajes se archiva sin respuesta.</p>
<p>Si tu mensaje encaja en lo que podemos atender, incluye siempre la dirección exacta de la página a la que te refieres: acelera mucho la respuesta.</p>
`,
  },
  {
    slug: 'politica-actualizacion',
    title: 'Política de actualización',
    h1: 'Política de actualización',
    footerLabel: 'Actualizaciones',
    description: 'Con qué frecuencia se reconstruye el directorio, cada cuánto se comprueban los enlaces, cómo se marcan las fechas y qué pasa con los perfiles que desaparecen.',
    body: `
<p>Un directorio solo es útil si está al día. Esta página fija los plazos que nos comprometemos a cumplir y explica cómo puedes comprobarlos tú mismo en cada ficha.</p>
<h2>Reconstrucción diaria</h2>
<p>El sitio entero se regenera cada día a partir de los datos más recientes de la fuente. Eso significa que los recuentos de las páginas de país, ciudad y categoría, el ranking de mejores creadoras y la lista de perfiles nuevos reflejan siempre el estado del último día. Si los datos no han cambiado, la fecha de modificación de una página tampoco cambia: no marcamos como "actualizado" lo que no lo está.</p>
<h2>Comprobación de enlaces</h2>
<p>Cada enlace oficial se abre a mano al incluir el perfil. Después, los perfiles se revisan por turnos en un calendario rotatorio, de modo que ninguna ficha pasa más de unas semanas sin comprobación. Los enlaces de prueba gratuita, que caducan con frecuencia, se revisan más a menudo que el resto. La fecha de "última comprobación" de cada ficha es real y corresponde a esa revisión.</p>
<h2>Perfiles nuevos y perfiles que desaparecen</h2>
<p>Un perfil nuevo aparece en el directorio, y en la lista de <a href="${h('nuevas')}">nuevas creadoras</a>, con la primera reconstrucción posterior a su verificación. Si en una comprobación descubrimos que una cuenta ya no existe, la ficha se retira en la siguiente reconstrucción en lugar de quedarse publicada con enlaces muertos. Los perfiles retirados a petición de la creadora no vuelven nunca, aunque la fuente los siga incluyendo.</p>
<h2>Cambios en las páginas de este sitio</h2>
<p>Los artículos de la <a href="${h('revista')}">revista</a> llevan fecha de publicación y de última modificación, y se revisan cuando cambia el funcionamiento de la plataforma. Las páginas legales muestran siempre la versión vigente; los cambios relevantes en los <a href="${h('terminos')}">términos</a> o en la <a href="${h('privacidad')}">política de privacidad</a> se anuncian aquí con al menos dos semanas de antelación.</p>
<h2>Si algo no cuadra</h2>
<p>Si ves una fecha antigua, un enlace muerto o un dato que no coincide con la página oficial, escríbenos desde la página de <a href="${h('contacto')}">contacto</a> con la dirección exacta de la ficha; lo corregimos en la siguiente reconstrucción.</p>
`,
  },
];
