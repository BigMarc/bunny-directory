// Magazine articles (prompts/11 §Magazine): 4 at launch, 900–1,400 words each, Article schema, named author, ≥4 hub links.
// City and category hubs are linked only where inventory gives them a URL (gate 18); otherwise the name stays plain text.
import { isRenderable } from '@directory/data/index-gates.ts';
import { sha256 } from '@directory/data/hash.ts';
import type { Creator } from '@directory/data/types.ts';
import type { Article } from '@directory/core/site/types.ts';
import { categoryById } from './categories.ts';
import { cityByLabel } from './cities.ts';
import { slugs } from './slugs.ts';

const base = new URL((process.env.SITE_URL ?? 'http://localhost:4321/de').replace(/\/+$/, '') + '/').pathname;
const h = (...segs: string[]): string => `${base}${segs.join('/')}/`;
const AUTHOR = process.env.AUTHOR_NAME ?? 'Redaktion';
const a = (href: string, text: string): string => `<a href="${href}">${text}</a>`;

export function articlesFor(snapshot: Creator[], suppression: Set<string>): Article[] {
  const pool = snapshot.filter((c) => isRenderable(c) && c.locales.includes('de') && !suppression.has(sha256(`${c.platform}:${c.handle}`)));
  const cities = new Set(pool.map((c) => c.city));
  const tags = new Set(pool.flatMap((c) => c.tags));
  const city = (label: string, text = label): string => {
    const c = cityByLabel.get(label);
    return c && cities.has(label) ? a(h(slugs.city, c.slug), text) : text;
  };
  const cat = (id: string, text: string): string => {
    const c = categoryById.get(id as never);
    return c && tags.has(id) ? a(h(slugs.category, c.slug), text) : text;
  };
  const free = h(slugs.free);
  const trials = h(slugs.trials);
  const best = h(slugs.best);
  const neu = h(slugs.new);
  const method = h(slugs.method);

  return [
    {
      slug: 'onlyfans-kostenlos-finden',
      title: 'OnlyFans kostenlos finden: So erkennst du echte Free-Accounts',
      description: 'Was „kostenlos“ bei OnlyFans wirklich bedeutet, woran du echte Free-Accounts erkennst, welche drei Fallen am häufigsten sind und wo geprüfte Listen liegen.',
      excerpt: 'Kostenlos heißt bei OnlyFans nicht immer dasselbe. Der Unterschied zwischen Free-Seite, Probeabo und Bezahlschranke, fünf Merkmale echter kostenloser Accounts und die drei Fallen, in die fast jeder einmal tappt.',
      published: '2026-09-10',
      modified: '2026-09-10',
      author: AUTHOR,
      body: `
<p>„OnlyFans kostenlos“ ist eine der meistgesuchten Phrasen rund um die Plattform, und die Ergebnisse dazu sind fast durchgehend schlecht: Seiten, die Leaks versprechen, Verzeichnisse mit toten Links, und Anleitungen, die am Ende doch auf ein bezahltes Abo hinauslaufen. Dabei ist die ehrliche Antwort einfach. Es gibt kostenlose Accounts, es gibt viele davon, und man kann sie sauber finden, wenn man weiß, was „kostenlos“ auf der Plattform genau bedeutet.</p>
<h2>Was „kostenlos“ bei OnlyFans bedeutet</h2>
<p>Ein Model legt für seine Seite eine Abo-Gebühr fest. Diese Gebühr kann null sein. Eine Seite mit Gebühr null ist eine kostenlose Seite: Du folgst, ohne zu bezahlen, und siehst den regulären Feed. Was du auf einer kostenlosen Seite nicht automatisch bekommst, sind Inhalte hinter einer Bezahlschranke innerhalb des Feeds, kostenpflichtige Nachrichten und individuelle Wünsche. Das ist das Geschäftsmodell vieler Free-Accounts: Der Feed ist das Schaufenster, verdient wird an einzelnen Posts und im Chat.</p>
<p>Daneben gibt es das ${a(trials, 'Probeabo')}: Ein zeitlich begrenzter Gratis-Zugang zu einer eigentlich bezahlten Seite. Das ist etwas anderes als eine kostenlose Seite, denn es endet, und je nach Einstellung geht es danach in ein bezahltes Abo über. Beides ist legitim, beides ist nützlich, aber wer eines mit dem anderen verwechselt, wundert sich später über die Abrechnung.</p>
<h2>Warum die Suche auf der Plattform nichts findet</h2>
<p>Die Suche von OnlyFans findet Accounts nur über den Nutzernamen. Es gibt keinen Filter nach kostenlosen Seiten, keinen nach Stadt, keinen nach Sprache oder Stil. Wenn du nicht schon weißt, wen du suchst, findest du niemanden. Genau diese Lücke füllen Verzeichnisse, und genau deshalb sind so viele davon schlecht: Es ist leicht, eine Liste von Namen zu kopieren, und schwer, jeden Link regelmäßig zu prüfen.</p>
<h2>Fünf Merkmale echter Free-Accounts</h2>
<ol>
<li><strong>Der Link führt direkt auf die Plattform.</strong> Ein echter kostenloser Account hat eine Adresse bei OnlyFans selbst. Führt der Link über eine Zwischenseite, ein Linkverkürzer-Karussell oder eine „Verify“-Seite, ist Vorsicht angebracht.</li>
<li><strong>Die Abo-Gebühr auf der Plattform steht auf null.</strong> Das siehst du vor dem Folgen, direkt auf der Seite des Models. Steht dort ein Preis, ist die Seite nicht kostenlos, egal was das Verzeichnis behauptet.</li>
<li><strong>Das Profil hat einen echten Namen und Handle.</strong> Kostenlose Seiten sind Schaufenster, und Models pflegen sie entsprechend: Profilbild, Bio, verlinkte Social-Accounts. Generische Nutzernamen mit Zahlenkolonnen sind ein Warnzeichen.</li>
<li><strong>Die Social-Accounts sind aktiv.</strong> Ein Instagram- oder X-Profil, das in den letzten Wochen gepostet hat und auf dieselbe OnlyFans-Adresse verweist, ist der beste Beleg dafür, dass hinter dem Account eine echte Person steht.</li>
<li><strong>Vor dem Folgen werden keine Zahlungsdaten verlangt.</strong> Für eine kostenlose Seite brauchst du ein Konto auf der Plattform mit E-Mail-Adresse, mehr nicht. Eine Karte hinterlegst du erst, wenn du etwas kaufst.</li>
</ol>
<h2>Was dich auf einer kostenlosen Seite erwartet</h2>
<p>Ehrlich gesagt: unterschiedlich viel. Manche Models posten auf der Free-Seite fast alles und verdienen über Nachrichten und individuelle Inhalte. Andere nutzen die kostenlose Seite ausschließlich als Vorschau und verweisen bei jedem zweiten Post auf ihre bezahlte ${a(best, 'VIP-Seite')}. Beides ist in Ordnung, wenn du es vorher weißt. Ein guter Anhaltspunkt ist die Anzahl der Posts und die Aktivität: Ein Free-Account mit hunderten Beiträgen und Posts aus dieser Woche ist ein echter Feed, einer mit zwölf Beiträgen und einem Pinned Post zur VIP-Seite ist ein Wegweiser.</p>
<h2>Die drei häufigsten Fallen</h2>
<p><strong>Leak-Seiten.</strong> Seiten, die „kostenlose OnlyFans-Inhalte“ versprechen, meinen damit fast immer gestohlene Inhalte. Sie schaden den Models, sie sind in Deutschland strafbar, und sie sind fast ausnahmslos mit Malware-Werbung und Phishing-Formularen durchsetzt. Ein Verzeichnis, das mit „Leaks“ wirbt, ist kein Verzeichnis.</p>
<p><strong>Die „kostenlose“ Seite mit Bezahlschranke im Feed.</strong> Kein Betrug, aber eine Enttäuschung, wenn man es nicht erwartet: Die Seite ist kostenlos, jeder interessante Post kostet einzeln. Prüfe vor dem Folgen, wie viele Posts frei sichtbar sind; die Plattform zeigt die Zahl der Medien an, und ein Blick auf den Feed nach dem Folgen kostet nichts.</p>
<p><strong>Das Probeabo, das keins ist.</strong> Ein echter Probelink führt auf die Plattform und nennt die Laufzeit. Alles, was Zahlungsdaten auf einer fremden Seite verlangt oder eine „Verifizierung per Kreditkarte“ vorschaltet, ist keine Probe, sondern ein Betrugsversuch. Mehr dazu im Artikel über ${a(h(slugs.magazine, 'onlyfans-probeabo-erklaert'), 'Probeabos')}.</p>
<h2>Kostenlos oder günstig: wann sich ein Abo trotzdem lohnt</h2>
<p>Kostenlose Seiten sind der beste Einstieg, aber nicht immer das beste Ergebnis. Ein Model, das seine Arbeit ernst nimmt, kann eine kostenlose Seite nicht mit demselben Aufwand füllen wie eine bezahlte; irgendwo muss das Einkommen herkommen. Wer nach zwei Wochen auf einer Free-Seite merkt, dass der Feed passt und die Bezahlschranken sich häufen, fährt mit dem Probeabo oder dem regulären Abo oft günstiger als mit dem Kauf einzelner Posts. Die Faustregel: Mehr als drei bezahlte Einzelposts im Monat, und das Abo ist billiger. Preise zeigen wir hier bewusst nicht, weil sie sich täglich ändern; sie stehen auf der Seite des Models, bevor du irgendetwas bestätigst.</p>
<h2>Kurz beantwortet</h2>
<p><strong>Brauche ich ein Konto?</strong> Ja, ein kostenloses Konto auf der Plattform mit E-Mail-Adresse. Ohne Konto siehst du nur die Profilseite ohne Feed.</p>
<p><strong>Sieht das Model, dass ich folge?</strong> Es sieht deinen Nutzernamen in seiner Abonnentenliste, sonst nichts. Details dazu im Artikel über ${a(h(slugs.magazine, 'onlyfans-sicher-nutzen-bezahlung-datenschutz'), 'Bezahlung und Datenschutz')}.</p>
<p><strong>Kann eine kostenlose Seite später Geld kosten?</strong> Das Model kann die Abo-Gebühr jederzeit ändern. Bestehende Follower werden dann nicht automatisch belastet; du müsstest ein bezahltes Abo aktiv abschließen.</p>
<p><strong>Wie viele kostenlose Accounts gibt es hier?</strong> Die aktuelle Zahl steht auf der Liste ${a(free, 'Free OnlyFans Deutschland')}; sie ändert sich mit jedem Datenlauf.</p>
<h2>So findest du kostenlose Accounts in diesem Verzeichnis</h2>
<p>Die Liste ${a(free, 'Free OnlyFans Deutschland')} enthält ausschließlich Models, deren kostenlose Seite wir bei der letzten Prüfung geöffnet haben. Jede Profilseite zeigt mit Buttons, welche Linktypen ein Model anbietet: kostenlose Seite, Probeabo, VIP-Seite. Wer regional sucht, geht über die Stadtseiten, etwa ${city('Berlin')}, ${city('München')} oder ${city('Hamburg')}; wer nach Stil sucht, über die Kategorien wie ${cat('fit', 'Fitness')} oder ${cat('tattooed', 'Tattoos')}. Die neuesten Einträge stehen unter ${a(neu, 'Neu')}, die vollständigsten in der ${a(best, 'Rangliste')}. Wie ein Account überhaupt in die Listen kommt, steht unter ${a(method, 'So prüfen wir')}: Altersnachweis mit Quelle, gesperrte Begriffe, geprüfte Links, Vollständigkeit.</p>
<p>Und wenn ein bestimmtes Model fehlt? Dann hat es entweder keine kostenlose Seite, die Altersprüfung ist nicht dokumentiert, oder es hat den Eintrag entfernen lassen. In allen drei Fällen hilft nur die offizielle Seite des Models selbst. Ein Verzeichnis, das jeden listet, wäre keines, dem du trauen solltest.</p>`,
    },
    {
      slug: 'onlyfans-probeabo-erklaert',
      title: 'OnlyFans Probeabo erklärt: kostenlos testen, ohne böse Überraschung',
      description: 'Wie ein OnlyFans Probeabo funktioniert, wie du einen Probelink einlöst, was nach Ablauf passiert, warum Links plötzlich nicht mehr gehen und woran du Fake-Probeabos erkennst.',
      excerpt: 'Ein Probeabo ist ein Gratis-Zugang zur vollen Seite auf Zeit. Wie du es einlöst, was danach passiert, warum Probelinks ausgeschöpft sein können und woran du erkennst, ob ein Testzugang echt ist.',
      published: '2026-09-10',
      modified: '2026-09-10',
      author: AUTHOR,
      body: `
<p>Das Probeabo ist die am meisten missverstandene Funktion von OnlyFans. Es wird mit der kostenlosen Seite verwechselt, mit Rabatten und mit den „kostenlosen Testzugängen“, die zwielichtige Seiten versprechen. Dabei ist das Prinzip einfach, und wer es einmal verstanden hat, spart Geld und Ärger. Dieser Artikel erklärt, was ein Probeabo ist, wie du es einlöst, was nach Ablauf passiert und woran du erkennst, ob ein Angebot echt ist.</p>
<h2>Was ein Probeabo ist</h2>
<p>Ein Model mit einer bezahlten Seite kann Probelinks erzeugen. Ein Probelink gewährt für eine festgelegte Zeit, meist zwischen einem Tag und einem Monat, kostenlosen Zugang zu genau der Seite, für die andere bezahlen. Du siehst in dieser Zeit denselben Feed wie zahlende Abonnenten, mit denselben Einschränkungen: Einzelne Posts hinter einer zusätzlichen Bezahlschranke und kostenpflichtige Nachrichten bleiben kostenpflichtig. Das Model bestimmt außerdem, wie viele Personen den Link einlösen dürfen und bis wann er gilt.</p>
<p>Für Models ist das ein Marketinginstrument: Der Probelink senkt die Hürde für Neugierige, und ein Teil davon bleibt als zahlende Abonnenten. Für dich ist es die einzige Möglichkeit, eine bezahlte Seite vollständig zu sehen, bevor du Geld ausgibst.</p>
<h2>So löst du einen Probelink ein</h2>
<ol>
<li>Klicke auf den Button „Probeabo“ auf der Profilseite im Verzeichnis. Er führt direkt auf die Plattform; eine Zwischenseite gibt es nicht.</li>
<li>Melde dich an oder registriere dich kostenlos. Für die Registrierung brauchst du eine E-Mail-Adresse und ein Passwort, sonst nichts.</li>
<li>Die Plattform zeigt dir die Laufzeit des Probeabos und, falls das Model es so eingestellt hat, den Preis, der nach Ablauf gilt. Bestätige den Testzugang.</li>
<li>Manche Probelinks verlangen eine hinterlegte Zahlungsmethode, auch wenn der Testzeitraum nichts kostet. Das ist eine Einstellung des Models, kein Betrug; abgebucht wird während der Laufzeit nichts.</li>
<li>Prüfe direkt nach dem Einlösen in deinen Abo-Einstellungen, ob die automatische Verlängerung aktiv ist. Wenn du nach dem Test nicht bezahlen willst, schalte sie ab. Das kannst du sofort tun; der Testzugang bleibt bis zum Ende der Laufzeit bestehen.</li>
</ol>
<h2>Was nach Ablauf passiert</h2>
<p>Das hängt von zwei Dingen ab: davon, ob du eine Zahlungsmethode hinterlegt hast, und davon, ob die automatische Verlängerung aktiv ist. Ohne Zahlungsmethode endet der Zugang einfach; du siehst die Seite danach so, wie sie jeder Nicht-Abonnent sieht. Mit hinterlegter Karte und aktiver Verlängerung geht das Probeabo in ein reguläres, bezahltes Abo zum Preis des Models über. Das ist der Punkt, an dem die meisten Überraschungen entstehen, und er ist vermeidbar: Verlängerung abschalten, fertig. Wer bleiben will, lässt sie an und muss nichts weiter tun.</p>
<h2>Probeabo, kostenlose Seite, Rabatt: der Unterschied</h2>
<p>Die ${a(free, 'kostenlose Seite')} ist ein Account ohne Abo-Gebühr; sie bleibt kostenlos, solange sie existiert. Das Probeabo ist ein zeitlich begrenzter Gratis-Zugang zu einer bezahlten Seite. Ein Rabatt ist eine vergünstigte, aber bezahlte Laufzeit, die Models für neue Abonnenten oder zu Aktionen anbieten. Viele Models kombinieren alle drei: eine kostenlose Seite als Schaufenster, Probelinks für die bezahlte Seite und gelegentliche Rabatte. Auf den Profilseiten in diesem Verzeichnis siehst du an den Buttons, welche Linktypen ein Model gerade anbietet; die Liste ${a(trials, 'OnlyFans Probeabo')} enthält nur Models mit aktivem Probelink.</p>
<h2>Warum Probelinks plötzlich nicht mehr funktionieren</h2>
<p>Ein Probelink hat drei Grenzen: ein Ablaufdatum, eine maximale Zahl an Einlösungen und die Möglichkeit, dass das Model ihn jederzeit deaktiviert. Ein Link, der bei unserer letzten Prüfung funktioniert hat, kann deshalb ein paar Tage später ausgeschöpft sein. Das ist kein Fehler des Models und kein Fehler des Verzeichnisses, sondern das Prinzip. Auf jeder Profilseite steht das Datum der letzten Prüfung; findest du einen toten Link, verschwindet er nach der nächsten Prüfung von selbst, und über die ${a(method, 'Prüfseite')} erfährst du, wie der Rhythmus aussieht.</p>
<h2>Woran du Fake-Probeabos erkennst</h2>
<p>Ein echtes Probeabo hat drei Eigenschaften: Der Link führt auf die Plattform selbst, die Laufzeit steht beim Einlösen dabei, und die Plattform, nicht eine fremde Seite, fragt nach deinen Daten. Alles andere ist kein Probeabo. Typische Fälschungen: eine „Verifizierung per Kreditkarte“ auf einer fremden Seite, ein „Testzugang“, der dich durch drei Umfragen und einen App-Download schleust, oder ein Angebot, das dir „alle Inhalte kostenlos“ verspricht. Letzteres meint Leaks, und Leaks gibt es hier nicht, aus Prinzip.</p>
<h2>Häufige Fragen kurz beantwortet</h2>
<p><strong>Kann ich mehrere Probeabos gleichzeitig nutzen?</strong> Ja, bei verschiedenen Models. Denselben Probelink kannst du nur einmal einlösen; ein zweites Konto dafür anzulegen verstößt gegen die Regeln der Plattform.</p>
<p><strong>Sieht das Model, dass ich nur das Probeabo nutze?</strong> Es sieht dich als Abonnent mit dem Vermerk, dass der Zugang über einen Probelink kam. Das ist normal und kein Grund für schlechtes Gewissen; dafür sind Probelinks da.</p>
<p><strong>Was kostet das Abo nach dem Probeabo?</strong> Den Preis legt das Model fest, und er steht beim Einlösen des Links auf der Plattform. Wir zeigen keine Preise, weil sie sich ständig ändern; ein Preis, der hier stünde, wäre in der Hälfte der Fälle schon falsch.</p>
<p><strong>Kann ich ein Probeabo vorzeitig beenden?</strong> Du kannst die Verlängerung jederzeit abschalten; der Zugang selbst bleibt bis zum Ende der Laufzeit bestehen. Ein vorzeitiges Ende gibt es nicht, es wäre auch sinnlos, weil es nichts kostet.</p>
<p><strong>Warum steht ein Model mit Probeabo nicht in der Liste?</strong> Entweder war der Link bei unserer letzten Prüfung ausgeschöpft, das Model hat den Eintrag entfernen lassen, oder die Altersprüfung ist nicht dokumentiert. Die Liste enthält nur, was wir selbst geöffnet haben.</p>
<h2>Wo du aktive Probeabos findest</h2>
<p>Die Liste ${a(trials, 'OnlyFans Probeabo')} enthält alle Models im Verzeichnis, deren Probelink wir bei der letzten Prüfung geöffnet haben, sortiert nach Aktivität und Vollständigkeit des Profils. Wer regional sucht, findet die Probeabos auch auf den Stadtseiten wie ${city('Berlin')} oder ${city('Wien')} an den Buttons der einzelnen Profile; wer sich erst einmal einen Überblick verschaffen will, beginnt bei den ${a(neu, 'neuesten Einträgen')} oder der ${a(best, 'Rangliste')} der vollständigsten Profile. Und wer lieber dauerhaft kostenlos folgt, ist bei den ${a(free, 'kostenlosen Seiten')} besser aufgehoben.</p>
<p>Zum Schluss der wichtigste Satz noch einmal, weil er die meisten Probleme löst: Nach dem Einlösen die automatische Verlängerung prüfen. Alles Weitere ist Geschmackssache.</p>`,
    },
    {
      slug: 'deutsche-onlyfans-szene-staedte',
      title: 'Die deutsche OnlyFans-Szene: Berlin, München, Hamburg und der Rest von DACH',
      description: 'Wie sich die OnlyFans-Szene über Berlin, München, Hamburg, das Rheinland, das Ruhrgebiet, Wien und Zürich verteilt, warum die Stadt beim Suchen zählt und wie die Stadtseiten hier funktionieren.',
      excerpt: 'Warum die Stadt bei der Suche nach Models zählt, was die großen Städte im deutschsprachigen Raum unterscheidet und wie die Stadtseiten dieses Verzeichnisses entstehen.',
      published: '2026-09-10',
      modified: '2026-09-10',
      author: AUTHOR,
      body: `
<p>„OnlyFans Berlin“, „OnlyFans München“, „OnlyFans Hamburg“: Die Suche nach Models aus einer bestimmten Stadt gehört zu den häufigsten Anfragen überhaupt, und die Plattform selbst kann sie nicht beantworten. Es gibt dort keinen Ortsfilter. Dieser Artikel erklärt, warum die Stadt trotzdem zählt, wie sich die Szene über den deutschsprachigen Raum verteilt und wie die Stadtseiten in diesem Verzeichnis zustande kommen.</p>
<h2>Warum die Stadt überhaupt zählt</h2>
<p>Drei Gründe. Erstens Sprache und Nähe: Ein Model aus der eigenen Stadt postet in der eigenen Sprache, kennt dieselben Orte und antwortet in derselben Zeitzone. Zweitens Vertrauen: Ein Account, der eine Stadt nennt und dazu passende Social-Profile verlinkt, ist leichter als echt zu erkennen als ein anonymer Account ohne Ort. Drittens Auswahl: Wer nach Stadt filtert, bekommt eine überschaubare Liste statt tausender Treffer. Für Models gilt das Umgekehrte: Die Stadtangabe ist eines der stärksten Signale, um von Leuten aus der Region gefunden zu werden.</p>
<h2>Berlin</h2>
<p>${city('Berlin')} ist die größte Stadt im deutschsprachigen Raum und zieht Models aus ganz Europa an. Die Berliner Liste ist entsprechend gemischt: viele Sprachen, viele Stile, ein hoher Anteil an Accounts, die auf Englisch und Deutsch posten. Wer Alt-, Goth- oder Tattoo-Ästhetik sucht, findet sie hier am ehesten; wer ein deutschsprachiges Model aus dem Kiez sucht, ebenfalls. Berlin ist außerdem die Stadt, in der die meisten Models mehrere Linktypen parallel führen: kostenlose Seite als Schaufenster, Probeabo, VIP-Seite.</p>
<h2>Hamburg</h2>
<p>${city('Hamburg')} ist Hafenstadt und Medienstandort, und die Hamburger Liste deckt die ganze Metropolregion ab, von Lübeck bis Lüneburg. Die Szene ist kleiner als in Berlin, aber die Profile sind oft vollständiger: Hamburg hat eine lange Tradition an Foto- und Medienproduktion, und man sieht das an der Qualität der Profilbilder und an der Zahl der Accounts mit verlinkten Social-Profilen.</p>
<h2>München</h2>
<p>${city('München')} ist die teuerste Stadt der Liste und die Landeshauptstadt Bayerns. Models aus dem Umland bis Augsburg und Rosenheim geben oft München als Basis an, weil die Stadt der Bezugspunkt der Region ist. Die Münchner Liste hat traditionell viele Fitness- und Glamour-Accounts; wer nach ${cat('fit', 'Fitness')} sucht, sollte hier anfangen. Bezahlte VIP-Seiten ohne kostenlose Vorstufe sind in München häufiger als anderswo.</p>
<h2>Köln, Düsseldorf, Bonn: das Rheinland</h2>
<p>${city('Köln')}, ${city('Düsseldorf')} und ${city('Bonn')} liegen so nah beieinander, dass viele Models für alle drei Städte posten. Köln ist Karnevals- und Cosplay-Hochburg, Düsseldorf Modestadt mit einer Schwäche für Glamour, Bonn die ruhigere Schwester. Wer im Rheinland sucht, sollte alle drei Listen ansehen; die Kategorie-Stadt-Kombinationen, etwa ${cat('cosplay', 'Cosplay')} in Köln, entstehen automatisch, sobald genug Models zusammenkommen.</p>
<h2>Frankfurt und Rhein-Main</h2>
<p>${city('Frankfurt')} ist Bankenstadt, Flughafen und Drehkreuz, und die Szene ist entsprechend international. Viele Models pendeln zwischen Frankfurt, Offenbach, ${city('Wiesbaden')} und Mainz; Englisch ist hier häufiger als in jeder anderen deutschen Stadt außer Berlin.</p>
<h2>Das Ruhrgebiet</h2>
<p>${city('Dortmund')}, ${city('Essen')}, ${city('Duisburg')}, ${city('Bochum')}: Im Ruhrgebiet verschwimmen die Stadtgrenzen, und viele Models geben schlicht die Stadt an, in der sie gemeldet sind, posten aber für die ganze Region. Die Szene ist bodenständig, mit vielen ${cat('girl-next-door', 'Girl-next-door')}-Accounts und wenig Studio-Inszenierung. Wer hier sucht, sollte die Nachbarstädte mitdenken.</p>
<h2>Stuttgart, Nürnberg und der Süden</h2>
<p>${city('Stuttgart')} ist das Zentrum Baden-Württembergs, ${city('Nürnberg')} das Zentrum Frankens, und ${city('Karlsruhe')} die Tech-Stadt am Oberrhein mit einer auffälligen Gamer- und Cosplay-Szene. Alle drei Listen sind kleiner als die der Metropolen, aber stabil: Models aus dem Süden bleiben oft lange im Verzeichnis und wechseln selten den Namen.</p>
<h2>Leipzig und Dresden</h2>
<p>${city('Leipzig')} ist die am schnellsten wachsende Stadt im Osten und hat eine lebendige Kreativszene; ${city('Dresden')} ist die Landeshauptstadt an der Elbe. Beide Listen sind jünger als die der westdeutschen Städte und wachsen mit jedem Datenlauf.</p>
<h2>Wien, Graz und Österreich</h2>
<p>${city('Wien')} ist mit Abstand die größte Szene Österreichs und die einzige, die mit deutschen Großstädten mithalten kann. Die Wiener Liste deckt auch das Umland bis Sankt Pölten und Baden ab. ${city('Graz')}, ${city('Linz')} und ${city('Salzburg')} sind kleiner; Salzburg ist durch die Nähe zu Bayern und den Tourismus besonders international.</p>
<h2>Zürich, Basel, Bern, Genf: die Schweiz</h2>
<p>${city('Zürich')} ist die größte Stadt der Schweiz und ihr Finanzzentrum; VIP-Seiten ohne kostenlose Vorstufe sind hier eher die Regel als die Ausnahme. ${city('Basel')} liegt im Dreiländereck, und Deutsch, Französisch und Englisch kommen auf denselben Accounts vor. ${city('Bern')} ist überschaubar, ${city('Genf')} französischsprachig; Models aus Genf erscheinen auch in der französischen Ausgabe dieses Verzeichnisses.</p>
<h2>Was die Stadtangabe nicht ist</h2>
<p>Die Stadt auf einer Profilseite ist keine Adresse und kein Treffpunkt. Sie ist die Angabe, die das Model selbst öffentlich macht, und sie dient der Suche, nicht dem Kontakt. Wir verlinken ausschließlich auf die offiziellen Seiten; wer versucht, über die Ortsangabe ein Model außerhalb der Plattform zu erreichen, verstößt gegen unsere Nutzungsbedingungen und in der Regel auch gegen die der Plattform. Umgekehrt gilt für Models: Wer die Stadt nicht nennen will, nennt sie nicht, und der Eintrag bleibt trotzdem bestehen, nur eben ohne Stadtseite.</p>
<h2>Drei Suchtipps</h2>
<p>Erstens: Die Nachbarstädte mitnehmen. Wer in Bochum sucht, findet in Essen und Dortmund dieselbe Region; wer in Bonn sucht, sollte Köln ansehen. Zweitens: Kategorie und Stadt kombinieren. Die Kombinationsseiten sind kurz, aber sie treffen genau, und sie existieren nur dort, wo wirklich mehrere Profile zusammenkommen. Drittens: Die Buttons lesen. Auf jeder Profilseite steht, ob das Model eine kostenlose Seite, ein Probeabo oder nur eine VIP-Seite führt; das spart den Klick auf die Plattform, wenn du ohnehin nur kostenlos folgen willst.</p>
<h2>Wie die Stadtseiten funktionieren</h2>
<p>Jede Stadtseite entsteht aus den Ortsangaben der Accounts selbst: Nennt ein Model eine Stadt aus unserer Liste, erscheint es dort. Wir raten nicht, und wir ordnen niemanden einer Stadt zu, die er oder sie nicht selbst angegeben hat. Eine Stadtseite wird erst dann für Suchmaschinen freigegeben, wenn mindestens sechs vollständige Profile vorliegen; darunter bleibt sie erreichbar, aber unsichtbar für die Suche. Kombinationen aus Kategorie und Stadt, etwa ${cat('tattooed', 'Tattoos')} in Berlin oder ${cat('milf', 'MILF')} in Hamburg, entstehen ab fünf Profilen automatisch. Die Details dazu stehen unter ${a(method, 'So prüfen wir')}.</p>
<p>Wer keine bestimmte Stadt im Kopf hat, startet am besten bei den ${a(free, 'kostenlosen Accounts')}, den ${a(trials, 'Probeabos')} oder der ${a(best, 'Rangliste')} der vollständigsten Profile und filtert von dort über die Stadt-Links auf jeder Seite weiter.</p>`,
    },
    {
      slug: 'onlyfans-sicher-nutzen-bezahlung-datenschutz',
      title: 'OnlyFans sicher nutzen: Bezahlung, Anonymität und Datenschutz',
      description: 'Was auf der Kartenabrechnung steht, welche Zahlungsmethoden funktionieren, wie viel Models von dir sehen, wie du dein Konto absicherst und warum du nie außerhalb der Plattform bezahlen solltest.',
      excerpt: 'Was auf der Abrechnung steht, welche Karten funktionieren, was Models von dir sehen und was nicht, wie du dein Konto absicherst und die eine Regel, die vor fast jedem Betrug schützt.',
      published: '2026-09-10',
      modified: '2026-09-10',
      author: AUTHOR,
      body: `
<p>Die häufigsten Fragen vor dem ersten Abo drehen sich nicht um Inhalte, sondern um Geld und Diskretion: Was steht auf der Abrechnung? Sieht das Model meinen Namen? Welche Karte funktioniert? Dieser Artikel beantwortet sie sachlich, ohne Panik und ohne Verharmlosung. Er ersetzt keine Rechtsberatung, aber er deckt das ab, was du vor der ersten Zahlung wissen solltest.</p>
<h2>Was auf der Kartenabrechnung steht</h2>
<p>Abbuchungen erscheinen auf der Abrechnung in der Regel unter dem Namen der Plattform, bei manchen Banken ergänzt um den Namen des Betreiberunternehmens, Fenix International. Eine neutrale oder verschleierte Bezeichnung gibt es nicht, und das ist Absicht: Zahlungsdienstleister verlangen, dass der Händlername erkennbar ist. Wer eine gemeinsame Abrechnung mit anderen Personen teilt, sollte das wissen, bevor er zahlt. Die Lösung ist keine Trickserei, sondern eine eigene Karte oder ein eigenes Konto für solche Ausgaben.</p>
<h2>Welche Zahlungsmethoden funktionieren</h2>
<p>Die Plattform akzeptiert Kredit- und Debitkarten der großen Anbieter, also Visa, Mastercard und einige weitere Kartennetze. Nicht akzeptiert werden PayPal, Sofortüberweisung, Kryptowährungen und Gutscheinkarten. Prepaid-Karten und viele virtuelle Einmalkarten werden häufig abgelehnt, weil die Plattform eine verifizierbare Karte mit Adresse verlangt. Am zuverlässigsten funktionieren Debitkarten von Banken und Neobanken, die eine eigene Kartennummer für Online-Zahlungen ausgeben; damit trennst du diese Ausgaben sauber von deinem Hauptkonto. Alle Preise werden in der Währung des Models angezeigt und in deine Währung umgerechnet; die Umrechnungsgebühr hängt von deiner Bank ab.</p>
<h2>Was Models von dir sehen</h2>
<p>Weniger, als die meisten denken. Ein Model sieht deinen Nutzernamen, deinen Anzeigenamen und dein Profilbild, falls du eines hochgeladen hast, sowie deine Nachrichten und Trinkgelder. Es sieht nicht deinen echten Namen, nicht deine E-Mail-Adresse, nicht deine Kartendaten und nicht deine Adresse. Wähle also einen Nutzernamen, der nichts über dich verrät, und lade kein Profilbild hoch, wenn du anonym bleiben willst. Die Plattform selbst kennt deine Daten natürlich; sie gibt sie aber nicht an Models weiter.</p>
<h2>Konto absichern</h2>
<ul>
<li><strong>Eigene E-Mail-Adresse.</strong> Nutze eine Adresse, die du sonst nirgends verwendest. Das schützt vor Datenlecks anderer Dienste und hält Benachrichtigungen aus deinem Hauptpostfach.</li>
<li><strong>Starkes, einmaliges Passwort.</strong> Ein Passwortmanager nimmt dir das ab. Passwörter, die du woanders auch nutzt, sind das häufigste Einfallstor.</li>
<li><strong>Zwei-Faktor-Authentifizierung.</strong> Die Plattform bietet sie an; schalte sie ein. Ein gestohlenes Passwort allein reicht dann nicht mehr, um dein Konto und deine hinterlegte Karte zu missbrauchen.</li>
<li><strong>Zahlungslimit prüfen.</strong> Die Plattform hat ein tägliches Ausgabenlimit, das du nicht anheben musst. Wer sich selbst Grenzen setzen will, kann bei der Bank zusätzlich ein Kartenlimit einstellen.</li>
<li><strong>Automatische Verlängerung im Blick behalten.</strong> Abos verlängern sich standardmäßig. Wer nur einen Monat oder ein ${a(trials, 'Probeabo')} will, schaltet die Verlängerung direkt nach dem Abschluss ab.</li>
</ul>
<h2>Datenschutz: was gespeichert wird</h2>
<p>Die Plattform speichert deine Registrierungsdaten, Zahlungsdaten über ihren Zahlungsdienstleister, deine Abos, Nachrichten und Nutzungsdaten. Als Nutzer in der EU hast du nach der DSGVO das Recht auf Auskunft und Löschung; die Plattform stellt dafür Formulare bereit. Was du selbst beeinflussen kannst: keine Klarnamen im Profil, keine identifizierenden Bilder, keine persönlichen Details in Nachrichten. Und was dieses Verzeichnis speichert, ist schnell erklärt: nichts. Keine Cookies, keine Konten, keine Tracker; Einzelheiten stehen in der ${a(h('datenschutz'), 'Datenschutzerklärung')}.</p>
<h2>Die eine Regel gegen fast jeden Betrug</h2>
<p>Zahle nie außerhalb der Plattform. Kein Model, das seriös arbeitet, verlangt Zahlungen per Überweisung, Gutscheinkarte, Kryptowährung oder über einen Messenger. Solche Aufforderungen kommen von Betrügern, die sich als Model ausgeben, oder von gehackten Accounts. Innerhalb der Plattform bist du durch deren Zahlungsabwicklung geschützt; außerhalb nicht. Dasselbe gilt für „Verifizierungen“, „Altersnachweise per Kreditkarte“ und „Testzugänge“ auf fremden Seiten: Die Plattform fragt nach deinen Daten, niemand sonst. Jeder Link in diesem Verzeichnis führt direkt auf die offizielle Seite des Models; wie wir das prüfen, steht unter ${a(method, 'So prüfen wir')}.</p>
<h2>Wenn etwas schiefgeht: Rückbuchung, Sperre, Support</h2>
<p>Der größte Fehler nach einer ungewollten Abbuchung ist die Rückbuchung über die Bank. Eine Rückbuchung führt auf der Plattform fast immer zur Sperre des Kontos, und zwar dauerhaft, weil die Plattform Rückbuchungen als Betrugsversuch wertet. Der richtige Weg ist der Support der Plattform: Abo kündigen, Verlängerung abschalten, bei doppelten oder fehlerhaften Abbuchungen ein Ticket eröffnen. Erstattungen sind selten, aber möglich, wenn ein technischer Fehler vorliegt. Eine Rückbuchung bleibt für echten Kartenmissbrauch reserviert, also für Abbuchungen, die du nicht selbst ausgelöst hast; in dem Fall sperrst du zuerst die Karte und meldest dann den Vorfall.</p>
<p>Ein zweiter häufiger Fall: Das Model hat den Account gelöscht, und ein laufendes Abo läuft weiter. Auch das regelt der Support; das Abo endet mit dem Account, und bereits gezahlte Beträge für nicht mehr verfügbare Inhalte werden auf Anfrage anteilig erstattet. In diesem Verzeichnis verschwindet ein gelöschter Account mit der nächsten Prüfung, sichtbar am Datum „Zuletzt geprüft“ auf jeder Profilseite.</p>
<h2>Checkliste vor der ersten Zahlung</h2>
<ol>
<li>Eigene E-Mail-Adresse, starkes Passwort, Zwei-Faktor-Authentifizierung aktiv.</li>
<li>Nutzername ohne Bezug zu deinem echten Namen, kein identifizierendes Profilbild.</li>
<li>Eine Karte, deren Abrechnung nur du siehst; Prepaid- und Einmalkarten vermeiden.</li>
<li>Vor dem Abo prüfen, was frei sichtbar ist: Bei ${a(free, 'kostenlosen Seiten')} kostet der Blick nichts, bei Probeabos die Laufzeit beachten.</li>
<li>Nach dem Abschluss die automatische Verlängerung prüfen und bei Bedarf abschalten.</li>
<li>Nie außerhalb der Plattform zahlen, nie Daten auf fremden Seiten „verifizieren“.</li>
</ol>
<p>Wer diese sechs Punkte beachtet, hat die realistischen Risiken abgedeckt. Der Rest ist Auswahl: die ${a(best, 'Rangliste')} für die vollständigsten Profile, ${a(neu, 'Neu')} für die jüngsten Einträge und die Stadtseiten wie ${city('Berlin')} oder ${city('Zürich')} für die Suche in der Nähe.</p>`,
    },
  ];
}
