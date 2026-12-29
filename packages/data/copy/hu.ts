// Hungarian copy deck for the uniqueness engine. Authored, not translated (prompts/14-hu.md).
// Tone: informal `te`, plain and factual. Slots stay in the nominative; every case ending is in the
// authored text, never generated. No pronouns for the creator — the record has no gender field.

import type { Deck } from './index.ts';

const NUMBER_WORDS = ['nulla', 'egy', 'két', 'három', 'négy', 'öt', 'hat', 'hét', 'nyolc', 'kilenc', 'tíz', 'tizenegy', 'tizenkét'];
const cap = (s: string): string => s.charAt(0).toUpperCase() + s.slice(1);
/** Definite article: `az` before a vowel, `a` otherwise — slots are nominative, so the article is authored here. */
const az = (w: string): string => (/^[aáeéiíoóöőuúüű]/i.test(w) ? 'az' : 'a');

export const hu: Deck = {
  locale: 'hu',
  homeCountry: 'HU', // "Győr" rather than "Győr, Magyarország" in every location sentence

  tagLabels: {
    blonde: 'Szőke', brunette: 'Barna', redhead: 'Vörös hajú', curvy: 'Dundi', petite: 'Apró', fit: 'Fitness',
    tattooed: 'Tetovált', alt: 'Alternatív', goth: 'Gót', milf: 'MILF', latina: 'Latina', asian: 'Ázsiai', ebony: 'Ebony',
    cosplay: 'Cosplay', gamer: 'Gamer', 'girl-next-door': 'Szomszéd lány', feet: 'Láb', couples: 'Párok',
    bbw: 'BBW', fetish: 'Fetish', natural: 'Természetes', glamour: 'Glamour',
  },

  // With the definite article, so "{platform} platformon" reads "az OnlyFans platformon" / "a Fansly platformon".
  platformLabels: { onlyfans: 'az OnlyFans', fansly: 'a Fansly', other: 'a saját' },

  linkLabels: { free: 'ingyenes oldal', trial: 'ingyenes próba', vip: 'VIP oldal' },

  linkDetail: {
    free: 'Az ingyenes oldal követése semmibe nem kerül, és a rendes hírfolyamot mutatja, így ésszerű ott kezdeni, mielőtt bármi fizetősre elköteleznéd magad.',
    trial: 'A próba időkorlátos hozzáférés a teljes oldalhoz; amikor lejár, te döntöd el, maradsz-e, tehát kis kockázattal nézheted meg, mit tartalmaz valójában egy előfizetés.',
    vip: 'A VIP oldal fizetős előfizetés ingyenes szint nélkül, tehát pontosan tudod, mibe vágsz bele, mielőtt odamennél.',
    'free+trial': 'Az ingyenes oldal a rendes hírfolyamot mutatja díjmentesen, a próba pedig időkorlátos hozzáférést ad a teljes oldalhoz, így úgy nézhetsz körül, hogy egyáltalán nem fizetsz semmit.',
    'free+vip': 'Az ingyenes oldal a díjmentes előnézet; a VIP oldal a fizetős előfizetés, mögötte a teljes tartalommal.',
    'trial+vip': 'A próba időkorlátos hozzáférést ad a teljes oldalhoz; a VIP link a folyamatos fizetős előfizetés arra az esetre, ha a próba lejár.',
    'free+trial+vip': 'Ez a teljes készlet: egy ingyenes hírfolyam, amit követhetsz, egy időkorlátos próba a teljes oldalhoz, és a fizetős VIP előfizetés a teljes tartalomhoz.',
  },

  socialLabels: {
    instagram: 'Instagram', x: 'X', twitter: 'Twitter', tiktok: 'TikTok', telegram: 'Telegram', reddit: 'Reddit',
    youtube: 'YouTube', snapchat: 'Snapchat', twitch: 'Twitch',
  },

  activityPhrases: {
    online: 'online volt a legutóbbi ellenőrzésünkkor',
    recent: 'nemrég posztolt a legutóbbi ellenőrzésünkkor',
    unknown: 'nem mutatott friss aktivitást a legutóbbi ellenőrzésünkkor',
  },

  list: (items) => (items.length < 2 ? items.join('') : `${items.slice(0, -1).join(', ')} és ${items[items.length - 1]}`),

  monthYear: (iso) => new Date(iso).toLocaleDateString('hu', { month: 'long', year: 'numeric', timeZone: 'UTC' }),

  tenure: (m) => (m === 0 ? 'kevesebb mint egy hónapja' : m <= 12 ? `${NUMBER_WORDS[m]} hónapja` : `${m} hónapja`),

  blocks: {
    opening: [
      (s) => `${s.name} ${s.platform} platformon @${s.handle} néven található meg. Ezen az oldalon azokat az adatokat gyűjtöttük össze, amelyeket ellenőrizni tudtunk: hol él, milyen irányba megy a tartalma, és melyik linkek élnek éppen, hogy még a továbbkattintás előtt el tudd dönteni, érdekel-e.`,
      (s) => `Ez ${s.name} adatlapja, aki ${s.platform} platformon @${s.handle} néven posztol. Minden, ami alább szerepel, magából a fiókból vagy a saját ellenőrzésünkből származik, nem egy másolt bemutatkozásból, és a bejegyzés ${s.listedSince} óta része az indexünknek.`,
      (s) => `${s.name} ${s.platform} platformon a @${s.handle} felhasználónevet használja. Minden modellhez egy oldalt vezetünk azokkal a tényekkel, amelyek tényleg segítenek dönteni: hely, nyelvek, stílus, és pontosan azok a linkek, amelyek ${s.verifiedOn} során, az utolsó ellenőrzéskor működtek.`,
      (s) => `${s.name} ${s.platform} platformon @${s.handle} néven publikál, ez az oldal pedig a fiók rövid, tényszerű összefoglalója. Nincsenek kiszivárgott anyagok és újraposztolt képek: csak az, amit a fiók kínál, és egy közvetlen link a hivatalos oldalra.`,
      (s) => `${s.name} profilját keresed ${s.platform} platformon? A fiók neve @${s.handle}. Alább az áll, amit tudunk róla, kézzel ellenőrizve, nem egy gyűjtőoldalról átmásolva, így a részleteknek egyezniük kell azzal, amit a továbbkattintás után látsz.`,
      (s) => `${s.name} (@${s.handle}) ${s.platform} platformon vezetett oldala ${s.listedSince} óta szerepel a katalógusunkban. Azért vettük fel, mert a fiók átment a felnőtt-ellenőrzésen, és elég valós információ volt róla ahhoz, hogy be tudjuk mutatni: az itteni összefoglaló ezekből a tényekből áll össze.`,
      (s) => `${s.name} ${s.platform} platformon @${s.handle} néven fut. Ahelyett, hogy a fiók saját bemutatkozását ismételnénk, ez az oldal az ellenőrizhető pontoknál marad, például a helynél, a tartalom stílusánál és a linkek típusánál, minden másért pedig a hivatalos oldalra irányít.`,
      (s) => `Íme ${s.name} katalógusbejegyzése, akinek ${s.platform} platformon @${s.handle} a felhasználóneve. Legutóbb ${s.verifiedOn} során erősítettük meg, hogy a fiók él, és ezzel egy időben az oldalon szereplő minden linket is átnéztünk.`,
      (s) => `${s.name} ellenőrzött modell ${s.platform} platformon, nálunk @${s.handle} néven szerepel. Tekints erre az oldalra úgy, mint egy kartotékra: a lényeg egy pillantásra, a hivatalos linkek egy csokorban, és néhány hasonló modell arra az esetre, ha ez nem pont az lenne, akit kerestél.`,
      (s) => `${cap(s.platform)} platformon ${s.name} @${s.handle} néven posztol. Ezt a bejegyzést ${s.listedSince} során vettük fel, és rendszeres időközönként újra átnézzük; amit itt olvasol, az a fiók ${s.verifiedOn} során rögzített állapotát tükrözi.`,
      (s) => `${s.name} profiloldalára érkeztél, aki ${s.platform} platformon @${s.handle} néven tevékenykedik. Semmilyen tartalmat nem tárolunk: ez az oldal leírja a fiókot, odairányít a hivatalos oldalra, és ennyi.`,
      (s) => `${s.name} (@${s.handle}) az indexünk egyik modellje, ${s.platform} platformon listázva. Az alábbi bekezdések az általunk tárolt adatokból készültek, tehát akkor változnak, ha a fiók változik, és változatlanok maradnak, ha az sem mozdul.`,
    ],

    location: [
      (s) => `A fiók bejegyzett helye: ${s.place}. A helyszín az egyik első dolog, amire az emberek rákeresnek, ezért a rekord része; ha a közeledben keresel modelleket, az oldalról linkelt városi és kategóriaoldalak terület szerint csoportosítják a teljes listánkat.`,
      (s) => `${s.name} az általunk ellenőrzött fiókadatok szerint innen való: ${s.place}. Ezzel ugyanabba a regionális listába kerül, mint mindenki más erről a környékről, amelyet a lejjebb található hub-linkeken keresztül böngészhetsz.`,
      (s) => `A fiók otthona: ${s.place}. A helyet azért tüntetjük fel, mert helyi keresésnél tényleg hasznos, semmi másért: az oldal a hivatalos fiókra mutat, és nem árul el semmilyen privát címet.`,
      (s) => `Ha helyi modellt keresel, ${s.name} lakhelye ${s.place}. A környék regionális oldalán az összes ott ellenőrzött fiók szerepel aktivitás szerint rendezve, így ha ez a profil közel áll ahhoz, amit keresel, de nem pont az, ott érdemes folytatni.`,
      (s) => `${s.place}: innen posztol ez a modell. A hely a fiók saját, nyilvános adataiból származik, és csak a rekord újraellenőrzésekor frissül, tehát egy friss költözés a következő ellenőrzésig még nem feltétlenül látszik itt.`,
      (s) => `Ez egy ${s.place} területéhez kötődő fiók. A modelleket a katalógusban város és ország szerint csoportosítjuk, és ${s.name} ennek a területnek a listáján szerepel az összes többi, onnan ellenőrzött profil mellett.`,
      (s) => `${s.name} tevékenységének helyszíne: ${s.place}. A hely szerinti szűrés a fő ok, amiért a legtöbben katalógust használnak a platform saját keresője helyett, pontosan ezért tartozik minden ellenőrzött profilhoz város vagy ország, ha meg tudjuk erősíteni.`,
      (s) => `Ami a helyet illeti, a fiókhoz ez tartozik: ${s.place}. Az oldal regionális listái ugyanezekből a rekordokból épülnek, tehát ha egy városi oldalról érkeztél, ez a profil e mező miatt van ott, nem találgatás alapján.`,
      (s) => `A @${s.handle} mögött álló modell innen dolgozik: ${s.place}. Ha egy fiók várost ad meg, azt rögzítjük úgy, ahogy van; ha csak országot, akkor az országot írjuk be, a többit pedig üresen hagyjuk, ahelyett hogy kitalálnánk.`,
      (s) => `Rögzített hely: ${s.place}. Ez az adat köti a profilt a környék helyi oldalához, ahol hasonló, ugyanerről a vidékről származó fiókokat találsz, valamint azokat a kategória-város párosításokat, amelyekhez elég modell tartozik egy külön oldalhoz.`,
      (s) => `${s.name} profilját a katalógus ${s.place} részlegében találod. Az a lista ugyanolyan ütemben frissül, mint ez az oldal, így a helyi modellek ott látható száma az aktuális indexet tükrözi, nem egy régi pillanatképet.`,
      (s) => `${s.name} ezt adja meg otthonának: ${s.place}. A helyi keresések a modellek megtalálásának nagy részét adják, ezért a helymezőt ugyanolyan gondossággal ellenőrizzük, mint a linkeket: ha itt szerepel, az ellenőrzéskor egyezett a fiókkal.`,
    ],

    languages: [
      (s) => `A fiók nyelve: ${s.languageList}. Ez fontosabb, mint hangzik: a képaláírások, az üzenetek és az egyedi tartalmak azon a nyelven készülnek, amelyet a modell tényleg használ, így egy nyelvi egyezés megkímél egy olyan oldaltól, amit igazából nem tudsz követni.`,
      (s) => `Ennél a modellnél a tartalom és az üzenetváltás nyelve: ${s.languageList}. A nyelveket azért rögzítjük, mert az előfizetők folyton rákérdeznek, és mert a platform saját keresője egyáltalán nem tud erre szűrni.`,
      (s) => `${s.name} ezen a nyelven posztol és válaszol: ${s.languageList}. Ha olyan modellt szeretnél, akinek a saját nyelveden írhatsz, a listaoldalak nyelvi szűrője pontosan ezt a mezőt használja, tehát amit itt látsz, azt látja a szűrő is.`,
      (s) => `A profilhoz tartozó nyelvek: ${s.languageList}. Ez a fiók saját adataiból és a nyilvános oldalon látottakból származik, és egyike azoknak a mezőknek, amelyeknek ki kell lenniük töltve ahhoz, hogy egy bejegyzést teljesnek tekintsünk.`,
      (s) => `Erre számíthatsz a fiókon a posztoknál és a privát üzeneteknél is: ${s.languageList}. A nyelv gyakorlati szűrő, nem díszítés, ezért az oldal adattáblázatában kap helyet, nem egy bemutatkozás mélyén.`,
      (s) => `Ez a modell ezen a nyelven dolgozik: ${s.languageList}. Az egész katalógusban a nyelv az a három-négy adat egyike, amely a leginkább eldönti, hogy egy előfizetés végül megéri-e, ezért láthatóan és pontosan tartjuk nyilván.`,
      (s) => `A @${s.handle} felől érkező üzenetek és képaláírások nyelve: ${s.languageList}. Ha ez nem az, amire szükséged van, az oldal alján lévő hasonló modelleket részben a közös nyelv alapján választjuk, így valamelyikük jobban passzolhat.`,
      (s) => `A modell nyelvei: ${s.languageList}. Ezt nem a helyből következtetjük ki, hanem külön rögzítjük, így egy olyan modellnél, aki az egyik országban él, de más nyelven posztol, az a nyelv jelenik meg, amelyet valóban használ.`,
      (s) => `Ezen az oldalon erre számíts: ${s.languageList}. A több nyelvet használó modelleknél általában az elsőként felsorolt a posztok fő nyelve, a többit a válaszokban és az egyedi kéréseknél használják.`,
      (s) => `${s.name} a nyilvántartásunk szerint ezen a nyelven posztol: ${s.languageList}. Ahol lehet, ezt a nyilvános hírfolyam alapján is megerősítjük, nem csak a profilmező alapján, mert a nyelv olyan adat, amire az emberek támaszkodnak, amikor eldöntik, kit kövessenek.`,
      (s) => `A nyelvet előfizetés előtt érdemes megnézni, itt pedig ez áll: ${s.languageList}. Ezt sima tényként tároljuk a rekordban, ugyanúgy, mint a várost és a tartalom stílusát, hogy a listaoldalak rendezni és szűrni tudjanak rá.`,
      (s) => `A fiókon a kommunikáció nyelve: ${s.languageList}. Kis mező, de nagy hatással van arra, hogy egy előfizetés személyesnek érződik-e, és ez az egyik ok, amiért a modelleket egyenként listázzuk, nem egy sima névsorban.`,
    ],

    style: [
      (s) => `Stílus szerint a fiók címkéi: ${s.tagList}. A címkék egy általunk karbantartott, rögzített listából származnak, tehát ugyanaz a szó minden profilon ugyanazt jelenti, és mindegyik egy kategóriaoldalra mutat, ahol több hasonló modell is van.`,
      (s) => `A tartalom ebbe az irányba megy: ${s.tagList}. Ezeket a kategóriákat a nyilvános hírfolyam megnézése után mi adtuk, nem a modell saját hashtagjei, így a kategóriaoldalak profilról profilra egységesek maradnak.`,
      (s) => `${s.name} ezek alá van besorolva: ${s.tagList}. Az oldalon minden címke egy valódi kategória saját listával, tehát ha ${az(s.firstTag)} ${s.firstTag} címke fogott meg, az a kategóriaoldal a leggyorsabb út a hasonló fiókokhoz.`,
      (s) => `A profil kategóriái: ${s.tagList}. A címkéket szándékosan egy rövid, válogatott készletre korlátozzuk; egy katalógus több száz homályos címkével semmivel sem jobb a platform saját keresőjénél, pedig pont azt akartad elkerülni.`,
      (s) => `Stílus szempontjából erre számíts: ${s.tagList}. A címkék a fiók általános irányát írják le, nem egyetlen posztot, tehát vedd őket iránymutatónak arra, hogy a hírfolyam nagy része hogyan néz ki, nem ígéretnek minden egyes feltöltésre.`,
      (s) => `Ennek a modellnek a tartalmát így lehet a legjobban leírni: ${s.tagList}. A címkéket mi adjuk és a rekord újraellenőrzésekor átnézzük, ekkor kerülnek fel új kategóriák is, ha a fiók irányt váltott.`,
      (s) => `${cap(az(s.tagList))} ${s.tagList} címkékkel ez a fiók a katalógus egy konkrét szegletében ül. Az egyes címkék kategóriaoldalán látszik, hány más ellenőrzött modell viseli ugyanazt a címkét, és közülük hányan élnek ugyanabban a városban.`,
      (s) => `A nyilvános hírfolyam alapján ${s.name} ezekbe a kategóriákba tartozik: ${s.tagList}. Ha kategória szerint böngésztél, ez a profil kapcsolata azokhoz az oldalakhoz; a kategória és a város párosítása az, amire a legtöbb hosszú farkú listánk épül.`,
      (s) => `Tartalmi stílusnál a rekord ezt mondja: ${s.tagList}. Inkább néhány pontos címkét adunk, mint egy hosszú, laza listát, így egy fiók általában kettő-négy címkét visel, ugyanabból a rögzített szótárból, mint az összes többi profil.`,
      (s) => `Itt ${az(s.firstTag)} ${s.firstTag} a vezető kategória, a teljes címkekészlet pedig: ${s.tagList}. A kategóriák kiosztása az ellenőrzés része, tehát azt tükrözik, amit a fiók az utolsó ellenőrzéskor ténylegesen posztolt.`,
      (s) => `A profil tartalmi kategóriái: ${s.tagList}. Ezek általunk adott szerkesztői címkék, és a katalógus mind a hat nyelvi kiadásában ugyanazokat használjuk, így egy kategóriaoldal az egyik nyelven ugyanazokat a modelleket listázza, mint a párja egy másikon.`,
      (s) => `Ha gyorsan képet akarsz a hírfolyamról, a címkék: ${s.tagList}. Ezek döntik el, mely kategória- és kategória-város listákon jelenik meg a profil, és a legtöbb látogató eleve így jut el erre az oldalra.`,
    ],

    links: [
      (s) => `${s.name} jelenleg ezt kínálja: ${s.linkPhrase}. ${s.linkDetail} Az oldalon minden link a modell hivatalos oldalára mutat, új lapon nyílik, és a rekord utolsó ellenőrzésekor mindet átnéztük.`,
      (s) => `A jelenleg elérhető linkek: ${s.linkPhrase}. ${s.linkDetail} Csak olyan linktípust listázunk, amivel a fiók tényleg rendelkezik; ha valami hiányzik innen, az azért van, mert a modell nem kínálja, nem azért, mert kihagytuk.`,
      (s) => `Ami a hozzáférést illeti, ez a fiók ezt adja: ${s.linkPhrase}. ${s.linkDetail} Egyik oldalt sem mi üzemeltetjük, és semmit nem tárolunk itt: minden gomb a hivatalos oldalra ad át, és minden döntés ott születik.`,
      (s) => `A fiókot így éred el: ${s.linkPhrase}. ${s.linkDetail} A linktípusok az egyik leggyakrabban változó mező, ezért minden ellenőrzéskor újranézzük őket, és a fenti gombok az általunk ismert legfrissebb állapotot mutatják.`,
      (s) => `Bejáratok: ${s.linkPhrase}. ${s.linkDetail} A fenti gombok mindegyike közvetlen link a hivatalos oldalra, szponzoráltként jelölve és külön lapon nyílóan, tehát a kattintásból semmi nincs elrejtve sem előled, sem a keresők elől.`,
      (s) => `${s.name} rögzített hozzáférési lehetőségei: ${s.linkPhrase}. ${s.linkDetail} Ha egy link két ellenőrzés között leáll, a láblécben lévő eltávolítási és kapcsolat oldal a leggyorsabb módja, hogy szólj, és a rekordot a következő újraépítéskor javítjuk.`,
      (s) => `Ez a modell ezt teszi elérhetővé: ${s.linkPhrase}. ${s.linkDetail} A linktípusokat egyszerű szavakkal írjuk le a platform saját címkéi helyett, így az ingyenes oldal itt mindig ugyanazt jelenti, mint a katalógus bármelyik másik profilján.`,
      (s) => `A fiók jelenleg ezt kínálja: ${s.linkPhrase}. ${s.linkDetail} Az ingyenes, a próba és a fizetős hozzáférés közti különbséget az ingyenes és a próba hub oldalán fejtjük ki részletesen, ahol minden olyan ellenőrzött modell szerepel, aki az adott típust kínálja.`,
      (s) => `Amit kapsz: ${s.linkPhrase}. ${s.linkDetail} Ezen az oldalon semmi nem kér bejelentkezést vagy fizetést; az mind a hivatalos oldalon történik, ami az egyetlen hely, ahol történnie kell.`,
      (s) => `Erről a profilról elérhető: ${s.linkPhrase}. ${s.linkDetail} A linkek megléte része annak a teljességi pontszámnak, amely eldönti, hogy egy profil mennyire előkelő helyen szerepel, ezért a működő linkekkel rendelkező fiókok általában előrébb vannak a hubokon.`,
      (s) => `A fiókhoz vezető hivatalos utak: ${s.linkPhrase}. ${s.linkDetail} Mindegyiket ${s.verifiedOn} során ellenőriztük; ha találsz olyat, amelyik már nem nyílik meg, a következő ellenőrzés után lekerül az oldalról.`,
      (s) => `A belépéshez ${s.name} ezt biztosítja: ${s.linkPhrase}. ${s.linkDetail} Minden kifelé mutató gomb ugyanazokat az attribútumokat és ugyanazt a figyelmeztetést viseli: elvezet erről az oldalról egy olyan oldalra, amelyet nem mi kezelünk, és ahol a platform saját feltételei érvényesek.`,
    ],

    socials: [
      (s) => `A fő platformon túl ${s.name} itt is jelen van: ${s.socialList}. A közösségi linkeket sima, nofollow linkként listázzuk a modell saját nyilvános fiókjaira, ami gyakran a leggyorsabb módja, hogy még a fő oldalra kattintás előtt lásd a friss aktivitást.`,
      (s) => `Ezt a modellt itt is megtalálod: ${s.socialList}. A közösségi fiókokat azért tüntetjük fel, mert ezekkel a legkönnyebb meggyőződni róla, hogy egy profil valódi és aktív; egy fő oldal, amelyhez egyező, élő közösségi fiókok tartoznak, jó jel.`,
      (s) => `A platformon kívül a fiók ide linkel: ${s.socialList}. Ezek a profilok nyilvánosak és a modellhez tartoznak; úgy listázzuk őket, ahogy vannak, és semmit nem ágyazunk be belőlük erre az oldalra.`,
      (s) => `${s.name} nyilvános fiókokat vezet itt is: ${s.socialList}. Ha anélkül akarsz képet kapni a modell posztolási ritmusáról, hogy bármire előfizetnél, először a közösségi oldalakat érdemes megnézni.`,
      (s) => `Rögzített közösségi fiókok: ${s.socialList}. A közösségi linkek beleszámítanak abba a teljességi pontszámba, amely eldönti, mennyire előkelő helyen szerepel egy profil, ezért azok a fiókok, amelyek naprakészen tartják őket, általában előrébb állnak a hubokon.`,
      (s) => `A fő oldal mellett ez a modell itt is aktív: ${s.socialList}. Minden közösségi link a modell saját nyilvános profilját nyitja meg új lapon; a kattintást nem követjük, és semmi nem áll közted és a célállomás között.`,
      (s) => `Ez a profil ezeket is felsorolja: ${s.socialList}. Második véleménynek hasznosak: ha a közösségi fiókok rendszeresen posztolnak, általában a fő oldal is, és úgy ellenőrizheted, hogy egy fillért sem költesz.`,
      (s) => `A modell további nyilvános otthonai: ${s.socialList}. A rekord ellenőrzésekor megnézzük, hogy ezek még elérhetők-e, és a megszűnteket töröljük, hogy az oldalon lévő lista őszinte maradjon.`,
      (s) => `${s.name} itt is követhető: ${s.socialList}. A közösségi profilokat csak ellenőrzés és kényelem céljából listázzuk; a katalógus nem gyűjti be és nem teszi közzé újra a tartalmukat.`,
      (s) => `A modell nyilvános közösségi fiókjai között ez szerepel: ${s.socialList}. Közvetlenül, átirányítás nélkül linkeljük őket, tehát amit kattintás után a címsorban látsz, az a valódi célállomás.`,
      (s) => `A fő fiók mellett ${s.name} itt is jelen van: ${s.socialList}. A közösségi linkek egyike azoknak a mezőknek, amelyek nálunk elválasztják a teljes profilt a hiányostól, és ennél a fióknál megvannak.`,
      (s) => `A @${s.handle} itt is megtalálható: ${s.socialList}. Ezek a fiókok a modell sajátjai, és azért linkeljük őket ide, hogy még az előfizetés előtt meggyőződhess arról, ki áll az oldal mögött.`,
    ],

    activity: [
      (s) => `A fiók ${s.activityPhrase}, ${s.verifiedOn} során. ${s.listedSince} óta, azaz ${s.tenurePhrase} szerepel nálunk, és a katalógus minden profilját gördülő ütemezés szerint újra átnézzük, ahelyett hogy hagynánk elavulni.`,
      (s) => `Aktivitási állapot: a fiók ${s.activityPhrase}. Ezt az ellenőrzést ${s.verifiedOn} során végeztük; maga a rekord ${s.listedSince} óta létezik, vagyis ${s.tenurePhrase} van a listán.`,
      (s) => `Amikor ${s.verifiedOn} során utoljára ellenőriztük a rekordot, a fiók ${s.activityPhrase}. Az aktivitást jelzésként rögzítjük, nem ígéretként, mert a modellek a saját ütemükben posztolnak, és a platform nem tesz közzé pontos időbélyegeket.`,
      (s) => `${s.verifiedOn} állapota szerint ez a fiók ${s.activityPhrase}. ${s.listedSince} során került az indexbe, tehát a rekord mögött ${s.tenurePhrase} tartó előzmény áll, és minden újraellenőrzés vagy megerősíti, vagy frissíti az adatokat.`,
      (s) => `Ez a modell ${s.activityPhrase}. Ezt ${s.verifiedOn} során erősítettük meg, a bejegyzést pedig ${s.tenurePhrase} gondozzuk; ha egy későbbi ellenőrzés azt találja, hogy a fiók megszűnt, az oldalt levesszük, nem hagyjuk fent.`,
      (s) => `A frissesség számít, ezért itt az aktuális állás: a fiók ${s.activityPhrase}, az utolsó teljes ellenőrzés pedig ${s.verifiedOn} során történt. A profil ${s.listedSince} óta része a katalógusnak.`,
      (s) => `Utolsó ellenőrzés: ${s.verifiedOn}, ekkor a fiók ${s.activityPhrase}. A bejegyzés ${s.tenurePhrase} él; egy többször újraellenőrzött oldal jobb jel, mint egy új, amelyet még nem néztek át.`,
      (s) => `Ami az aktivitást illeti, ${s.verifiedOn} állapota szerint a fiók ${s.activityPhrase}. Minden profilhoz odaírjuk a dátumot, hogy magad ítélhesd meg, mennyire frissek az adatok, ahelyett hogy egy homályos „nemrég frissítve” feliratot kellene elhinned.`,
      (s) => `Ezt a rekordot ${s.listedSince} során vettük fel és ${s.verifiedOn} során erősítettük meg utoljára, amikor a fiók ${s.activityPhrase}. Az oldalon semmi nem régebbi annál az ellenőrzésnél, és az ellenőrzést rendszeres időközönként megismételjük.`,
      (s) => `Állapot az utolsó ellenőrzéskor (${s.verifiedOn}): a fiók ${s.activityPhrase}. ${cap(s.tenurePhrase)} szerepel az indexben, és minden újraellenőrzés vagy megerősíti, vagy javítja az adatokat, tehát amit itt látsz, azt legalább egyszer már átnéztük.`,
      (s) => `A fiók ${s.activityPhrase}, ezt ${s.verifiedOn} során rögzítettük. Egy ${s.listedSince} óta, azaz ${s.tenurePhrase} vezetett bejegyzés jellemzően több ellenőrzési körön ment át, és ez az oldal a legutóbbit tükrözi.`,
      (s) => `A legutóbbi, ${s.verifiedOn} során végzett ellenőrzésünk szerint a fiók ${s.activityPhrase}. Az aktivitás azon kevés mező egyike, amely két ellenőrzés között magától változik, ezért az adott napi állapotként olvasd, ne élő jelzésként.`,
    ],

    closing: [
      (s) => `Ha ${s.name} megfelelőnek tűnik, használd a fenti hivatalos linkeket; egyenesen a modell oldalára visznek. Ha nem, a lejjebb található hasonló modelleket közös város, címkék és nyelv alapján válogatjuk, ezért általában közel járnak.`,
      (s) => `${s.name} követéséhez kattints át a hivatalos oldalra az oldalon található bármelyik gombbal. Minden más itt, az adattáblázattól a hasonló profilokig, azért van, hogy segítsen eldönteni, megéri-e az a kattintás.`,
      (s) => `Ez a @${s.handle} teljes rekordja. Ezen az oldalon semmit nem tárolunk, ezért a következő lépés mindig ugyanaz: nyisd meg a hivatalos oldalt, dönts ott, és gyere vissza a hubokhoz, ha tovább böngésznél.`,
      (s) => `Ez a katalógus azért létezik, hogy gyorsan a megfelelő hivatalos oldalra juttasson. ${s.name} esetében ez a fenti linkeket jelenti; mindenki más esetében az oldalon végig linkelt városi, kategória- és ingyenes-oldal hubokat.`,
      (s) => `Még egy megjegyzés: a modellek bármikor kérhetik egy ilyen oldal eltávolítását, és a láblécben lévő eltávolítás link elmagyarázza, hogyan. Egyébként a fenti hivatalos linkek a közvetlen út ${s.name} eléréséhez.`,
      (s) => `A fenti gombokkal látogasd meg ${s.name} hivatalos oldalát. Az alábbi hasonló modelleket ugyanazok a mezők alapján választottuk, amelyekről az imént olvastál, tehát ha ez a profil majdnem jó, valamelyikük valószínűleg az lesz.`,
      (s) => `Ezen az oldalon minden csak összefoglaló; az igazi egy kattintásra van a hivatalos oldalon. Ha egy hub oldalról érkeztél, a fenti morzsamenü visszavisz ahhoz a listához, ahonnan indultál.`,
      (s) => `${s.name} esetében a tartalom a hivatalos oldalon van, és a fenti gombok kerülő nélkül odavisznek. Ezt a bejegyzést ütemezetten újra ellenőrizzük, és az adatokat javítjuk, ha bármi változott.`,
      (s) => `Ennyit tudunk a @${s.handle} fiókról. A linkek hivatalosak, az adatok ellenőrzöttek, a többi rajtad múlik; ha még bizonytalan vagy, a hasonló modellek alatti profilok a legközelebbi találatok az indexben.`,
      (s) => `Megnéznéd magát a fiókot? A fenti linkek a hivatalosak. Inkább böngésznél tovább? A profilhoz tartozó kategória- és városoldalak a katalógus ugyanezen szegletének minden más ellenőrzött modelljét listázzák.`,
      (s) => `Itt ér véget ${s.name} rekordja. Ezeket az oldalakat szándékosan tartjuk rövidre: épp elég a döntéshez, és egy közvetlen út a hivatalos oldalra, ha döntöttél. Minden mást a láblécben lévő hubok fednek le.`,
      (s) => `Bármit is döntesz ${s.name} kapcsán, a fenti hivatalos linkek az egyetlenek, amelyeket listázunk, és minden újraépítés előtt ellenőrizzük őket. Lentebb hasonló modellek következnek annak, aki egy második lehetőséget keres.`,
    ],
  },
};
