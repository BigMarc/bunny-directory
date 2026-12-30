// Every user-facing string of the Hungarian locale (docs/01: no hardcoded text anywhere else).
// Informal `te`, written in Hungarian, not translated. Prose functions may return HTML; FAQ answers are plain text.
import type { CityEntry, Faq, SiteCopy } from '@directory/core/site/types.ts';

const cap = (s: string): string => s.charAt(0).toUpperCase() + s.slice(1);
const lower = (s: string): string => (s === s.toUpperCase() ? s : s.toLowerCase());
const list = (items: string[]): string => (items.length < 2 ? items.join('') : `${items.slice(0, -1).join(', ')} és ${items[items.length - 1]}`);
const some = (n: number, singular: string): string => `${n} ${singular}`;
const pickBy = <T>(variants: T[], n: number): T => variants[n % variants.length]!;
const az = (w: string): string => (/^[aáeéiíoóöőuúüű]/i.test(w) ? 'az' : 'a');

export const copy: SiteCopy = {
  siteName: 'Ingyenes OnlyFans Modellek',
  toc: 'Ezen az oldalon',
  skip: 'Ugrás a tartalomra',
  navLabel: 'Fő menü',
  footerNavLabel: 'Jogi és tájékoztató oldalak',
  crumbsLabel: 'Morzsamenü',
  homeLabel: 'Főoldal',
  nav: { free: 'Ingyenes oldalak', trials: 'Ingyenes próbák', new: 'Új profilok', best: 'Legjobbak', magazine: 'Magazin' },
  disclaimer:
    'Ez az oldal független katalógus, amely a modellek hivatalos oldalaira mutató linkeket gyűjti. Nem áll kapcsolatban az OnlyFans-szel, annak üzemeltetőjével vagy bármely más platformmal; a platformnevek kizárólag leíró jelleggel szerepelnek. Tartalmat nem tárolunk és nem teszünk közzé. Kizárólag 18 éven felülieknek.',
  copyright: (year, org) => `© ${year} ${org}`,
  age: {
    text: 'Az oldal felnőtt tartalmú profilokat listáz. Csak akkor folytasd, ha elmúltál 18 éves, és a lakhelyeden ez a tartalom nem tiltott.',
    confirm: 'Elmúltam 18 éves',
    leave: 'Kilépés',
  },
  linkLabels: { free: 'Ingyenes oldal', trial: 'Ingyenes próba', vip: 'VIP oldal' },
  platform: { onlyfans: 'OnlyFans', fansly: 'Fansly', other: 'Egyéb platform' },
  activity: { online: 'Online a legutóbbi ellenőrzéskor', recent: 'Nemrég aktív', unknown: 'Ismeretlen' },
  cardAlt: (name, handle, city) => `${name} (@${handle})${city ? `, ${city}` : ''}`,
  mainAlt: (name, handle) => `${name} (@${handle}) profilképe`,
  monthYear: (iso) => new Date(iso).toLocaleDateString('hu', { month: 'long', year: 'numeric', timeZone: 'UTC' }),
  descriptionPad: 'Minden linket kézzel ellenőrzünk, tartalmat nem tárolunk.',
  pager: { nav: 'Lapozás', prev: 'Előző oldal', next: 'Következő oldal', current: (n, total) => `${n}. oldal a ${total}-ból` },
  headings: {
    creators: 'Modellek',
    combosInCity: (c) => `Kategóriák ${c.locative}`,
    combosInCategory: (c) => `${c.label} modellek városok szerint`,
    otherCities: 'További városok',
    otherCategories: 'További kategóriák',
    cities: 'Városok',
    categories: 'Kategóriák',
    faq: 'Gyakori kérdések',
    related: 'Hasonló modellek',
    socials: 'Közösségi oldalak',
    data: 'Adatok',
    ranked: 'A rangsor',
    articles: 'Cikkek',
    newest: 'Legújabb profilok',
  },
  rows: { platform: 'Platform', city: 'Város', country: 'Ország', languages: 'Nyelvek', tags: 'Kategóriák', activity: 'Aktivitás', firstSeen: 'Listázva', lastVerified: 'Utoljára ellenőrizve' },
  removal: { text: 'Te vagy ez a modell, és nem szeretnél itt szerepelni? A profilt kérésre véglegesen eltávolítjuk, és többé nem vesszük fel.', label: 'Eltávolítás kérése' },

  // --- home -------------------------------------------------------------------------------------
  home: {
    h1: 'Magyar OnlyFans modellek',
    lead: (s) => `${s.count} ellenőrzött magyar modell ${some(s.cities, 'városból')} és ${some(s.categories, 'kategóriából')}, kézzel ellenőrzött linkekkel.`,
    intro: (s) => [
      `Ez a katalógus magyar OnlyFans modelleket gyűjt egy helyre: jelenleg ${s.count} ellenőrzött profil szerepel benne, ${s.cities} városból, ${s.categories} kategóriába sorolva. Minden profilhoz saját oldal tartozik a lényeges adatokkal, a hivatalos linkekkel és hasonló modellekkel. Nem tárolunk tartalmat, és nem is akarunk: ha valakit megtaláltál, a gomb a modell saját, hivatalos oldalára visz, és onnantól minden ott történik.`,
      `${s.freeCount} modellnek van ingyenes oldala, ${s.trialCount} kínál ingyenes próbát, a többihez VIP előfizetés kell. A leggyakoribb kategóriák most: ${list(s.topTags.map(lower))}. A lista minden nap újraépül, a linkeket pedig rendszeresen újra ellenőrizzük, hogy ne halott oldalra kattints.`,
    ],
    sections: (s) => [
      {
        heading: 'Miért nem elég a platform saját keresője?',
        html: [
          '<p>A platform keresője felhasználónévre működik: ha nem tudod pontosan, kit keresel, nem találod meg. Városra, nyelvre vagy stílusra nem tud szűrni, a magyar modelleket pedig semmi nem különíti el a több millió nemzetközi fióktól. Ez a katalógus pont azt csinálja, amit a platform nem: város és kategória szerint rendez, magyarul, és minden profilnál előre megmondja, ingyenes, próba vagy fizetős oldalról van-e szó.</p>',
        ],
      },
      {
        heading: 'Hogyan válogatunk',
        html: [
          `<ul><li>Csak olyan modell kerül fel, akinek a fiókja átment a felnőtt-ellenőrzésen, és a forrás ezt rögzítette.</li><li>Minden linket kézzel nyitunk meg felvételkor, majd rendszeres ütemben újra ellenőrizzük.</li><li>A várost és a nyelvet a modell saját, nyilvános adataiból vesszük át, nem találgatjuk.</li><li>A kategóriák rögzített, ${s.categories} elemű listából jönnek, hogy ugyanaz a szó mindenhol ugyanazt jelentse.</li><li>A hiányos profilok is felkerülhetnek, de csak a teljes adatú oldalak jelennek meg a keresőkben.</li><li>A módszertan részletesen: <a href="${s.hrefs.method}">Hogyan ellenőrzünk</a>.</li></ul>`,
        ],
      },
      {
        heading: 'Nincsenek kiszivárgott tartalmak',
        html: [
          '<p>Ezen az oldalon nincs és nem is lesz kiszivárgott, letöltött vagy újraposztolt tartalom. Sem képet, sem videót nem tárolunk a modellekről az adatlapon látható, bikini szintet meg nem haladó profilképen kívül. Amit látni akarsz, azt a modell hivatalos oldalán találod, az ő feltételeivel. Ha egy modell nem szeretne itt szerepelni, egy kérésre véglegesen levesszük.</p>',
        ],
      },
      {
        heading: 'Ingyenes, próba vagy VIP?',
        html: [
          `<p>Az <a href="${s.hrefs.free}">ingyenes oldal</a> díjmentesen követhető, a rendes hírfolyamot mutatja, és jellemzően külön fizetős tartalmak vannak benne. Az <a href="${s.hrefs.trials}">ingyenes próba</a> időkorlátos hozzáférés a teljes, egyébként fizetős oldalhoz: a lejárat után te döntöd el, maradsz-e. A VIP oldal sima fizetős előfizetés ingyenes szint nélkül. Minden profilnál külön gombbal jelöljük, melyik típus elérhető, és a <a href="${s.hrefs.best}">legjobbak</a> rangsorában a legteljesebb, legfrissebb profilokat gyűjtjük.</p>`,
        ],
      },
    ],
    faq: (s) => [
      { q: 'Tényleg ingyenes az oldal használata?', a: 'Igen. A katalógus böngészése nem kerül semmibe, nem kell regisztrálni, és nem kérünk adatot. Fizetni csak a modell saját oldalán lehet, ha te úgy döntesz.' },
      { q: 'Hány magyar OnlyFans modell szerepel a listán?', a: `Jelenleg ${s.count} ellenőrzött profil, ${s.cities} városból. A szám naponta változik, mert a lista minden frissítéskor újraépül.` },
      { q: 'Honnan tudom, hogy egy profil valódi?', a: 'Minden profilt a forrás felnőtt-ellenőrzése után veszünk fel, a linkeket kézzel nyitjuk meg, és rendszeresen újra ellenőrizzük. Az adatlapon látod, mikor néztük meg utoljára.' },
      { q: 'Tárol az oldal képeket vagy videókat a modellekről?', a: 'Nem. Egyetlen, nem explicit profilképet mutatunk, minden más a modell hivatalos oldalán van. Kiszivárgott tartalom itt nincs és nem is lesz.' },
      { q: 'Mi a különbség az ingyenes oldal és az ingyenes próba között?', a: 'Az ingyenes oldal állandó, díjmentes követés, külön fizetős tartalmakkal. Az ingyenes próba időkorlátos belépés a teljes fizetős oldalra, amely a lejárat után fizetőssé válik, ha nem mondod le.' },
    ],
  },

  // --- city hub ----------------------------------------------------------------------------------
  city: {
    h1: (c) => `OnlyFans ${c.label}`,
    lead: (s) => `${s.count} ellenőrzött modell ${s.city.locative}, ingyenes oldalakkal, próbákkal és VIP profilokkal.`,
    prose: (s) => {
      const c = s.city;
      const tags = s.topTags.length ? list(s.topTags.map(lower)) : 'vegyes';
      const openers = [
        `${cap(c.locative)} jelenleg ${s.count} olyan modellt listázunk, aki átment a felnőtt-ellenőrzésen, és akinek a linkjeit kézzel is megnéztük. ${cap(az(c.adjective))} ${c.adjective} lista aktivitás szerint rendezett: elöl azok, akik a legutóbbi ellenőrzéskor online voltak vagy nemrég posztoltak, utánuk a teljesebb adatlappal rendelkező profilok.`,
        `Ha ${c.adjective} modellt keresel, ez a lista a legrövidebb út: ${s.count} ellenőrzött profil, mind ${c.locative} él a saját megadott adatai szerint. A sorrend nem véletlenszerű, hanem aktivitás és az adatlap teljessége alapján áll össze, így az első sorban a legfrissebb fiókok vannak.`,
        `${s.count} ellenőrzött OnlyFans modell szerepel most a ${c.adjective} oldalon. A helyet a modell saját, nyilvános adataiból vesszük át, és minden újraellenőrzéskor megnézzük, hogy nem változott-e; a listát aktivitás, majd az adatlap teljessége szerint rendezzük.`,
      ];
      return [
        pickBy(openers, s.variant),
        `${cap(az(c.adjective))} ${c.adjective} profilok között a leggyakoribb kategóriák: ${tags}. ${s.freeCount} modellnek van ingyenes oldala, ${s.trialCount} kínál időkorlátos ingyenes próbát, a többihez VIP előfizetés kell; a kártyákon külön címke mutatja, melyik típus érhető el, így nem kell átkattintanod, hogy kiderüljön.${s.combos.length ? ` Külön oldalt kapott ${c.locative} ${az(s.combos[0]!)} ${list(s.combos.map(lower))} kategória, mert ott elég modell van egy önálló listához.` : ''}`,
        `Ha ${c.locative} nem találod, akit keresel, a többi városi lista ugyanígy épül fel, az <a href="${s.hrefs.free}">ingyenes oldalak</a> és az <a href="${s.hrefs.trials}">ingyenes próbák</a> gyűjtőoldalán pedig az összes magyar modell szerepel linktípus szerint. A lista minden nap újraépül; hogy pontosan mit és hogyan ellenőrzünk, azt a <a href="${s.hrefs.method}">módszertan</a> oldalon írjuk le.`,
      ];
    },
    faq: (s) => [
      { q: `Hány OnlyFans modell van ${s.city.locative}?`, a: `Jelenleg ${s.count} ellenőrzött profil szerepel ${az(s.city.adjective)} ${s.city.adjective} listán. A szám minden frissítéskor változik, mert a katalógus naponta újraépül.` },
      { q: `Ingyenesek ${az(s.city.adjective)} ${s.city.adjective} profilok?`, a: `${s.freeCount} modellnek van ingyenes oldala, ${s.trialCount} kínál ingyenes próbát, a többi VIP előfizetéses. A kártyákon látod, melyik melyik.` },
      { q: `Honnan tudjátok, hogy a modell tényleg ${s.city.adjective}?`, a: 'A helyet a modell saját, nyilvános adataiból vesszük át, és minden ellenőrzéskor újranézzük. Nem találgatunk: ha csak ország van megadva, csak azt írjuk ki.' },
    ],
  },

  // --- category hub ------------------------------------------------------------------------------
  category: {
    h1: (c) => `${c.label} OnlyFans modellek`,
    lead: (s) => `${s.count} ellenőrzött ${lower(s.category.label)} modell egy listában, ingyenes és próba linkekkel.`,
    prose: (s) => {
      const c = s.category;
      const cities = s.topCities.length ? list(s.topCities) : 'több magyar város';
      const openers = [
        `${c.blurb ?? ''} Ebben a kategóriában ${s.count} ellenőrzött magyar modell szerepel; a címkét mi adjuk a nyilvános hírfolyam alapján, nem a modell saját hashtagjei szerint, így ${az(c.label)} ${lower(c.label)} itt minden profilnál ugyanazt jelenti.`,
        `${cap(az(c.label))} ${lower(c.label)} kategóriában jelenleg ${s.count} magyar modellt listázunk. ${c.blurb ?? ''} A besorolás szerkesztői: a nyilvános hírfolyamot nézzük meg, és rögzített listából választunk, ezért a kategóriaoldalak profilról profilra következetesek.`,
        `${s.count} ellenőrzött ${lower(c.label)} OnlyFans modell szerepel most a listán. ${c.blurb ?? ''} A címkék egy rövid, karbantartott készletből jönnek; egy modell általában kettő-négy címkét visel, és mindegyik saját kategóriaoldalra mutat.`,
      ];
      return [
        pickBy(openers, s.variant),
        `A legtöbb ${lower(c.label)} profil innen való: ${cities}. ${s.freeCount} modellnek van ingyenes oldala, ${s.trialCount} kínál ingyenes próbát, a többihez VIP előfizetés kell. A lista aktivitás, majd az adatlap teljessége szerint rendezett, tehát az első sorban a legutóbbi ellenőrzéskor aktív, teljes adatú fiókok vannak.${s.combos.length ? ` Ahol elég modell gyűlt össze, külön város szerinti oldal is van: ${list(s.combos)}.` : ''}`,
        `Ha ez a kategória közel áll ahhoz, amit keresel, de nem pont az, a lenti további kategóriák ugyanígy épülnek fel. Az <a href="${s.hrefs.free}">ingyenes oldalak</a> és az <a href="${s.hrefs.trials}">ingyenes próbák</a> gyűjtőoldalán minden magyar modell szerepel linktípus szerint, a <a href="${s.hrefs.best}">legjobbak</a> rangsorában pedig a legteljesebb és legfrissebb profilok. A módszertant a <a href="${s.hrefs.method}">Hogyan ellenőrzünk</a> oldal írja le.`,
      ];
    },
    faq: (s) => [
      { q: `Mit jelent ${az(s.category.label)} ${lower(s.category.label)} kategória?`, a: `${s.category.blurb ?? `${cap(az(s.category.label))} ${lower(s.category.label)} címkét a nyilvános hírfolyam alapján adjuk.`} A címkét mi adjuk, a modell saját hashtagjei nem számítanak bele.` },
      { q: `Hány ${lower(s.category.label)} magyar modell van a listán?`, a: `Jelenleg ${s.count}. A szám a napi újraépítéskor változik, ahogy új profilok kerülnek fel vagy változnak a címkék.` },
      { q: 'Van köztük ingyenes oldal?', a: `${s.freeCount} modellnek van ingyenes oldala, ${s.trialCount} kínál ingyenes próbát. A kártyákon látod, melyik profilnál melyik érhető el.` },
    ],
  },

  // --- combo ---------------------------------------------------------------------------------------
  combo: {
    h1: (s) => `${s.category.label} OnlyFans modellek ${s.city.locative}`,
    lead: (s) => `${s.count} ellenőrzött ${lower(s.category.label)} modell ${s.city.locative}.`,
    prose: (s) => {
      const c = s.category;
      const openers = [
        `Ez az oldal ${az(c.label)} <a href="${s.hrefs.category}">${lower(c.label)} kategória</a> és ${az(s.city.adjective)} <a href="${s.hrefs.city}">${s.city.adjective} lista</a> metszete: ${s.count} olyan modell, aki ${s.city.locative} él és ezt a címkét viseli. Csak akkor létezik ilyen oldal, ha elég profil gyűlt össze hozzá; a kombinációkat nem gyártjuk le üresen.`,
        `${cap(s.city.locative)} ${s.count} ${lower(c.label)} modellt listázunk, mind ellenőrzött fiók. Az oldal ${az(s.city.adjective)} <a href="${s.hrefs.city}">${s.city.adjective} lista</a> és ${az(c.label)} <a href="${s.hrefs.category}">${lower(c.label)} kategória</a> közös része, és csak azért van, mert itt ténylegesen van elég profil egy önálló oldalhoz.`,
        `${s.count} ${lower(c.label)} OnlyFans modell ${s.city.locative}: ennyi profil felel meg egyszerre ${az(c.label)} <a href="${s.hrefs.category}">${lower(c.label)}</a> címkének és a <a href="${s.hrefs.city}">${s.city.label}</a> helynek. Mindkét szülőoldal külön is böngészhető, ha a metszet túl szűk.`,
      ];
      return [
        pickBy(openers, s.variant),
        `${c.blurb ?? ''} ${s.freeCount} modellnek van ingyenes oldala, ${s.trialCount} kínál ingyenes próbát, a többihez VIP előfizetés kell. A sorrend aktivitás, majd az adatlap teljessége szerint alakul, és minden link a modell hivatalos oldalára mutat.`,
        `A lista naponta újraépül a friss adatokból; ha egy modell címkéje vagy helye változik, innen automatikusan kikerül vagy ide bekerül. A módszertan a <a href="${s.hrefs.method}">Hogyan ellenőrzünk</a> oldalon olvasható, az összes ingyenes profil pedig az <a href="${s.hrefs.free}">ingyenes oldalak</a> gyűjtőoldalán.`,
      ];
    },
    faq: (s) => [
      { q: `Hány ${lower(s.category.label)} modell van ${s.city.locative}?`, a: `Jelenleg ${s.count} ellenőrzött profil felel meg mindkét feltételnek. Ha a szám a küszöb alá esik, az oldal nem szűnik meg, csak kikerül a keresőkből.` },
      { q: 'Miért nincs ilyen oldal minden városhoz és kategóriához?', a: 'Csak ott készül kombinált oldal, ahol elég ellenőrzött modell van hozzá. Üres vagy két-három profilos oldalakat nem hozunk létre.' },
    ],
  },

  // --- free hub --------------------------------------------------------------------------------------
  free: {
    h1: 'Ingyenes OnlyFans oldalak',
    lead: (s) => `${s.count} magyar modell ingyenes oldallal, kézzel ellenőrzött linkekkel.`,
    prose: (s) => [
      `Ezen az oldalon azok a magyar modellek szerepelnek, akiknek van ingyenes OnlyFans oldaluk: jelenleg ${s.count} ellenőrzött profil. Az ingyenes oldal azt jelenti, hogy a követés nem kerül semmibe, és a rendes hírfolyamot azonnal látod. Ez a legjobb kiindulópont, ha még nem tudod, kit szeretnél támogatni: fizetés nélkül megnézheted a stílust, a posztolási ritmust és azt, hogy a modell válaszol-e az üzenetekre.`,
      `Fontos érteni, mi van egy ingyenes oldal mögött. A hírfolyam díjmentes, de a modellek jellemzően külön, egyenként fizetős tartalmakat is küldenek, és a privát üzenetek egy része is fizetős lehet. Semmi nem kötelező: ha csak követsz, nem költesz. A csapda az, ha valaki azt hiszi, az ingyenes oldal ugyanaz, mint a fizetős előfizetés, és csalódik. Nem ugyanaz. A fizetős oldal teljes tartalmát az ingyenesen nem látod.`,
      `Miben más az ingyenes próba? Az <a href="${s.hrefs.trials}">ingyenes próba</a> időkorlátos belépés a teljes, egyébként fizetős oldalra. A próba alatt mindent látsz, amit egy fizető előfizető, de a lejárat után az előfizetés fizetőssé válhat, ha nem mondod le. Az ingyenes oldal ezzel szemben állandó és sosem vált fizetőssé magától. A két típust a kártyákon külön címkével jelöljük, hogy ne kelljen találgatni.`,
      `A lista aktivitás szerint rendezett: elöl azok, akik a legutóbbi ellenőrzéskor online voltak vagy nemrég posztoltak, utánuk a teljesebb adatlappal rendelkező profilok, végül a frissen felvett fiókok. A leggyakoribb kategóriák most: ${s.topTags.length ? list(s.topTags.map(lower)) : 'vegyes'}${s.topCities.length ? `; a legtöbb ingyenes oldal innen való: ${list(s.topCities.slice(0, 3))}` : ''}. Város vagy kategória szerint a lenti hubokon szűkíthetsz.`,
      `Minden link a modell saját, hivatalos oldalára mutat, és szponzorált, nofollow linkként van jelölve, hogy a keresők számára is átlátható legyen. A linkeket felvételkor kézzel nyitjuk meg, majd rendszeresen újra ellenőrizzük; ha egy ingyenes oldal megszűnik vagy fizetőssé válik, a következő frissítéskor lekerül innen. Ha mégis halott linket találsz, a láblécben lévő kapcsolat oldalon jelezheted, és a következő újraépítéskor javítjuk.`,
      `Amit itt nem találsz: kiszivárgott tartalmat, letöltött képeket, „ingyen megnézhető” fizetős anyagot. Ez az oldal katalógus, nem tárhely, és ez a modellek érdeke is: az ingyenes oldal az ő eszközük arra, hogy megmutassák magukat, mielőtt bárki fizetne. Hogy pontosan hogyan válogatunk és ellenőrzünk, azt a <a href="${s.hrefs.method}">Hogyan ellenőrzünk</a> oldalon írjuk le; a legteljesebb és legfrissebb profilokat pedig a <a href="${s.hrefs.best}">legjobbak</a> rangsorában gyűjtjük.`,
    ],
    faq: (s) => [
      { q: 'Mit jelent az ingyenes OnlyFans oldal?', a: 'Olyan oldalt, amelynek követése nem kerül semmibe, és a rendes hírfolyamot azonnal mutatja. A modell külön fizetős tartalmakat küldhet, de semmi nem kötelező.' },
      { q: 'Tényleg nem kell fizetnem semmiért?', a: 'A követésért nem. Egyes posztok és üzenetek külön fizetősek lehetnek, ezeket a platform mindig előre, az ár feltüntetésével kínálja fel.' },
      { q: 'Hány magyar modellnek van ingyenes oldala?', a: `Jelenleg ${s.count} ellenőrzött profil szerepel ezen a listán. A szám naponta változik, mert a katalógus minden frissítéskor újraépül.` },
      { q: 'Mi a különbség az ingyenes oldal és az ingyenes próba között?', a: 'Az ingyenes oldal állandó és díjmentes. A próba időkorlátos belépés a fizetős oldalra, amely a lejárat után fizetőssé válhat, ha nem mondod le.' },
    ],
  },

  // --- trials hub ----------------------------------------------------------------------------------
  trials: {
    h1: 'OnlyFans ingyenes próba',
    lead: (s) => `${s.count} aktív próbalink magyar modellektől, kézzel ellenőrizve.`,
    prose: (s) => [
      `Ez a lista azokat a magyar modelleket gyűjti, akik ingyenes próbát kínálnak: jelenleg ${s.count} ellenőrzött profil. A próba a platform saját funkciója: a modell egy linket hoz létre, amellyel egy meghatározott ideig díjmentesen léphetsz be a teljes, egyébként fizetős oldalára. A próba alatt pontosan azt látod, amit egy fizető előfizető, ezért ez a legjobb módja annak, hogy fizetés nélkül eldöntsd, megéri-e az előfizetés.`,
      `A próbák a legérzékenyebb linktípus a katalógusban, mert a modellek gyakran korlátozzák őket: egy link csak adott számú embernek szól, vagy adott napig él. Ezért ezt a listát gyakrabban ellenőrizzük, mint bármi mást, és ami lejárt, azt a következő frissítéskor levesszük. Ha mégis lejárt linkbe futsz, a modell adatlapján rendszerint van ingyenes vagy VIP oldal is, amellyel elérheted.`,
      `A legfontosabb szabály: nézd meg, mi történik a lejárat után. A próba jellemzően automatikusan fizetős előfizetéssé alakul, ha nem mondod le a lejárat előtt. Ez nem csalás, a platform előre mutatja, de könnyű elfelejteni. Írd fel a lejárat napját, és ha nem akarsz maradni, mondd le a beállításokban; a lemondás után a próba végéig még látod az oldalt.`,
      `A lista aktivitás szerint rendezett, elöl a legutóbbi ellenőrzéskor aktív fiókokkal. A leggyakoribb kategóriák a próbát kínáló modellek között: ${s.topTags.length ? list(s.topTags.map(lower)) : 'vegyes'}${s.topCities.length ? `; a legtöbb próba innen érkezik: ${list(s.topCities.slice(0, 3))}` : ''}. Város vagy kategória szerint a lenti hubokon szűkíthetsz, az összes ingyenes oldalt pedig az <a href="${s.hrefs.free}">ingyenes oldalak</a> listáján találod.`,
      `Mire figyelj a próba alatt? Arra, amit a fizetős oldalon is figyelnél: mennyit és milyen rendszerességgel posztol a modell, válaszol-e az üzenetekre, mennyi a külön fizetős tartalom az előfizetésben foglalthoz képest. A próba pont erre való: a döntést adatok alapján hozod meg, nem egy profilkép alapján. Minden link a modell hivatalos oldalára mutat, és a katalógus semmilyen tartalmat nem tárol.`,
      `Ha te modell vagy, és a próbalinked lejárt vagy megváltozott, a láblécben lévő kapcsolat oldalon jelezheted; a következő újraépítéskor frissítjük. Hogy pontosan mit és hogyan ellenőrzünk, azt a <a href="${s.hrefs.method}">Hogyan ellenőrzünk</a> oldalon írjuk le, a legteljesebb és legfrissebb profilokat pedig a <a href="${s.hrefs.best}">legjobbak</a> rangsorában gyűjtjük.`,
    ],
    faq: (s) => [
      { q: 'Mit jelent az OnlyFans ingyenes próba?', a: 'Időkorlátos, díjmentes belépést a modell teljes, egyébként fizetős oldalára. A próba alatt mindent látsz, amit egy fizető előfizető.' },
      { q: 'Mi történik a próba lejárta után?', a: 'A platform jellemzően automatikusan fizetős előfizetéssé alakítja, ha nem mondod le a lejárat előtt. A lemondás után a próba végéig még látod az oldalt.' },
      { q: 'Miért nem működik egy próbalink?', a: 'A modellek korlátozhatják a linket adott számú emberre vagy napra. A lejárt linkeket a következő frissítéskor levesszük; addig a modell adatlapján rendszerint van másik elérés.' },
      { q: 'Hány magyar modell kínál most próbát?', a: `Jelenleg ${s.count} ellenőrzött profil. A szám gyakran változik, mert a próbák rövid életűek.` },
    ],
  },

  // --- new -------------------------------------------------------------------------------------------
  new: {
    h1: 'Új magyar OnlyFans modellek',
    lead: (s) => `A ${s.count} legfrissebb profil, ${s.from} és ${s.to} között felvéve.`,
    prose: (s) => [
      `Ez az oldal a katalógusba legutóbb felvett magyar modelleket mutatja, a felvétel dátuma szerint csökkenő sorrendben: a legújabb fiók van elöl. Jelenleg ${s.count} profil szerepel itt, ${s.from} és ${s.to} között felvéve. Új profil akkor kerül fel, ha a forrásban megjelent, átment a felnőtt-ellenőrzésen, és a linkjeit kézzel megnyitottuk.`,
      `Az új profilok adatlapja gyakran még hiányosabb, mint a régebbieké, mert a modell egy része később adja meg a várost vagy a nyelvet. Ez nem baj: a profil így is elérhető innen, és ahogy az adatok teljesednek, automatikusan bekerül a városi és kategóriaoldalakra is. A leggyakoribb kategóriák a friss felvételek között: ${s.topTags.length ? list(s.topTags.map(lower)) : 'vegyes'}.`,
      `${s.freeCount} új modellnek van ingyenes oldala, ${s.trialCount} kínál ingyenes próbát. Ha egy régebbi profilt keresel, a lenti városi és kategórialisták teljesek; a legteljesebb és legfrissebb adatlapokat pedig a <a href="${s.hrefs.best}">legjobbak</a> rangsorában gyűjtjük. Hogy pontosan hogyan válogatunk, azt a <a href="${s.hrefs.method}">Hogyan ellenőrzünk</a> oldalon írjuk le.`,
    ],
  },

  // --- best ------------------------------------------------------------------------------------------
  best: {
    h1: 'Legjobb OnlyFans modellek',
    note: (s) => `Ez a rangsor adatminőség és frissesség alapján készül, nem a modellek megítélése: az adatlap teljessége, a legutóbbi aktivitás, az ellenőrzés frissessége és a listán töltött idő számít. A pontos módszert a <a href="${s.hrefs.method}">Hogyan ellenőrzünk</a> oldal írja le.`,
    lead: (s) => `A ${s.shown} legteljesebb és legfrissebb magyar profil, minden nap újraszámolva.`,
    prose: (s) => [
      `A rangsor négy dologból áll össze, rögzített súlyokkal: az adatlap teljessége (40%), a legutóbbi ellenőrzéskor mért aktivitás (30%), az ellenőrzés frissessége (20%) és a katalógusban töltött idő (10%). Azonos pontszámnál az azonosító dönt, hogy a sorrend napról napra ne ugráljon ok nélkül. A számítás gépi és átlátható: ugyanabból az adatból mindig ugyanaz a lista jön ki.`,
      `Amit a rangsor nem mér: a tartalom minőségét, az árat, a modell személyét. Ezekről ez az oldal nem tud ítéletet mondani, és nem is akar. A rangsor arra jó, hogy megmutassa, kinek a fiókja teljes, friss és aktív, tehát hol a legkisebb az esélye, hogy elavult adatra vagy halott linkre futsz. A modell megítélése a te dolgod, a hivatalos oldalán.`,
      `A jelenlegi top ${s.shown} ${s.cities.length ? `ezekből a városokból áll össze: ${list(s.cities)}` : 'több magyar városból áll össze'}${s.categories.length ? `; a leggyakoribb kategóriák: ${list(s.categories.map(lower))}` : ''}. ${s.freeCount} rangsorolt modellnek van ingyenes oldala, ${s.trialCount} kínál próbát. A lista minden nap újraszámolódik; ha egy profil helyezése változik, az oldal is frissül, tehát amit látsz, az a mai állapot.`,
      `A rangsorba csak olyan profil kerülhet, amely a keresők számára is teljesnek számít: ellenőrzött fiók, kép, legalább egy hivatalos link és elegendő valós adat. A hiányos adatlapok nem büntetésből maradnak ki, hanem mert nincs mit rangsorolni rajtuk; ahogy az adatok teljesednek, automatikusan bekerülnek. Az összes ingyenes profilt az <a href="${s.hrefs.free}">ingyenes oldalak</a>, a próbákat az <a href="${s.hrefs.trials}">ingyenes próbák</a> listáján találod.`,
    ],
    faq: (s) => [
      { q: 'Mi alapján készül a legjobb modellek rangsora?', a: 'Adatlap-teljesség (40%), aktivitás (30%), az ellenőrzés frissessége (20%) és a listán töltött idő (10%) alapján. A tartalom minőségét vagy az árat nem méri.' },
      { q: 'Milyen gyakran frissül a rangsor?', a: 'Minden nap, a katalógus újraépítésekor. Ha egy profil helyezése változik, az oldal is frissül.' },
      { q: 'Hány modell szerepel a rangsorban?', a: `Legfeljebb 30; jelenleg ${s.shown}. Csak teljes adatlapú, ellenőrzött profil kerülhet be.` },
    ],
  },

  // --- magazine --------------------------------------------------------------------------------------
  magazine: {
    h1: 'Magazin',
    intro: [
      'A magazin azokra a kérdésekre válaszol, amelyeket a katalógus adatlapjai nem tudnak: hogyan keress magyar modellt, mit jelent pontosan az ingyenes oldal és a próba, hogyan működik a fizetés, és mit lát belőle a bankod vagy a környezeted. A cikkeket mi írjuk, magyarul, saját tapasztalatból; nem fordítások és nem reklámszövegek.',
      'Minden cikk a katalógus valamelyik listájához kapcsolódik, és onnan is elérhető. Ha egy kérdésedre nem találsz választ, a láblécben lévő kapcsolat oldalon felteheted; a gyakran visszatérő kérdésekből újabb cikk lesz. A magazin havonta bővül, a régebbi cikkeket pedig frissítjük, ha a platform működése változik.',
    ],
  },

  notFound: {
    title: 'Az oldal nem található',
    h1: 'Ez az oldal nem található',
    description: 'A keresett oldal nem létezik, vagy eltávolítottuk. Használd a főoldalt, a városok vagy a kategóriák listáját a folytatáshoz.',
    body: '<p>A keresett cím nem létezik, elgépelted, vagy a profilt kérésre eltávolítottuk. A fejlécben lévő menüből eljutsz az ingyenes oldalak, az ingyenes próbák, az új profilok és a legjobbak listájára; a főoldalon minden város és kategória szerepel.</p>',
  },
};

export type { CityEntry, Faq };
