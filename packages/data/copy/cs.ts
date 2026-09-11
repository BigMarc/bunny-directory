// Czech copy deck for the uniqueness engine. Authored, not translated (prompts/15-cs.md).
// Tone: informal `ty`, plain and factual. Slots stay in the nominative (or, for months, the genitive
// baked in by monthYear); every other case ending lives in the authored text, never generated.
// The reader is only ever addressed in the present/future tense — Czech past-tense forms carry gender.
// The creator is referred to via the record's own nouns (účet, profil, záznam, modelka) — there is no gender field.

import type { Deck } from './index.ts';

// Genitive months: "od března 2026", "během srpna 2026", "z ledna 2026".
const MONTHS_GENITIVE = ['ledna', 'února', 'března', 'dubna', 'května', 'června', 'července', 'srpna', 'září', 'října', 'listopadu', 'prosince'];
const MONTH_WORDS: Record<number, string> = { 1: 'jeden měsíc', 2: 'dva měsíce', 3: 'tři měsíce', 4: 'čtyři měsíce' };
/** Czech vocalises `z` to `ze` before a word starting with s or z: "ze srpna", "ze září", but "z března". */
const ze = (word: string): string => (/^[szSZ]/.test(word) ? 'ze' : 'z');

const NUMBER_WORDS = ['nula', 'jeden', 'dva', 'tři', 'čtyři', 'pět', 'šest', 'sedm', 'osm', 'devět', 'deset', 'jedenáct', 'dvanáct'];

