// Three launch articles (prompts/15 §Magazine). Authored in Czech. Bodies are HTML; every article links 4+ hubs.
// Only pages that exist at every inventory size are linked (the four hubs, legal pages, magazine) — city and
// category pages exist only once a city/tag has creators, and gate 18 fails on a link to a page dist does not serve.
import type { Article } from '@directory/core/site/types.ts';

const base = new URL((process.env.SITE_URL ?? 'http://localhost:4321/cs').replace(/\/+$/, '') + '/').pathname;
const h = (slug: string): string => `${base}${slug}/`;
const AUTHOR = 'Redakce';

export const articles: Article[] = [
  {
    slug: 'jak-najit-ceske-onlyfans-modelky',
    title: 'Jak najít české OnlyFans modelky: vyhledávání, které opravdu funguje',
    description: 'Proč české modelky ve vyhledávání přímo na platformě nenajdeš a jak místo toho hledat podle města, kategorie a typu odkazu.',
    excerpt: 'Vyhledávání na platformě funguje podle uživatelského jména a české modelky nic neodděluje od zbytku světa. Tenhle návod ukazuje, jak hledat podle města, kategorie a typu odkazu a na co si dát u výsledků pozor.',
    published: '2026-09-01',
    modified: '2026-09-10',
    author: AUTHOR,
    body: `
<p>Kdo někdy zkusil najít českou modelku přes vyhledávání přímo na OnlyFans, ví, proč tenhle web existuje. Vyhledávání na platformě funguje podle uživatelského jména: když nevíš přesně, jak se účet jmenuje, nenajdeš ho. Neumí filtrovat podle města, jazyka ani stylu a české účty nic neodděluje od milionů zahraničních. Není to chyba, ale obchodní rozhodnutí: platforma je postavená na tom, že si modelky přivedou publikum ze sociálních sítí, ne na tom, že bys procházel katalog. V tomhle článku projdeme, jak hledat místo toho, na co si dát pozor u výsledků a kde jsou pasti.</p>

<h2>Kde Češi hledají a proč to všude drhne</h2>
<p>Většina lidí zkouší tři místa. První je vyhledávání na platformě, o kterém byla řeč výše. Druhé jsou sociální sítě: Instagram, TikTok nebo Reddit, hashtagy a klíčová slova. Funguje to, ale pomalu, polovina výsledků je reklama a čtvrtina vypršelé odkazy. Třetí jsou zahraniční vyhledávače profilů, které uvádějí stovky tisíc účtů, ale filtr „Czech“ u nich obvykle znamená, že někdo kdysi napsal do popisku Prague. Bez kontroly, bez aktualizace, bez českého rozhraní.</p>
<p>Co všem třem chybí, je pořád totéž: místo a jazyk jako spolehlivé údaje, typ odkazu viditelný dopředu a jistota, že účet opravdu existuje a má dospělou majitelku. Katalog dává do pořádku právě tyhle tři věci, a když to nedělá, je to jen další seznam.</p>

<h2>Hledání podle místa</h2>
<p>Většina lidí hledá českou modelku proto, že jim záleží na češtině a na blízkosti. Hledání podle místa je nejrychlejší cesta: městský seznam ukazuje jen modelky, které podle vlastních veřejných údajů žijí právě tam, a všechna města s aspoň jedním ověřeným profilem najdeš vypsaná na <a href="${base}">úvodní stránce</a>. Důležité je, odkud údaj o místě pochází: pokud web hádá nebo odvozuje místo z jazyka, bude polovina seznamu špatně. U nás je město vlastní údaj modelky a při každé kontrole ho procházíme znovu.</p>
<p>Dvě věci stojí za to vědět. Za prvé, ne každá modelka uvádí město; kdo uvede jen zemi, objeví se jen v celostátních seznamech, na stránkách měst ne. Za druhé, seznamy menších měst jsou krátké a je to tak správně: seznam se šesti profily je přesnější než seznam se šedesáti, z nichž polovina tam ve skutečnosti nežije. Když je seznam tvého města prázdný, dalším krokem je nejbližší velké město nebo <a href="${h('onlyfans-zdarma')}">celý seznam účtů zdarma</a>.</p>

<h2>Hledání podle kategorie</h2>
<p>Hledání podle kategorie se hodí, když nerozhoduje místo, ale styl. Kategorie u nás pocházejí z pevného seznamu a přidělujeme je my podle veřejného feedu, ne podle vlastních hashtagů modelky. Je to důležité, protože hashtagy jsou marketingový nástroj: každý si napíše všechno, aby ho našli. Redakční štítek naproti tomu popisuje, co účet skutečně zveřejňuje. Fitness nebo tetovaná tak znamená u každého profilu totéž a seznam kategorií je na úvodní stránce hned pod městy.</p>
<p>Kde se sejde dost profilů, dostane průnik kategorie a města vlastní stránku: třeba blondýnky v Praze. Jsou to nejpřesnější seznamy a právě proto existují jen tehdy, když za nimi stojí aspoň pět ověřených účtů. Prázdné kombinované stránky nevyrábíme, protože matou vyhledávače a tobě nepomůžou.</p>

<h2>Hledání podle typu odkazu</h2>
<p>Třetí hledisko je, kolik chceš utratit, pokud vůbec něco. Existují tři typy odkazů. Stránka zdarma se dá sledovat bez poplatku a ukazuje běžný feed, obvykle se zvlášť placenými příspěvky. Zkušební přístup je časově omezený vstup na celou, jinak placenou stránku. VIP stránka je běžné placené předplatné. V katalogu na každé kartě vidíš, který typ je k dispozici, a existují samostatné seznamy <a href="${h('onlyfans-zdarma')}">účtů zdarma</a> a <a href="${h('zkusebni-verze-zdarma')}">zkušebních verzí</a>. O rozdílech a pastech je zvláštní článek: <a href="${h('magazin/onlyfans-zdarma-jak-to-funguje')}">OnlyFans zdarma: jak to funguje</a>.</p>

<h2>Na co si dát u výsledků pozor</h2>
<p>Nejdřív na datum. Na každé stránce profilu je uvedeno, kdy jsme účet naposledy kontrolovali; datum staré několik měsíců znamená, že odkaz tehdy žil, ale modelka mohla od té doby něco změnit. Potom na aktivitu: údaj „online“ nebo „nedávno aktivní“ popisuje okamžik poslední kontroly, ne živý stav. A potom na sociální sítě: účet, ke kterému patří odpovídající živý Instagram nebo X, je mnohem pravděpodobněji pravý a aktivní než účet, ke kterému nepatří nic.</p>
<p>A to nejdůležitější: každý odkaz vede na vlastní oficiální stránku modelky. Pokud kdekoli uvidíš web, který slibuje placený obsah „zdarma“, je to buď podvod, nebo kradený obsah. Tenhle web nic neukládá a modelkám tím, že jsou tu uvedené, nevzniká žádná újma; naopak, stránka profilu je reklama na jejich vlastní stránku. Pokud přesto některá modelka nechce být uvedená, na jednu žádost ji trvale odstraníme.</p>

<h2>Slovenské modelky v českém katalogu</h2>
<p>Česká verze katalogu záměrně zahrnuje i modelky ze Slovenska. Důvod je praktický: slovenští návštěvníci hledají na českých stránkách úplně stejně jako čeští, oběma jazykům rozumí obě strany a samostatná slovenská verze by rozdělila malý trh na dva ještě menší. Bratislava a Košice jsou proto na seznamu měst vedle Prahy a Brna a modelka, která uvede jako jazyk slovenštinu, se objeví ve stejných seznamech kategorií jako modelka s češtinou. Na stránce profilu vždycky vidíš skutečnou zemi a skutečné jazyky, takže když ti na jednom z nich záleží, nemusíš nic hádat.</p>
<p>Totéž platí obráceně: české modelky, které žijí v zahraničí, uvádějí město i zemi tak, jak je mají na účtu, a katalog je zařadí podle jazyka. Kdo hledá českou modelku v Londýně nebo ve Vídni, najde ji podle jazyka, ne podle města, protože zahraniční města vlastní stránky nemají.</p>
<h2>Jak katalog používat nejlépe</h2>
<p>Začni u města nebo kategorie, podle toho, co je pro tebe důležitější, a výsledky si zúžuj přes odkazy na kombinované stránky. Na kartách sleduj štítek typu odkazu a když ještě nevíš, koho chceš podpořit, drž se účtů zdarma a zkušebních přístupů; ke stránce s VIP předplatným se vrať, až budeš vědět, že modelka za to stojí. Podívej se i na <a href="${h('nejlepsi')}">žebříček nejlepších</a>: není to hodnocení modelek, ale seznam profilů s nejúplnějšími a nejčerstvějšími údaji, tedy těch, u kterých je nejmenší šance, že narazíš na mrtvý odkaz. Nové profily sleduj na stránce <a href="${h('nove')}">nových modelek</a>, kde přibývají v pořadí zařazení.</p>
<p>Pokud chceš vědět, jak se profil do katalogu dostane a co přesně kontrolujeme, je to popsané na stránce <a href="${h('jak-overujeme')}">jak ověřujeme</a>. Postup je stejný pro každou modelku a pro každou jazykovou verzi webu, a to je nakonec jediný důvod, proč se dá katalogu věřit víc než náhodnému hashtagu.</p>
`,
  },
  {
    slug: 'onlyfans-zdarma-jak-to-funguje',
    title: 'OnlyFans zdarma: jak to funguje a na co si dát pozor',
    description: 'Co přesně znamená stránka zdarma, čím se liší od zkušebního přístupu a VIP předplatného, kde se platí a kde ne, a jak nenaletět na „zdarma“, které zdarma není.',
    excerpt: 'Stránka zdarma, zkušební přístup a VIP předplatné jsou tři různé věci a plete si je většina lidí, kteří přijdou z vyhledávače. Tenhle článek je rozebírá jednu po druhé, včetně toho, kde se platí, kde ne a kde je past.',
    published: '2026-09-01',
    modified: '2026-09-10',
    author: AUTHOR,
    body: `
<p>„OnlyFans zdarma“ je jedno z nejčastějších hledání v Česku a zároveň jedno z nejvíc matoucích. Pod stejnými slovy se skrývají tři různé věci: stránka zdarma, zkušební přístup a podvodné weby, které slibují placený obsah bez placení. První dvě jsou legitimní funkce platformy a vyplatí se jim rozumět. Ta třetí je past. Projdeme je jednu po druhé.</p>

<h2>Stránka zdarma</h2>
<p>Stránka zdarma je účet, jehož sledování nic nestojí. Klikneš na sledovat, nezadáváš žádnou platbu a hned vidíš běžný feed: fotky, videa, texty, které modelka zveřejňuje pro všechny sledující. Pro modelku je to výkladní skříň; pro tebe způsob, jak si bez utrácení prohlédnout styl, rytmus příspěvků a to, jestli odpovídá na zprávy.</p>
<p>Co je za tím: modelky se stránkou zdarma vydělávají na zvlášť placeném obsahu. Část příspěvků je zamčená a odemyká se jednotlivě za uvedenou cenu, část soukromých zpráv je placená a existují spropitné. Nic z toho není povinné. Když jen sleduješ, neutrácíš ani korunu. Past je v očekávání: lidé si myslí, že stránka zdarma je totéž co placené předplatné, a jsou zklamaní, že nevidí všechno. Nevidí. Stránka zdarma ukazuje to, co modelka zveřejní zdarma, a zbytek je za jednotlivé platby.</p>
<p>V katalogu jsou všechny české modelky se stránkou zdarma v jednom seznamu: <a href="${h('onlyfans-zdarma')}">OnlyFans účty zdarma</a>. Seznam se sestavuje každý den a stránka, která se stane placenou, z něj při příští aktualizaci vypadne.</p>

<h2>Zkušební přístup</h2>
<p>Zkušební přístup je něco jiného. Modelka s placenou stránkou vytvoří odkaz, přes který se na stanovenou dobu dostaneš na celou stránku bez poplatku: obvykle na 7, 14 nebo 30 dnů. Během zkušební doby vidíš přesně to, co platící odběratel, včetně archivu. Je to nejlepší způsob, jak zjistit, jestli se předplatné vyplatí, protože se rozhoduješ podle skutečného obsahu, ne podle profilové fotky.</p>
<p>Dvě věci si pohlídej. Za prvé, zkušební odkazy bývají omezené: platí jen pro určitý počet lidí nebo do určitého dne, a proto některé nefungují, i když je modelka zveřejnila včera. Za druhé, a to je důležitější, po vypršení se zkušební přístup zpravidla automaticky změní v placené předplatné, pokud ho před koncem nezrušíš. Platforma to říká dopředu, ale snadno se na to zapomene. Poznamenej si den vypršení; když nechceš zůstat, zruš předplatné v nastavení účtu a stránku vidíš až do konce zkušební doby.</p>
<p>Aktivní zkušební odkazy českých modelek jsou v samostatném seznamu <a href="${h('zkusebni-verze-zdarma')}">OnlyFans zkušební verze zdarma</a>. Kontrolujeme ho častěji než cokoli jiného, protože zkušební odkazy mají nejkratší životnost.</p>

<h2>VIP stránka</h2>
<p>VIP stránka je běžné placené předplatné bez bezplatné úrovně. Platíš měsíční částku a vidíš všechno, co modelka zveřejňuje pro odběratele; zvlášť placený obsah může existovat i tady, ale bývá ho méně. Modelky s placenou stránkou často nabízejí i stránku zdarma jako ochutnávku nebo zkušební odkaz, takže se před placením dá skoro vždycky něco prohlédnout. V katalogu na každé kartě vidíš, který z těch tří typů je k dispozici, a na stránce profilu má každý typ vlastní tlačítko.</p>

<h2>„Zdarma“, které zdarma není</h2>
<p>A teď ta past. Ve vyhledávači na „onlyfans zdarma“ vyskočí i weby, které slibují placený obsah konkrétní modelky bez placení: „uniklé fotky“, „mega složka“, „všechno ke stažení“. Funguje to vždycky stejně: buď je za tím podvod (dotazník, „ověření“ platební kartou, malware), nebo je obsah skutečně kradený a ty se díváš na něco, co modelka nikdy nezveřejnila pro všechny. V prvním případě přijdeš o peníze nebo data, ve druhém pomáháš okrádat člověka, kterého jsi chtěl podpořit.</p>
<p>Tenhle katalog nic z toho nedělá. Neukládáme žádný obsah, ani jednu fotku kromě neexplicitního profilového snímku; každý odkaz vede na oficiální stránku modelky. „Zdarma“ tu znamená přesně to, co na platformě: stránka zdarma nebo zkušební přístup, nic víc. Pokud někde uvidíš náš název u jiného obsahu, je to podvrh.</p>

<h2>Kolik to ve skutečnosti stojí</h2>
<p>Ceny si určuje každá modelka sama a platforma je zobrazuje v dolarech. Měsíční předplatné placené stránky se v Česku pohybuje nejčastěji mezi pěti a dvaceti dolary, zvlášť placené příspěvky od několika dolarů výš a spropitné je zcela na tobě. Modelky často nabízejí slevu na první měsíc nebo na delší období; sleva se vztahuje jen na uvedenou dobu a potom se předplatné obnovuje za plnou cenu, což je druhá nejčastější věc, na kterou lidé zapomínají. Před platbou se vždycky podívej na cenu po slevě a na datum obnovení; obojí je na stránce modelky uvedené dopředu.</p>
<p>Na stránce zdarma neutratíš nic, dokud sám neklikneš na odemknutí nebo na spropitné. Platforma nikdy neodečte peníze bez tvého potvrzení, ale odemčený příspěvek se nedá vrátit; proto se u stránek zdarma vyplatí chvíli sledovat, jak často modelka zamčené příspěvky posílá a co v nich podle popisku je, než začneš odemykat. U zkušebního přístupu je jediná částka, o kterou jde, cena předplatného po vypršení, a tu vidíš při aktivaci odkazu.</p>
<h2>Jak vybrat, kde začít</h2>
<p>Když modelku ještě neznáš, začni u stránky zdarma: nic tě to nestojí a za pár dní víš, jestli tě její styl baví. Když ji znáš a váháš nad předplatným, hledej zkušební odkaz; během zkušební doby uvidíš přesně to, za co bys platil. VIP stránku ber jako poslední krok, až víš, že to stojí za to. A ať už zvolíš cokoli, plať vždycky jen na oficiální stránce; nikde jinde se za obsah modelek platit nemá.</p>
<p>Profily s nejúplnějšími a nejčerstvějšími údaji shromažďuje <a href="${h('nejlepsi')}">žebříček nejlepších</a>, nově zařazené modelky stránka <a href="${h('nove')}">nových profilů</a>. Jak přesně účty ověřujeme a proč některé ve vyhledávačích neukazujeme, popisuje stránka <a href="${h('jak-overujeme')}">jak ověřujeme</a>. A pokud tě zajímá, co se stane, když zaplatíš, co vidí banka a co modelka, pokračuj článkem <a href="${h('magazin/onlyfans-platba-anonymita')}">OnlyFans platba a anonymita</a>.</p>
`,
  },
  {
    slug: 'onlyfans-platba-anonymita',
    title: 'OnlyFans platba a anonymita: co vidí banka, co vidí modelka a co nikdo',
    description: 'Jak platba na OnlyFans probíhá, co se objeví na výpisu z účtu, co o tobě vidí modelka, jak zůstat anonymní a kde je hranice mezi anonymitou a podvodem.',
    excerpt: 'Před první platbou chce většina lidí vědět dvě věci: co se objeví na výpisu a co o mně uvidí modelka. Tenhle článek odpovídá na obě, bez mlžení, a přidává pár pravidel, jak zůstat v bezpečí.',
    published: '2026-09-01',
    modified: '2026-09-10',
    author: AUTHOR,
    body: `
<p>Před první platbou na OnlyFans chce většina lidí vědět dvě věci: co se objeví na výpisu z účtu a co o mně uvidí modelka. Odpovědi jsou jednoduché, ale těžko se hledají, protože polovina textů na internetu prodává VPN a druhá polovina straší. Tenhle článek popisuje, jak platba skutečně funguje, co je vidět kde, a jak si nastavit účet tak, aby zůstal soukromý. Nic z toho nevyžaduje žádný placený nástroj.</p>

<h2>Jak platba probíhá</h2>
<p>Platí se platební kartou přímo na platformě. Zadáš číslo karty, datum platnosti a bezpečnostní kód; platforma kartu ověří drobnou zamítnutou transakcí a od té chvíle se z ní strhávají předplatná, odemykání příspěvků a spropitné. Peníze nejdou modelce přímo: platforma si nechá provizi a zbytek vyplácí modelce po zúčtování. Kryptoměny ani převod z účtu platforma běžně nepřijímá; kdo ti nabízí platbu „mimo platformu“, obvykle porušuje její pravidla, nebo tě chce podvést.</p>
<p>Používat se dají i předplacené karty a virtuální karty od bank a fintechových aplikací, pokud podporují online platby v cizí měně. Pro spoustu lidí je to nejjednodušší způsob, jak si oddělit útratu na platformě od hlavního účtu, a zároveň nejlepší ochrana pro případ, že bys zapomněl zrušit zkušební přístup.</p>

<h2>Co vidí banka a co je na výpisu</h2>
<p>Na výpisu se platba objeví pod obchodním názvem provozovatele platformy, ne pod jménem modelky a ne pod názvem OnlyFans jako takovým. Přesné znění se v čase mění a liší se podle banky, ale vždycky jde o neutrální firemní název. Banka vidí příjemce, částku a měnu; nevidí, komu jsi zaplatil ani za co. Kdo sdílí účet s partnerem nebo rodinou, tomu ale stačí vygooglit název firmy, aby zjistil, o co jde, takže „nenápadný“ neznamená „neviditelný“. Tady pomáhá právě oddělená karta.</p>
<p>Platby jsou v cizí měně, obvykle v dolarech, a banka si může účtovat poplatek za konverzi. U předplatného za pár dolarů je to pár korun, ale u karet s vysokým poplatkem za zahraniční platbu se to sčítá. Podívej se do sazebníku své banky, než začneš.</p>

<h2>Co vidí modelka</h2>
<p>Modelka vidí tvé uživatelské jméno, zobrazované jméno a profilovou fotku, pokud sis ji nastavil, a vidí, kolik jsi jí celkem zaplatil. Nevidí tvé skutečné jméno, e-mail, číslo karty ani adresu; ty má jen platforma. Pokud si založíš účet pod neutrálním jménem bez fotky, modelka o tobě neví nic než přezdívku a částku. Většina modelek na to ostatně nehledí; zajímá je, jestli jsi slušný a jestli platíš.</p>
<p>Co modelka může vidět navíc, si prozradíš sám: zprávami, komentáři, propojeným sociálním účtem. Kdo chce zůstat anonymní, nepíše do zpráv jméno, město ani zaměstnání a nepropojuje účet s Instagramem nebo X, kde vystupuje pod pravým jménem.</p>

<h2>Co nevidí nikdo</h2>
<p>Platforma nezveřejňuje seznam tvých předplatných, tvoje odemčené příspěvky ani spropitné. Nikdo, kdo hledá tvoje jméno, se nedozví, že tam máš účet, a modelky nevidí, koho dalšího sleduješ. Účet se dá kdykoli smazat i s historií plateb; smazání trvá zpravidla několik týdnů, během kterých je účet zablokovaný. Platební údaje po smazání platforma nedrží déle, než jí ukládají předpisy proti praní peněz.</p>

<h2>Jak zůstat anonymní: pět pravidel</h2>
<ul>
<li><strong>Oddělený e-mail.</strong> Založ si na registraci schránku, kterou nepoužíváš jinde; neuhodneš z ní jméno ani zaměstnání.</li>
<li><strong>Neutrální uživatelské jméno bez fotky.</strong> Ne přezdívka z jiných sítí, ne rok narození, ne iniciály.</li>
<li><strong>Oddělená nebo virtuální karta.</strong> Odděluje útratu od hlavního účtu a brání nechtěnému prodloužení předplatného.</li>
<li><strong>Bez propojení sociálních sítí.</strong> Propojený Instagram nebo X je nejrychlejší cesta, jak si zrušit anonymitu sám.</li>
<li><strong>Prohlížeč v anonymním režimu nebo zvláštní profil.</strong> Kvůli historii a automatickému doplňování na sdíleném počítači, ne kvůli platformě.</li>
</ul>
<p>VPN k tomu nepotřebuješ. Platforma nezobrazuje polohu ani IP adresu modelkám a banka ji nevidí vůbec; VPN chrání jen před poskytovatelem připojení, což je oprávněný důvod na sdílené síti, ale ne důvod ke koupi něčeho navíc.</p>

<h2>Automatické obnovení a neznámé platby</h2>
<p>Předplatné se na platformě obnovuje automaticky každý měsíc, dokud ho nevypneš, a totéž se stane po vypršení zkušebního přístupu. Vypnutí je jedno kliknutí v nastavení předplatného u dané modelky: po vypnutí stránku vidíš do konce zaplaceného období a potom přístup skončí bez další platby. Kdo si nechce hlídat termíny, vypne automatické obnovení hned po zaplacení; nic tím neztratí a odpadne největší zdroj nepříjemných překvapení na výpisu.</p>
<p>Když na výpisu uvidíš platbu, kterou nepoznáváš, podívej se nejdřív do historie plateb na platformě; každá položka tam má datum, částku a uživatelské jméno modelky, takže se rychle ukáže, jestli jde o zapomenuté obnovení, nebo o něco cizího. Cizí platba znamená, že někdo má tvoje kartu nebo přihlašovací údaje: změň heslo, zapni dvoufázové ověření, kartu zablokuj v bance a platbu reklamuj. Platforma i banka takové reklamace řeší běžně; důležité je jednat rychle a nezaplatit nikomu, kdo tvrdí, že ti s tím „pomůže“ za poplatek.</p>
<h2>Kde končí anonymita a začíná podvod</h2>
<p>Anonymita znamená, že o tobě modelka a okolí nevědí víc, než chceš. Neznamená platit cizí kartou, sdílet zaplacený obsah dál nebo obcházet platformu, aby ses vyhnul provizi; to první je trestné, to druhé okrádá modelku, to třetí porušuje pravidla a připravuje tě o ochranu, kterou ti platforma jako plátci dává. Stejně tak se drž dál od webů, které slibují placený obsah zdarma; o těch je řeč v článku <a href="${h('magazin/onlyfans-zdarma-jak-to-funguje')}">OnlyFans zdarma: jak to funguje</a>.</p>
<p>Pokud si chceš modelku nejdřív prohlédnout bez placení, začni u seznamu <a href="${h('onlyfans-zdarma')}">účtů zdarma</a> nebo <a href="${h('zkusebni-verze-zdarma')}">zkušebních verzí</a>; profily s nejúplnějšími údaji jsou v <a href="${h('nejlepsi')}">žebříčku nejlepších</a> a nově zařazené na stránce <a href="${h('nove')}">nových profilů</a>. Tenhle web sám o tobě nezpracovává nic; nemá cookies, nemá přihlášení a nic neukládá, jak popisuje stránka <a href="${h('ochrana-osobnich-udaju')}">ochrana osobních údajů</a>.</p>
`,
  },
];
