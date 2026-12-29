// German copy deck for the uniqueness engine. Authored, not translated (prompts/11-de.md).
// Tone: `du`, direct, plain German, no marketing gush. No pronouns for the creator — the record has no
// gender field, so the subject is always `${s.name}`, "das Model", "der Account" or "das Profil".
// Activity phrases are verb-first predicates ("war … online"); every variant puts a subject right before them.

import type { Deck } from './index.ts';

// Dative plural, always used after "seit": "seit fünf Monaten".
const NUMBER_WORDS = ['null', 'einem', 'zwei', 'drei', 'vier', 'fünf', 'sechs', 'sieben', 'acht', 'neun', 'zehn', 'elf', 'zwölf'];
const cap = (s: string): string => s.charAt(0).toUpperCase() + s.slice(1);

export const de: Deck = {
  locale: 'de',
  // DACH: a German city stands alone ("aus Berlin"), Austrian and Swiss ones keep the country ("aus Wien, Österreich").
  homeCountry: 'DE',

  tagLabels: {
    blonde: 'Blond', brunette: 'Brünett', redhead: 'Rothaarig', curvy: 'Kurvig', petite: 'Petite', fit: 'Fitness',
    tattooed: 'Tattoos', alt: 'Alt', goth: 'Goth', milf: 'MILF', latina: 'Latina', asian: 'Asiatisch', ebony: 'Ebony',
    cosplay: 'Cosplay', gamer: 'Gamer', 'girl-next-door': 'Girl next door', feet: 'Füße', couples: 'Paare',
    bbw: 'BBW', fetish: 'Fetisch', natural: 'Natürlich', glamour: 'Glamour',
  },

  platformLabels: { onlyfans: 'OnlyFans', fansly: 'Fansly', other: 'der eigenen Creator-Plattform' },

  linkLabels: { free: 'eine kostenlose Seite', trial: 'ein Probeabo', vip: 'eine VIP-Seite' },

  linkDetail: {
    free: 'Die kostenlose Seite kostet nichts und zeigt den regulären Feed; dort anzufangen ist sinnvoll, bevor du dich auf etwas Bezahltes festlegst.',
    trial: 'Das Probeabo ist ein zeitlich begrenzter Zugang zur vollen Seite; läuft es aus, entscheidest du, ob du bleibst, ein risikoarmer Weg, um zu sehen, was ein Abo wirklich enthält.',
    vip: 'Die VIP-Seite ist ein bezahltes Abo ohne kostenlose Stufe, du weißt also genau, worauf du dich einlässt, bevor du dorthin gehst.',
    'free+trial': 'Die kostenlose Seite zeigt den regulären Feed ohne Kosten, und das Probeabo ergänzt einen zeitlich begrenzten Zugang zur vollen Seite, du kannst also schauen, bevor du überhaupt etwas bezahlst.',
    'free+vip': 'Die kostenlose Seite ist die Vorschau ohne Kosten; die VIP-Seite ist das bezahlte Abo mit den vollständigen Inhalten dahinter.',
    'trial+vip': 'Das Probeabo gibt zeitlich begrenzten Zugang zur vollen Seite; der VIP-Link ist das laufende bezahlte Abo für den Fall, dass das Probeabo abläuft.',
    'free+trial+vip': 'Das ist das komplette Set: ein kostenloser Feed zum Folgen, ein zeitlich begrenztes Probeabo für die volle Seite und das bezahlte VIP-Abo für alle Inhalte.',
  },

  socialLabels: {
    instagram: 'Instagram', x: 'X', twitter: 'Twitter', tiktok: 'TikTok', telegram: 'Telegram', reddit: 'Reddit',
    youtube: 'YouTube', snapchat: 'Snapchat', twitch: 'Twitch',
  },

  activityPhrases: {
    online: 'war bei unserer letzten Prüfung online',
    recent: 'hatte bei unserer letzten Prüfung kürzlich gepostet',
    unknown: 'zeigte bei unserer letzten Prüfung kein aktuelles Aktivitätssignal',
  },

  list: (items) => (items.length < 2 ? items.join('') : `${items.slice(0, -1).join(', ')} und ${items[items.length - 1]}`),

  monthYear: (iso) => new Date(iso).toLocaleDateString('de', { month: 'long', year: 'numeric', timeZone: 'UTC' }),

  tenure: (m) => (m === 0 ? 'weniger als einem Monat' : m === 1 ? 'einem Monat' : m <= 12 ? `${NUMBER_WORDS[m]} Monaten` : `${m} Monaten`),

  blocks: {
    opening: [
      (s) => `${s.name} ist auf ${s.platform} unter @${s.handle} zu finden. Auf dieser Seite haben wir die Angaben gesammelt, die wir prüfen konnten: Wohnort, Richtung der Inhalte und welche Links gerade aktiv sind, damit du schon vor dem Klick weißt, ob das Profil für dich passt.`,
      (s) => `Das ist der Eintrag von ${s.name}, auf ${s.platform} aktiv als @${s.handle}. Alles, was hier steht, stammt aus dem Account selbst oder aus unserer eigenen Prüfung, nicht aus einer kopierten Bio, und der Eintrag ist seit ${s.listedSince} Teil unseres Verzeichnisses.`,
      (s) => `${s.name} nutzt auf ${s.platform} den Namen @${s.handle}. Wir führen zu jedem Model eine eigene Seite mit den Fakten, die bei der Entscheidung wirklich helfen: Ort, Sprachen, Stil und genau die Links, die bei der letzten Prüfung im ${s.verifiedOn} funktioniert haben.`,
      (s) => `${s.name} veröffentlicht auf ${s.platform} als @${s.handle}, und diese Seite ist die kurze, sachliche Zusammenfassung des Accounts. Keine Leaks, keine weiterverbreiteten Bilder: nur das, was der Account anbietet, und ein direkter Link zur offiziellen Seite.`,
      (s) => `Du suchst das Profil von ${s.name} auf ${s.platform}? Der Account heißt @${s.handle}. Unten steht, was wir darüber wissen, von Hand geprüft statt von einer anderen Sammelseite kopiert, deshalb sollten die Angaben zu dem passen, was du nach dem Klick siehst.`,
      (s) => `Die ${s.platform}-Seite von ${s.name} (@${s.handle}) steht seit ${s.listedSince} in unserem Verzeichnis. Wir listen den Account, weil er die Altersprüfung bestanden hat und genug echte Informationen liefert, um ihn zu beschreiben: Die Zusammenfassung hier besteht aus genau diesen Fakten.`,
      (s) => `${s.name} läuft auf ${s.platform} unter @${s.handle}. Statt die Bio des Accounts nachzuerzählen, bleibt diese Seite bei den prüfbaren Punkten wie Ort, Stil der Inhalte und Art der Links und schickt dich für alles andere direkt zur offiziellen Seite.`,
      (s) => `Hier ist der Verzeichniseintrag von ${s.name}, auf ${s.platform} erreichbar als @${s.handle}. Zuletzt haben wir im ${s.verifiedOn} bestätigt, dass der Account aktiv ist, und dabei jeden Link auf dieser Seite noch einmal geprüft.`,
      (s) => `${s.name} ist ein geprüftes Model auf ${s.platform}, bei uns geführt als @${s.handle}. Sieh diese Seite als Karteikarte: das Wichtigste auf einen Blick, die offiziellen Links gebündelt und ein paar ähnliche Profile, falls dieses hier nicht ganz das ist, was du suchst.`,
      (s) => `Auf ${s.platform} postet ${s.name} als @${s.handle}. Dieser Eintrag wurde im ${s.listedSince} angelegt und wird regelmäßig neu geprüft; was du hier liest, zeigt den Account mit Stand ${s.verifiedOn} und keinen alten Zwischenstand.`,
      (s) => `Du bist auf der Profilseite von ${s.name}, einem Model auf ${s.platform} mit dem Handle @${s.handle}. Wir hosten keinerlei Inhalte: Diese Seite beschreibt den Account, verlinkt seine offiziellen Seiten und mehr nicht.`,
      (s) => `${s.name} (@${s.handle}) ist eines der Models in diesem Verzeichnis, gelistet unter ${s.platform}. Die Absätze unten sind aus dem Datensatz geschrieben, den wir führen; sie ändern sich, wenn sich der Account ändert, und bleiben gleich, wenn er sich nicht bewegt.`,
    ],

    location: [
      (s) => `Der Account ist in ${s.place} zu Hause. Der Ort gehört zu den ersten Dingen, nach denen gesucht wird, deshalb steht er im Datensatz; wer Models in der eigenen Nähe sucht, findet über die Stadt- und Kategorieseiten, die von hier verlinkt sind, unsere komplette Liste nach Region sortiert.`,
      (s) => `${s.name} kommt laut den geprüften Angaben aus ${s.place}. Damit landet das Profil in derselben regionalen Liste wie alle anderen Models aus dieser Gegend, die du weiter unten über die Hub-Links durchsehen kannst.`,
      (s) => `Heimatort dieses Accounts: ${s.place}. Wir nennen den Ort, weil er bei der lokalen Suche wirklich hilft, aus keinem anderen Grund; die Seite verlinkt auf den offiziellen Account und verrät keine private Adresse.`,
      (s) => `Wenn du gezielt ein Model aus deiner Region suchst: ${s.name} ist in ${s.place} ansässig. Der Stadt-Hub für diese Gegend listet alle anderen dort geprüften Accounts nach Aktivität sortiert, ein guter nächster Schritt, falls dieses Profil fast, aber nicht ganz passt.`,
      (s) => `${s.place} ist der Standort dieses Models. Der Ort stammt aus den öffentlichen Angaben des Accounts und wird nur bei der nächsten Prüfung aktualisiert, ein Umzug kann hier also bis zum nächsten Durchgang fehlen.`,
      (s) => `Dieser Account gehört zu ${s.place}. Wir gruppieren Models im ganzen Verzeichnis nach Stadt und Land, und ${s.name} erscheint in der Liste für diese Region neben jedem anderen geprüften Profil, das wir von dort führen.`,
      (s) => `${s.name} ist von ${s.place} aus aktiv. Nach Ort filtern zu können ist der Hauptgrund, warum die meisten ein Verzeichnis statt der plattformeigenen Suche nutzen, und genau deshalb trägt jedes geprüfte Profil hier eine Stadt oder ein Land, sobald wir es bestätigen können.`,
      (s) => `Was den Ort angeht, gehört der Account zu ${s.place}. Die regionalen Listen dieser Seite werden aus denselben Datensätzen gebaut: Wenn du von einer Stadtseite hierher gekommen bist, steht dieses Profil dort wegen dieses Feldes und nicht wegen einer Vermutung.`,
      (s) => `Das Model hinter @${s.handle} ist in ${s.place} zu Hause. Nennt ein Account eine Stadt, übernehmen wir sie so; nennt er nur ein Land, tragen wir das Land ein und lassen den Rest leer, statt etwas zu erfinden.`,
      (s) => `Ort laut Datensatz: ${s.place}. Diese Angabe verbindet das Profil mit dem lokalen Hub der Region, wo du ähnliche Accounts aus derselben Gegend findest, dazu die Kategorie-Stadt-Kombinationen, für die genug Models für eine eigene Seite zusammenkommen.`,
      (s) => `Du findest ${s.name} im Bereich ${s.place} des Verzeichnisses. Diese Liste wird im selben Rhythmus aktualisiert wie diese Seite, die Zahl der lokalen Models dort zeigt also den aktuellen Index und keinen alten Zwischenstand.`,
      (s) => `${s.name} gibt ${s.place} als Heimat an. Lokale Suchen machen einen großen Teil davon aus, wie Models gefunden werden, deshalb prüfen wir das Ortsfeld genauso sorgfältig wie die Links: Steht es auf dieser Seite, hat es bei der Prüfung mit dem Account übereingestimmt.`,
    ],

    languages: [
      (s) => `Der Account kommuniziert auf ${s.languageList}. Das ist wichtiger, als es klingt: Bildunterschriften, Nachrichten und individuelle Inhalte kommen in den Sprachen, die das Model tatsächlich nutzt, ein Treffer hier erspart dir also eine Seite, der du nicht richtig folgen kannst.`,
      (s) => `Inhalte und Nachrichten dieses Models sind auf ${s.languageList}. Wir erfassen die Sprachen, weil Abonnenten ständig danach fragen und weil die Suche der Plattform selbst überhaupt nicht danach filtern kann.`,
      (s) => `${s.name} postet und antwortet auf ${s.languageList}. Wenn du ein Model möchtest, dem du in deiner eigenen Sprache schreiben kannst: Der Sprachfilter auf den Listenseiten nutzt genau dieses Feld, was du hier siehst, sieht also auch der Filter.`,
      (s) => `Sprachen in diesem Profil: ${s.languageList}. Die Angabe stammt aus den Daten des Accounts und aus dem, was auf der öffentlichen Seite zu sehen war, und sie gehört zu den Feldern, die vorhanden sein müssen, bevor wir einen Eintrag als vollständig werten.`,
      (s) => `Auf diesem Account kannst du mit ${s.languageList} rechnen, in Posts wie in Direktnachrichten. Die Sprache ist ein praktischer Filter und kein Schmuck, deshalb steht sie hier in der Datentabelle und nicht irgendwo in einer Bio versteckt.`,
      (s) => `Dieses Model arbeitet auf ${s.languageList}. Im ganzen Verzeichnis gehört die Sprache zu den drei, vier Angaben, die am meisten darüber entscheiden, ob sich ein Abo am Ende lohnt, deshalb halten wir sie sichtbar und aktuell.`,
      (s) => `Nachrichten und Bildunterschriften von @${s.handle} sind auf ${s.languageList}. Falls das nicht zu dem passt, was du brauchst: Die ähnlichen Models am Ende dieser Seite werden unter anderem nach gemeinsamer Sprache ausgewählt, eines davon passt vielleicht besser.`,
      (s) => `Die Sprachen des Models sind ${s.languageList}. Wir leiten das nicht vom Ort ab, sondern erfassen es getrennt; ein Model, das in einem Land lebt, aber in einer anderen Sprache postet, zeigt hier die Sprache, die es wirklich benutzt.`,
      (s) => `Rechne auf dieser Seite mit ${s.languageList}. Bei Models, die mehr als eine Sprache nutzen, ist die zuerst genannte meist die Hauptsprache für Posts, die übrigen kommen in Antworten und bei individuellen Wünschen zum Einsatz.`,
      (s) => `${s.name} ist bei uns mit der Angabe ${s.languageList} eingetragen. Wo es geht, prüfen wir das am öffentlichen Feed nach, statt nur dem Profilfeld zu vertrauen, denn die Sprache ist eine Angabe, auf die sich Leute bei der Auswahl verlassen.`,
      (s) => `Die Sprache lohnt sich vor dem Abo zu prüfen, und hier ist es ${s.languageList}. Das steht als schlichter Fakt im Datensatz, genauso wie Stadt und Stil der Inhalte, damit die Listenseiten danach sortieren und filtern können.`,
      (s) => `Die Kommunikation auf diesem Account läuft auf ${s.languageList}. Ein kleines Feld mit großer Wirkung darauf, ob sich ein Abo persönlich anfühlt, und einer der Gründe, warum wir Models einzeln listen statt als flache Namensliste.`,
    ],

    style: [
      (s) => `Vom Stil her ist der Account mit ${s.tagList} getaggt. Die Tags stammen aus einer festen Liste, die wir selbst pflegen; dasselbe Wort bedeutet auf jedem Profil dasselbe, und jeder Tag führt zu einer Kategorieseite mit weiteren Models dieser Art.`,
      (s) => `Die Inhalte gehen in Richtung ${s.tagList}. Das sind Kategorien, die wir nach einem Blick auf den öffentlichen Feed vergeben haben, nicht die eigenen Hashtags des Models, so bleiben die Kategorieseiten von Profil zu Profil einheitlich.`,
      (s) => `${s.name} ist unter ${s.tagList} eingeordnet. Jeder Tag auf dieser Seite ist eine echte Kategorie mit eigener Liste; wenn dich vor allem ${s.firstTag} angesprochen hat, ist dieser Kategorie-Hub der schnellste Weg zu weiteren Accounts in dieselbe Richtung.`,
      (s) => `Kategorien für dieses Profil: ${s.tagList}. Wir beschränken die Tags bewusst auf ein kurzes, kuratiertes Set; ein Verzeichnis mit hunderten vagen Tags ist nicht besser als die plattformeigene Suche, und genau die wolltest du ja umgehen.`,
      (s) => `Stilistisch kannst du ${s.tagList} erwarten. Tags beschreiben die Gesamtrichtung des Accounts, nicht einen einzelnen Post, nimm sie also als Hinweis darauf, wie der Großteil des Feeds aussieht, nicht als Versprechen für jeden Upload.`,
      (s) => `Die Inhalte dieses Models lassen sich am besten mit ${s.tagList} beschreiben. Die Tags vergeben wir und prüfen sie bei jeder neuen Verifizierung; dabei kommen auch neue Kategorien dazu, wenn der Account die Richtung gewechselt hat.`,
      (s) => `Mit den Tags ${s.tagList} sitzt dieser Account in einer klar umrissenen Ecke des Verzeichnisses. Die Kategorieseiten zu jedem dieser Tags zeigen, wie viele andere geprüfte Models dasselbe Label tragen und wie viele davon in derselben Stadt sind.`,
      (s) => `Nach dem öffentlichen Feed gehört ${s.name} in die Kategorien ${s.tagList}. Wenn du nach Kategorie gestöbert hast, ist das die Verbindung des Profils zu diesen Seiten; die Kombination aus Kategorie und Stadt ist das, worauf die meisten unserer Long-Tail-Listen aufbauen.`,
      (s) => `Beim Stil der Inhalte sagt der Datensatz ${s.tagList}. Lieber wenige treffende Tags als eine lange, lose Liste: Ein Account trägt bei uns meist zwei bis vier, ausgewählt aus demselben festen Vokabular wie jedes andere Profil.`,
      (s) => `${cap(s.firstTag)} ist hier die führende Kategorie, das vollständige Tag-Set lautet ${s.tagList}. Die Zuordnung ist Teil der Prüfung und zeigt deshalb, was der Account beim letzten Durchgang tatsächlich gepostet hat.`,
      (s) => `Inhaltskategorien dieses Profils: ${s.tagList}. Das sind redaktionelle Labels, die wir vergeben, und dieselben Labels gelten in allen sechs Sprachausgaben des Verzeichnisses, eine Kategorieseite in einer Sprache listet also dieselben Models wie ihr Gegenstück in einer anderen.`,
      (s) => `Wenn du den Feed schnell einordnen willst: Die Tags sind ${s.tagList}. Sie entscheiden, in welchen Kategorie- und Kategorie-Stadt-Listen dieses Profil auftaucht, und so kommen die meisten Besucher überhaupt erst auf diese Seite.`,
    ],

    links: [
      (s) => `${s.name} bietet aktuell ${s.linkPhrase}. ${s.linkDetail} Jeder Link auf dieser Seite führt zur offiziellen Seite des Models, öffnet sich in einem neuen Tab und wurde bei der letzten Prüfung des Eintrags kontrolliert.`,
      (s) => `Die derzeit verfügbaren Links sind ${s.linkPhrase}. ${s.linkDetail} Wir listen nur Linktypen, die der Account wirklich hat; fehlt hier einer, dann weil das Model ihn nicht anbietet, nicht weil wir ihn weggelassen haben.`,
      (s) => `Beim Zugang bietet dieser Account ${s.linkPhrase}. ${s.linkDetail} Keine dieser Seiten betreiben wir selbst, und nichts davon liegt hier: Jeder Button übergibt dich an die offizielle Seite, und dort fällt jede Entscheidung.`,
      (s) => `Zum Account kommst du über ${s.linkPhrase}. ${s.linkDetail} Linktypen gehören zu den Feldern, die sich am häufigsten ändern, deshalb prüfen wir sie bei jeder Verifizierung neu, und die Buttons oben zeigen den letzten Stand, den wir kennen.`,
      (s) => `Zugänge: ${s.linkPhrase}. ${s.linkDetail} Jeder Button oben ist ein direkter Link zur offiziellen Seite, als gesponsert markiert und in einem eigenen Tab, am Klick ist also weder für dich noch für Suchmaschinen etwas versteckt.`,
      (s) => `Die erfassten Zugangswege von ${s.name}: ${s.linkPhrase}. ${s.linkDetail} Fällt ein Link zwischen zwei Prüfungen aus, sind die Entfernungs- und die Kontaktseite im Footer der schnellste Weg, uns Bescheid zu geben, und der Eintrag wird beim nächsten Build korrigiert.`,
      (s) => `Dieses Model stellt ${s.linkPhrase} zur Verfügung. ${s.linkDetail} Wir beschreiben Linktypen in einfachen Worten statt mit den Labels der Plattform, eine kostenlose Seite bedeutet hier also immer dasselbe wie auf jedem anderen Profil im Verzeichnis.`,
      (s) => `Der Account bietet derzeit ${s.linkPhrase}. ${s.linkDetail} Den Unterschied zwischen kostenlos, Probeabo und bezahltem Zugang erklären wir ausführlich auf den Hubs für Free-Seiten und Probeabos, wo jedes geprüfte Model mit dem jeweiligen Typ gelistet ist.`,
      (s) => `Das bekommst du: ${s.linkPhrase}. ${s.linkDetail} Auf dieser Seite verlangt nichts ein Login oder eine Zahlung; das alles passiert auf der offiziellen Seite, dem einzigen Ort, an dem es passieren sollte.`,
      (s) => `Über dieses Profil erreichbar: ${s.linkPhrase}. ${s.linkDetail} Vorhandene Links fließen in den Vollständigkeitswert ein, der mitbestimmt, wie weit oben ein Profil erscheint, deshalb stehen Accounts mit funktionierenden Links auf den Hubs meist weiter vorn.`,
      (s) => `Die offiziellen Wege zum Account: ${s.linkPhrase}. ${s.linkDetail} Alle wurden im ${s.verifiedOn} geprüft; findest du einen, der sich nicht mehr öffnet, verschwindet er nach der nächsten Prüfung von dieser Seite.`,
      (s) => `Für den Einstieg bietet ${s.name} ${s.linkPhrase}. ${s.linkDetail} Jeder ausgehende Button trägt dieselben Attribute und denselben Hinweis: Er führt weg von dieser Seite zu einer, die wir nicht betreiben und auf der die Bedingungen der Plattform gelten.`,
    ],

    socials: [
      (s) => `Neben der Hauptplattform ist ${s.name} auch auf ${s.socialList} vertreten. Social-Links listen wir als einfache Nofollow-Links auf die öffentlichen Accounts des Models; oft ist das der schnellste Weg, aktuelle Aktivität zu sehen, bevor du zur Hauptseite klickst.`,
      (s) => `Dieses Model findest du auch auf ${s.socialList}. Wir führen die Social-Accounts, weil sie die einfachste Möglichkeit sind, zu prüfen, ob ein Profil echt und aktiv ist; eine Hauptseite mit passenden, lebendigen Social-Accounts ist ein gutes Zeichen.`,
      (s) => `Außerhalb der Plattform verlinkt der Account auf ${s.socialList}. Diese Profile sind öffentlich und gehören dem Model; wir listen sie, wie sie sind, und betten nichts davon auf dieser Seite ein.`,
      (s) => `${s.name} betreibt öffentliche Accounts auf ${s.socialList}. Wenn du ein Gefühl für den Posting-Rhythmus des Models bekommen willst, ohne etwas zu abonnieren, sind die Social-Seiten der richtige Ort, um anzufangen.`,
      (s) => `Erfasste Social-Accounts: ${s.socialList}. Social-Links zählen zum Vollständigkeitswert, der bestimmt, wie weit oben ein Profil erscheint, deshalb stehen Accounts, die sie aktuell halten, auf den Hubs meist weiter vorn.`,
      (s) => `Neben der Hauptseite ist dieses Model auch auf ${s.socialList} aktiv. Jeder Social-Link öffnet das eigene öffentliche Profil des Models in einem neuen Tab; wir tracken den Klick nicht, und zwischen dir und dem Ziel steht nichts.`,
      (s) => `Dieses Profil führt außerdem ${s.socialList}. Das ist als zweite Meinung nützlich: Posten die Social-Accounts regelmäßig, tut es die Hauptseite meist auch, und das kannst du prüfen, ohne einen Cent auszugeben.`,
      (s) => `Weitere öffentliche Adressen des Models: ${s.socialList}. Bei jeder Prüfung des Eintrags sehen wir nach, ob diese noch erreichbar sind, und streichen verschwundene, damit die Liste auf dieser Seite ehrlich bleibt.`,
      (s) => `${s.name} ist auch auf ${s.socialList} zu finden. Social-Profile listen wir nur zur Prüfung und aus Bequemlichkeit; das Verzeichnis sammelt deren Inhalte nicht ein und veröffentlicht sie nicht neu.`,
      (s) => `Zu den öffentlichen Social-Accounts des Models gehören ${s.socialList}. Wir verlinken sie direkt, ohne Umleitung, was du nach dem Klick in der Adresszeile siehst, ist also das echte Ziel.`,
      (s) => `Neben dem Hauptaccount ist ${s.name} auf ${s.socialList} präsent. Social-Links gehören zu den Feldern, die bei uns ein vollständiges Profil von einem lückenhaften unterscheiden, und bei diesem Account sind sie vorhanden.`,
      (s) => `Auch auf ${s.socialList} ist @${s.handle} zu finden. Diese Accounts gehören dem Model, und wir verlinken sie hier, damit du dich schon vor dem Abo überzeugen kannst, wer hinter der Seite steht.`,
    ],

    activity: [
      (s) => `Der Account ${s.activityPhrase}, im ${s.verifiedOn}. Er steht seit ${s.listedSince}, also seit ${s.tenurePhrase}, bei uns, und jedes Profil im Verzeichnis wird nach einem rollierenden Plan neu geprüft, statt einfach zu altern.`,
      (s) => `Aktivitätsstatus: Der Account ${s.activityPhrase}. Diese Prüfung fand im ${s.verifiedOn} statt; der Datensatz selbst existiert seit ${s.listedSince} und ist damit seit ${s.tenurePhrase} ununterbrochen gelistet.`,
      (s) => `Stand ${s.verifiedOn}: Der Account ${s.activityPhrase}. Aktivität erfassen wir als Hinweis, nicht als Versprechen, denn Models posten in ihrem eigenen Rhythmus, und die Plattform veröffentlicht keine genauen Zeitstempel.`,
      (s) => `Dieser Account ${s.activityPhrase}, Stand ${s.verifiedOn}. In den Index kam das Profil im ${s.listedSince}, der Datensatz wird also seit ${s.tenurePhrase} gepflegt, und jede neue Prüfung bestätigt die Angaben oder aktualisiert sie.`,
      (s) => `Dieses Model ${s.activityPhrase}. Bestätigt haben wir das im ${s.verifiedOn}, und der Eintrag wird seit ${s.tenurePhrase} gepflegt; stellt eine spätere Prüfung fest, dass der Account weg ist, nehmen wir die Seite herunter, statt sie stehen zu lassen.`,
      (s) => `Aktualität zählt, deshalb hier der Stand: Der Account ${s.activityPhrase}, und die letzte vollständige Prüfung war im ${s.verifiedOn}. Das Profil gehört seit ${s.listedSince} zum Verzeichnis.`,
      (s) => `Letzte Prüfung: ${s.verifiedOn}. Der Account ${s.activityPhrase}. Der Eintrag ist seit ${s.tenurePhrase} online; eine Seite, die mehrfach neu geprüft wurde, ist ein besseres Zeichen als eine neue, die noch niemand angesehen hat.`,
      (s) => `Was die Aktivität angeht: Der Account ${s.activityPhrase}, Stand ${s.verifiedOn}. Wir schreiben zu jedem Profil das Datum dazu, damit du selbst beurteilen kannst, wie frisch die Angaben sind, statt einem vagen „kürzlich aktualisiert“ glauben zu müssen.`,
      (s) => `Diesen Eintrag haben wir im ${s.listedSince} angelegt und im ${s.verifiedOn} zuletzt bestätigt; der Account ${s.activityPhrase}. Nichts auf dieser Seite ist älter als diese Prüfung, und die Prüfung wiederholen wir in regelmäßigen Abständen.`,
      (s) => `Status bei der letzten Prüfung (${s.verifiedOn}): Der Account ${s.activityPhrase}. Seit ${s.tenurePhrase} im Index ist das ein etablierter Eintrag und kein frischer, was meist heißt, dass die Angaben schon mehr als einmal bestätigt wurden.`,
      (s) => `Der Account ${s.activityPhrase}, festgehalten im ${s.verifiedOn}. Ein Eintrag, der seit ${s.listedSince}, also seit ${s.tenurePhrase}, gepflegt wird, hat in der Regel mehrere Prüfrunden hinter sich, und diese Seite zeigt die jüngste davon.`,
      (s) => `Nach unserer jüngsten Prüfung im ${s.verifiedOn} gilt: Der Account ${s.activityPhrase}. Aktivität gehört zu den wenigen Feldern, die sich zwischen zwei Prüfungen von selbst ändern, lies sie also als Tagesstand und nicht als Live-Signal.`,
    ],

    closing: [
      (s) => `Wenn ${s.name} passt, nimm die offiziellen Links oben; sie führen direkt zur Seite des Models. Wenn nicht: Die ähnlichen Models weiter unten sind nach gemeinsamer Stadt, gemeinsamen Tags und Sprache ausgewählt und liegen deshalb meist nah dran.`,
      (s) => `Um ${s.name} zu folgen, klick über einen der Buttons auf dieser Seite zur offiziellen Seite durch. Alles andere hier, von der Datentabelle bis zu den ähnlichen Profilen, soll dir nur helfen zu entscheiden, ob sich dieser Klick lohnt.`,
      (s) => `Das ist der vollständige Datensatz zu @${s.handle}. Wir hosten auf dieser Seite nichts, der nächste Schritt ist also immer derselbe: die offizielle Seite öffnen, dort entscheiden und für weiteres Stöbern zu den Hubs zurückkommen.`,
      (s) => `Dieses Verzeichnis gibt es, um dich schnell zur richtigen offiziellen Seite zu bringen. Für ${s.name} sind das die Links oben; für alle anderen sind es die Stadt-, Kategorie- und Free-Hubs, die überall auf dieser Seite verlinkt sind.`,
      (s) => `Noch ein Hinweis: Models können die Entfernung einer solchen Seite jederzeit verlangen, und der Link zur Entfernung im Footer erklärt, wie. Ansonsten sind die offiziellen Links oben der direkte Weg zu ${s.name}.`,
      (s) => `Nutze die Buttons oben, um die offizielle Seite von ${s.name} zu besuchen. Die ähnlichen Models darunter sind nach denselben Feldern ausgewählt, über die du gerade gelesen hast; passt dieses Profil fast, wird eines davon wahrscheinlich passen.`,
      (s) => `Alles auf dieser Seite ist nur Zusammenfassung; das Eigentliche liegt einen Klick weiter auf der offiziellen Seite. Bist du von einem Hub gekommen, bringt dich der Navigationspfad oben zurück zu der Liste, mit der du angefangen hast.`,
      (s) => `Bei ${s.name} liegen die Inhalte auf der offiziellen Seite, und die Buttons oben führen ohne Umweg dorthin. Diesen Eintrag prüfen wir nach Plan erneut und korrigieren die Angaben, sobald sich etwas geändert hat.`,
      (s) => `Mehr wissen wir über @${s.handle} nicht. Die Links sind offiziell, die Daten geprüft, der Rest liegt bei dir; bist du noch unsicher, sind die Profile unter „Ähnliche Models“ die nächstgelegenen Treffer im Index.`,
      (s) => `Willst du den Account selbst sehen? Die Links oben sind die offiziellen. Lieber weiterstöbern? Die Kategorie- und Stadtseiten dieses Profils listen jedes andere geprüfte Model aus derselben Ecke des Verzeichnisses.`,
      (s) => `Hier endet der Eintrag zu ${s.name}. Wir halten diese Seiten bewusst kurz: gerade genug zum Entscheiden und ein direkter Weg zur offiziellen Seite, wenn du entschieden hast. Alles Weitere decken die Hubs im Footer ab.`,
      (s) => `Wie auch immer du dich bei ${s.name} entscheidest: Die offiziellen Links oben sind die einzigen, die wir listen, und wir prüfen sie vor jedem Build. Darunter folgen ähnliche Models für alle, die nach einer zweiten Option suchen.`,
    ],
  },
};
