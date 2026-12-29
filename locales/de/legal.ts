// Legal and trust pages (prompts/11 §Legal, docs/00 lever 8, docs/05 §C JMStV notes). Authored German, ≥150 words each so
// they can be indexed. §5 DDG data (Impressum) and the removal endpoint come from env; the domain never appears in source.
import type { StaticPage } from '@directory/core/site/types.ts';

const base = new URL((process.env.SITE_URL ?? 'http://localhost:4321/de').replace(/\/+$/, '') + '/').pathname;
const h = (slug: string): string => `${base}${slug}/`;
const email = process.env.CONTACT_EMAIL;
const mail = email ? `<a href="mailto:${email}">${email}</a>` : 'die auf der Kontaktseite genannte E-Mail-Adresse';
const env = (key: string, fallback: string): string => process.env[key] ?? fallback;
const esc = (s: string): string => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
// The suppression list is committed data (docs/02 §F); a static site cannot write it. The form posts to REMOVAL_ENDPOINT
// (an append-only endpoint that opens the suppression PR) and degrades to a pre-filled e-mail when none is configured.
const removalEndpoint = process.env.REMOVAL_ENDPOINT;
const formAction = removalEndpoint ?? (email ? `mailto:${email}?subject=${encodeURIComponent('Entfernung aus dem Verzeichnis')}` : '');

const imprintRows = [
  ['Betreiber', esc(env('ORG_NAME', 'ORG_NAME nicht gesetzt'))],
  ['Anschrift', esc(env('ORG_ADDRESS', 'ORG_ADDRESS nicht gesetzt')).replace(/\n|\\n/g, '<br>')],
  ['Vertreten durch', esc(env('ORG_REPRESENTATIVE', 'ORG_REPRESENTATIVE nicht gesetzt'))],
  ['E-Mail', email ? `<a href="mailto:${email}">${email}</a>` : 'CONTACT_EMAIL nicht gesetzt'],
  ['Telefon', esc(env('CONTACT_PHONE', 'CONTACT_PHONE nicht gesetzt'))],
  ['Register', esc(env('ORG_REGISTER', 'ORG_REGISTER nicht gesetzt'))],
  ['Umsatzsteuer-ID', esc(env('ORG_VAT', 'ORG_VAT nicht gesetzt'))],
  ['Verantwortlich für den Inhalt (§ 18 Abs. 2 MStV)', esc(env('ORG_EDITOR', env('ORG_REPRESENTATIVE', 'ORG_EDITOR nicht gesetzt')))],
];

