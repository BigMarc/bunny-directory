// Legal and trust pages (prompts/15 §Legal, docs/00 lever 8). Authored Czech, ≥150 words each so they can be indexed.
// Contact details come from env; the domain never appears in source (gate 22). Mirrors locales/hu/legal.ts.
import type { StaticPage } from '@directory/core/site/types.ts';

const base = new URL((process.env.SITE_URL ?? 'http://localhost:4321/cs').replace(/\/+$/, '') + '/').pathname;
const h = (slug: string): string => `${base}${slug}/`;
const email = process.env.CONTACT_EMAIL;
const contact = email ? `na <a href="mailto:${email}">${email}</a>` : 'na e-mail uvedený na kontaktní stránce';
const contactLine = email ? `<p>E-mail: <a href="mailto:${email}">${email}</a></p>` : '<p>E-mailovou adresu zveřejníme na této stránce v den spuštění; do té doby přijímáme žádosti modelek o odstranění přes zdrojový web.</p>';

export const statics: StaticPage[] = [
  {
    slug: 'jak-overujeme',
    title: 'Jak ověřujeme',
    h1: 'Jak ověřujeme',
    footerLabel: 'Jak ověřujeme',
    description: 'Jak se modelka dostane do katalogu, co kontrolujeme ručně, jak často, a podle čeho se rozhoduje, jestli se stránka ukáže ve vyhledávačích.',
    body: `
<p>Tahle stránka popisuje, jak se modelka dostane do katalogu, co kontrolujeme a jak často. Není to reklamní text, ale skutečný postup; pokud bychom se od něj někde odchýlili, je to chyba a můžeš ji nahlásit přes stránku <a href="${h('kontakt')}">kontakt</a>.</p>
<h2>Zdroj a ověření plnoletosti</h2>
<p>Údaje o modelkách pocházejí ze zdrojů, kde se majitelka účtu registrovala sama a kde zdroj zaznamenal, že je jí 18 let nebo více. Záznam, u kterého tento údaj nebo název zdroje chybí, nezobrazujeme vůbec: ani na stránce profilu, ani v žádném seznamu, ani v žebříčku. Není to nastavení, ale pravidlo zabudované do systému, které se nedá vypnout.</p>
<h2>Zakázané štítky</h2>
<p>Určitá slova a spojení jsou zakázaná ve štítcích, jménech, popiscích i v našich vlastních textech. Pokud je záznam obsahuje, záznam zahodíme, neopravujeme ho. Pokud by se objevila v našem textu, web se vůbec nesestaví. Seznam je přísný a raději vynecháme nevinný profil, než abychom ukázali problematický.</p>
<h2>Odkazy</h2>
<p>Každý oficiální odkaz při zařazení ručně otevřeme a potom ho v pravidelných intervalech kontrolujeme znovu. Datum „naposledy ověřeno“ na stránce profilu ukazuje právě tento okamžik. Odkazujeme jen na vlastní oficiální stránky modelky; odkazy jsou označené jako sponzorované a otevírají se v nové záložce.</p>
<h2>Co se ukazuje ve vyhledávačích</h2>
<p>Stránka profilu se dostane před vyhledávače jen tehdy, když je záznam dost úplný: má fotku, jméno a uživatelské jméno, aspoň jeden oficiální odkaz a aspoň tři údaje, které ho odlišují od ostatních profilů. Méně úplné profily jsou ze seznamů dostupné taky, ale ve vyhledávačích chybějí, dokud se údaje nedoplní. Pro stránky měst a kategorií platí totéž: ve vyhledávačích se ukážou jen při dostatečném počtu úplných profilů.</p>
<h2>Žebříček „nejlepší“</h2>
<p><a href="${h('nejlepsi')}">Žebříček</a> je strojový a průhledný: úplnost profilu má váhu 40, aktivita 30, čerstvost ověření 20 a doba v seznamu 10 procent. Je to pořadí podle kvality dat, ne hodnocení modelek.</p>
<h2>Aktualizace a odstranění</h2>
<p>Katalog se každý den sestavuje znovu. Na žádost modelky její profil trvale odstraníme a při dalších aktualizacích ho znovu nezařadíme; postup popisuje stránka <a href="${h('odstraneni')}">odstranění</a>, rytmus aktualizací <a href="${h('zasady-aktualizace')}">zásady aktualizace</a>.</p>
`,
  },
  {
    slug: 'odstraneni',
    title: 'Odstranění profilu',
    h1: 'Odstranění profilu',
    footerLabel: 'Odstranění',
    description: 'Pokud jako modelka nechceš být v katalogu, tady požádáš o trvalé odstranění svého profilu. Žádost vyřídíme při příští aktualizaci.',
    body: `
<p>Pokud jsi modelka a nechceš být v tomto katalogu, tvůj profil na požádání trvale odstraníme. Postup je jednoduchý a nemusíš nic zdůvodňovat.</p>
<h2>Jak požádat</h2>
<p>Napiš nám ${contact} a uveď své uživatelské jméno na platformě. Kvůli identifikaci tě prosíme, abys zprávu poslala z toho sociálního účtu nebo e-mailu, který je uvedený na tvé oficiální stránce, nebo abys na svůj profil dala krátkou dočasnou poznámku; je to proto, aby nikdo jiný nemohl žádat o odstranění tvého profilu. Pokud tvůj záznam pochází z tvého vlastního zdrojového webu, můžeš to nahlásit i tam a změna se při příští aktualizaci přenese.</p>
<h2>Co se stane potom</h2>
<p>Žádost vyřídíme při příštím sestavení webu, zpravidla do jednoho dne. Adresa tvého profilu od té chvíle vrací odpověď „410 Gone“, což je pro vyhledávače jednoznačný signál, že stránka natrvalo zanikla; ze žebříčku i ze všech seznamů zmizí. Nevratný otisk tvého uživatelského jména držíme na seznamu blokací, takže tě další aktualizace znovu nezařadí, ani když tě zdroj dál obsahuje. Seznam blokací se nikdy nemaže.</p>
<h2>Částečná úprava</h2>
<p>Pokud nechceš odstranit celý profil, ale jen jeden údaj je špatně (město, kategorie, vypršelý odkaz), nahlas to tamtéž. Tyhle údaje přebíráme ze zdroje, proto se trvalá oprava dělá u zdroje; na našem webu se projeví při příští aktualizaci.</p>
<h2>Autorskoprávní žádosti</h2>
<p>Tenhle web neukládá o modelkách žádný obsah kromě jedné neexplicitní profilové fotky. Pokud se domníváš, že je fotka použitá neoprávněně, můžeš to nahlásit postupem popsaným na stránce <a href="${h('dmca')}">DMCA</a>; průběh odstranění je stejný.</p>
`,
  },
  {
    slug: 'ochrana-osobnich-udaju',
    title: 'Ochrana osobních údajů',
    h1: 'Ochrana osobních údajů',
    footerLabel: 'Ochrana osobních údajů',
    description: 'Jaké údaje web zpracovává o návštěvnících a o uvedených modelkách, na jakém základě, a jaká práva ke svým údajům máš.',
    body: `
<p>Tenhle text popisuje, jaké údaje zpracováváme o návštěvnících a o modelkách uvedených v katalogu. Je krátký, protože zpracováváme málo údajů.</p>
<h2>Návštěvníci</h2>
<p>Web nepoužívá žádné cookies, žádné sledovací skripty třetích stran, žádné reklamní sítě ani měření od Googlu. Při načtení stránky se do tvého prohlížeče neukládá nic. Server, který web hostuje, si krátkodobě vede provozní záznam (IP adresa, čas, požadovaná adresa, typ prohlížeče) pro zabezpečení a odstraňování chyb; záznam se automaticky maže a nespojujeme ho s žádnou osobou. Pokud v budoucnu nasadíme měření návštěvnosti, bude to vlastní řešení bez cookies, které neukládá IP adresu, a tahle stránka to uvede.</p>
<h2>Modelky uvedené v katalogu</h2>
<p>O modelkách zpracováváme údaje, které samy zveřejnily na své oficiální stránce nebo ve zdroji, kde se registrovaly: jméno v profilu, uživatelské jméno, město a zemi, jazyky, kategorie obsahu, veřejné odkazy a jednu profilovou fotku. Právním základem je oprávněný zájem (čl. 6 odst. 1 písm. f GDPR) na provozu vyhledávacího katalogu, který odkazuje na veřejné stránky; údaje jsou veřejné a modelky je zveřejnily za účelem, aby byly nalezeny. Žádné citlivé údaje ve smyslu čl. 9 GDPR z popisků neodvozujeme ani neukládáme.</p>
<h2>Tvoje práva</h2>
<p>Máš právo na přístup, opravu, výmaz a námitku. Pro modelky je nejrychlejší cesta stránka <a href="${h('odstraneni')}">odstranění</a>: profil na jednu žádost trvale odstraníme a znovu nezařadíme. Ostatní žádosti pošli ${contact}; odpovíme do 30 dnů. Stížnost můžeš podat u dozorového úřadu své země, v Česku u Úřadu pro ochranu osobních údajů.</p>
<h2>Předávání údajů</h2>
<p>Údaje nikomu neprodáváme ani nepředáváme. Hosting zajišťuje poskytovatel infrastruktury, který k datům přistupuje jen v rozsahu nutném k provozu serveru. Kliknutím na odkaz na oficiální stránku modelky opouštíš tento web a platí zásady dané platformy.</p>
<h2>Kontakt</h2>
${contactLine}
`,
  },
  {
    slug: 'podminky',
    title: 'Podmínky používání',
    h1: 'Podmínky používání',
    footerLabel: 'Podmínky',
    description: 'Podmínky používání katalogu: komu je určený, co poskytuje a co ne, odpovědnost za odkazované stránky a pravidla pro uvedené modelky.',
    body: `
<p>Používáním tohoto webu přijímáš níže uvedené podmínky. Jsou krátké, protože web dělá jen jednu věc: uvádí ověřené profily modelek a odkazuje na jejich oficiální stránky.</p>
<h2>Věková hranice</h2>
<p>Web je určený výhradně osobám, kterým je 18 let nebo více. Pokud jsi tuto hranici nedosáhl, web opusť. Modelky uvedené v katalogu prošly ověřením plnoletosti u zdroje; záznam bez tohoto údaje nezobrazujeme.</p>
<h2>Co web poskytuje</h2>
<p>Katalog obsahuje popisné údaje o modelkách a odkazy na jejich oficiální stránky. Žádný obsah neukládáme, nezveřejňujeme ani nezprostředkováváme; každé tlačítko odvádí na web třetí strany, kde platí její podmínky. Cena, obsah a dostupnost stránek modelek jsou mimo naši kontrolu a mohou se změnit bez upozornění.</p>
<h2>Odpovědnost</h2>
<p>Údaje aktualizujeme každý den a odkazy pravidelně kontrolujeme, přesto nemůžeme zaručit, že jsou v každém okamžiku správné. Za obsah odkazovaných stránek, jejich fungování ani za obchodní vztah mezi tebou a modelkou neneseme odpovědnost. Web používáš na vlastní riziko.</p>
<h2>Ochranné známky</h2>
<p>Názvy platforem uvádíme jen popisně, abychom označili, kde se stránka modelky nachází. Nejsme nijak spojeni s OnlyFans, jeho provozovatelem ani s žádnou jinou platformou a nepoužíváme jejich loga ani značky.</p>
<h2>Pravidla pro uvedené modelky</h2>
<p>Uvedení v katalogu je bezplatné a nezakládá žádný smluvní vztah. Každá modelka může kdykoli požádat o odstranění svého profilu přes stránku <a href="${h('odstraneni')}">odstranění</a>; žádosti vyhovíme trvale.</p>
<h2>Změny</h2>
<p>Tyhle podmínky můžeme změnit; platí vždy verze zveřejněná na této stránce. Rozhodné právo je právo státu, kde má provozovatel sídlo, a případné spory řeší jeho soudy.</p>
`,
  },
  {
    slug: 'cookies',
    title: 'Cookies',
    h1: 'Cookies',
    footerLabel: 'Cookies',
    description: 'Tento web nepoužívá žádné cookies ani sledovací technologie. Co to znamená v praxi a proč nepotřebuješ žádnou lištu se souhlasem.',
    body: `
<p>Krátká verze: tenhle web nepoužívá žádné cookies. Ani technické, ani analytické, ani reklamní. Proto nevidíš žádnou lištu se souhlasem; není co odsouhlasit.</p>
<h2>Co v prohlížeči neukládáme</h2>
<p>Při načtení kterékoli stránky se do tvého prohlížeče neukládá žádný soubor cookie, žádná položka v místním úložišti ani žádný jiný identifikátor. Web nemá žádné přihlášení, žádný košík a žádné nastavení, které by bylo potřeba si pamatovat; každá stránka je předem sestavený HTML dokument, který se zobrazí stejně každému.</p>
<h2>Skripty třetích stran</h2>
<p>Web nenačítá žádný skript, písmo, obrázek ani měření z cizí domény. Nepoužíváme Google Analytics, reklamní sítě ani tlačítka sociálních sítí. To je záměrné rozhodnutí: web se díky tomu načítá rychleji a tvoje návštěva nezanechá stopu u nikoho třetího. Pokud v budoucnu přidáme měření návštěvnosti, bude to vlastní řešení bez cookies, které neukládá IP adresu ani jiný identifikátor, a tahle stránka to uvede.</p>
<h2>Odkazy ven</h2>
<p>Když klikneš na odkaz vedoucí na oficiální stránku modelky, opouštíš tento web. Platforma, na kterou přejdeš, má vlastní zásady cookies a vlastní lištu se souhlasem; my na ně nemáme vliv a nic z nich nedostáváme.</p>
<h2>Jak si to ověřit</h2>
<p>V nástrojích pro vývojáře svého prohlížeče otevři záložku s úložištěm nebo cookies pro tuto doménu: bude prázdná. Pokud tomu tak není, je to chyba a budeme rádi, když ji nahlásíš přes stránku <a href="${h('kontakt')}">kontakt</a>. Podrobnosti o tom, jaké údaje zpracováváme, popisuje stránka <a href="${h('ochrana-osobnich-udaju')}">ochrana osobních údajů</a>.</p>
`,
  },
  {
    slug: 'dmca',
    title: 'DMCA a autorská práva',
    h1: 'DMCA a autorská práva',
    footerLabel: 'DMCA',
    description: 'Jak nahlásit neoprávněné použití fotky nebo jiného chráněného materiálu a jak rychle ho odstraníme. Web neukládá žádný obsah modelek.',
    body: `
<p>Tenhle web neukládá o modelkách žádný obsah kromě jedné neexplicitní profilové fotky u každého profilu, převzaté ze zdroje, kde se modelka registrovala. Přesto bereme oznámení o porušení autorských práv vážně a vyřizujeme je rychle.</p>
<h2>Co můžeš nahlásit</h2>
<p>Pokud jsi držitelem práv k fotce nebo jinému materiálu, který se na tomto webu objevuje bez tvého souhlasu, pošli oznámení ${contact}. Uveď: přesnou adresu stránky, kde se materiál nachází; popis chráněného díla a doklad, že k němu máš práva; své jméno a kontakt; prohlášení, že v dobré víře věříš, že použití není povolené; a prohlášení, že údaje v oznámení jsou pravdivé. Tyto náležitosti vycházejí z amerického zákona DMCA a odpovídají i evropské praxi.</p>
<h2>Co uděláme</h2>
<p>Materiál odstraníme při příštím sestavení webu, zpravidla do jednoho dne od přijetí úplného oznámení, a potvrdíme ti to e-mailem. Pokud se odstranění týká profilové fotky, zůstane profil bez fotky a tím pádem zmizí z vyhledávačů, protože neúplné profily ve vyhledávačích neukazujeme. Opakované nebo zjevně neoprávněné žádosti si vyhrazujeme právo odmítnout.</p>
<h2>Uniklý obsah</h2>
<p>Na tomto webu není a nebude žádný uniklý, stažený ani přeposlaný obsah; každý odkaz vede na oficiální stránku modelky. Pokud takový obsah někde najdeš pod naším jménem, jde o podvrh a budeme rádi za upozornění.</p>
<h2>Modelky</h2>
<p>Pokud jsi modelka a chceš odstranit celý svůj profil, nemusíš podávat autorskoprávní oznámení; použij stránku <a href="${h('odstraneni')}">odstranění</a>, kde profil odstraníme trvale na jednu žádost. Podrobnosti o zpracování údajů najdeš na stránce <a href="${h('ochrana-osobnich-udaju')}">ochrana osobních údajů</a>.</p>
`,
  },
  {
    slug: 'kontakt',
    title: 'Kontakt',
    h1: 'Kontakt',
    footerLabel: 'Kontakt',
    description: 'Jak nás kontaktovat: odstranění profilu, oprava údajů, nefunkční odkaz, autorskoprávní oznámení nebo obecný dotaz. Odpovídáme do několika dnů.',
    body: `
<p>Tenhle web provozuje malá redakce, která katalog sestavuje a ověřuje. Nemáme telefonní linku ani chat; e-mail je jediný kanál, ale čteme ho každý pracovní den a na většinu zpráv odpovídáme do tří dnů.</p>
<h2>S čím se ozvat</h2>
<ul>
<li><strong>Jsi modelka a nechceš tu být.</strong> Použij stránku <a href="${h('odstraneni')}">odstranění</a>; postup je popsaný tam a profil odstraníme trvale.</li>
<li><strong>Jsi modelka a je u tebe špatný údaj.</strong> Napiš, co je špatně, a odkud jsi; údaje přebíráme ze zdroje, takže trvalá oprava se dělá tam, na našem webu se projeví při příští aktualizaci.</li>
<li><strong>Našel jsi nefunkční nebo vypršelý odkaz.</strong> Pošli adresu stránky profilu; při příštím sestavení odkaz zkontrolujeme a případně odstraníme.</li>
<li><strong>Autorská práva.</strong> Postup a náležitosti oznámení popisuje stránka <a href="${h('dmca')}">DMCA</a>.</li>
<li><strong>Osobní údaje.</strong> Práva a postup popisuje stránka <a href="${h('ochrana-osobnich-udaju')}">ochrana osobních údajů</a>.</li>
<li><strong>Chceš vědět, jak vybíráme.</strong> Celý postup je na stránce <a href="${h('jak-overujeme')}">jak ověřujeme</a>; doplňující otázky rádi zodpovíme.</li>
</ul>
<h2>E-mail</h2>
${contactLine}
<h2>Na co neodpovídáme</h2>
<p>Nezprostředkováváme kontakt s modelkami, nepředáváme jim zprávy a nevíme nic, co není na jejich oficiální stránce. Nabídky na nákup odkazů, výměnu odkazů nebo umístění reklamy nepřijímáme; web žádnou reklamu nezobrazuje.</p>
`,
  },
  {
    slug: 'zasady-aktualizace',
    title: 'Zásady aktualizace',
    h1: 'Zásady aktualizace',
    footerLabel: 'Zásady aktualizace',
    description: 'Jak často se katalog sestavuje znovu, kdy se kontrolují odkazy, co se stane s vypršelými zkušebními přístupy a jak poznáš stáří údajů na každé stránce.',
    body: `
<p>Katalog není statický seznam, ale stránky sestavené z dat, která se pravidelně obnovují. Tahle stránka popisuje, v jakém rytmu se to děje, aby bylo jasné, jak čerstvé jsou údaje, které vidíš.</p>
<h2>Denní sestavení</h2>
<p>Celý web se sestavuje znovu každý den ze zdrojových dat. Nové profily přibývají, odstraněné mizí, změněné údaje se přepisují a všechny seznamy, počty a žebříčky se přepočítávají. Pokud se pro danou jazykovou verzi nic nezměnilo, stránky se nepřestavují a jejich datum poslední změny zůstává; datum se mění jen tehdy, když se skutečně změnil obsah.</p>
<h2>Kontrola odkazů</h2>
<p>Každý oficiální odkaz otevřeme ručně při zařazení profilu a potom ho kontrolujeme znovu v průběžném rozvrhu. Zkušební přístupy kontrolujeme nejčastěji, protože je modelky často omezují na počet lidí nebo na určitý den; vypršelý odkaz odstraníme při příštím sestavení. Datum „naposledy ověřeno“ na každé stránce profilu ukazuje, kdy proběhla poslední kontrola daného záznamu.</p>
<h2>Aktivita</h2>
<p>Údaj o aktivitě (online, nedávno aktivní) popisuje stav v okamžiku poslední kontroly, ne živý stav. Modelky přidávají příspěvky vlastním tempem a platforma přesná časová razítka nezveřejňuje; proto ho ber jako orientační signál.</p>
<h2>Odstranění a blokace</h2>
<p>Žádosti o odstranění vyřizujeme při příštím sestavení, zpravidla do jednoho dne. Odstraněný profil se nikdy nezařadí znovu, ani když ho zdroj dál obsahuje; postup popisuje stránka <a href="${h('odstraneni')}">odstranění</a>.</p>
<h2>Texty a magazín</h2>
<p>Texty hubů a profilů vznikají z dat a mění se s nimi. Články v <a href="${h('magazin')}">magazínu</a> aktualizujeme, když se změní fungování platformy; u každého článku je uvedeno datum poslední úpravy. Jak přesně vybíráme a kontrolujeme, popisuje stránka <a href="${h('jak-overujeme')}">jak ověřujeme</a>.</p>
`,
  },
];
