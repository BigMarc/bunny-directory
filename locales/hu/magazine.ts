// Three launch articles (prompts/14 §Magazine). Authored in Hungarian. Bodies are HTML; every article links 4+ hubs.
// Hub hrefs are the HU slugs under the locale root; the model does not rewrite article bodies.
import type { Article } from '@directory/core/site/types.ts';

const base = new URL((process.env.SITE_URL ?? 'http://localhost:4321/hu').replace(/\/+$/, '') + '/').pathname;
const h = (slug: string): string => `${base}${slug}/`;
const AUTHOR = 'A szerkesztőség';

export const articles: Article[] = [
  {
    slug: 'magyar-onlyfans-modellek-kereses',
    title: 'Magyar OnlyFans modellek keresése: így találod meg, akit keresel',
    description: 'Miért nem találod meg a magyar modelleket a platform keresőjében, és hogyan keress város, kategória és linktípus szerint.',
    excerpt: 'A platform keresője felhasználónévre működik, a magyar modelleket semmi nem különíti el. Ez az útmutató végigvisz azon, hogyan keress helyette város, kategória és linktípus szerint, és mire figyelj a találatoknál.',
    published: '2026-09-01',
    modified: '2026-09-10',
    author: AUTHOR,
    body: `
<p>Aki egyszer megpróbált magyar OnlyFans modellt találni a platform saját keresőjével, tudja, miért létezik ez az oldal. A kereső felhasználónévre működik: ha nem tudod pontosan, hogy hívják a fiókot, nem találod meg. Nem tud szűrni városra, nyelvre, stílusra, és a magyar fiókokat semmi nem különíti el a több millió nemzetközitől. Ez nem hiba, hanem üzleti döntés: a platform arra épül, hogy a modellek maguk hozzák a közönségüket a közösségi oldalakról, nem arra, hogy te böngéssz. Ebben a cikkben végigvesszük, hogyan keress helyette, mire figyelj a találatoknál, és hol vannak a csapdák.</p>

<h2>Hol keresnek a magyarok, és miért rossz mind</h2>
<p>A legtöbben három helyen próbálkoznak. Az első a platform keresője, amiről fentebb volt szó. A második a közösségi oldalak: Instagramon, TikTokon vagy Reddit-en hashtaggel vagy kulcsszóval. Ez működik, de lassú, és a találatok fele hirdetés, negyede pedig lejárt link. A harmadik a nemzetközi keresőoldalak, amelyek több százezer fiókot listáznak, de a „magyar” szűrő náluk jellemzően azt jelenti, hogy valaki egyszer beírta a bio mezőbe, hogy Hungary. Nincs ellenőrzés, nincs frissítés, nincs magyar nyelvű kezelőfelület.</p>
<p>Ami ezekből hiányzik, az mindig ugyanaz: a hely és a nyelv megbízható adatként, a linktípus előre látható jelzése, és annak biztosítéka, hogy a fiók valóban létezik és felnőtt tulajdonosa van. Egy katalógus ezt a három dolgot teszi rendbe, és ha ezt nem teszi, akkor csak egy újabb lista.</p>

<h2>Keresés hely szerint</h2>
<p>A legtöbben azért keresnek magyar modellt, mert a magyar nyelv és a közelség számít nekik. A hely szerinti keresés a leggyorsabb út: a <a href="${h('varos/budapest')}">budapesti</a>, <a href="${h('varos/debrecen')}">debreceni</a> vagy <a href="${h('varos/szeged')}">szegedi</a> lista csak olyan modelleket mutat, akik a saját nyilvános adataik szerint ott élnek. Fontos, hogy a hely honnan jön: ha egy oldal találgat vagy a nyelvből következtet, a lista fele hibás lesz. Nálunk a város a modell saját adata, és minden ellenőrzéskor újranézzük.</p>
<p>Két dolgot érdemes tudni. Az első, hogy nem minden modell ad meg várost; aki csak országot ad meg, az csak az országos listákon jelenik meg, a városi oldalakon nem. A második, hogy a kisebb városok listái rövidek, és ez így van jól: egy hatprofilos lista pontosabb, mint egy hatvanas, amelyben a fele nem is ott él. Ha a saját városod listája üres, a közeli nagyváros vagy a <a href="${h('ingyenes-onlyfans')}">teljes ingyenes lista</a> a következő lépés.</p>

<h2>Keresés kategória szerint</h2>
<p>A kategória szerinti keresés akkor jó, ha nem a hely, hanem a stílus számít. A kategóriák nálunk rögzített listából jönnek, és mi adjuk őket a nyilvános hírfolyam alapján, nem a modell saját hashtagjei szerint. Ez azért fontos, mert a hashtagek marketingeszközök: mindenki mindent ráír, hogy megtalálják. Egy szerkesztői címke ezzel szemben azt írja le, amit a fiók ténylegesen posztol. A <a href="${h('kategoria/fitness')}">fitness</a> vagy a <a href="${h('kategoria/tetovalt')}">tetovált</a> kategória tehát minden profilnál ugyanazt jelenti.</p>
<p>Ahol elég profil gyűlik össze, a kategória és a város metszete külön oldalt kap: például szőke modellek Budapesten. Ezek a legpontosabb listák, és pont ezért csak akkor léteznek, ha van mögöttük legalább öt ellenőrzött fiók. Üres kombinációs oldalakat nem gyártunk, mert azok csak a keresőket tévesztik meg, téged nem segítenek.</p>

<h2>Keresés linktípus szerint</h2>
<p>A harmadik szempont az, hogy mennyit akarsz költeni, ha egyáltalán. Három linktípus létezik. Az ingyenes oldal díjmentesen követhető, és a rendes hírfolyamot mutatja, jellemzően külön fizetős tartalmakkal. Az ingyenes próba időkorlátos belépés a teljes, egyébként fizetős oldalra. A VIP oldal sima fizetős előfizetés. A katalógusban minden kártyán látod, melyik típus elérhető, és külön lista van az <a href="${h('ingyenes-onlyfans')}">ingyenes oldalakról</a> és az <a href="${h('ingyenes-probak')}">ingyenes próbákról</a>. A különbségekről és a csapdákról külön cikk szól: <a href="${h('magazin/ingyenes-onlyfans-hogyan-mukodik')}">Ingyenes OnlyFans: hogyan működik</a>.</p>

<h2>Mire figyelj a találatoknál</h2>
<p>Először a dátumra. Minden adatlapon ott van, mikor ellenőriztük utoljára a fiókot; egy hónapokkal ezelőtti dátum azt jelenti, hogy a link ugyan élt akkor, de a modell azóta változtathatott. Másodszor az aktivitásra: az „online” vagy „nemrég aktív” jelzés a legutóbbi ellenőrzés pillanatát írja le, nem élő állapotot. Harmadszor a közösségi linkekre: egy fiók, amelyhez egyező, élő Instagram vagy X tartozik, sokkal nagyobb eséllyel valódi és aktív, mint egy, amelyhez semmi.</p>
<p>És a legfontosabb: minden link a modell saját, hivatalos oldalára visz. Ha bárhol olyan oldalt látsz, amely a fizetős tartalmat „ingyen” ígéri, az vagy csalás, vagy lopott tartalom. Ez az oldal nem tárol semmit, és a modelleket nem is éri kár abból, hogy itt szerepelnek; ellenkezőleg, az adatlap a saját oldaluk reklámja. Ha egy modell mégsem szeretne szerepelni, egy kérésre véglegesen levesszük.</p>

<h2>Hogyan használd a katalógust a legjobban</h2>
<p>Kezdd a <a href="${h('legjobb')}">legjobbak</a> rangsorával, ha nem tudod, kit keresel: ott a legteljesebb, legfrissebb és legaktívabb profilok vannak, gépi és átlátható sorrendben. Ha a hely számít, menj a városi listára, és onnan a kategória szerinti szűkítésre. Ha a pénz számít, az ingyenes oldalak listája a kiindulópont. Ha új arcokat keresel, az <a href="${h('uj')}">új profilok</a> oldala a legfrissebb felvételeket mutatja. Bármelyik úton indulsz, a végállomás ugyanaz: a modell adatlapja, rajta a hivatalos gombokkal, és onnan a saját oldala.</p>
<p>A katalógus minden nap újraépül. Ha ma nem találod, akit keresel, holnap már lehet, hogy ott lesz; és ha a te fiókod hiányzik, a láblécben lévő kapcsolat oldalon jelezheted. Hogy pontosan hogyan válogatunk és ellenőrzünk, azt a <a href="${h('hogyan-ellenorzunk')}">Hogyan ellenőrzünk</a> oldal írja le lépésről lépésre.</p>
`,
  },
  {
    slug: 'ingyenes-onlyfans-hogyan-mukodik',
    title: 'Ingyenes OnlyFans: hogyan működik, és mire figyelj',
    description: 'Mit kapsz egy ingyenes OnlyFans oldalon, miben más az ingyenes próba, hol vannak a rejtett költségek, és hogyan ne fizess véletlenül.',
    excerpt: 'Az ingyenes oldal nem ugyanaz, mint az ingyenes próba, és egyik sem ugyanaz, mint a fizetős előfizetés. Ez a cikk végigveszi, mit kapsz mindegyiknél, mi kerül pénzbe, és mit kell lemondani, hogy ne fizess véletlenül.',
    published: '2026-09-01',
    modified: '2026-09-10',
    author: AUTHOR,
    body: `
<p>Az „ingyenes OnlyFans” a legtöbbet keresett kifejezés ebben a témában, és a legtöbb félreértés forrása is. Három különböző dolgot hívnak így: az ingyenes oldalt, az ingyenes próbát, és azt, amikor valaki a fizetős tartalmat akarja ingyen megnézni. Az első kettő létezik és legális, a harmadik nem. Ebben a cikkben a két valódiról lesz szó: mit kapsz, mi kerül pénzbe, és hogyan ne fizess véletlenül.</p>

<h2>Az ingyenes oldal</h2>
<p>Az ingyenes oldal olyan fiók, amelynek az előfizetési díja nulla. Követed, és a rendes hírfolyam azonnal megjelenik: képek, rövid videók, szöveges posztok. Ez nem trükk és nem korlátozott verzió; a modell tudatosan döntött úgy, hogy az oldala nyitott, és a bevételét máshonnan szerzi. Honnan? Jellemzően három forrásból: külön fizetős posztokból, amelyeket a hírfolyamban elmosva látsz és egyenként vásárolhatsz meg; fizetős privát üzenetekből; és borravalóból. Semmi nem kötelező. Ha csak követsz és nézed a hírfolyamot, egy forintot sem költesz.</p>
<p>Amit érdemes tudni: az ingyenes oldalon a tartalom egy része szándékosan a fizetős posztokban van. Ez a modell üzleti modellje, nem átverés. Ha valaki azt várja, hogy az ingyenes oldalon mindent lát, amit egy fizetős előfizetésben látna, csalódni fog. Az ingyenes oldal arra való, hogy megismerd a modellt, a stílusát, a posztolási ritmusát, és eldöntsd, akarsz-e egyáltalán költeni rá. A katalógusban az <a href="${h('ingyenes-onlyfans')}">ingyenes oldalak</a> listáján minden olyan magyar modell szerepel, akinek van ilyen oldala.</p>

<h2>Az ingyenes próba</h2>
<p>Az ingyenes próba egészen más. Itt a fiók fizetős, de a modell egy linket hoz létre, amellyel egy meghatározott ideig díjmentesen léphetsz be a teljes oldalra. A próba alatt mindent látsz, amit egy fizető előfizető: a hírfolyamot elmosás nélkül, az archívumot, a videókat. Ez a legjobb módja annak, hogy fizetés előtt eldöntsd, megéri-e az előfizetés. A modellek gyakran korlátozzák a próbákat: egy link csak adott számú embernek szól, vagy adott napig él. Ezért lejárt próbalinkbe futni nem ritka, és a katalógusban az <a href="${h('ingyenes-probak')}">ingyenes próbák</a> listáját gyakrabban ellenőrizzük, mint bármi mást.</p>
<p>A próba egyetlen csapdája a lejárat. A platform a próbát úgy kezeli, mint egy előfizetést nulla forintos első időszakkal: ha a lejárat előtt nem mondod le, automatikusan a rendes díjjal folytatódik. Ezt a platform előre mutatja, tehát nem csalás, de nagyon könnyű elfelejteni. A megoldás egyszerű: a próba elfogadása után azonnal kapcsold ki az automatikus megújítást a beállításokban. A próba végéig így is látod az oldalt, csak a lejáratkor nem fizetsz. Ha közben mégis maradni akarsz, egy kattintással visszakapcsolod.</p>

<h2>A fizetős előfizetés és a VIP oldal</h2>
<p>A harmadik típus a sima fizetős oldal, amit a katalógusban VIP oldalnak hívunk. Havi díj, cserébe a teljes hírfolyam. Itt is lehetnek külön fizetős tartalmak és üzenetek, de a kínálat nagy része az előfizetésben van. Sok modellnek egyszerre van ingyenes és fizetős oldala: az ingyenes a kirakat, a fizetős a bolt. Ha az adatlapon mindkét gombot látod, ezt jelenti. A modellek egy része akciózik is: az első hónap kedvezményes ára a platformon belül, hivatalos funkcióként jelenik meg, nem külső linkként.</p>

<h2>Mi kerül pénzbe, és mi nem</h2>
<p>Összefoglalva: nem kerül pénzbe a katalógus használata, az ingyenes oldal követése, a próba a lejáratáig, és a nyilvános hírfolyam nézése. Pénzbe kerül a fizetős poszt megvásárlása, a fizetős üzenet megnyitása, a borravaló, a VIP előfizetés, és a próba a lejárat után, ha nem mondtad le. A platform minden fizetős lépésnél előre, az összeg feltüntetésével kér megerősítést; véletlenül fizetni nagyon nehéz, elfelejteni lemondani viszont könnyű.</p>
<p>Két gyakorlati tanács. Az első: állíts be költési limitet a platformon, mielőtt bármit vásárolnál. A második: a fizetős posztok árát mindig az előfizetés árához mérd. Egy ingyenes oldal, ahol minden poszt külön fizetős, végül drágább lehet, mint egy fizetős oldal, ahol minden benne van. Ezt csak úgy tudod eldönteni, ha egy-két hétig nézed a modell hírfolyamát, és pont erre való az ingyenes oldal és a próba.</p>

<h2>Amit „ingyenesnek” hívnak, de nem az</h2>
<p>Az interneten sok oldal ígéri, hogy fizetős OnlyFans tartalmat mutat ingyen. Ezek vagy lopott tartalmat tárolnak, ami a modellek megkárosítása és jogsértés, vagy egyszerűen csalások: hirdetés, kártevő, adathalászat. Ez a katalógus egyiket sem csinálja, és ezért nem is tárol semmit. Ha egy oldal a modell hivatalos oldalán kívül máshova visz „ingyen tartalomért”, zárd be. A modellek ingyenes oldala és próbája az egyetlen legitim módja annak, hogy fizetés nélkül lásd, mit csinálnak, és pont ezért gyűjtjük őket.</p>

<h2>Hogyan találd meg a neked valót</h2>
<p>Kezdd az <a href="${h('ingyenes-onlyfans')}">ingyenes oldalak</a> listájával, ha nem akarsz költeni: itt aktivitás szerint rendezve látod az összes magyar modellt, akinek van ilyen oldala. Ha valaki megtetszett, és van próbája, azt az adatlapon külön gombbal látod. Ha a hely számít, a <a href="${h('varos/budapest')}">városi listák</a>, ha a stílus, a <a href="${h('kategoria/termeszetes')}">kategóriák</a> szűkítik a kört. A <a href="${h('legjobb')}">legjobbak</a> rangsora a legteljesebb és legfrissebb profilokat mutatja, ha egyszerűen csak megbízható kiindulópontot keresel. És ha a fizetés és az adatvédelem kérdései érdekelnek, a következő cikk arról szól: <a href="${h('magazin/onlyfans-fizetes-adatvedelem')}">OnlyFans fizetés és adatvédelem</a>.</p>
`,
  },
  {
    slug: 'onlyfans-fizetes-adatvedelem',
    title: 'OnlyFans fizetés és adatvédelem: mit lát a bankod, és mit nem',
    description: 'Hogyan működik a fizetés az OnlyFansen, mi jelenik meg a bankkivonaton, mit lát a modell rólad, és hogyan védd az adataidat.',
    excerpt: 'A fizetés és a diszkréció a két kérdés, amit a legtöbben feltesznek, mielőtt előfizetnének. Ez a cikk végigveszi, mi jelenik meg a kivonaton, mit lát a modell, milyen adatot kér a platform, és hogyan csökkentsd a kockázatot.',
    published: '2026-09-01',
    modified: '2026-09-10',
    author: AUTHOR,
    body: `
<p>Két kérdés jön elő szinte mindenkinél, mielőtt először fizetne egy modellnek: mit lát ebből a bankom, és mit lát ebből a modell. Mindkettőre van pontos válasz, és egyik sem olyan ijesztő, mint amilyennek a fórumok alapján tűnik. Ez a cikk a fizetés menetét, a kivonaton megjelenő adatokat, a modell által látott információkat és a saját adataid védelmét veszi végig. Nem jogi tanács, hanem gyakorlati útmutató; a platform pontos szabályait mindig a saját súgója tartalmazza, és azok változhatnak.</p>

<h2>Hogyan működik a fizetés</h2>
<p>A platform bankkártyás fizetést fogad el; a legtöbb magyar bank betéti és hitelkártyája működik, de vannak bankok, amelyek felnőtt szolgáltatásokat alapból tiltanak, és ezt csak a bank ügyfélszolgálata tudja feloldani. A fizetés dollárban történik: az előfizetés és a fizetős tartalmak ára dollárban van megadva, a bankod pedig a saját árfolyamán és a saját devizakonverziós díjával számolja át. Ez utóbbi bankonként nagyon eltér; egy forintalapú kártyánál a dollárban megadott ár mellé érdemes két-három százalék konverziós költséget is számolni. Ha rendszeresen fizetsz, egy devizaszámla vagy egy jó árfolyamú kártya sokat spórol.</p>
<p>Az előfizetés automatikusan megújul, amíg le nem mondod. A lemondás a platformon belül, a modell oldalán történik, nem a banknál; a lemondás után az aktuális időszak végéig még látod az oldalt. A fizetős posztok és üzenetek egyszeri vásárlások, ezeket nem kell lemondani. Költési limitet a platform beállításaiban tudsz megadni, és érdemes is, mielőtt először vásárolnál.</p>

<h2>Mi jelenik meg a bankkivonaton</h2>
<p>A kivonaton a platform üzemeltetőjének megnevezése és a tranzakció összege jelenik meg, dollárban és az átváltott összegben. A modell neve nem szerepel rajta, és az sem, hogy pontosan mit vásároltál. A megnevezés bankonként és időszakonként kicsit eltérhet, de következetesen a platform céges neve, nem egy modellé. Aki a kivonatot látja, azt látja, hogy a platformnál fizettél; hogy kinek és miért, azt nem. Ha ez így is túl sok, két lehetőséged van: egy külön, erre a célra használt kártya vagy virtuális kártya, amelyet a legtöbb magyar bank pár kattintással ad, vagy egy külön számla, amelyre csak annyit teszel, amennyit költeni akarsz.</p>

<h2>Mit lát rólad a modell</h2>
<p>A modell a felhasználónevedet és a profilod nyilvános részét látja: ha nem töltöttél fel képet és nem írtál semmit, egy nevet és egy üres profilt. Nem látja a valódi nevedet, a kártyaadataidat, az e-mail címedet vagy a lakcímedet. Látja, mikor fizettél elő, mit vásároltál tőle, és mennyi borravalót adtál, mert ezek az ő bevételei. A közösségi oldalakról vagy a nevedből azonban sok mindent ki lehet találni, ezért a legegyszerűbb védekezés a felhasználónév: ne az legyen, amit máshol is használsz, és ne tartalmazza a nevedet vagy a születési évedet. A profilkép maradjon üres. A privát üzenetekben pedig ne írj olyat, amit nem szeretnél viszontlátni.</p>

<h2>Milyen adatot kér a platform</h2>
<p>Regisztrációhoz e-mail cím és jelszó kell; a fizetéshez kártyaadatok és a kártyához tartozó név. A platform a kártyaadatokat fizetési szolgáltatón keresztül kezeli, a kivonaton látható megnevezéssel. Egyes országokban és bizonyos esetekben a platform életkor-ellenőrzést kérhet a nézőktől is, nem csak a modellektől; ez a szabályozástól függ és változik. Használj erős, egyedi jelszót és kétlépcsős azonosítást, mert egy feltört fiók egyszerre ad hozzáférést a fizetési előzményekhez és az üzenetekhez. Egy külön e-mail cím erre a célra nem paranoia, hanem a legolcsóbb védelem.</p>

<h2>Amit ez a katalógus lát rólad: semmit</h2>
<p>Ezen az oldalon nincs regisztráció, nincs bejelentkezés, és nincs harmadik féltől származó követőkód. Nem helyezünk el sütiket, nem futtatunk hirdetési szkripteket, és nem gyűjtünk személyes adatot; ezért nincs is sütibanner. Amikor a modell hivatalos oldalára kattintasz, a link közvetlenül oda visz, átirányítás és nyomkövetés nélkül. A részleteket az <a href="${h('adatvedelem')}">adatvédelmi tájékoztató</a> és a <a href="${h('cookies')}">sütikről szóló oldal</a> írja le. A szerver a szokásos technikai naplót vezeti a működéshez, ennyi.</p>

<h2>Gyakorlati összefoglaló</h2>
<ul>
<li>Külön, egyedi felhasználónevet használj, kép és személyes adat nélkül.</li>
<li>Külön e-mail cím és kétlépcsős azonosítás a fiókhoz.</li>
<li>Virtuális vagy külön kártya, ha a kivonat diszkréciója számít, és két-három százalék konverziós költséggel számolj.</li>
<li>Költési limit beállítása az első vásárlás előtt; az automatikus megújítás kikapcsolása, ha csak próbálni akarsz.</li>
<li>Csak a modell hivatalos oldalán fizess; minden más „ingyen tartalom” csalás vagy lopás.</li>
</ul>
<p>Ha a fizetős és ingyenes lehetőségek közti különbség még nem tiszta, olvasd el az <a href="${h('magazin/ingyenes-onlyfans-hogyan-mukodik')}">Ingyenes OnlyFans: hogyan működik</a> cikket. Ha modellt keresel, az <a href="${h('ingyenes-onlyfans')}">ingyenes oldalak</a> és az <a href="${h('ingyenes-probak')}">ingyenes próbák</a> listája a kiindulópont, a <a href="${h('legjobb')}">legjobbak</a> rangsora pedig a legteljesebb profilokat mutatja. Hogy mi alapján kerül fel valaki a katalógusba, azt a <a href="${h('hogyan-ellenorzunk')}">Hogyan ellenőrzünk</a> oldal írja le.</p>
`,
  },
];
