// Every user-facing string of the Czech locale (docs/01: no hardcoded text anywhere else).
// Informal `ty`, written in Czech, not translated. Prose functions may return HTML; FAQ answers are plain text.
// Every count goes through pluralCs (prompts/15): 1 modelka · 2–4 modelky · 0 and 5+ modelek. Gate 24 greps dist/ for misses.
import type { CategoryEntry, CityEntry, Faq, SiteCopy } from '@directory/core/site/types.ts';

export const pluralCs = (n: number, one: string, few: string, many: string): string => (n === 1 ? one : n >= 2 && n <= 4 ? few : many);
/** [singular, 2–4, 0/5+] for every noun a count is ever attached to. site.config.ts derives the gate-24 patterns from this list. */
export const COUNT_NOUNS: [string, string, string][] = [
  ['modelka', 'modelky', 'modelek'],
  ['profil', 'profily', 'profilů'],
  ['účet', 'účty', 'účtů'],
  ['odkaz', 'odkazy', 'odkazů'],
  ['město', 'města', 'měst'],
  ['článek', 'články', 'článků'],
];
const count = (n: number, forms: [string, string, string]): string => `${n} ${pluralCs(n, ...forms)}`;
export const modelek = (n: number): string => count(n, COUNT_NOUNS[0]!);
export const profilu = (n: number): string => count(n, COUNT_NOUNS[1]!);
export const uctu = (n: number): string => count(n, COUNT_NOUNS[2]!);
export const odkazu = (n: number): string => count(n, COUNT_NOUNS[3]!);
export const mest = (n: number): string => count(n, COUNT_NOUNS[4]!);
export const clanku = (n: number): string => count(n, COUNT_NOUNS[5]!);
/** Adjective + noun, both agreeing with the count: "1 aktivní odkaz", "3 aktivní odkazy", "20 aktivních odkazů". */
export const aktivnichOdkazu = (n: number): string => `${n} ${n >= 5 || n === 0 ? 'aktivních' : 'aktivní'} ${pluralCs(n, ...COUNT_NOUNS[3]!)}`;
/** Verb agreement with a counted subject: 1 → "má", 2–4 → "mají", 0/5+ → "má" (genitive-plural subject takes the singular verb). */
const ma = (n: number): string => (n >= 2 && n <= 4 ? 'mají' : 'má');
const nabizi = (n: number): string => (n >= 2 && n <= 4 ? 'nabízejí' : 'nabízí');
const je = (n: number): string => (n >= 2 && n <= 4 ? 'jsou' : 'je');

const cap = (s: string): string => s.charAt(0).toUpperCase() + s.slice(1);
export const lower = (s: string): string => (s === s.toUpperCase() ? s : s.toLowerCase());
export const list = (items: string[]): string => (items.length < 2 ? items.join('') : `${items.slice(0, -1).join(', ')} a ${items[items.length - 1]}`);
const pickBy = <T>(variants: T[], n: number): T => variants[n % variants.length]!;

/** Feminine-plural forms for titles/H1s ("Blondýnky na OnlyFans") and one-line definitions, keyed by canonical tag id. */
export const CATEGORY: Record<string, { plural: string; blurb: string }> = {
  blonde: { plural: 'Blondýnky', blurb: 'Blondýnky, přirozené i odbarvené; štítek se řídí tím, co je vidět na veřejném feedu, ne popiskem.' },
  brunette: { plural: 'Brunety', blurb: 'Brunety a tmavovlásky, jeden z nejčastějších štítků v celém katalogu.' },
  redhead: { plural: 'Zrzky', blurb: 'Zrzky, přirozené i barvené.' },
  curvy: { plural: 'Křivky', blurb: 'Modelky s výraznými křivkami, které tento štítek samy zdůrazňují.' },
  petite: { plural: 'Drobné', blurb: 'Drobné postavy; štítek popisuje vzrůst a nic víc.' },
  fit: { plural: 'Fitness', blurb: 'Fitness a sportovní postavy, často s tréninkovým obsahem.' },
  tattooed: { plural: 'Tetované', blurb: 'Výrazně tetované modelky, u kterých je tetování součástí stylu.' },
  alt: { plural: 'Alternativní', blurb: 'Alternativní styl: piercing, barvené vlasy, subkultury.' },
  goth: { plural: 'Gotické', blurb: 'Gotický a dark styl, líčení a oblečení v tmavých tónech.' },
  milf: { plural: 'MILF', blurb: 'Zralé modelky, které štítek MILF používají samy.' },
  latina: { plural: 'Latiny', blurb: 'Latinskoamerické modelky; štítek vychází z jejich vlastní prezentace.' },
  asian: { plural: 'Asijské', blurb: 'Asijské modelky; štítek vychází z jejich vlastní prezentace.' },
  ebony: { plural: 'Ebony', blurb: 'Modelky, které štítek ebony používají samy.' },
  cosplay: { plural: 'Cosplay', blurb: 'Cosplay a kostýmy, postavy z anime a her.' },
  gamer: { plural: 'Hráčky', blurb: 'Hráčky, u kterých jsou hry a streamování součástí obsahu.' },
  'girl-next-door': { plural: 'Holky od vedle', blurb: 'Přirozený, každodenní styl s minimem líčení a kulis.' },
  feet: { plural: 'Nohy', blurb: 'Obsah zaměřený na nohy a chodidla.' },
  couples: { plural: 'Páry', blurb: 'Páry, které publikují společně; oba jsou ověření dospělí.' },
  bbw: { plural: 'BBW', blurb: 'Plus size modelky, které si tento štítek zvolily samy.' },
  fetish: { plural: 'Fetiš', blurb: 'Fetišově zaměřený obsah; podrobnosti jsou vždy jen na oficiální stránce.' },
  natural: { plural: 'Přirozené', blurb: 'Přirozený vzhled bez plastik a silných úprav.' },
  glamour: { plural: 'Glamour', blurb: 'Glamour a studiový styl s profesionálními fotkami.' },
};
export const plural = (c: CategoryEntry): string => CATEGORY[c.id]?.plural ?? c.label;
const blurb = (c: CategoryEntry): string => CATEGORY[c.id]?.blurb ?? '';