export const statics: StaticPage[] = [
  {
    slug: 'so-pruefen-wir',
    title: 'So prüfen wir',
    h1: 'So prüfen wir',
    footerLabel: 'So prüfen wir',
    description: 'Wie ein Model in dieses Verzeichnis kommt, was wir von Hand prüfen, wie oft, und wann eine Seite für Suchmaschinen freigegeben wird. Der tatsächliche Prozess, kein Marketingtext.',
    body: `
<p>Diese Seite beschreibt, wie ein Model in das Verzeichnis kommt, was wir prüfen und wie oft. Es ist der tatsächliche Prozess, kein Marketingtext; weichen wir davon ab, ist das ein Fehler, den du über die <a href="${h('kontakt')}">Kontaktseite</a> melden kannst.</p>
<h2>Quelle und Altersnachweis</h2>
<p>Die Daten stammen aus Quellen, bei denen sich die Inhaberin oder der Inhaber des Accounts selbst registriert hat und bei denen die Quelle festhält, dass die Person volljährig ist. Ein Datensatz ohne diese Kennzeichnung und ohne benannte Quelle wird nirgends angezeigt: nicht auf einer Profilseite, nicht in einer Liste, nicht in einer Sitemap. Das ist keine Einstellung, sondern eine im Code verankerte Regel ohne Ausnahme und ohne Schalter.</p>
<h2>Gesperrte Begriffe</h2>
<p>Bestimmte Wörter und Wortverbindungen sind in Tags, Namen, Bios und in unseren eigenen Texten gesperrt, auf Deutsch wie auf Englisch und mit wie ohne Umlaute. Enthält ein Datensatz einen solchen Begriff, wird der Datensatz verworfen, nicht bereinigt. Taucht er in unserem eigenen Text auf, schlägt der Build fehl. Die Liste ist bewusst streng; wir lassen lieber ein harmloses Profil weg, als ein problematisches zu zeigen.</p>
<h2>Links</h2>
<p>Jeden offiziellen Link öffnen wir bei der Aufnahme von Hand und prüfen ihn danach in regelmäßigen Abständen erneut. Das Datum „Zuletzt geprüft“ auf der Profilseite ist dieses Datum. Wir verlinken ausschließlich die eigenen, offiziellen Seiten des Models; jeder Link ist als gesponsert gekennzeichnet und öffnet in einem neuen Tab. Wir hosten keine Inhalte und zeigen als Bild nur ein Profilfoto ohne explizite Darstellung.</p>
<h2>Was in Suchmaschinen erscheint</h2>
<p>Eine Profilseite wird erst für Suchmaschinen freigegeben, wenn der Datensatz vollständig genug ist: ein Bild, Name und Handle, mindestens ein offizieller Link und mindestens drei Angaben, die das Profil von anderen unterscheiden, etwa Stadt, Sprachen, Kategorien oder Aktivität. Dünnere Profile bleiben über die Listen erreichbar, werden aber von der Indexierung ausgenommen, bis die Daten vollständig sind. Stadt- und Kategorieseiten folgen derselben Logik: Sie werden erst freigegeben, wenn genug vollständige Profile vorliegen, eine Stadt ab sechs, eine Kategorie ab acht, eine Kombination aus beidem ab fünf.</p>
<h2>Die Rangliste</h2>
<p>Die <a href="${h('beste')}">Rangliste</a> ist maschinell und transparent: Vollständigkeit des Profils zu 40 Prozent, Aktivität zu 30, Alter der letzten Prüfung zu 20, Dauer im Verzeichnis zu 10 Prozent. Das ist eine Sortierung nach Datenqualität, keine Bewertung der Models.</p>
<h2>Aktualisierung und Entfernung</h2>
<p>Die Daten werden mehrmals täglich abgeglichen; Einzelheiten stehen unter <a href="${h('aktualisierung')}">Aktualisierung</a>. Models können ihren Eintrag jederzeit dauerhaft entfernen lassen, siehe <a href="${h('entfernung')}">Entfernung</a>. Die Sperre bleibt bei jedem weiteren Datenlauf bestehen.</p>`,
  },
  {
    slug: 'aktualisierung',
    title: 'Aktualisierung',
    h1: 'Wie oft wir aktualisieren',
    footerLabel: 'Aktualisierung',
    description: 'Der tatsächliche Rhythmus: Datenabgleich alle sechs Stunden, Neubau der Seiten bei Änderungen, Neuprüfung jedes Eintrags nach Plan. Was ein Änderungsdatum hier bedeutet.',
    body: `
<p>Ein Verzeichnis ist nur so gut wie sein Datum. Diese Seite nennt den tatsächlichen Rhythmus, damit du einordnen kannst, wie frisch eine Angabe ist.</p>
<h2>Datenabgleich</h2>
<p>Die Quellen werden alle sechs Stunden abgefragt. Neue Accounts kommen dazu, verschwundene werden entfernt, geänderte Angaben übernommen. Ändert sich für die deutsche Ausgabe nichts, wird sie nicht neu gebaut; ändert sich etwas, wird sie vollständig neu erzeugt. Es gibt keinen Zwischenzustand, in dem ein Teil der Seiten alt und ein Teil neu ist.</p>
<h2>Neuprüfung</h2>
<p>Jeder Eintrag wird nach einem rollierenden Plan erneut geprüft: Links geöffnet, Aktivität erfasst, Angaben abgeglichen. Das Datum „Zuletzt geprüft“ auf der Profilseite ist das Datum dieser Prüfung, nicht das Datum des letzten Seitenaufbaus. Beides bewusst getrennt: Ein Neubau ohne Datenänderung verändert kein Datum.</p>
<h2>Änderungsdaten</h2>
<p>Das Änderungsdatum, das wir Suchmaschinen melden, hängt am Inhalt der Seite: Es ändert sich nur, wenn sich der Inhalt tatsächlich geändert hat, etwa weil ein Link dazukam, ein Model die Stadt gewechselt hat oder sich die Reihenfolge einer Liste verschoben hat. Ein Seitenaufbau ohne Änderung meldet kein neues Datum. So bleibt das Signal ehrlich.</p>
<h2>Was nicht sofort sichtbar ist</h2>
<p>Ein Umzug, ein neuer Probelink oder ein gelöschter Account brauchen bis zur nächsten Prüfung, um hier anzukommen. Findest du etwas Veraltetes, hilft ein Hinweis über die <a href="${h('kontakt')}">Kontaktseite</a>; eine Entfernung beantragst du unter <a href="${h('entfernung')}">Entfernung</a>, sie wirkt spätestens mit dem nächsten Datenlauf.</p>`,
  },
  {
    slug: 'entfernung',
    title: 'Entfernung aus dem Verzeichnis',
    h1: 'Eintrag entfernen lassen',
    footerLabel: 'Entfernung',
    description: 'Du bist Model und möchtest deinen Eintrag aus diesem Verzeichnis entfernen lassen? Formular ausfüllen, Nachweis anhängen, die Sperre ist dauerhaft und wirkt spätestens mit dem nächsten Datenlauf.',
    body: `
<p>Du bist das Model hinter einem Eintrag und möchtest ihn entfernen lassen? Das geht ohne Begründung, ist dauerhaft und kostet nichts. Fülle das Formular aus; wir brauchen den Handle, damit wir den richtigen Account sperren, und einen einfachen Nachweis, dass du über den Account verfügst.</p>
<h2>So läuft es ab</h2>
<ol>
<li>Du schickst das Formular ab. Als Nachweis reicht eine Nachricht von deinem Plattform-Account oder ein Post mit einem Stichwort, das wir dir nennen.</li>
<li>Wir tragen den Account in die Sperrliste ein. Die Liste speichert nur einen Hash aus Plattform und Handle, keinen Namen und keine Adresse.</li>
<li>Mit dem nächsten Datenlauf, spätestens innerhalb von 24 Stunden, verschwindet die Seite. Die Adresse antwortet danach mit „410 Gone“, und Suchmaschinen entfernen sie aus dem Index.</li>
</ol>
<p>Die Sperre überlebt jeden weiteren Datenlauf und jede neue Quelle. Ein entfernter Eintrag kommt nicht zurück, auch nicht, wenn derselbe Account später in einer anderen Quelle auftaucht.</p>
<form method="post" action="${formAction}"${removalEndpoint ? '' : ' enctype="text/plain"'} class="form">
<p><label for="platform">Plattform</label><br><select id="platform" name="platform" required><option value="onlyfans">OnlyFans</option><option value="fansly">Fansly</option><option value="other">Andere</option></select></p>
<p><label for="handle">Nutzername (Handle, ohne @)</label><br><input id="handle" name="handle" required pattern="[A-Za-z0-9_.]{2,64}" autocomplete="off"></p>
<p><label for="url">Adresse deines Eintrags hier (optional)</label><br><input id="url" name="url" type="url" inputmode="url"></p>
<p><label for="email">Deine E-Mail-Adresse für Rückfragen</label><br><input id="email" name="email" type="email" required autocomplete="email"></p>
<p><label for="proof">Nachweis oder Anmerkung</label><br><textarea id="proof" name="proof" rows="4"></textarea></p>
<input type="hidden" name="locale" value="de">
<p><button type="submit">Entfernung beantragen</button></p>
</form>
<p>Die Angaben aus dem Formular verwenden wir ausschließlich für die Bearbeitung des Antrags und löschen sie nach Abschluss; Einzelheiten stehen in der <a href="${h('datenschutz')}">Datenschutzerklärung</a>. Für Urheberrechtsfragen zu einzelnen Bildern gibt es die <a href="${h('dmca')}">DMCA-Seite</a>.</p>`,
  },
  {
    slug: 'dmca',
    title: 'DMCA und Urheberrecht',
    h1: 'DMCA und Urheberrecht',
    footerLabel: 'DMCA',
    description: 'Wir hosten keine Inhalte und verlinken keine Leaks. So meldest du ein Profilbild oder einen Link, der deine Rechte verletzt, und was danach passiert.',
    body: `
<p>Dieses Verzeichnis hostet keine Videos, keine Galerien und keine Kopien bezahlter Inhalte. Pro Model zeigen wir ein einzelnes Profilbild ohne explizite Darstellung, das aus einer Quelle stammt, bei der sich das Model selbst registriert hat. Alles andere liegt auf der offiziellen Seite des Models und unterliegt dort deren Bedingungen.</p>
<h2>Eine Rechtsverletzung melden</h2>
<p>Bist du Rechteinhaber und ein Profilbild oder ein Link auf dieser Seite verletzt deine Rechte, schreib an ${mail} mit dem Betreff „DMCA“. Wir brauchen die Adresse der betroffenen Seite hier, eine Beschreibung des geschützten Werks, deinen Namen und eine Kontaktmöglichkeit sowie die Erklärung, dass du in gutem Glauben handelst und zur Meldung berechtigt bist. Eine elektronische Unterschrift reicht.</p>
<h2>Was danach passiert</h2>
<p>Wir prüfen die Meldung innerhalb von zwei Werktagen und entfernen das Bild oder den Eintrag, wenn die Angaben schlüssig sind. Der Eintrag verschwindet mit dem nächsten Datenlauf; die Adresse antwortet danach mit „410 Gone“. Handelt es sich um deinen eigenen Account, ist die <a href="${h('entfernung')}">Entfernungsseite</a> der schnellere Weg, denn dort brauchen wir keine urheberrechtliche Begründung.</p>
<h2>Leaks</h2>
<p>Wir listen keine Seiten, die mit gestohlenen oder weiterverbreiteten Inhalten arbeiten, und nehmen keine Links zu solchen Seiten auf. Wer uns auf ein Model hinweist, dessen Inhalte anderswo ohne Erlaubnis verbreitet werden, erreicht uns über die <a href="${h('kontakt')}">Kontaktseite</a>; helfen können wir dort allerdings nur mit dem, was auf unseren eigenen Seiten steht.</p>`,
  },
  {
    slug: 'kontakt',
    title: 'Kontakt',
    h1: 'Kontakt',
    footerLabel: 'Kontakt',
    description: 'So erreichst du uns: für Korrekturen an einem Eintrag, Entfernungswünsche, Urheberrechtsfragen und alles andere. Wir antworten in der Regel innerhalb von zwei Werktagen.',
    body: `
<p>Der schnellste Weg ist eine E-Mail an ${mail}. Wir antworten in der Regel innerhalb von zwei Werktagen, auf Deutsch oder Englisch.</p>
<h2>Was wohin gehört</h2>
<ul>
<li><strong>Dein eigener Eintrag soll weg:</strong> Nutze das Formular unter <a href="${h('entfernung')}">Entfernung</a>. Das ist dauerhaft und braucht keine Begründung.</li>
<li><strong>Ein Link ist tot oder eine Angabe falsch:</strong> Schreib uns die Adresse der Seite und was nicht stimmt. Wir korrigieren den Datensatz beim nächsten Lauf.</li>
<li><strong>Urheberrecht:</strong> Siehe <a href="${h('dmca')}">DMCA</a>, dort steht, welche Angaben wir für eine Meldung brauchen.</li>
<li><strong>Datenschutz:</strong> Auskunft, Löschung und Widerspruch beantwortet dieselbe Adresse; die Grundlagen stehen in der <a href="${h('datenschutz')}">Datenschutzerklärung</a>.</li>
<li><strong>Presse und Kooperationen:</strong> Ebenfalls per E-Mail. Bezahlte Platzierungen in Listen gibt es nicht, auch nicht auf Anfrage.</li>
</ul>
<h2>Antwortzeiten</h2>
<p>Wir sind ein kleines Team und bearbeiten Anfragen in der Reihenfolge des Eingangs, Entfernungswünsche allerdings vorrangig. Melde dich ruhig noch einmal, wenn nach fünf Werktagen keine Antwort da ist; gelegentlich landen Nachrichten im Spam-Ordner, auf beiden Seiten.</p>
<p>Was wir nicht beantworten: Fragen zu Preisen, Inhalten oder Verfügbarkeit einzelner Models. Diese Dinge legen die Models auf ihren offiziellen Seiten fest, und dort erreichst du sie auch direkt. Die Betreiberangaben nach § 5 DDG stehen im <a href="${h('impressum')}">Impressum</a>.</p>`,
  },
  {
    slug: 'impressum',
    title: 'Impressum',
    h1: 'Impressum',
    footerLabel: 'Impressum',
    description: 'Angaben gemäß § 5 DDG und § 18 MStV: Betreiber, Anschrift, Kontakt, Register und Verantwortliche für den Inhalt dieses Verzeichnisses.',
    body: `
<p>Angaben gemäß § 5 Digitale-Dienste-Gesetz (DDG) und § 18 Abs. 2 Medienstaatsvertrag (MStV).</p>
<table class="data"><tbody>${imprintRows.map(([k, v]) => `<tr><th scope="row">${k}</th><td>${v}</td></tr>`).join('')}</tbody></table>
<h2>Jugendschutz</h2>
<p>Dieses Angebot richtet sich ausschließlich an Erwachsene. Es enthält keine pornografischen Darstellungen und hostet keine Medien; gezeigt werden Profilbilder ohne explizite Darstellung sowie Sachangaben zu Accounts, die auf Plattformen mit eigener Altersverifikation liegen. Die Seiten sind mit dem RTA-Label und dem Meta-Tag „rating: adult“ gekennzeichnet, damit Jugendschutzprogramme sie erkennen und filtern können. Ein Hinweis auf die Altersbeschränkung erscheint auf jeder Seite. Jugendschutzbeauftragte oder -beauftragter im Sinne von § 7 JMStV: ${esc(env('ORG_YOUTH_PROTECTION', 'ORG_YOUTH_PROTECTION nicht gesetzt'))}.</p>
<h2>Haftung für Links</h2>
<p>Alle Links zu Models führen auf fremde Seiten, auf deren Inhalte wir keinen Einfluss haben. Für diese Inhalte ist ausschließlich die jeweilige Anbieterin oder der jeweilige Anbieter verantwortlich. Die verlinkten Seiten wurden zum Zeitpunkt der Verlinkung geprüft; wird uns eine Rechtsverletzung bekannt, entfernen wir den Link umgehend. Meldungen nimmt die <a href="${h('kontakt')}">Kontaktseite</a> entgegen.</p>
<h2>Marken</h2>
<p>OnlyFans ist eine Marke von Fenix International Limited, Fansly eine Marke von Select Media LLC. Beide werden hier ausschließlich beschreibend verwendet; dieses Verzeichnis steht in keiner Verbindung zu den genannten Unternehmen und wird von ihnen weder betrieben noch unterstützt.</p>
<h2>Streitbeilegung</h2>
<p>Zur Teilnahme an Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle sind wir nicht verpflichtet und nicht bereit.</p>`,
  },
  {
    slug: 'datenschutz',
    title: 'Datenschutzerklärung',
    h1: 'Datenschutz',
    footerLabel: 'Datenschutz',
    description: 'Keine Cookies, keine Tracker, keine Drittanbieter-Skripte. Was beim Aufruf dieser Seiten verarbeitet wird, was im Entfernungsformular passiert und welche Rechte du nach der DSGVO hast.',
    body: `
<p>Kurzfassung: Diese Seiten setzen keine Cookies, laden keine Skripte von Drittanbietern und nutzen keine Werbenetzwerke. Was beim Aufruf anfällt, sind die technisch nötigen Serverprotokolle. Persönliche Daten geben nur Models ein, die einen Eintrag entfernen lassen wollen, und auch die nur im Umfang dieses Antrags.</p>
<h2>Verantwortlicher</h2>
<p>Verantwortlich im Sinne der DSGVO ist der im <a href="${h('impressum')}">Impressum</a> genannte Betreiber. Anfragen zum Datenschutz richtest du an ${mail}.</p>
<h2>Serverprotokolle</h2>
<p>Beim Aufruf einer Seite verarbeitet der Hosting-Anbieter die IP-Adresse, den Zeitpunkt, die aufgerufene Adresse, den Referrer und den Browser-Typ in Protokollen, um den Betrieb abzusichern und Störungen zu erkennen (Art. 6 Abs. 1 lit. f DSGVO). Die Protokolle werden nach spätestens 30 Tagen gelöscht. Die Seiten werden bei Railway Corp. in den USA gehostet; die Übermittlung stützt sich auf die Standardvertragsklauseln der EU-Kommission.</p>
<h2>Keine Cookies, keine Analyse durch Dritte</h2>
<p>Es werden keine Cookies gesetzt und keine Daten im Browser gespeichert. Eine eventuelle Reichweitenmessung läuft ausschließlich auf eigener Infrastruktur, ohne Cookies, ohne Fingerprinting und ohne Weitergabe an Dritte; Einzelheiten stehen auf der <a href="${h('cookies')}">Cookie-Seite</a>.</p>
<h2>Entfernungsformular</h2>
<p>Wenn du das Formular unter <a href="${h('entfernung')}">Entfernung</a> absendest, verarbeiten wir Plattform, Nutzername, E-Mail-Adresse und deinen Nachweis ausschließlich, um den Antrag zu bearbeiten (Art. 6 Abs. 1 lit. b und f DSGVO). Nach Abschluss löschen wir diese Angaben. Dauerhaft gespeichert wird nur ein Hash aus Plattform und Nutzername in der Sperrliste, aus dem sich der Name nicht zurückrechnen lässt; er sorgt dafür, dass der Eintrag nicht wiederkommt.</p>
<h2>Daten der gelisteten Models</h2>
<p>Die Profildaten stammen aus Quellen, bei denen sich die Models selbst registriert haben und die eine Volljährigkeit festhalten. Wir verarbeiten Name, Nutzername, Stadt, Land, Sprachen, Kategorien, Aktivität, Links und ein Profilbild, um das Verzeichnis zu betreiben (Art. 6 Abs. 1 lit. f DSGVO). Models können jederzeit widersprechen; die Entfernung ist dauerhaft und kostenlos.</p>
<h2>Deine Rechte</h2>
<p>Du hast das Recht auf Auskunft, Berichtigung, Löschung, Einschränkung der Verarbeitung, Datenübertragbarkeit und Widerspruch (Art. 15 bis 21 DSGVO) sowie das Recht, dich bei einer Aufsichtsbehörde zu beschweren. Alle Anfragen beantwortet ${mail} innerhalb eines Monats.</p>`,
  },
  {
    slug: 'agb',
    title: 'Nutzungsbedingungen',
    h1: 'Nutzungsbedingungen',
    footerLabel: 'AGB',
    description: 'Was du hier darfst und was nicht: 18+, keine Gewähr für fremde Seiten, keine Weiterverbreitung von Profildaten, keine automatisierte Abfrage. Kurz und in einfachem Deutsch.',
    body: `
<p>Diese Bedingungen gelten für die Nutzung dieses Verzeichnisses. Sie sind bewusst kurz; wir verkaufen nichts, und du musst nirgends zustimmen, um die Seiten zu lesen.</p>
<h2>Altersgrenze</h2>
<p>Das Angebot richtet sich ausschließlich an Personen ab 18 Jahren. Mit dem Aufruf bestätigst du, volljährig zu sein. Die verlinkten Plattformen führen eigene Altersprüfungen durch; deren Bedingungen gelten dort zusätzlich.</p>
<h2>Was das Verzeichnis ist und was nicht</h2>
<p>Wir listen öffentlich verfügbare Sachangaben zu Accounts und verlinken auf deren offizielle Seiten. Wir hosten keine Inhalte, verkaufen keine Abos und wickeln keine Zahlungen ab. Jede Entscheidung, einem Account zu folgen oder ein Abo abzuschließen, triffst du auf der Plattform des Models, zu deren Bedingungen und Preisen. Angaben zu Aktivität, Links und Kategorien sind Momentaufnahmen vom Datum der letzten Prüfung; für ihre Richtigkeit zu jedem späteren Zeitpunkt übernehmen wir keine Gewähr.</p>
<h2>Fremde Seiten</h2>
<p>Für Inhalte, Preise und Verfügbarkeit der verlinkten Seiten sind ausschließlich deren Betreiber verantwortlich. Links sind als gesponsert gekennzeichnet; wir erhalten keine Vergütung für einzelne Klicks, und die Reihenfolge in Listen ist nicht käuflich.</p>
<h2>Was nicht erlaubt ist</h2>
<p>Das automatisierte Abrufen, Kopieren oder Weiterverbreiten der Profildaten und Bilder außerhalb der üblichen Nutzung durch Suchmaschinen ist nicht gestattet. Ebenso wenig darfst du Angaben von hier nutzen, um Models außerhalb der Plattform zu kontaktieren oder ihre Inhalte ohne Erlaubnis zu verbreiten.</p>
<h2>Änderungen</h2>
<p>Wir können diese Bedingungen anpassen; die jeweils aktuelle Fassung steht auf dieser Seite. Es gilt deutsches Recht. Fragen beantwortet die <a href="${h('kontakt')}">Kontaktseite</a>.</p>`,
  },
  {
    slug: 'cookies',
    title: 'Cookies',
    h1: 'Cookies: keine',
    footerLabel: 'Cookies',
    description: 'Diese Seiten setzen keine Cookies und speichern nichts in deinem Browser. Deshalb gibt es auch kein Cookie-Banner. Was das für dich bedeutet und wie du es selbst prüfen kannst.',
    body: `
<p>Diese Seiten setzen keine Cookies, keine Local-Storage-Einträge und keine anderen Kennungen in deinem Browser. Es gibt keine Werbe-Tags, keine Social-Media-Buttons mit Tracking und keine Skripte von Drittanbietern. Deshalb siehst du hier auch kein Cookie-Banner: Wo nichts gespeichert wird, gibt es nichts, dem du zustimmen müsstest.</p>
<h2>Warum das so ist</h2>
<p>Ein Verzeichnis braucht keine Nutzerkonten, keine Warenkörbe und keine Personalisierung. Alles, was du hier siehst, ist für alle gleich und wird als fertige Seite ausgeliefert. Auf Tracking zu verzichten ist damit keine Großzügigkeit, sondern einfach die passende Technik; nebenbei laden die Seiten dadurch schneller.</p>
<h2>Reichweitenmessung</h2>
<p>Falls wir messen, wie oft Seiten aufgerufen werden, geschieht das ausschließlich auf eigener Infrastruktur, ohne Cookies, ohne Fingerprinting und ohne Weitergabe an Dritte; die IP-Adresse wird dabei nicht gespeichert. Sollte sich daran etwas ändern, steht es zuerst hier und in der <a href="${h('datenschutz')}">Datenschutzerklärung</a>.</p>
<h2>Selbst prüfen</h2>
<p>Öffne die Entwicklerwerkzeuge deines Browsers, Bereich „Anwendung“ oder „Speicher“, und sieh unter Cookies und Local Storage nach: Für diese Adresse sollte dort nichts stehen. Findest du doch etwas, ist das ein Fehler, den wir über die <a href="${h('kontakt')}">Kontaktseite</a> gern erfahren.</p>`,
  },
];