export const cs: Deck = {
  locale: 'cs',
  // Domestic creators read as "Brno", not "Brno, Česko"; Slovak ones keep the country, which is the useful part for a Czech reader.
  homeCountry: 'CZ',

  tagLabels: {
    blonde: 'Blondýnka', brunette: 'Bruneta', redhead: 'Zrzka', curvy: 'Křivky', petite: 'Drobná', fit: 'Fitness',
    tattooed: 'Tetovaná', alt: 'Alternativní', goth: 'Gotická', milf: 'MILF', latina: 'Latina', asian: 'Asijská', ebony: 'Ebony',
    cosplay: 'Cosplay', gamer: 'Hráčka', 'girl-next-door': 'Holka od vedle', feet: 'Nohy', couples: 'Páry',
    bbw: 'BBW', fetish: 'Fetiš', natural: 'Přirozená', glamour: 'Glamour',
  },

  // Always used after "na": "na OnlyFans", "na Fansly", "na vlastní platformě".
  platformLabels: { onlyfans: 'OnlyFans', fansly: 'Fansly', other: 'vlastní platformě' },

  linkLabels: { free: 'stránka zdarma', trial: 'zkušební přístup', vip: 'VIP stránka' },

  linkDetail: {
    free: 'Sledování stránky zdarma nic nestojí a ukazuje běžný feed, takže dává smysl začít tam, než se k čemukoli placenému zavážeš.',
    trial: 'Zkušební přístup je časově omezený vstup na celou stránku; až vyprší, rozhodneš se, jestli zůstaneš, takže si s malým rizikem prohlédneš, co předplatné ve skutečnosti obsahuje.',
    vip: 'VIP stránka je placené předplatné bez bezplatné úrovně, takže přesně víš, do čeho jdeš, ještě než tam zamíříš.',
    'free+trial': 'Stránka zdarma ukazuje běžný feed bez poplatku a zkušební přístup dává časově omezený vstup na celou stránku, takže se můžeš rozhlédnout, aniž zaplatíš jedinou korunu.',
    'free+vip': 'Stránka zdarma je bezplatná ochutnávka; VIP stránka je placené předplatné s plným obsahem za ním.',
    'trial+vip': 'Zkušební přístup dává časově omezený vstup na celou stránku; VIP odkaz je trvalé placené předplatné pro případ, že zkušební doba vyprší.',
    'free+trial+vip': 'Tohle je kompletní sada: feed zdarma, který můžeš sledovat, časově omezený zkušební přístup na celou stránku a placené VIP předplatné s plným obsahem.',
  },

  socialLabels: {
    instagram: 'Instagram', x: 'X', twitter: 'Twitter', tiktok: 'TikTok', telegram: 'Telegram', reddit: 'Reddit',
    youtube: 'YouTube', snapchat: 'Snapchat', twitch: 'Twitch',
  },

  // Subject is always "účet" / "profil" (masculine inanimate), so the past tense never genders the person.
  activityPhrases: {
    online: 'byl online',
    recent: 'měl čerstvé příspěvky',
    unknown: 'nevykazoval žádnou čerstvou aktivitu',
  },

  list: (items) => (items.length < 2 ? items.join('') : `${items.slice(0, -1).join(', ')} a ${items[items.length - 1]}`),

  monthYear: (iso) => {
    const d = new Date(iso);
    return `${MONTHS_GENITIVE[d.getUTCMonth()]} ${d.getUTCFullYear()}`;
  },

  tenure: (m) => (m === 0 ? 'méně než měsíc' : m <= 4 ? MONTH_WORDS[m]! : m <= 12 ? `${NUMBER_WORDS[m]} měsíců` : `${m} měsíců`),

  blocks: {
    opening: [
      (s) => `${s.name} je na ${s.platform} k nalezení pod jménem @${s.handle}. Na této stránce jsme sepsali to, co jsme dokázali ověřit: odkud je, jakým směrem jde obsah a které odkazy právě fungují, takže se můžeš rozhodnout ještě předtím, než klikneš dál.`,
      (s) => `Tohle je profil, který má ${s.name} na ${s.platform} pod přezdívkou @${s.handle}. Všechno, co najdeš níže, pochází přímo z účtu nebo z naší vlastní kontroly, ne z okopírovaného popisku, a záznam je součástí našeho indexu od ${s.listedSince}.`,
      (s) => `${s.name} používá na ${s.platform} uživatelské jméno @${s.handle}. Ke každé modelce vedeme jednu stránku s fakty, která při rozhodování opravdu pomáhají: místo, jazyky, styl a přesně ty odkazy, které při poslední kontrole během ${s.verifiedOn} fungovaly.`,
      (s) => `${s.name} publikuje na ${s.platform} jako @${s.handle} a tahle stránka je stručný, věcný souhrn účtu. Žádné uniklé materiály ani přeposílané fotky: jen to, co účet sám nabízí, a přímý odkaz na oficiální stránku.`,
      (s) => `Hledáš na ${s.platform} účet @${s.handle}? Jméno na profilu zní ${s.name}. Níže najdeš, co o účtu víme, ručně ověřené a ne zkopírované z jiného katalogu, takže by detaily měly sedět s tím, co uvidíš po prokliknutí.`,
      (s) => `Účet, který ${s.name} vede na ${s.platform} jako @${s.handle}, je v našem katalogu od ${s.listedSince}. Zařadili jsme ho proto, že prošel ověřením plnoletosti a bylo o něm dost skutečných informací na to, aby se dal popsat: souhrn na této stránce vzniká právě z těchto faktů.`,
      (s) => `${s.name} vystupuje na ${s.platform} pod jménem @${s.handle}. Místo abychom opakovali vlastní popisek účtu, držíme se na této stránce ověřitelných bodů, jako je místo, styl obsahu a typy odkazů, a se vším ostatním tě posíláme na oficiální stránku.`,
      (s) => `Tady je katalogový záznam, který patří k účtu @${s.handle} na ${s.platform}; jméno na profilu zní ${s.name}. Naposledy jsme během ${s.verifiedOn} potvrdili, že účet žije, a při té příležitosti jsme prošli i všechny odkazy na této stránce.`,
      (s) => `${s.name} je ověřená modelka na ${s.platform}, u nás vedená jako @${s.handle}. Ber tuhle stránku jako kartotéční lístek: to podstatné na jeden pohled, oficiální odkazy pohromadě a pár podobných profilů pro případ, že tohle není přesně ten, který hledáš.`,
      (s) => `Na ${s.platform} posílá ${s.name} příspěvky jako @${s.handle}. Tenhle záznam jsme založili během ${s.listedSince} a v pravidelných intervalech ho znovu procházíme; to, co tu čteš, odpovídá stavu účtu zachycenému během ${s.verifiedOn}.`,
      (s) => `Jsi na profilové stránce účtu @${s.handle}, který ${s.name} vede na ${s.platform}. Žádný obsah tu nehostujeme: tahle stránka účet popíše, nasměruje tě na oficiální stránku a tím to končí. Kdo hledá víc než přehled, najde ho jedním kliknutím na samotném účtu, ne tady.`,
      (s) => `${s.name} (@${s.handle}) je jednou z modelek v našem indexu, vedenou na ${s.platform}. Odstavce níže vznikají z údajů, které o účtu evidujeme, takže se mění, když se změní účet, a zůstávají stejné, dokud se nepohne ani on.`,
    ],

    location: [
      (s) => `Evidované místo účtu: ${s.place}. Lokalita je jedna z prvních věcí, podle kterých lidé hledají, proto je součástí záznamu; pokud hledáš modelky ve svém okolí, stránky měst a kategorií, na které odtud vedou odkazy, třídí celý náš seznam podle oblasti.`,
      (s) => `${s.name} podle údajů, které jsme u účtu ověřili, pochází odsud: ${s.place}. Tím spadá do stejného regionálního seznamu jako všichni ostatní z téhle oblasti; projít ho můžeš přes odkazy na huby níže na stránce.`,
      (s) => `Domovem účtu je ${s.place}. Místo uvádíme proto, že při hledání v okolí opravdu pomáhá, a z žádného jiného důvodu: stránka odkazuje na oficiální účet a žádnou soukromou adresu neprozrazuje. Modelka může místo kdykoli změnit nebo úplně vynechat a my to při další kontrole převezmeme.`,
      (s) => `Pokud hledáš modelku ze svého okolí, ${s.name} má jako bydliště uvedeno: ${s.place}. Na regionální stránce téhle oblasti najdeš všechny tam ověřené účty seřazené podle aktivity, takže když se tenhle profil blíží tomu, co hledáš, ale není to přesně ono, pokračuj tam.`,
      (s) => `${s.place}: odsud tahle modelka posílá příspěvky. Místo pochází z vlastních veřejných údajů účtu a aktualizuje se jen při opětovné kontrole záznamu, takže čerstvé stěhování se tu do příští kontroly ještě nemusí projevit.`,
      (s) => `Jde o účet spojený s touhle oblastí: ${s.place}. Modelky v katalogu seskupujeme podle města a země a ${s.name} figuruje na seznamu téhle oblasti vedle všech ostatních profilů, které jsme odtud ověřili. Kolik jich přesně je, uvidíš na stránce toho místa; číslo se mění při každém sestavení.`,
      (s) => `Místo působení: ${s.place}. Filtrování podle místa je hlavní důvod, proč většina lidí sahá po katalogu místo vestavěného vyhledávání platformy, a přesně proto má každý ověřený profil uvedené město nebo zemi, pokud je dokážeme potvrdit.`,
      (s) => `Co se místa týče, u účtu vedeme tohle: ${s.place}. Regionální seznamy na webu vznikají ze stejných záznamů, takže když sem vedla cesta ze stránky města, je tenhle profil na ní kvůli tomuto poli, ne odhadem.`,
      (s) => `Modelka za účtem @${s.handle} působí tady: ${s.place}. Když účet uvádí město, zapíšeme ho tak, jak je; když jen zemi, zapíšeme zemi a zbytek necháme prázdný, místo abychom si něco domýšleli. Neúplný údaj je pořád lepší než vymyšlený, protože podle něj nikdo nehledá naslepo.`,
      (s) => `Zaznamenané místo: ${s.place}. Právě tenhle údaj váže profil k místní stránce oblasti, kde najdeš podobné účty ze stejného kraje a taky kombinace kategorie a města, ke kterým patří dost modelek na samostatnou stránku.`,
      (s) => `Profil, který ${s.name} vede, najdeš v oddílu katalogu pro tuto oblast: ${s.place}. Ten seznam se obnovuje stejným tempem jako tahle stránka, takže počet místních modelek, který tam vidíš, odpovídá aktuálnímu indexu, ne staré momentce.`,
      (s) => `${s.name} uvádí jako svůj domov: ${s.place}. Hledání podle místa tvoří velkou část toho, jak lidé modelky nacházejí, proto pole s místem kontrolujeme stejně pečlivě jako odkazy: pokud je tu uvedeno, při kontrole odpovídalo účtu.`,
    ],

    languages: [
      (s) => `Jazyk účtu: ${s.languageList}. Je to důležitější, než to zní: popisky, zprávy i obsah na přání vznikají v jazyce, který modelka opravdu používá, takže shoda v jazyce tě ušetří stránky, kterou ve skutečnosti nemůžeš sledovat.`,
      (s) => `Obsah i psaní zpráv u téhle modelky probíhá v tomto jazyce: ${s.languageList}. Jazyky evidujeme, protože se na ně předplatitelé neustále ptají a protože vestavěné vyhledávání platformy podle nich filtrovat vůbec neumí.`,
      (s) => `${s.name} posílá příspěvky a odpovídá v tomto jazyce: ${s.languageList}. Pokud chceš modelku, které můžeš psát ve svém jazyce, jazykový filtr na stránkách seznamů používá přesně tohle pole, takže co vidíš tady, vidí i filtr.`,
      (s) => `Jazyky přiřazené k profilu: ${s.languageList}. Údaj pochází z vlastních dat účtu a z toho, co je vidět na veřejné stránce, a patří mezi pole, která musí být vyplněná, aby se záznam počítal jako kompletní.`,
      (s) => `S tímhle počítej u příspěvků i v soukromých zprávách: ${s.languageList}. Jazyk je praktický filtr, ne ozdoba, proto má místo v datové tabulce stránky, a ne hluboko v popisku.`,
      (s) => `Tahle modelka pracuje v tomto jazyce: ${s.languageList}. V celém katalogu patří jazyk mezi tři čtyři údaje, které nejvíc rozhodují o tom, jestli se předplatné nakonec vyplatí, proto ho vedeme viditelně a přesně.`,
      (s) => `Zprávy a popisky od @${s.handle} přicházejí v tomto jazyce: ${s.languageList}. Pokud to není to, co potřebuješ, podobné modelky na konci stránky vybíráme zčásti podle společného jazyka, takže některá z nich může sedět lépe.`,
      (s) => `Jazyky modelky: ${s.languageList}. Neodvozujeme je z místa, ale evidujeme zvlášť, takže u modelky, která žije v jedné zemi, ale posílá příspěvky v jiném jazyce, se zobrazí ten jazyk, který skutečně používá.`,
      (s) => `Na téhle stránce počítej s tímto: ${s.languageList}. U modelek s více jazyky bývá první uvedený hlavním jazykem příspěvků, ostatní se používají v odpovědích a u požadavků na obsah na míru.`,
      (s) => `${s.name} podle naší evidence posílá příspěvky v tomto jazyce: ${s.languageList}. Kde to jde, potvrzujeme to i podle veřejného feedu, nejen podle pole v profilu, protože jazyk je údaj, o který se lidé opírají při rozhodování, koho sledovat.`,
      (s) => `Jazyk se vyplatí zkontrolovat před předplatným a tady stojí: ${s.languageList}. V záznamu ho ukládáme jako prostý fakt, stejně jako město a styl obsahu, aby podle něj stránky seznamů uměly řadit a filtrovat.`,
      (s) => `Komunikace na účtu probíhá v tomto jazyce: ${s.languageList}. Malé pole, ale s velkým vlivem na to, jestli předplatné působí osobně, a je to jeden z důvodů, proč modelky uvádíme jednotlivě, a ne v prostém seznamu jmen.`,
    ],

    style: [
      (s) => `Stylové štítky účtu: ${s.tagList}. Štítky pocházejí z pevného seznamu, který spravujeme my, takže stejné slovo znamená na každém profilu totéž a každý štítek vede na stránku kategorie s dalšími podobnými modelkami. Kolik jich tam čeká, ukazuje číslo u každého štítku na této stránce.`,
      (s) => `Obsah míří tímto směrem: ${s.tagList}. Tyhle kategorie jsme přiřadili my po prohlédnutí veřejného feedu, nejde o vlastní hashtagy modelky, takže stránky kategorií zůstávají od profilu k profilu jednotné. Když účet změní zaměření, štítky upravíme při další kontrole, ne dřív.`,
      (s) => `${s.name} je zařazena pod tyto štítky: ${s.tagList}. Každý štítek na webu je skutečná kategorie s vlastním seznamem, takže pokud tě zaujal štítek ${s.firstTag}, je stránka téhle kategorie nejrychlejší cesta k podobným účtům.`,
      (s) => `Kategorie profilu: ${s.tagList}. Štítky záměrně omezujeme na krátkou, vybranou sadu; katalog se stovkami mlhavých štítků není o nic lepší než vestavěné vyhledávání platformy, a přesně tomu se chceš vyhnout. Krátký seznam štítků taky znamená, že každá kategorie má dost profilů na to, aby stála za proklik.`,
      (s) => `Co se stylu týče, počítej s tímhle: ${s.tagList}. Štítky popisují celkové zaměření účtu, ne jeden příspěvek, takže je ber jako vodítko k tomu, jak vypadá většina feedu, ne jako slib pro každý jednotlivý příspěvek.`,
      (s) => `Obsah téhle modelky se dá nejlépe popsat takto: ${s.tagList}. Štítky přidělujeme my a při opětovné kontrole záznamu je procházíme znovu; tehdy přibývají i nové kategorie, pokud účet změnil směr. Staré štítky přitom mažeme, aby seznam kategorií nezůstal viset na tom, co bylo před rokem.`,
      (s) => `Se štítky ${s.tagList} sedí tenhle účet v konkrétním koutě katalogu. Na stránce každého štítku je vidět, kolik dalších ověřených modelek nese stejný štítek a kolik z nich žije ve stejném městě. Kombinace štítku a města má vlastní stránku všude, kde je na ni dost profilů.`,
      (s) => `Podle veřejného feedu patří ${s.name} do těchto kategorií: ${s.tagList}. Pokud procházíš katalog podle kategorií, tenhle profil je jeho spojkou k těm stránkám; kombinace kategorie a města je to, na čem stojí většina našich dlouhých seznamů.`,
      (s) => `U stylu obsahu záznam říká tohle: ${s.tagList}. Raději dáváme pár přesných štítků než dlouhý volný seznam, takže účet obvykle nese dva až čtyři štítky ze stejného pevného slovníku jako všechny ostatní profily.`,
      (s) => `Celá sada štítků zní: ${s.tagList}, přičemž jako první uvádíme ten, který feed vystihuje nejlíp. Přidělování kategorií je součástí kontroly, takže odrážejí to, co účet při poslední kontrole skutečně zveřejňoval. Nejde o žánr, který si modelka zvolila v popisku, ale o to, co je vidět ve feedu.`,
      (s) => `Obsahové kategorie profilu: ${s.tagList}. Jde o redakční štítky, které přidělujeme my, a ve všech šesti jazykových verzích katalogu používáme stejné, takže stránka kategorie v jednom jazyce vypisuje tytéž modelky jako její protějšek v jiném.`,
      (s) => `Pokud chceš rychlou představu o feedu, štítky zní: ${s.tagList}. Rozhodují o tom, na kterých seznamech kategorií a kombinací kategorie a města se profil objeví, a většina návštěvníků se na tuhle stránku dostane právě odtud.`,
    ],

    links: [
      (s) => `${s.name} aktuálně nabízí: ${s.linkPhrase}. ${s.linkDetail} Každý odkaz na stránce vede na oficiální stránku modelky, otevírá se v nové záložce a při poslední kontrole záznamu jsme všechny prošli.`,
      (s) => `Odkazy, které jsou teď k dispozici: ${s.linkPhrase}. ${s.linkDetail} Uvádíme jen typy odkazů, které účet skutečně má; pokud tu něco chybí, je to proto, že to modelka nenabízí, ne proto, že jsme to vynechali.`,
      (s) => `Pokud jde o přístup, tenhle účet dává tohle: ${s.linkPhrase}. ${s.linkDetail} Žádnou z těch stránek neprovozujeme my a nic tu neukládáme: každé tlačítko předá na oficiální stránku a každé rozhodnutí padne tam.`,
      (s) => `K účtu se dostaneš takto: ${s.linkPhrase}. ${s.linkDetail} Typy odkazů patří mezi pole, která se mění nejčastěji, proto je při každé kontrole procházíme znovu a tlačítka nahoře ukazují nejnovější stav, který známe.`,
      (s) => `Vstupy: ${s.linkPhrase}. ${s.linkDetail} Každé z tlačítek nahoře je přímý odkaz na oficiální stránku, označený jako sponzorovaný a otevíraný v samostatné záložce, takže na tom prokliku není nic skryté ani před tebou, ani před vyhledávači.`,
      (s) => `Zaznamenané možnosti přístupu, které ${s.name} nabízí: ${s.linkPhrase}. ${s.linkDetail} Pokud některý odkaz mezi dvěma kontrolami přestane fungovat, stránka pro odstranění a kontakt v patičce je nejrychlejší způsob, jak nám dát vědět; záznam opravíme při příštím sestavení webu.`,
      (s) => `Tahle modelka zpřístupňuje: ${s.linkPhrase}. ${s.linkDetail} Typy odkazů popisujeme běžnými slovy místo vlastních názvů platformy, takže stránka zdarma tu znamená vždycky totéž jako na kterémkoli jiném profilu v katalogu.`,
      (s) => `Účet momentálně nabízí: ${s.linkPhrase}. ${s.linkDetail} Rozdíl mezi přístupem zdarma, zkušebním a placeným rozebíráme podrobně na hubu stránek zdarma a hubu zkušebních přístupů, kde jsou vypsané všechny ověřené modelky nabízející daný typ.`,
      (s) => `Co dostaneš: ${s.linkPhrase}. ${s.linkDetail} Nic na této stránce nevyžaduje přihlášení ani platbu; to všechno se odehrává na oficiální stránce, což je jediné místo, kde se to má odehrávat.`,
      (s) => `Z tohoto profilu je dostupné: ${s.linkPhrase}. ${s.linkDetail} Přítomnost odkazů je součástí skóre úplnosti, které rozhoduje o tom, jak vysoko se profil zobrazuje, takže účty s funkčními odkazy bývají na hubech výš.`,
      (s) => `Oficiální cesty k účtu: ${s.linkPhrase}. ${s.linkDetail} Všechny jsme kontrolovali během ${s.verifiedOn}; pokud narazíš na takový, který se už neotevře, po příští kontrole ze stránky zmizí.`,
      (s) => `Pro vstup ${s.name} poskytuje: ${s.linkPhrase}. ${s.linkDetail} Každé odchozí tlačítko nese stejné atributy a stejné upozornění: odvede tě z této stránky na web, který nespravujeme a kde platí vlastní podmínky platformy.`,
    ],

    socials: [
      (s) => `Mimo hlavní platformu je ${s.name} k zastižení i tady: ${s.socialList}. Odkazy na sociální sítě uvádíme jako prosté nofollow odkazy na vlastní veřejné účty modelky, což je často nejrychlejší způsob, jak vidět čerstvou aktivitu ještě před prokliknutím na hlavní stránku.`,
      (s) => `Tuhle modelku najdeš i tady: ${s.socialList}. Sociální účty uvádíme, protože se podle nich nejsnáz ověří, že je profil skutečný a aktivní; hlavní stránka, ke které patří odpovídající živé sociální účty, je dobré znamení.`,
      (s) => `Mimo platformu účet odkazuje sem: ${s.socialList}. Tyhle profily jsou veřejné a patří modelce; uvádíme je tak, jak jsou, a nic z nich na tuhle stránku nevkládáme.`,
      (s) => `${s.name} vede veřejné účty i tady: ${s.socialList}. Pokud chceš získat představu o rytmu příspěvků bez jakéhokoli předplatného, jsou sociální sítě první místo, kam se podívat.`,
      (s) => `Zaznamenané sociální účty: ${s.socialList}. Odkazy na sociální sítě se započítávají do skóre úplnosti, které rozhoduje o pořadí profilu, takže účty, které je udržují aktuální, bývají na hubech obvykle výš.`,
      (s) => `Vedle hlavní stránky je tahle modelka aktivní i tady: ${s.socialList}. Každý sociální odkaz otevře vlastní veřejný profil modelky v nové záložce; proklik nesledujeme a mezi tebou a cílem nestojí nic.`,
      (s) => `Tenhle profil uvádí také: ${s.socialList}. Hodí se jako druhý názor: pokud sociální účty pravidelně přidávají příspěvky, hlavní stránka obvykle taky, a ověřit si to můžeš, aniž utratíš jedinou korunu.`,
      (s) => `Další veřejné domovy modelky: ${s.socialList}. Při kontrole záznamu ověřujeme, jestli jsou pořád dostupné, a zaniklé mažeme, aby seznam na stránce zůstal poctivý.`,
      (s) => `${s.name} se dá sledovat i tady: ${s.socialList}. Sociální profily uvádíme jen pro ověření a pohodlí; katalog jejich obsah nesbírá ani znovu nezveřejňuje.`,
      (s) => `Mezi veřejnými sociálními účty modelky je tohle: ${s.socialList}. Odkazujeme na ně přímo, bez přesměrování, takže to, co po kliknutí vidíš v adresním řádku, je skutečný cíl.`,
      (s) => `Vedle hlavního účtu je ${s.name} přítomna i tady: ${s.socialList}. Sociální odkazy patří mezi pole, která u nás oddělují kompletní profil od neúplného, a tenhle účet je má.`,
      (s) => `@${s.handle} je k nalezení i tady: ${s.socialList}. Tyhle účty patří modelce a odkazujeme na ně proto, aby se ještě před předplatným dalo ověřit, kdo za stránkou stojí.`,
    ],

    activity: [
      (s) => `Účet ${s.activityPhrase}, a to během ${s.verifiedOn}. Od ${s.listedSince}, tedy ${s.tenurePhrase}, je u nás vedený a každý profil v katalogu procházíme znovu v průběžném rozvrhu, místo abychom ho nechali zastarat.`,
      (s) => `Stav aktivity: účet ${s.activityPhrase}. Tuhle kontrolu jsme provedli během ${s.verifiedOn}; samotný záznam existuje od ${s.listedSince}, tedy ${s.tenurePhrase}. Do té doby jsme profil viděli několikrát a pokaždé jsme prošli i odkazy, které z něj vedou ven.`,
      (s) => `Když jsme záznam během ${s.verifiedOn} naposledy kontrolovali, účet ${s.activityPhrase}. Aktivitu zapisujeme jako signál, ne jako slib, protože modelky přidávají příspěvky vlastním tempem a platforma přesná časová razítka nezveřejňuje. Ber tedy tenhle řádek jako vodítko, ne jako záruku, že je někdo online právě teď.`,
      (s) => `Podle stavu ${ze(s.verifiedOn)} ${s.verifiedOn} tenhle účet ${s.activityPhrase}. Do indexu se dostal během ${s.listedSince}, takže za záznamem stojí historie dlouhá ${s.tenurePhrase} a každá další kontrola údaje buď potvrdí, nebo obnoví.`,
      (s) => `Tenhle profil ${s.activityPhrase}. Potvrdili jsme to během ${s.verifiedOn} a o záznam se staráme už ${s.tenurePhrase}; pokud pozdější kontrola zjistí, že účet zanikl, stránku stáhneme, nenecháme ji viset. Totéž platí, když modelka požádá o odstranění: profil zmizí a už se nevrátí.`,
      (s) => `Na čerstvosti záleží, takže aktuální stav: účet ${s.activityPhrase} a poslední úplná kontrola proběhla během ${s.verifiedOn}. Profil je součástí katalogu od ${s.listedSince}. Mezi dvěma koly kontroly se údaje samy nemění, takže tenhle řádek platí k uvedenému datu a další kolo ho buď potvrdí, nebo přepíše.`,
      (s) => `Poslední kontrola: během ${s.verifiedOn}, kdy účet ${s.activityPhrase}. Záznam žije ${s.tenurePhrase}; stránka, která prošla několika kontrolami, je lepší signál než nová, kterou ještě nikdo neprošel. Datum u řádku s ověřením proto sleduj stejně pozorně jako samotné odkazy.`,
      (s) => `Co se aktivity týče, podle stavu ${ze(s.verifiedOn)} ${s.verifiedOn} účet ${s.activityPhrase}. Ke každému profilu připisujeme datum, aby se dalo posoudit, jak čerstvé údaje jsou, místo aby bylo nutné věřit mlhavému „nedávno aktualizováno“.`,
      (s) => `Tenhle záznam jsme založili během ${s.listedSince} a naposledy potvrdili během ${s.verifiedOn}, kdy účet ${s.activityPhrase}. Nic na stránce není starší než ta kontrola a kontrolu v pravidelných intervalech opakujeme.`,
      (s) => `Stav při poslední kontrole (${s.verifiedOn}): účet ${s.activityPhrase}. V indexu je ${s.tenurePhrase}; čím déle záznam existuje, tím víckrát už jeho údaje prošly potvrzením. Nový profil to nediskvalifikuje, jen o něm zatím víme míň než o zavedeném.`,
      (s) => `Účet ${s.activityPhrase}, což jsme zapsali během ${s.verifiedOn}. Záznam vedený od ${s.listedSince}, tedy ${s.tenurePhrase}, projde kontrolou při každém novém sestavení webu a tahle stránka odráží to poslední. Kdyby se účet mezitím ztratil, poznáš to podle data u řádku s ověřením.`,
      (s) => `Podle naší poslední kontroly ${ze(s.verifiedOn)} ${s.verifiedOn} účet ${s.activityPhrase}. Aktivita je jedno z mála polí, která se mezi dvěma kontrolami mění sama od sebe, proto ji čti jako stav k danému dni, ne jako živý ukazatel.`,
    ],

    closing: [
      (s) => `Pokud ${s.name} vypadá jako to pravé, použij oficiální odkazy nahoře; vedou rovnou na stránku modelky. Pokud ne, podobné modelky níže vybíráme podle společného města, štítků a jazyka, takže obvykle nebývají daleko. Ani jedna z nich není placené doporučení: pořadí určují jen ta společná pole.`,
      (s) => `Na oficiální stránku, kterou ${s.name} vede, se dostaneš kterýmkoli tlačítkem na této stránce. Všechno ostatní tady, od datové tabulky po podobné profily, je tu proto, aby se dalo rozhodnout, jestli ten proklik stojí za to.`,
      (s) => `To je kompletní záznam k účtu @${s.handle}. Nic na této stránce neukládáme, takže další krok je vždycky stejný: otevři oficiální stránku, rozhodni se tam a vrať se k hubům, pokud chceš procházet dál.`,
      (s) => `Tenhle katalog existuje proto, aby tě rychle dostal na správnou oficiální stránku. U profilu @${s.handle} to znamená odkazy nahoře; u všech ostatních huby měst, kategorií a stránek zdarma, na které se odkazuje po celém webu.`,
      (s) => `Ještě jedna poznámka: modelky mohou kdykoli požádat o odstranění takové stránky a odkaz na odstranění v patičce vysvětluje, jak na to. Jinak jsou oficiální odkazy nahoře přímou cestou k účtu, který ${s.name} vede.`,
      (s) => `Tlačítky nahoře se dostaneš na oficiální stránku, kterou vede ${s.name}. Podobné modelky níže jsme vybrali podle stejných polí, která popisují odstavce výše, takže pokud je tenhle profil skoro ono, některá z nich pravděpodobně bude.`,
      (s) => `Všechno na této stránce o účtu @${s.handle} je jen souhrn; to skutečné je jedno kliknutí daleko, na oficiální stránce. Pokud sem vedla cesta ze stránky některého hubu, drobečková navigace nahoře vrátí zpět na seznam, odkud se začínalo.`,
      (s) => `Obsah, který ${s.name} zveřejňuje, je na oficiální stránce a tlačítka nahoře tam vedou bez oklik. Tenhle záznam znovu kontrolujeme podle rozvrhu a údaje opravujeme, jakmile se cokoli změní. Když si všimneš něčeho, co nesedí, dá se to nahlásit přes kontakt v patičce.`,
      (s) => `Tolik k účtu @${s.handle}. Odkazy jsou oficiální, údaje ověřené, zbytek je na tobě; pokud pořád váháš, profily pod nadpisem s podobnými modelkami jsou nejbližší shody v indexu. A pokud ani ty nesedí, zkus vedlejší město nebo příbuznou kategorii, obojí je odsud prolinkované.`,
      (s) => `Chceš se podívat rovnou na účet @${s.handle}? Odkazy nahoře jsou ty oficiální. Chceš radši procházet dál? Stránky kategorií a města, ke kterým profil patří, vypisují všechny ostatní ověřené modelky ze stejného koutu katalogu.`,
      (s) => `Tady končí záznam o účtu @${s.handle}. Tyhle stránky držíme záměrně krátké: tak akorát na rozhodnutí a přímá cesta na oficiální stránku, jakmile je rozhodnuto. Všechno ostatní pokrývají huby v patičce. Delší text by tu byl jen výplň a to je přesně to, čemu se katalog vyhýbá.`,
      (s) => `Ať se ohledně profilu, který ${s.name} vede, rozhodneš jakkoli, oficiální odkazy nahoře jsou jediné, které uvádíme, a před každým sestavením webu je kontrolujeme. Níže následují podobné modelky pro případ, že hledáš druhou možnost.`,
    ],
  },
};
