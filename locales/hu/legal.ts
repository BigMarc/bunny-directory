// Legal and trust pages (prompts/14 §Legal, docs/00 lever 8). Authored Hungarian, ≥150 words each so they can be indexed.
// Contact details come from env; the domain never appears in source (gate 22).
import type { StaticPage } from '@directory/core/site/types.ts';

const base = new URL((process.env.SITE_URL ?? 'http://localhost:4321/hu').replace(/\/+$/, '') + '/').pathname;
const h = (slug: string): string => `${base}${slug}/`;
const email = process.env.CONTACT_EMAIL;
const contact = email ? `<a href="mailto:${email}">${email}</a>` : 'a kapcsolat oldalon megadott e-mail címen';
const contactLine = email ? `<p>E-mail: <a href="mailto:${email}">${email}</a></p>` : '<p>Az e-mail címet az indulás napján tesszük közzé ezen az oldalon; addig a modellek eltávolítási kéréseit a forrásoldalon keresztül fogadjuk.</p>';

export const statics: StaticPage[] = [
  {
    slug: 'hogyan-ellenorzunk',
    title: 'Hogyan ellenőrzünk',
    h1: 'Hogyan ellenőrzünk',
    footerLabel: 'Hogyan ellenőrzünk',
    description: 'Hogyan kerül fel egy modell a katalógusba, mit ellenőrzünk kézzel, milyen gyakran, és mi alapján dől el, hogy egy oldal megjelenik-e a keresőkben.',
    body: `
<p>Ez az oldal azt írja le, hogyan kerül egy modell a katalógusba, mit ellenőrzünk, és milyen gyakran. Nem marketingszöveg, hanem a tényleges folyamat; ha valamiben eltérnénk tőle, az hiba, és a <a href="${h('kapcsolat')}">kapcsolat</a> oldalon jelezheted.</p>
<h2>Forrás és felnőtt-ellenőrzés</h2>
<p>A modellek adatai olyan forrásokból származnak, ahol a fiók tulajdonosa maga regisztrált, és ahol a forrás rögzítette, hogy a személy elmúlt 18 éves. Olyan rekordot, amelynél ez a jelzés vagy a forrás megnevezése hiányzik, egyáltalán nem jelenítünk meg: sem adatlapon, sem listában, sem a térképen. Ez nem beállítás, hanem a rendszerbe épített szabály, amelyet nem lehet kikapcsolni.</p>
<h2>Tiltott címkék</h2>
<p>Bizonyos szavak és kifejezések a címkékben, nevekben, bemutatkozásokban és a mi szövegeinkben is tiltottak. Ha egy rekord ilyet tartalmaz, a rekordot eldobjuk, nem javítjuk. Ha a saját szövegünkben bukkanna fel, az oldal nem épül fel. A lista szigorú, és inkább kihagyunk egy ártatlan profilt, mint hogy egy problémásat megjelenítsünk.</p>
<h2>Linkek</h2>
<p>Minden hivatalos linket felvételkor kézzel nyitunk meg, majd rendszeres időközönként újra ellenőrzünk. Az adatlapon szereplő „utoljára ellenőrizve” dátum ezt az időpontot mutatja. Csak a modell saját, hivatalos oldalaira linkelünk; a linkek szponzoráltként vannak jelölve, és új lapon nyílnak.</p>
<h2>Mi jelenik meg a keresőkben</h2>
<p>Egy adatlap csak akkor kerül a keresők elé, ha a rekord elég teljes: van kép, név és felhasználónév, legalább egy hivatalos link, és legalább három olyan adat, amely megkülönbözteti a többi profiltól. A hiányosabb adatlapok is elérhetők a listákról, de a keresőkből kimaradnak, amíg az adatok nem teljesednek. A városi és kategóriaoldalakra ugyanez vonatkozik: csak elegendő számú teljes profil esetén jelennek meg a keresőkben.</p>
<h2>A „legjobbak” rangsor</h2>
<p>A <a href="${h('legjobb')}">rangsor</a> gépi és átlátható: az adatlap teljessége 40, az aktivitás 30, az ellenőrzés frissessége 20, a listán töltött idő 10 százalék súllyal számít. Ez adatminőségi sorrend, nem a modellek megítélése.</p>
<h2>Frissítés és eltávolítás</h2>
<p>A katalógus naponta újraépül. Egy modell kérésére a profilját véglegesen eltávolítjuk, és a későbbi frissítéseknél sem vesszük fel újra; a folyamatot az <a href="${h('eltavolitas')}">eltávolítás</a> oldal írja le, a frissítés ütemét a <a href="${h('frissitesi-szabalyzat')}">frissítési szabályzat</a>.</p>
`,
  },
  {
    slug: 'eltavolitas',
    title: 'Profil eltávolítása',
    h1: 'Profil eltávolítása',
    footerLabel: 'Eltávolítás',
    description: 'Ha modellként nem szeretnél a katalógusban szerepelni, itt kérheted a profilod végleges eltávolítását. A kérést a következő frissítéskor teljesítjük.',
    body: `
<p>Ha modell vagy, és nem szeretnél ebben a katalógusban szerepelni, a profilodat kérésre véglegesen eltávolítjuk. A folyamat egyszerű, és nem kell hozzá megindokolnod semmit.</p>
<h2>Hogyan kérheted</h2>
<p>Írj nekünk ${contact}, és add meg a felhasználónevedet a platformon. Az azonosításhoz arra kérünk, hogy a levelet arról a közösségi fiókról vagy e-mail címről küldd, amely a hivatalos oldaladon szerepel, vagy tegyél ki egy rövid, ideiglenes megjegyzést a profilodra; ez azért kell, hogy más ne kérhesse a te profilod eltávolítását. Ha a modell adatlapja a saját forrásoldaladról származik, ott is jelezheted, és a változás a következő frissítéskor átjön.</p>
<h2>Mi történik ezután</h2>
<p>A kérést a következő újraépítéskor, jellemzően egy napon belül teljesítjük. A profilod címe ettől kezdve „410 Gone” választ ad, ami a keresők számára egyértelmű jelzés, hogy az oldal végleg megszűnt; a térképből és minden listából kikerül. A felhasználóneved egy visszafejthetetlen lenyomatát egy tiltólistán tartjuk, így a későbbi frissítések sem veszik fel újra a profilt, akkor sem, ha a forrás továbbra is tartalmazza. A tiltólista sosem ürül.</p>
<h2>Részleges módosítás</h2>
<p>Ha nem a teljes profilt szeretnéd levenni, hanem csak egy adat rossz (város, kategória, lejárt link), azt is jelezheted ugyanitt. Ezeket az adatokat a forrásból vesszük át, ezért a tartós javítás a forrásoldalon történik; a saját oldalunkon a következő frissítéskor jelenik meg.</p>
<h2>Szerzői jogi kérések</h2>
<p>Ez az oldal nem tárol tartalmat a modellekről az egyetlen, nem explicit profilképen kívül. Ha úgy gondolod, hogy egy kép jogsértő módon szerepel, a <a href="${h('dmca')}">DMCA</a> oldalon leírt módon jelezheted; az eltávolítás menete ugyanaz.</p>
`,
  },
  {
    slug: 'adatvedelem',
    title: 'Adatvédelmi tájékoztató',
    h1: 'Adatvédelmi tájékoztató',
    footerLabel: 'Adatvédelem',
    description: 'Milyen adatot kezel az oldal a látogatókról és a listázott modellekről, milyen jogalapon, és milyen jogaid vannak az adataiddal kapcsolatban.',
    body: `
<p>Ez a tájékoztató azt írja le, milyen adatot kezelünk a látogatókról és a katalógusban szereplő modellekről. Rövid, mert kevés adatot kezelünk.</p>
<h2>Látogatók</h2>
<p>Az oldalon nincs regisztráció, bejelentkezés, hírlevél vagy űrlap, és nem használunk harmadik féltől származó követőkódot, hirdetési hálózatot vagy közösségi beépülőt. Nem helyezünk el sütiket. A webszerver a működéshez szükséges technikai naplót vezeti (IP-cím, időpont, lekért cím, böngésző típusa), amelyet legfeljebb 30 napig őrzünk, kizárólag hibakeresés és a visszaélések elhárítása céljából, jogos érdek alapján. Ha a jövőben látogatottsági statisztikát vezetünk, azt saját üzemeltetésű, sütimentes, személyes adatot nem tároló eszközzel tesszük, és ezt a tájékoztatót frissítjük.</p>
<h2>Modellek</h2>
<p>A katalógus a modellek nyilvánosan közzétett, szakmai adatait dolgozza fel: művésznév, felhasználónév, város, ország, nyelvek, kategóriák, a hivatalos oldalakra mutató linkek és egy nem explicit profilkép. Az adatok olyan forrásokból származnak, ahol a modell maga regisztrált. Az adatkezelés jogalapja a jogos érdek: a modellek hivatalos oldalainak kereshetővé tétele, amely a modell érdekét is szolgálja. Bármely modell bármikor, indoklás nélkül kérheti a profilja végleges eltávolítását az <a href="${h('eltavolitas')}">eltávolítás</a> oldalon leírt módon; a kérést egy napon belül teljesítjük, és a profilt később sem vesszük fel újra.</p>
<h2>Jogaid</h2>
<p>Az érintetteket megilleti a hozzáférés, a helyesbítés, a törlés, az adatkezelés korlátozása és a tiltakozás joga, valamint a felügyeleti hatósághoz fordulás joga. Magyarországon ez a Nemzeti Adatvédelmi és Információszabadság Hatóság. Kérésedet ${contact} nyújthatod be.</p>
<h2>Adatkezelő</h2>
<p>Az oldal üzemeltetőjének neve a lábléc szerzői jogi sorában szerepel; elérhetősége a <a href="${h('kapcsolat')}">kapcsolat</a> oldalon. Az adatokat az Európai Unióban működő szolgáltatóknál tároljuk, a tárhelyszolgáltató adatfeldolgozóként jár el.</p>
`,
  },
  {
    slug: 'feltetelek',
    title: 'Felhasználási feltételek',
    h1: 'Felhasználási feltételek',
    footerLabel: 'Feltételek',
    description: 'Az oldal használatának feltételei: életkor, a tartalom jellege, a külső linkek, a felelősség korlátozása és a védjegyekre vonatkozó nyilatkozat.',
    body: `
<p>Az oldal használatával elfogadod az alábbi feltételeket. Ha nem értesz egyet velük, kérjük, ne használd az oldalt.</p>
<h2>Életkor</h2>
<p>Az oldal felnőtt tartalmat kínáló modellek profiljait listázza, ezért kizárólag 18. életévüket betöltött személyek használhatják, és csak ott, ahol ez a tartalom nem tiltott. Az oldal megnyitásával kijelented, hogy elmúltál 18 éves.</p>
<h2>Mi az oldal, és mi nem</h2>
<p>Az oldal katalógus: a modellek nyilvános adatait és a hivatalos oldalaikra mutató linkeket gyűjti. Nem tárol, nem továbbít és nem tesz közzé a modellek tartalmából semmit az egyetlen, nem explicit profilképen kívül. Nem áll kapcsolatban egyetlen platformmal sem; a platformok neve kizárólag leíró jelleggel szerepel, és a tulajdonosaik védjegye.</p>
<h2>Külső linkek</h2>
<p>A linkek a modellek saját oldalaira vezetnek, amelyeket nem mi üzemeltetünk. Az ott elérhető tartalomért, az ott kötött szerződésekért és fizetésekért a platform és a modell felel. A linkeket rendszeresen ellenőrizzük, de nem garantáljuk, hogy egy adott pillanatban működnek, vagy hogy a modell adatai naprakészek.</p>
<h2>Felelősség</h2>
<p>Az oldalt jelen állapotában nyújtjuk. A jogszabály által megengedett mértékben kizárjuk a felelősséget az oldal használatából vagy a külső oldalakból eredő bármely kárért. Az oldal tartalma tájékoztató jellegű, nem jogi vagy pénzügyi tanács.</p>
<h2>Használati korlátok</h2>
<p>Tilos az oldal automatizált, tömeges lekérdezése az oldal működését zavaró mértékben, a tartalom változatlan újraközlése, valamint az oldal bármilyen jogsértő célra való használata. A modellek adatlapjai a modellek érdekében készülnek; egy modell kérésére bármikor eltávolítjuk őket.</p>
<h2>Változások</h2>
<p>A feltételeket időnként frissítjük; a mindenkori változat ezen az oldalon érhető el. Kérdés esetén a <a href="${h('kapcsolat')}">kapcsolat</a> oldalon érsz el minket.</p>
`,
  },
  {
    slug: 'cookies',
    title: 'Sütik',
    h1: 'Sütik és követés',
    footerLabel: 'Sütik',
    description: 'Az oldal nem használ sütiket és nem futtat harmadik féltől származó követőkódot; ezért nincs sütibanner sem. Itt leírjuk, mit jelent ez pontosan.',
    body: `
<p>Ez az oldal nem használ sütiket. Nem azért, mert elrejtettük a bannert, hanem mert nincs mit elfogadtatni: az oldal statikus, nincs bejelentkezés, nincs kosár, nincs hirdetés, és nincs olyan külső szolgáltatás, amely sütit helyezne el.</p>
<h2>Mit jelent ez a gyakorlatban</h2>
<p>Az oldal betöltésekor a böngésződ kizárólag a mi szerverünkről tölt le fájlokat: az oldalt, egy stíluslapot és a profilképeket. Nem töltődik be elemző szkript, hirdetési hálózat, közösségi gomb vagy betűtípus külső szolgáltatótól. A 18+ figyelmeztetés a böngésző beépített funkciójával működik, nem tárol semmit. A szűrő, amellyel a listákat szűkítheted, az oldalon belül működik, és nem küld adatot.</p>
<h2>Külső oldalak</h2>
<p>Amikor egy modell hivatalos oldalára kattintasz, elhagyod ezt az oldalt, és a platform saját sütikezelése lép életbe. Arra nincs ráhatásunk, és a platform saját tájékoztatója vonatkozik rá.</p>
<h2>Statisztika</h2>
<p>Jelenleg nem vezetünk látogatottsági statisztikát. Ha a jövőben szükség lesz rá, kizárólag saját üzemeltetésű, sütit nem használó és személyes adatot nem tároló eszközt használunk, és ezt az oldalt, valamint az <a href="${h('adatvedelem')}">adatvédelmi tájékoztatót</a> frissítjük, mielőtt bekapcsolnánk.</p>
<h2>Technikai napló</h2>
<p>A webszerver a szokásos technikai naplót vezeti a működéshez és a hibakereséshez; ennek részleteit az adatvédelmi tájékoztató írja le. A napló nem süti, és nem szolgál a látogatók azonosítására vagy követésére.</p>
`,
  },
  {
    slug: 'dmca',
    title: 'DMCA és szerzői jog',
    h1: 'DMCA és szerzői jogi bejelentés',
    footerLabel: 'DMCA',
    description: 'Hogyan jelenthetsz be szerzői jogi kifogást az oldalon megjelenő profilképpel vagy adattal kapcsolatban, és mi történik a bejelentés után.',
    body: `
<p>Ez az oldal nem tárol és nem tesz közzé tartalmat a modellekről az egyetlen, nem explicit profilképen kívül, amely a modell saját forrásoldaláról származik. Ennek ellenére előfordulhat, hogy egy kép vagy adat jogsértő módon szerepel; ezt itt jelentheted be.</p>
<h2>Mit tartalmazzon a bejelentés</h2>
<ul>
<li>A jogsértőnek tartott oldal pontos címét ezen az oldalon.</li>
<li>A védett mű megjelölését, és azt, hogy milyen jogcímen jársz el (jogosultként vagy a jogosult képviseletében).</li>
<li>Az elérhetőségedet, hogy válaszolni tudjunk.</li>
<li>Egy nyilatkozatot arról, hogy jóhiszeműen jársz el, és az adatok a legjobb tudásod szerint pontosak.</li>
</ul>
<p>A bejelentést ${contact} küldheted. A hiányos bejelentéseket nem tudjuk feldolgozni, de jelezzük, mi hiányzik.</p>
<h2>Mi történik ezután</h2>
<p>A megalapozott bejelentést a következő újraépítéskor, jellemzően egy napon belül teljesítjük: a kifogásolt képet vagy adatot eltávolítjuk, és ha a modell ezt kéri, a teljes profilt is. A profil ilyenkor ugyanúgy a tiltólistára kerül, mint egy eltávolítási kérésnél, tehát a későbbi frissítések sem veszik fel újra. Ha a bejelentés a forrásoldalon lévő adatra vonatkozik, a tartós javítás ott történik.</p>
<h2>Kiszivárgott tartalom</h2>
<p>Ha bárhol az interneten ennek az oldalnak a nevével találkozol kiszivárgott vagy lopott tartalom mellett, az nem tőlünk származik: ilyet nem tárolunk és nem linkelünk. Az ilyen oldalak bejelentése a tárhelyszolgáltatójuknál történik; ha segítségre van szükséged a beazonosításhoz, írj nekünk, és megpróbálunk segíteni.</p>
<h2>Kapcsolat</h2>
<p>Az üzemeltető elérhetőségét a <a href="${h('kapcsolat')}">kapcsolat</a> oldal tartalmazza; az eltávolítás menetét az <a href="${h('eltavolitas')}">eltávolítás</a> oldal írja le.</p>
`,
  },
  {
    slug: 'kapcsolat',
    title: 'Kapcsolat',
    h1: 'Kapcsolat',
    footerLabel: 'Kapcsolat',
    description: 'Így érheted el az oldal üzemeltetőjét: hibás link, rossz adat, eltávolítási kérés, szerzői jogi bejelentés vagy bármilyen más kérdés esetén.',
    body: `
<p>Az oldalt egy kis szerkesztőség üzemelteti, és minden levelet ember olvas. Ne várj automatikus választ, de számíts rá, hogy két munkanapon belül reagálunk.</p>
${contactLine}
<h2>Mivel kereshetsz minket</h2>
<ul>
<li><strong>Hibás vagy lejárt link:</strong> írd meg a modell felhasználónevét és azt, melyik gomb nem működik; a következő újraépítéskor javítjuk.</li>
<li><strong>Rossz adat:</strong> város, nyelv, kategória. Ezeket a forrásból vesszük át, ezért a tartós javítás ott történik, de jelezzük.</li>
<li><strong>Eltávolítás:</strong> modellként a profilod végleges eltávolítását az <a href="${h('eltavolitas')}">eltávolítás</a> oldalon leírt módon kérheted.</li>
<li><strong>Szerzői jog:</strong> a <a href="${h('dmca')}">DMCA</a> oldal írja le, mit tartalmazzon a bejelentés.</li>
<li><strong>Adatvédelem:</strong> az érintetti jogaidat az <a href="${h('adatvedelem')}">adatvédelmi tájékoztató</a> szerint gyakorolhatod.</li>
<li><strong>Új profil:</strong> ha modell vagy, és szeretnél szerepelni, a forrásoldalon regisztrálva kerülsz be; a katalógus onnan frissül naponta.</li>
</ul>
<h2>Amit nem tudunk</h2>
<p>Nem tudunk közvetíteni a modellek felé, nem tudjuk elérni a platform ügyfélszolgálatát helyetted, és nem tudunk tartalmat küldeni, mert nem tárolunk semmit. A fizetéssel, előfizetéssel és lemondással kapcsolatos kérdéseket a platform saját súgója és ügyfélszolgálata kezeli; a leggyakoribb kérdésekről a magazinban írtunk.</p>
<h2>Üzemeltető</h2>
<p>Az üzemeltető neve a lábléc szerzői jogi sorában szerepel. Az oldal független; nem áll kapcsolatban egyetlen platformmal sem, és a platformok neve kizárólag leíró jelleggel szerepel rajta.</p>
`,
  },
  {
    slug: 'frissitesi-szabalyzat',
    title: 'Frissítési szabályzat',
    h1: 'Frissítési szabályzat',
    footerLabel: 'Frissítés',
    description: 'Milyen gyakran épül újra a katalógus, mikor ellenőrizzük újra a linkeket és az adatokat, és mi történik a megszűnt vagy megváltozott profilokkal.',
    body: `
<p>Ez az oldal azt írja le, milyen ütemben frissül a katalógus, és mi történik a változó adatokkal. A cél az, hogy amit egy adatlapon látsz, az ne legyen régebbi a rajta feltüntetett dátumnál.</p>
<h2>Napi újraépítés</h2>
<p>A katalógus minden nap újraépül a forrásokból. Ilyenkor kerülnek fel az új profilok, frissülnek a városok, nyelvek és kategóriák, és ekkor kerülnek le a forrásból eltűnt vagy eltávolítást kért profilok. A listák sorrendje (aktivitás, teljesség, felvétel ideje) és a „legjobbak” rangsor is ekkor számolódik újra. Ha a forrásokban semmi nem változott, az oldalak sem változnak, és a keresőknek sem jelzünk módosítást; egy változatlan oldal dátuma nem ugrik előre csak azért, mert lefutott az újraépítés.</p>
<h2>Linkek újraellenőrzése</h2>
<p>A hivatalos linkeket felvételkor kézzel nyitjuk meg, majd rendszeres ütemben, legalább havonta újra ellenőrizzük; a próbalinkeket gyakrabban, mert rövid életűek. Az adatlapon szereplő „utoljára ellenőrizve” dátum a legutóbbi ilyen ellenőrzés hónapját mutatja. Ha egy link megszűnt, a következő ellenőrzés után lekerül az adatlapról; ha a modellnek nem marad működő linkje, az adatlap a keresőkből is kikerül, amíg új link nem érkezik.</p>
<h2>Megszűnt és megváltozott profilok</h2>
<p>A forrásból eltűnt profil adatlapja a következő újraépítéskor megszűnik, és a címe „410 Gone” választ ad. Az eltávolítást kért profil ugyanígy, azzal a különbséggel, hogy tiltólistára is kerül, és később sem vesszük fel újra. A megváltozott adatok (költözés, új kategória, új link) a következő újraépítéskor jelennek meg; ha egy modell címkéje vagy városa változik, automatikusan átkerül a megfelelő listákra.</p>
<h2>A szövegek frissítése</h2>
<p>Az adatlapok szövegei az adatokból készülnek, tehát az adatokkal együtt változnak. A magazin cikkeit és a jogi oldalakat kézzel frissítjük, ha a platform működése vagy a szabályozás változik; a módosítás dátumát a cikkeknél feltüntetjük. Kérdés vagy hiba esetén a <a href="${h('kapcsolat')}">kapcsolat</a> oldalon érsz el minket; hogy mit és hogyan ellenőrzünk, azt a <a href="${h('hogyan-ellenorzunk')}">Hogyan ellenőrzünk</a> oldal írja le.</p>
`,
  },
];