export const copy: SiteCopy = {
  siteName: 'OnlyFans Modelky Zdarma',
  toc: 'Na této stránce',
  skip: 'Přeskočit na obsah',
  navLabel: 'Hlavní menu',
  footerNavLabel: 'Právní a informační stránky',
  crumbsLabel: 'Drobečková navigace',
  homeLabel: 'Úvod',
  nav: { free: 'Účty zdarma', trials: 'Zkušební verze', new: 'Nové profily', best: 'Nejlepší', magazine: 'Magazín' },
  disclaimer:
    'Tento web je nezávislý katalog, který shromažďuje odkazy na oficiální stránky modelek. Není nijak spojen s OnlyFans, jeho provozovatelem ani žádnou jinou platformou; názvy platforem uvádíme pouze popisně. Žádný obsah neukládáme ani nezveřejňujeme. Pouze pro osoby starší 18 let.',
  copyright: (year, org) => `© ${year} ${org}`,
  age: {
    text: 'Tento web uvádí profily s obsahem pro dospělé. Pokračuj jen v případě, že je ti 18 let nebo více a takový obsah není v místě, kde se nacházíš, zakázaný.',
    confirm: 'Je mi 18 let nebo více',
    leave: 'Odejít',
  },
  linkLabels: { free: 'Stránka zdarma', trial: 'Zkušební přístup', vip: 'VIP stránka' },
  platform: { onlyfans: 'OnlyFans', fansly: 'Fansly', other: 'Jiná platforma' },
  activity: { online: 'Online při poslední kontrole', recent: 'Nedávno aktivní', unknown: 'Neznámá' },
  cardAlt: (name, handle, city) => `${name} (@${handle})${city ? `, ${city}` : ''}`,
  mainAlt: (name, handle) => `Profilová fotka: ${name} (@${handle})`,
  monthYear: (iso) => new Date(iso).toLocaleDateString('cs', { month: 'long', year: 'numeric', timeZone: 'UTC' }),
  descriptionPad: 'Všechny odkazy kontrolujeme ručně, žádný obsah neukládáme.',
  pager: { nav: 'Stránkování', prev: 'Předchozí strana', next: 'Další strana', current: (n, total) => `Strana ${n} z ${total}` },
  headings: {
    creators: 'Modelky',
    combosInCity: (c) => `Kategorie ${c.locative}`,
    combosInCategory: (c) => `${plural(c)} podle měst`,
    otherCities: 'Další města',
    otherCategories: 'Další kategorie',
    cities: 'Města',
    categories: 'Kategorie',
    faq: 'Časté otázky',
    related: 'Podobné modelky',
    socials: 'Sociální sítě',
    data: 'Údaje',
    ranked: 'Žebříček',
    articles: 'Články',
    newest: 'Nejnovější profily',
  },
  rows: { platform: 'Platforma', city: 'Město', country: 'Země', languages: 'Jazyky', tags: 'Kategorie', activity: 'Aktivita', firstSeen: 'Zařazeno', lastVerified: 'Naposledy ověřeno' },
  removal: { text: 'Jsi to ty a nechceš tu být? Profil na požádání trvale odstraníme a už ho znovu nezařadíme.', label: 'Požádat o odstranění' },

  // --- home ---------------------------------------------------------------------------------------
  home: {
    h1: 'České OnlyFans modelky',
    lead: (s) => `${cap(modelek(s.count))} z ${mest(s.cities)} a ${s.categories} kategorií, každý odkaz ověřený ručně.`,
    intro: (s) => [
      `Tenhle katalog dává české OnlyFans modelky na jedno místo: právě teď v něm je ${profilu(s.count)} po ověření, z ${mest(s.cities)}, zařazených do ${s.categories} kategorií. Každý profil má vlastní stránku s podstatnými údaji, oficiálními odkazy a podobnými modelkami. Žádný obsah neukládáme a ani nechceme: jakmile najdeš, koho hledáš, tlačítko tě odvede na oficiální stránku modelky a od té chvíle se všechno odehrává tam.`,
      `${cap(modelek(s.freeCount))} ${ma(s.freeCount)} stránku zdarma, ${s.trialCount} ${nabizi(s.trialCount)} zkušební přístup, ke zbytku je potřeba VIP předplatné. Nejčastější kategorie teď: ${s.topTags.length ? list(s.topTags.map(lower)) : 'smíšené'}. Seznam se každý den sestavuje znovu a odkazy pravidelně znovu procházíme, aby ses neproklikl na mrtvou stránku.`,
    ],
    sections: (s) => [
      {
        heading: 'Proč nestačí vyhledávání přímo na platformě',
        html: [
          '<p>Vyhledávání na platformě funguje podle uživatelského jména: když nevíš přesně, koho hledáš, nenajdeš nic. Neumí filtrovat podle města, jazyka ani stylu a české modelky nic neodděluje od milionů zahraničních účtů. Tenhle katalog dělá přesně to, co platforma nedělá: třídí podle města a kategorie, česky, a u každého profilu dopředu říká, jestli jde o stránku zdarma, zkušební přístup nebo placený účet.</p>',
        ],
      },
      {
        heading: 'Jak vybíráme',
        html: [
          `<ul><li>Zařazujeme jen modelky, jejichž účet prošel ověřením plnoletosti a zdroj to zaznamenal.</li><li>Každý odkaz při zařazení ručně otevřeme a pak ho v pravidelném rytmu kontrolujeme znovu.</li><li>Město a jazyk přebíráme z vlastních veřejných údajů modelky, nic nedomýšlíme.</li><li>Kategorie pocházejí z pevného seznamu o ${s.categories} položkách, aby stejné slovo znamenalo všude totéž.</li><li>Neúplné profily zařadit můžeme, ale ve vyhledávačích se ukazují jen stránky s úplnými údaji.</li><li>Celý postup podrobně: <a href="${s.hrefs.method}">Jak ověřujeme</a>.</li></ul>`,
        ],
      },
      {
        heading: 'Žádné uniklé materiály',
        html: [
          '<p>Na tomhle webu není a nebude žádný uniklý, stažený ani přeposlaný obsah. Neukládáme o modelkách žádné fotky ani videa kromě jedné profilové fotky na úrovni plavek. Co chceš vidět, najdeš na oficiální stránce modelky, za jejích podmínek. Pokud modelka nechce být v katalogu, na jednu žádost ji trvale odstraníme.</p>',
        ],
      },
      {
        heading: 'Zdarma, zkušební verze, nebo VIP?',
        html: [
          `<p><a href="${s.hrefs.free}">Stránka zdarma</a> se dá sledovat bez poplatku, ukazuje běžný feed a obvykle obsahuje zvlášť placené příspěvky. <a href="${s.hrefs.trials}">Zkušební přístup</a> je časově omezený vstup na celou, jinak placenou stránku: po vypršení se rozhodneš, jestli zůstaneš. VIP stránka je běžné placené předplatné bez bezplatné úrovně. U každého profilu zvláštním tlačítkem označujeme, který typ je k dispozici, a v žebříčku <a href="${s.hrefs.best}">nejlepších</a> shromažďujeme nejúplnější a nejčerstvější profily.</p>`,
        ],
      },
    ],
    faq: (s) => [
      { q: 'Je používání webu opravdu zdarma?', a: 'Ano. Procházení katalogu nic nestojí, není potřeba registrace a nechceme žádné údaje. Platit se dá jen na oficiální stránce modelky, a to pouze pokud se tak sám rozhodneš.' },
      { q: 'Kolik českých OnlyFans modelek je v seznamu?', a: `Právě teď ${profilu(s.count)} po ověření, z ${mest(s.cities)}. Číslo se mění každý den, protože se seznam při každé aktualizaci sestavuje znovu.` },
      { q: 'Jak poznám, že je profil pravý?', a: 'Každý profil zařazujeme až po ověření plnoletosti u zdroje, odkazy otevíráme ručně a pravidelně je kontrolujeme znovu. Na stránce profilu vidíš, kdy jsme se na něj dívali naposledy.' },
      { q: 'Ukládá web fotky nebo videa modelek?', a: 'Ne. Ukazujeme jedinou, neexplicitní profilovou fotku; všechno ostatní je na oficiální stránce modelky. Uniklý obsah tu není a nebude.' },
      { q: 'Jaký je rozdíl mezi stránkou zdarma a zkušebním přístupem?', a: 'Stránka zdarma je trvalé bezplatné sledování se zvlášť placenými příspěvky. Zkušební přístup je časově omezený vstup na celou placenou stránku, který se po vypršení může změnit v placené předplatné, pokud ho nezrušíš.' },
    ],
  },

  // --- city hub -----------------------------------------------------------------------------------
  city: {
    h1: (c) => `OnlyFans ${c.label}`,
    lead: (s) => `${cap(modelek(s.count))} ${s.city.locative}, se stránkami zdarma, zkušebními přístupy a VIP profily.`,
    prose: (s) => {
      const c = s.city;
      const tags = s.topTags.length ? list(s.topTags.map(lower)) : 'smíšené';
      const openers = [
        `${cap(c.locative)} teď uvádíme ${modelek(s.count)}, jejichž účet prošel ověřením plnoletosti a jejichž odkazy jsme ručně prošli. ${cap(c.adjective)} seznam je seřazený podle aktivity: napřed ty, které byly při poslední kontrole online nebo nedávno přidaly příspěvek, potom profily s úplnějšími údaji.`,
        `Pokud hledáš ${c.adjective} modelky, tenhle seznam je nejkratší cesta: ${profilu(s.count)} po ověření, všechny podle vlastních údajů žijí ${c.locative}. Pořadí není náhodné, skládá se z aktivity a úplnosti profilu, takže v první řadě jsou nejčerstvější účty.`,
        `Na ${c.adjective} stránce je teď ${modelek(s.count)} po ověření. Místo přebíráme z vlastních veřejných údajů modelky a při každé nové kontrole se díváme, jestli se nezměnilo; seznam řadíme podle aktivity a potom podle úplnosti profilu.`,
      ];
      return [
        pickBy(openers, s.variant),
        `Nejčastější kategorie ${c.locative}: ${tags}. ${cap(modelek(s.freeCount))} ${ma(s.freeCount)} stránku zdarma, ${s.trialCount} ${nabizi(s.trialCount)} časově omezený zkušební přístup, ke zbytku je potřeba VIP předplatné; na kartách zvláštní štítek ukazuje, který typ je k dispozici, takže nemusíš proklikávat, aby ses to dozvěděl.${s.combos.length ? ` Vlastní stránku ${c.locative} dostala kategorie ${list(s.combos.map(lower))}, protože tam je dost modelek na samostatný seznam.` : ''}`,
        `Když ${c.locative} nenajdeš, koho hledáš, ostatní městské seznamy jsou postavené stejně a na společných stránkách <a href="${s.hrefs.free}">účtů zdarma</a> a <a href="${s.hrefs.trials}">zkušebních přístupů</a> jsou všechny české modelky podle typu odkazu. Seznam se každý den sestavuje znovu; co přesně a jak kontrolujeme, popisuje stránka <a href="${s.hrefs.method}">Jak ověřujeme</a>.`,
      ];
    },
    faq: (s) => [
      { q: `Kolik OnlyFans modelek je ${s.city.locative}?`, a: `Právě teď ${je(s.count)} na ${s.city.adjective}m seznamu ${profilu(s.count)} po ověření. Číslo se při každé aktualizaci mění, protože se katalog sestavuje každý den znovu.` },
      { q: `Jsou ${s.city.adjective} profily zdarma?`, a: `${cap(modelek(s.freeCount))} ${ma(s.freeCount)} stránku zdarma, ${s.trialCount} ${nabizi(s.trialCount)} zkušební přístup, zbytek je s VIP předplatným. Na kartách vidíš, která je která.` },
      { q: `Jak víte, že modelka opravdu žije ${s.city.locative}?`, a: 'Místo přebíráme z vlastních veřejných údajů modelky a při každé kontrole ho procházíme znovu. Nehádáme: pokud je uvedená jen země, píšeme jen zemi.' },
    ],
  },

  // --- category hub --------------------------------------------------------------------------------
  category: {
    h1: (c) => `${plural(c)} na OnlyFans`,
    lead: (s) => `${cap(modelek(s.count))} v kategorii ${lower(s.category.label)}, se stránkami zdarma i zkušebními přístupy.`,
    prose: (s) => {
      const c = s.category;
      const cities = s.topCities.length ? list(s.topCities) : 'více českých měst';
      const openers = [
        `${blurb(c)} V této kategorii je ${modelek(s.count)} po ověření; štítek přidělujeme my podle veřejného feedu, ne podle vlastních hashtagů modelky, takže ${lower(c.label)} tu znamená u každého profilu totéž.`,
        `V kategorii ${lower(c.label)} teď uvádíme ${modelek(s.count)}. ${blurb(c)} Zařazení je redakční: podíváme se na veřejný feed a vybíráme z pevného seznamu, proto jsou stránky kategorií od profilu k profilu jednotné.`,
        `${cap(modelek(s.count))} po ověření je teď v seznamu se štítkem ${lower(c.label)}. ${blurb(c)} Štítky pocházejí z krátké, udržované sady; modelka obvykle nese dva až čtyři a každý vede na vlastní stránku kategorie.`,
      ];
      return [
        pickBy(openers, s.variant),
        `Nejvíc profilů se štítkem ${lower(c.label)} je odsud: ${cities}. ${cap(modelek(s.freeCount))} ${ma(s.freeCount)} stránku zdarma, ${s.trialCount} ${nabizi(s.trialCount)} zkušební přístup, ke zbytku je potřeba VIP předplatné. Seznam je seřazený podle aktivity a potom podle úplnosti profilu, takže v první řadě jsou účty, které byly při poslední kontrole aktivní a mají úplné údaje.${s.combos.length ? ` Kde se sešlo dost modelek, existuje i samostatná stránka podle města: ${list(s.combos)}.` : ''}`,
        `Pokud je tahle kategorie blízko tomu, co hledáš, ale není to přesně ono, další kategorie níže jsou postavené stejně. Na stránkách <a href="${s.hrefs.free}">účtů zdarma</a> a <a href="${s.hrefs.trials}">zkušebních přístupů</a> jsou všechny české modelky podle typu odkazu a v žebříčku <a href="${s.hrefs.best}">nejlepších</a> nejúplnější a nejčerstvější profily. Postup popisuje stránka <a href="${s.hrefs.method}">Jak ověřujeme</a>.`,
      ];
    },
    faq: (s) => [
      { q: `Co znamená kategorie ${lower(s.category.label)}?`, a: `${blurb(s.category) || `Štítek ${lower(s.category.label)} přidělujeme podle veřejného feedu.`} Štítek dáváme my, vlastní hashtagy modelky se do něj nepočítají.` },
      { q: `Kolik modelek se štítkem ${lower(s.category.label)} je v seznamu?`, a: `Právě teď ${modelek(s.count)}. Číslo se mění při každodenním sestavení, jak přibývají profily nebo se mění štítky.` },
      { q: 'Je mezi nimi stránka zdarma?', a: `${cap(modelek(s.freeCount))} ${ma(s.freeCount)} stránku zdarma, ${s.trialCount} ${nabizi(s.trialCount)} zkušební přístup. Na kartách vidíš, u kterého profilu je co k dispozici.` },
    ],
  },

  // --- combo ----------------------------------------------------------------------------------------
  combo: {
    h1: (s) => `${plural(s.category)} na OnlyFans ${s.city.locative}`,
    lead: (s) => `${cap(modelek(s.count))} se štítkem ${lower(s.category.label)} ${s.city.locative}.`,
    prose: (s) => {
      const c = s.category;
      const openers = [
        `Tahle stránka je průnik <a href="${s.hrefs.category}">kategorie ${lower(c.label)}</a> a <a href="${s.hrefs.city}">${s.city.adjective}ho seznamu</a>: ${modelek(s.count)}, které žijí ${s.city.locative} a nesou tento štítek. Stránka existuje jen proto, že se na ni sešlo dost profilů; prázdné kombinace nevyrábíme.`,
        `${cap(s.city.locative)} uvádíme ${modelek(s.count)} se štítkem ${lower(c.label)}, všechny po ověření. Stránka je společná část <a href="${s.hrefs.city}">${s.city.adjective}ho seznamu</a> a <a href="${s.hrefs.category}">kategorie ${lower(c.label)}</a> a je tu jen proto, že tu je opravdu dost profilů na samostatný seznam.`,
        `${cap(modelek(s.count))} se štítkem ${lower(c.label)} ${s.city.locative}: tolik profilů zároveň odpovídá štítku <a href="${s.hrefs.category}">${lower(c.label)}</a> a místu <a href="${s.hrefs.city}">${s.city.label}</a>. Obě nadřazené stránky se dají procházet i zvlášť, pokud je průnik příliš úzký.`,
      ];
      return [
        pickBy(openers, s.variant),
        `${blurb(c)} ${cap(modelek(s.freeCount))} ${ma(s.freeCount)} stránku zdarma, ${s.trialCount} ${nabizi(s.trialCount)} zkušební přístup, ke zbytku je potřeba VIP předplatné. Pořadí se řídí aktivitou a potom úplností profilu a každý odkaz vede na oficiální stránku modelky.`,
        `Seznam se každý den sestavuje znovu z čerstvých dat; když se u modelky změní štítek nebo místo, automaticky odsud vypadne nebo sem přibude. Postup popisuje stránka <a href="${s.hrefs.method}">Jak ověřujeme</a>, všechny profily zdarma najdeš na stránce <a href="${s.hrefs.free}">účtů zdarma</a>.`,
      ];
    },
    faq: (s) => [
      { q: `Kolik modelek se štítkem ${lower(s.category.label)} je ${s.city.locative}?`, a: `Právě teď oběma podmínkám odpovídá ${profilu(s.count)} po ověření. Když číslo klesne pod práh, stránka nezmizí, jen se přestane ukazovat ve vyhledávačích.` },
      { q: 'Proč taková stránka neexistuje pro každé město a kategorii?', a: 'Kombinovaná stránka vzniká jen tam, kde je na ni dost ověřených modelek. Prázdné stránky nebo stránky se dvěma třemi profily nevytváříme.' },
    ],
  },

  // --- free hub ---------------------------------------------------------------------------------------
  free: {
    h1: 'OnlyFans účty zdarma',
    lead: (s) => `${cap(modelek(s.count))} se stránkou zdarma, každý odkaz ověřený ručně.`,
    prose: (s) => [
      `Na této stránce jsou české modelky, které mají OnlyFans stránku zdarma: právě teď ${profilu(s.count)} po ověření. Stránka zdarma znamená, že sledování nic nestojí a běžný feed vidíš hned. Je to nejlepší výchozí bod, když ještě nevíš, koho chceš podpořit: bez placení si prohlédneš styl, rytmus příspěvků a to, jestli modelka odpovídá na zprávy.`,
      `Je důležité rozumět tomu, co za stránkou zdarma je. Feed je bez poplatku, ale modelky obvykle posílají i zvlášť placené příspěvky a část soukromých zpráv může být placená. Nic není povinné: když jen sleduješ, neutrácíš. Past je v tom, že si někdo myslí, že stránka zdarma je totéž co placené předplatné, a pak je zklamaný. Není to totéž. Celý obsah placené stránky na té bezplatné neuvidíš.`,
      `V čem je jiný zkušební přístup? <a href="${s.hrefs.trials}">Zkušební přístup</a> je časově omezený vstup na celou, jinak placenou stránku. Po dobu zkušební verze vidíš všechno, co vidí platící odběratel, ale po vypršení se předplatné může změnit v placené, pokud ho nezrušíš. Stránka zdarma je naproti tomu trvalá a sama od sebe se placenou nikdy nestane. Oba typy označujeme na kartách zvláštním štítkem, aby se nemuselo hádat.`,
      `Seznam je seřazený podle aktivity: napřed modelky, které byly při poslední kontrole online nebo nedávno přidaly příspěvek, potom profily s úplnějšími údaji a nakonec čerstvě zařazené účty. Nejčastější kategorie teď: ${s.topTags.length ? list(s.topTags.map(lower)) : 'smíšené'}${s.topCities.length ? `; nejvíc stránek zdarma je odsud: ${list(s.topCities.slice(0, 3))}` : ''}. Podle města nebo kategorie se dá zúžit výběr na hubech níže.`,
      `Každý odkaz vede na vlastní oficiální stránku modelky a je označený jako sponzorovaný nofollow odkaz, aby to bylo průhledné i pro vyhledávače. Odkazy při zařazení otevíráme ručně a potom je pravidelně kontrolujeme znovu; když stránka zdarma zanikne nebo se stane placenou, při příští aktualizaci odsud zmizí. Pokud přesto narazíš na mrtvý odkaz, dej nám vědět přes kontaktní stránku v patičce a při příštím sestavení to opravíme.`,
      `Co tu nenajdeš: uniklý obsah, stažené fotky, „zdarma k nahlédnutí“ placený materiál. Tenhle web je katalog, ne úložiště, a je to i v zájmu modelek: stránka zdarma je jejich nástroj, jak se ukázat, než kdokoli zaplatí. Jak přesně vybíráme a kontrolujeme, popisuje stránka <a href="${s.hrefs.method}">Jak ověřujeme</a>; nejúplnější a nejčerstvější profily shromažďujeme v žebříčku <a href="${s.hrefs.best}">nejlepších</a>.`,
    ],
    faq: (s) => [
      { q: 'Co znamená OnlyFans stránka zdarma?', a: 'Stránku, jejíž sledování nic nestojí a která hned ukazuje běžný feed. Modelka může posílat zvlášť placené příspěvky, ale nic není povinné.' },
      { q: 'Opravdu nemusím za nic platit?', a: 'Za sledování ne. Některé příspěvky a zprávy mohou být zvlášť placené; platforma je vždy nabízí dopředu s uvedenou cenou.' },
      { q: 'Kolik českých modelek má stránku zdarma?', a: `Právě teď je v tomto seznamu ${profilu(s.count)} po ověření. Číslo se mění každý den, protože se katalog při každé aktualizaci sestavuje znovu.` },
      { q: 'Jaký je rozdíl mezi stránkou zdarma a zkušebním přístupem?', a: 'Stránka zdarma je trvalá a bezplatná. Zkušební přístup je časově omezený vstup na placenou stránku, který se po vypršení může změnit v placené předplatné, pokud ho nezrušíš.' },
    ],
  },

  // --- trials hub -------------------------------------------------------------------------------------
  trials: {
    h1: 'OnlyFans zkušební verze zdarma',
    lead: (s) => `${cap(odkazu(s.count))} na zkušební přístup od českých modelek, ručně ověřených.`,
    prose: (s) => [
      `Tenhle seznam shromažďuje české modelky, které nabízejí zkušební přístup zdarma: právě teď ${profilu(s.count)} po ověření. Zkušební verze je vlastní funkce platformy: modelka vytvoří odkaz, přes který se na stanovenou dobu bez poplatku dostaneš na její celou, jinak placenou stránku. Během zkušební doby vidíš přesně to, co platící odběratel, proto je to nejlepší způsob, jak bez placení zjistit, jestli se předplatné vyplatí.`,
      `Zkušební přístupy jsou nejcitlivější typ odkazu v katalogu, protože je modelky často omezují: odkaz platí jen pro určitý počet lidí nebo do určitého dne. Proto tenhle seznam kontrolujeme častěji než cokoli jiného a co vypršelo, při příští aktualizaci odstraníme. Pokud přesto narazíš na vypršelý odkaz, na stránce modelky bývá i stránka zdarma nebo VIP stránka, přes kterou se k ní dostaneš.`,
      `Nejdůležitější pravidlo: podívej se, co se stane po vypršení. Zkušební verze se obvykle automaticky změní v placené předplatné, pokud ji před koncem nezrušíš. Není to podvod, platforma to ukazuje dopředu, ale snadno se na to zapomene. Poznamenej si den vypršení, a pokud nechceš zůstat, zruš předplatné v nastavení; po zrušení stránku vidíš až do konce zkušební doby.`,
      `Seznam je seřazený podle aktivity, v první řadě jsou účty aktivní při poslední kontrole. Nejčastější kategorie mezi modelkami se zkušebním přístupem: ${s.topTags.length ? list(s.topTags.map(lower)) : 'smíšené'}${s.topCities.length ? `; nejvíc zkušebních přístupů je odsud: ${list(s.topCities.slice(0, 3))}` : ''}. Podle města nebo kategorie zúžíš výběr na hubech níže, všechny stránky zdarma najdeš v seznamu <a href="${s.hrefs.free}">účtů zdarma</a>.`,
      `Na co se během zkušební doby dívat? Na totéž, na co by ses díval u placené stránky: kolik a jak pravidelně modelka přidává příspěvky, jestli odpovídá na zprávy, kolik je zvlášť placeného obsahu oproti tomu, co je v předplatném. Přesně k tomu zkušební verze slouží: rozhoduješ se podle dat, ne podle profilové fotky. Každý odkaz vede na oficiální stránku modelky a katalog žádný obsah neukládá.`,
      `Pokud jsi modelka a tvůj zkušební odkaz vypršel nebo se změnil, dej nám vědět přes kontaktní stránku v patičce; při příštím sestavení ho aktualizujeme. Co přesně a jak kontrolujeme, popisuje stránka <a href="${s.hrefs.method}">Jak ověřujeme</a>, nejúplnější a nejčerstvější profily shromažďujeme v žebříčku <a href="${s.hrefs.best}">nejlepších</a>.`,
    ],
    faq: (s) => [
      { q: 'Co znamená OnlyFans zkušební verze zdarma?', a: 'Časově omezený bezplatný vstup na celou, jinak placenou stránku modelky. Během zkušební doby vidíš všechno, co platící odběratel.' },
      { q: 'Co se stane po vypršení zkušební doby?', a: 'Platforma ji obvykle automaticky změní v placené předplatné, pokud ji před koncem nezrušíš. Po zrušení stránku vidíš až do konce zkušební doby.' },
      { q: 'Proč zkušební odkaz nefunguje?', a: 'Modelky mohou odkaz omezit na určitý počet lidí nebo dnů. Vypršelé odkazy při příští aktualizaci odstraňujeme; do té doby bývá na stránce modelky jiná cesta.' },
      { q: 'Kolik českých modelek teď nabízí zkušební přístup?', a: `Právě teď ${profilu(s.count)} po ověření. Číslo se často mění, protože zkušební odkazy mají krátkou životnost.` },
    ],
  },

  // --- new ----------------------------------------------------------------------------------------------
  new: {
    h1: 'Nové české OnlyFans modelky',
    lead: (s) => `${cap(profilu(s.count))} zařazených naposledy, od ${s.from} do ${s.to}.`,
    prose: (s) => [
      `Tahle stránka ukazuje české modelky, které do katalogu přibyly naposledy, seřazené podle data zařazení od nejnovější. Právě teď je tu ${profilu(s.count)}, zařazených v období ${s.from} až ${s.to}. Nový profil přibude, když se objeví ve zdroji, projde ověřením plnoletosti a jeho odkazy ručně otevřeme.`,
      `Údaje nových profilů bývají často neúplnější než u starších, protože část modelek doplní město nebo jazyk později. Nevadí: profil je i tak dostupný odsud, a jak se údaje doplňují, automaticky se dostane i na stránky měst a kategorií. Nejčastější kategorie mezi čerstvě zařazenými: ${s.topTags.length ? list(s.topTags.map(lower)) : 'smíšené'}.`,
      `${cap(modelek(s.freeCount))} z nových ${ma(s.freeCount)} stránku zdarma, ${s.trialCount} ${nabizi(s.trialCount)} zkušební přístup. Pokud hledáš starší profil, seznamy měst a kategorií níže jsou úplné; nejúplnější a nejčerstvější profily shromažďujeme v žebříčku <a href="${s.hrefs.best}">nejlepších</a>. Jak přesně vybíráme, popisuje stránka <a href="${s.hrefs.method}">Jak ověřujeme</a>.`,
      `Tahle stránka je zároveň nejrychlejší způsob, jak sledovat, jak katalog roste. Nové profily sem přibývají při každodenním sestavení a zůstávají tu, dokud je nevytlačí novější; nic se odsud nemaže ručně. Když tě zajímá jen konkrétní město nebo styl, projdi místo toho seznamy níže, protože ty obsahují i starší profily, které už z čerstvého výběru vypadly. Všechny účty se stránkou zdarma najdeš v seznamu <a href="${s.hrefs.free}">účtů zdarma</a> a aktivní zkušební odkazy v seznamu <a href="${s.hrefs.trials}">zkušebních verzí</a>.`,
    ],
  },

  // --- best ---------------------------------------------------------------------------------------------
  best: {
    h1: 'Nejlepší OnlyFans modelky',
    note: (s) => `Tenhle žebříček vzniká z kvality dat a čerstvosti, není to hodnocení modelek: počítá se úplnost profilu, poslední aktivita, čerstvost ověření a doba v seznamu. Přesný postup popisuje stránka <a href="${s.hrefs.method}">Jak ověřujeme</a>.`,
    lead: (s) => `${cap(profilu(s.shown))} s nejúplnějšími a nejčerstvějšími údaji, přepočítáno každý den.`,
    prose: (s) => [
      `Žebříček se skládá ze čtyř věcí s pevnými váhami: úplnost profilu (40 %), aktivita naměřená při poslední kontrole (30 %), čerstvost ověření (20 %) a doba strávená v katalogu (10 %). Při shodném počtu bodů rozhoduje identifikátor, aby pořadí den ode dne bezdůvodně neskákalo. Výpočet je strojový a průhledný: ze stejných dat vyjde vždycky stejný seznam.`,
      `Co žebříček neměří: kvalitu obsahu, cenu ani osobu modelky. O tom tahle stránka soudit neumí a ani nechce. Žebříček se hodí k tomu, aby ukázal, čí účet je úplný, čerstvý a aktivní, tedy kde je nejmenší šance, že narazíš na zastaralé údaje nebo mrtvý odkaz. Posoudit modelku je na tobě, na její oficiální stránce.`,
      `Aktuální top ${s.shown} ${s.cities.length ? `se skládá z těchto měst: ${list(s.cities)}` : 'se skládá z více českých měst'}${s.categories.length ? `; nejčastější kategorie: ${list(s.categories.map(lower))}` : ''}. ${cap(modelek(s.freeCount))} ze žebříčku ${ma(s.freeCount)} stránku zdarma, ${s.trialCount} ${nabizi(s.trialCount)} zkušební přístup. Seznam se každý den přepočítává; když se změní pořadí profilu, změní se i stránka, takže to, co vidíš, je dnešní stav.`,
      `Do žebříčku se dostane jen profil, který je úplný i pro vyhledávače: ověřený účet, fotka, aspoň jeden oficiální odkaz a dost skutečných údajů. Neúplné profily nevypadávají za trest, ale proto, že na nich není co řadit; jakmile se údaje doplní, automaticky se zařadí. Všechny profily zdarma najdeš v seznamu <a href="${s.hrefs.free}">účtů zdarma</a>, zkušební přístupy v seznamu <a href="${s.hrefs.trials}">zkušebních verzí</a>.`,
    ],
    faq: (s) => [
      { q: 'Podle čeho vzniká žebříček nejlepších modelek?', a: 'Podle úplnosti profilu (40 %), aktivity (30 %), čerstvosti ověření (20 %) a doby v seznamu (10 %). Kvalitu obsahu ani cenu neměří.' },
      { q: 'Jak často se žebříček aktualizuje?', a: 'Každý den, při novém sestavení katalogu. Když se změní pořadí profilu, změní se i stránka.' },
      { q: 'Kolik modelek je v žebříčku?', a: `Nejvýše 30; právě teď ${modelek(s.shown)}. Dostane se do něj jen ověřený profil s úplnými údaji.` },
    ],
  },

  // --- magazine -------------------------------------------------------------------------------------------
  magazine: {
    h1: 'Magazín',
    intro: [
      'Magazín odpovídá na otázky, na které stránky profilů odpovědět neumějí: jak hledat české modelky, co přesně znamená stránka zdarma a zkušební verze, jak funguje placení a co z toho vidí tvoje banka nebo okolí. Články píšeme sami, česky, z vlastní zkušenosti; nejsou to překlady ani reklamní texty.',
      'Každý článek se váže k některému seznamu v katalogu a je z něj dostupný. Když na svou otázku nenajdeš odpověď, polož ji přes kontaktní stránku v patičce; z často se opakujících otázek vzniká další článek. Magazín se rozšiřuje každý měsíc a starší články aktualizujeme, když se změní fungování platformy.',
    ],
  },

  notFound: {
    title: 'Stránka nenalezena',
    h1: 'Tahle stránka neexistuje',
    description: 'Hledaná stránka neexistuje nebo jsme ji odstranili. Pokračuj přes úvodní stránku, seznam měst nebo seznam kategorií.',
    body: '<p>Hledaná adresa neexistuje, je v ní překlep, nebo jsme profil na žádost odstranili. Z menu v záhlaví se dostaneš na seznam účtů zdarma, zkušebních verzí, nových profilů a nejlepších modelek; na úvodní stránce jsou všechna města a kategorie.</p>',
  },
};

export type { CityEntry, Faq };
