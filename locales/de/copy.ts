// Every user-facing German string (docs/01: no hardcoded text anywhere else). Tone: direct, plain, `du`,
// at most one exclamation mark per page. Hub prose is built from live slots (counts, top tags, cities, combos)
// plus the authored city/category blurbs, so no two pages share a paragraph with only the name swapped.
import type { BestSlots, CategorySlots, CitySlots, ComboSlots, Faq, HomeSlots, HubSlots, NewSlots, SiteCopy } from '@directory/core/site/types.ts';
import { categoryById } from './categories.ts';
import { cityByLabel } from './cities.ts';

/** Deterministic opener choice from the 0–11 `variant` every hub slot carries. */
const pick = <T>(variants: T[], s: { variant: number }): T => variants[s.variant % variants.length]!;
const list = (items: string[]): string => (items.length < 2 ? items.join('') : `${items.slice(0, -1).join(', ')} und ${items[items.length - 1]}`);
const a = (href: string, text: string): string => `<a href="${href}">${text}</a>`;
const DACH = 'aus Deutschland, Österreich und der Schweiz';
const blurbOfCity = (label: string): string => cityByLabel.get(label)?.blurb ?? '';
const blurbOfCategory = (id: string): string => categoryById.get(id as never)?.blurb ?? '';
const countryOf = (label: string): string => ({ DE: 'Deutschland', AT: 'Österreich', CH: 'der Schweiz' })[cityByLabel.get(label)?.country ?? 'DE']!;

/** "{n} Accounts führen eine kostenlose Seite, {m} bieten ein Probeabo an" — omits what is zero, links both hubs. */
function linkTypesSentence(s: HubSlots): string {
  const parts: string[] = [];
  if (s.freeCount) parts.push(`${s.freeCount} ${s.freeCount === 1 ? 'Account führt' : 'Accounts führen'} eine ${a(s.hrefs.free, 'kostenlose Seite')}`);
  if (s.trialCount) parts.push(`${s.trialCount} ${s.trialCount === 1 ? 'bietet' : 'bieten'} ein ${a(s.hrefs.trials, 'Probeabo')} an`);
  if (parts.length === 0) return `Keiner dieser Accounts führt derzeit eine ${a(s.hrefs.free, 'kostenlose Seite')} oder ein ${a(s.hrefs.trials, 'Probeabo')}; die Links führen direkt zur bezahlten Seite.`;
  return `${parts.join(', ')}; was die Unterschiede sind, steht auf den beiden Hubs.`;
}

const methodSentence = (s: HubSlots): string => `Wie ein Account in diese Liste kommt und was wir prüfen, steht unter ${a(s.hrefs.method, 'So prüfen wir')}.`;

const cityFaq = (s: CitySlots): Faq[] => [
  { q: `Woher stammt die Ortsangabe ${s.city.label}?`, a: `Aus den öffentlichen Angaben des Accounts, bei der Aufnahme geprüft und bei jeder Neuprüfung kontrolliert. Nennt ein Model nur ein Land, tragen wir kein Rätsel-Stadtfeld ein; auf dieser Seite stehen nur Accounts, die ${s.city.label} selbst angeben.` },
  { q: `Wie viele OnlyFans Models aus ${s.city.label} gibt es hier?`, a: `Aktuell ${s.count}, davon ${s.indexableCount} mit vollständigem Profil. Die Zahl ändert sich mit jedem Datenlauf; Accounts, die verschwinden, werden entfernt, neue kommen dazu.` },
  { q: `Sind die Links zu den Models ${s.city.locative} kostenlos?`, a: `${s.freeCount} der ${s.count} Accounts führen eine kostenlose Seite, ${s.trialCount} bieten ein Probeabo. Jeder Link führt zur offiziellen Seite des Models; was dort kostet, entscheidet das Model, nicht wir.` },
];

const categoryFaq = (s: CategorySlots): Faq[] => [
  { q: `Was bedeutet ${s.category.label} in diesem Verzeichnis?`, a: blurbOfCategory(s.category.id) },
  { q: `Wer vergibt die Kategorie ${s.category.label}?`, a: 'Wir, nach einem Blick auf den öffentlichen Feed und die Selbstbeschreibung des Models. Die Kategorien stammen aus einer festen Liste, die in allen sechs Sprachausgaben gleich ist; eigene Hashtags der Models übernehmen wir nicht.' },
  { q: `Kann ein ${s.category.label}-Model auch in anderen Kategorien stehen?`, a: `Ja, ein Account trägt meist zwei bis vier Kategorien und erscheint auf jeder davon. ${s.topCities.length ? `Die meisten ${s.category.label}-Models kommen derzeit aus ${list(s.topCities.slice(0, 3))}.` : 'Sobald genug Models aus einer Stadt zusammenkommen, gibt es zusätzlich eine eigene Seite für diese Kombination.'}` },
];

const comboFaq = (s: ComboSlots): Faq[] => [
  { q: `Wie viele ${s.category.label} OnlyFans Models gibt es ${s.city.locative}?`, a: `Derzeit ${s.count}, alle geprüft, mit direktem Link zur offiziellen Seite. Diese Seite existiert nur, weil genug Models aus ${s.city.label} die Kategorie ${s.category.label} tragen; fällt die Zahl, wird sie wieder eingezogen.` },
  { q: `Was ist der Unterschied zur Seite ${s.category.label} und zur Seite ${s.city.label}?`, a: `Die Kategorieseite listet alle ${s.category.label}-Models ${DACH}, die Stadtseite alle Models ${s.city.locative} über alle Kategorien. Hier steht nur die Schnittmenge.` },
  { q: `Gibt es kostenlose ${s.category.label} Accounts ${s.city.locative}?`, a: `${s.freeCount} der ${s.count} Accounts hier führen eine kostenlose Seite, ${s.trialCount} ein Probeabo. Die Buttons auf den Profilseiten zeigen genau, was ein Model anbietet.` },
];

export const copy: SiteCopy = {
  siteName: 'Kostenlose OnlyFans Models',
  toc: 'Auf dieser Seite',
  skip: 'Zum Inhalt springen',
  navLabel: 'Hauptnavigation',
  footerNavLabel: 'Rechtliches und Service',
  crumbsLabel: 'Navigationspfad',
  homeLabel: 'Start',
  nav: { free: 'Free OnlyFans', trials: 'Probeabos', new: 'Neu', best: 'Beste', magazine: 'Magazin' },
  disclaimer: 'Unabhängiges Verzeichnis. Keine Verbindung zu OnlyFans, Fenix International Ltd., Fansly oder einer anderen genannten Plattform; Markennamen werden ausschließlich beschreibend verwendet und gehören ihren Inhabern. Wir hosten keine Inhalte, alle Links führen zu den offiziellen Seiten der Models. Nur für Erwachsene.',
  copyright: (year, org) => `© ${year} ${org}`,
  age: {
    text: 'Dieses Verzeichnis richtet sich ausschließlich an Erwachsene. Es zeigt keine expliziten Inhalte und hostet keine Medien; alle Links führen zu den offiziellen Seiten der Models, die eigene Altersprüfungen durchführen. Wenn du unter 18 bist, verlasse diese Seite.',
    confirm: 'Ich bin mindestens 18 Jahre alt',
    leave: 'Verlassen',
  },
  linkLabels: { free: 'Kostenlose Seite', trial: 'Probeabo', vip: 'VIP-Seite' },
  platform: { onlyfans: 'OnlyFans', fansly: 'Fansly', other: 'Eigene Plattform' },
  activity: { online: 'Online bei der letzten Prüfung', recent: 'Kürzlich aktiv', unknown: 'Unbekannt' },
  cardAlt: (name, handle, city) => `${name} (@${handle})${city ? `, Model aus ${city}` : ''}`,
  mainAlt: (name, handle) => `Profilbild von ${name} (@${handle})`,
  monthYear: (iso) => new Date(iso).toLocaleDateString('de', { month: 'long', year: 'numeric', timeZone: 'UTC' }),
  descriptionPad: 'Geprüfte Accounts, keine Leaks, nur offizielle Links.',
  pager: { nav: 'Seiten', prev: 'Zurück', next: 'Weiter', current: (n, total) => `Seite ${n} von ${total}` },
  headings: {
    creators: 'Models',
    combosInCity: (c) => `Kategorien in ${c.label}`,
    combosInCategory: (c) => `${c.label} nach Stadt`,
    otherCities: 'Weitere Städte',
    otherCategories: 'Weitere Kategorien',
    cities: 'Städte',
    categories: 'Kategorien',
    faq: 'Häufige Fragen',
    related: 'Ähnliche Models',
    socials: 'Social Media',
    data: 'Profildaten',
    ranked: 'Die Rangliste',
    articles: 'Artikel',
    newest: 'Neueste Models',
  },
  rows: { platform: 'Plattform', city: 'Stadt', country: 'Land', languages: 'Sprachen', tags: 'Kategorien', activity: 'Aktivität', firstSeen: 'Gelistet seit', lastVerified: 'Zuletzt geprüft' },
  removal: { text: 'Du bist das Model auf dieser Seite und möchtest den Eintrag entfernen lassen?', label: 'Zur Entfernung' },

  // --- home (docs/03 §1, prompts/11 §Copy deck) -------------------------------------------------------------
  home: {
    h1: 'Deutsche OnlyFans Models',
    lead: (s) => `${s.count} geprüfte OnlyFans Models ${DACH}, sortiert nach Stadt und Kategorie, mit direktem Link zur offiziellen Seite.`,
    intro: (s) => [
      `Dieses Verzeichnis listet ${s.count} deutsche OnlyFans Models aus dem gesamten DACH-Raum, davon ${s.freeCount} mit kostenloser Seite und ${s.trialCount} mit Probeabo. Jeder Eintrag ist ein eigener, geprüfter Datensatz: Stadt, Sprachen, Kategorien, Aktivität und die offiziellen Links, so wie sie bei der letzten Prüfung funktioniert haben. Wir hosten keine Inhalte und zeigen keine expliziten Bilder; wir helfen dir, das passende Profil zu finden, und schicken dich dann zur offiziellen Seite.`,
      `Du kannst nach ${s.cities} Städten und ${s.categories} Kategorien filtern, die neuesten Einträge unter ${a(s.hrefs.new, 'Neu')} durchsehen oder direkt zu den ${a(s.hrefs.free, 'kostenlosen Accounts')} und ${a(s.hrefs.trials, 'Probeabos')} springen.${s.topTags.length ? ` Die häufigsten Kategorien im Moment: ${list(s.topTags)}.` : ''}${s.topCities.length ? ` Die meisten Models kommen aus ${list(s.topCities.slice(0, 3))}.` : ''}`,
    ],
    sections: (s) => [
      {
        heading: 'Warum die Suche auf der Plattform nicht funktioniert',
        html: [
          '<p>Die Suche von OnlyFans findet Accounts nur über den exakten Nutzernamen. Es gibt keinen Filter nach Stadt, Sprache oder Stil, keine Kategorien, keine Möglichkeit, gezielt nach kostenlosen Seiten oder Probeabos zu suchen. Wer ein deutschsprachiges Model aus der eigenen Region sucht, ist auf Zufall, Social Media oder Sammelseiten angewiesen, von denen viele mit gestohlenen Inhalten arbeiten.</p>',
          `<p>Dieses Verzeichnis löst genau das: Jedes Model hat eine eigene Seite mit geprüften Fakten, jede Stadt und jede Kategorie eine eigene Liste, und wo genug Models zusammenkommen, gibt es auch die Kombination, etwa ${a(s.hrefs.home, 'Fitness in Berlin')}. Alles ist statisch, schnell und ohne Login nutzbar. Was wir nicht tun: Inhalte zeigen, Inhalte hosten oder irgendetwas zwischen dich und die offizielle Seite stellen.</p>`,
        ],
      },
      {
        heading: 'So prüfen wir',
        html: [
          '<p>Jeder Eintrag durchläuft dieselben Schritte, bevor er hier erscheint, und dieselben Schritte noch einmal bei jeder Neuprüfung:</p>',
          `<ul><li><strong>Volljährigkeit:</strong> Nur Accounts mit dokumentierter Altersprüfung und benannter Quelle werden überhaupt verarbeitet. Fehlt das, wird der Datensatz verworfen, nicht nachgebessert.</li><li><strong>Gesperrte Begriffe:</strong> Eine feste Liste verbotener Wörter gilt für Tags, Namen, Bios und unsere eigenen Texte. Ein Treffer entfernt den Datensatz komplett.</li><li><strong>Offizielle Links:</strong> Jeder Link wird bei Aufnahme geöffnet und regelmäßig neu geprüft; das Datum steht auf jeder Profilseite.</li><li><strong>Vollständigkeit:</strong> Ein Profil erscheint erst in Suchmaschinen, wenn Bild, Name, Link und mindestens drei unterscheidende Angaben vorhanden sind.</li><li><strong>Opt-out:</strong> Models können ihren Eintrag jederzeit dauerhaft entfernen lassen; die Sperre überlebt jeden Datenlauf.</li></ul>`,
          `<p>Die ausführliche Fassung mit allen Schwellenwerten steht unter ${a(s.hrefs.method, 'So prüfen wir')}.</p>`,
        ],
      },
      {
        heading: 'Keine Leaks, keine kopierten Inhalte',
        html: [
          '<p>Hier gibt es keine „Leaks“, keine heruntergeladenen Bilder und keine Videos, weder kostenlos noch bezahlt. Wir listen, was ein Model öffentlich anbietet, und verlinken auf die offizielle Seite. Seiten, die mit gestohlenen Inhalten werben, schaden den Models und sind in Deutschland strafbar; wir arbeiten bewusst gegen dieses Geschäftsmodell. Wer trotzdem hier nach Leaks sucht, ist falsch, und das ist Absicht.</p>',
        ],
      },
      {
        heading: 'Kostenlos, Probeabo oder VIP: der Unterschied',
        html: [
          `<p><strong>Kostenlose Seite:</strong> Ein Account ohne Abo-Gebühr. Der Feed ist frei sichtbar, einzelne Inhalte können kostenpflichtig sein. Alle Models mit kostenloser Seite stehen unter ${a(s.hrefs.free, 'Free OnlyFans')}.</p>`,
          `<p><strong>Probeabo:</strong> Ein zeitlich begrenzter Gratis-Zugang zur vollen, sonst bezahlten Seite. Nach Ablauf entscheidest du, ob du bleibst. Alle aktiven Probeabos stehen unter ${a(s.hrefs.trials, 'Probeabos')}.</p>`,
          `<p><strong>VIP-Seite:</strong> Die bezahlte Seite mit dem vollständigen Inhalt. Was sie kostet, legt das Model fest; wir zeigen keine Preise, weil sie sich ständig ändern. Die vollständigsten und aktivsten Profile findest du in der ${a(s.hrefs.best, 'Rangliste')}, die neuesten unter ${a(s.hrefs.new, 'Neu')}.</p>`,
        ],
      },
    ],
    faq: (s) => [
      { q: 'Was ist ein Free OnlyFans Account?', a: `Ein Account ohne Abo-Gebühr: Du folgst kostenlos und siehst den regulären Feed. Einzelne Inhalte oder Nachrichten können trotzdem kostenpflichtig sein. Derzeit führen ${s.freeCount} der ${s.count} gelisteten Models eine kostenlose Seite.` },
      { q: 'Sind alle Models hier volljährig?', a: 'Ja. Wir verarbeiten nur Datensätze mit dokumentierter Altersprüfung und benannter Quelle, und die Plattformen selbst verifizieren jedes Model mit Ausweis. Ein Datensatz ohne diesen Nachweis wird nirgends angezeigt, auch nicht in Listen.' },
      { q: 'Zeigt diese Seite Leaks oder kopierte Inhalte?', a: 'Nein, und das wird sich nicht ändern. Wir zeigen ein Profilbild in Bikini-Niveau und Fakten zum Account, sonst nichts. Alle Inhalte liegen ausschließlich auf den offiziellen Seiten der Models.' },
      { q: 'Wie funktioniert ein OnlyFans Probeabo?', a: `Das Model erzeugt einen Probelink mit begrenzter Laufzeit. Du löst ihn auf der Plattform ein, siehst die volle Seite für die angegebene Zeit und entscheidest danach, ob du bezahlst. Prüfe vor Ablauf, ob die automatische Verlängerung aktiv ist. ${s.trialCount} Models bieten derzeit ein Probeabo.` },
      { q: 'Wie aktuell sind die Angaben?', a: 'Die Daten werden mehrmals täglich abgeglichen und die Seiten neu gebaut. Jede Profilseite nennt das Datum der letzten Prüfung; Accounts, die verschwinden, werden entfernt statt liegen gelassen.' },
      { q: 'Ich bin Model und möchte meinen Eintrag entfernen lassen. Wie geht das?', a: 'Über das Formular auf der Seite „Entfernung“, verlinkt im Footer jeder Seite. Die Sperre ist dauerhaft und wird bei jedem Datenlauf erneut angewendet; ein entfernter Eintrag kommt nicht zurück.' },
    ],
  },

  // --- city hubs (docs/03 §3) -------------------------------------------------------------------------------
  city: {
    h1: (c) => `OnlyFans ${c.label}`,
    lead: (s) => `${s.count} geprüfte OnlyFans Models ${s.city.locative}${s.freeCount ? `, ${s.freeCount} davon mit kostenloser Seite` : ''}, mit direktem Link zur offiziellen Seite.`,
    prose: (s) => {
      const c = s.city;
      const open = pick(
        [
          `Im Verzeichnis stehen aktuell ${s.count} geprüfte Models aus ${c.label}${s.indexableCount < s.count ? `, ${s.indexableCount} davon mit vollständigem Profil` : ', alle mit vollständigem Profil'}.`,
          `${s.count} Models ${c.locative} haben wir aktuell geprüft; jeder Eintrag verlinkt direkt auf die offizielle Seite, nichts liegt hier.`,
          `Unsere ${c.adjective} Liste umfasst ${s.count} geprüfte Accounts, sortiert nach Aktivität und Vollständigkeit des Profils.`,
        ],
        s,
      );
      const tags = s.topTags.length
        ? pick(
            [
              `Die häufigsten Kategorien ${c.locative} sind ${list(s.topTags)}.`,
              `Nach Kategorien dominieren ${c.locative} ${list(s.topTags)}.`,
              `Was die Stile angeht, führen ${list(s.topTags)} die ${c.adjective} Liste an.`,
            ],
            s,
          )
        : '';
      const combos = s.combos.length
        ? `Für ${list(s.combos)} gibt es eigene Seiten für ${c.label}, weil dort genug Models zusammenkommen; die Links stehen unten.`
        : `Sobald genug Models einer Kategorie ${c.locative} zusammenkommen, bekommt die Kombination eine eigene Seite; bis dahin führen die Kategorie-Links auf den Profilen zur gesamten Liste ${DACH}.`;
      const others = s.topCities.filter((x) => x !== c.label).slice(0, 3);
      const nearby = others.length ? ` Die größten anderen Listen im Verzeichnis sind derzeit ${list(others)}.` : '';
      return [
        `${blurbOfCity(c.label)} ${open}`,
        `${tags} ${linkTypesSentence(s)}`.trim(),
        `${combos}${nearby} ${methodSentence(s)} Die vollständigsten Profile aus ${countryOf(c.label)} und dem übrigen DACH-Raum stehen in der ${a(s.hrefs.best, 'Rangliste')}.`,
      ];
    },
    faq: cityFaq,
  },

  // --- category hubs (docs/03 §4) ---------------------------------------------------------------------------
  category: {
    h1: (c) => `${c.label} OnlyFans Models`,
    lead: (s) => `${s.count} geprüfte ${s.category.label} OnlyFans Models ${DACH}, mit direktem Link zur offiziellen Seite.`,
    prose: (s) => {
      const c = s.category;
      const cities = s.topCities.length
        ? pick(
            [
              `Die meisten ${c.label}-Models kommen derzeit aus ${list(s.topCities.slice(0, 4))}.`,
              `Regional verteilt sich die Kategorie vor allem auf ${list(s.topCities.slice(0, 4))}.`,
              `Nach Städten sortiert führen ${list(s.topCities.slice(0, 4))} die ${c.label}-Liste an.`,
            ],
            s,
          )
        : 'Die Models dieser Kategorie verteilen sich auf den ganzen deutschsprachigen Raum; eine Stadt sticht derzeit nicht heraus.';
      const combos = s.combos.length
        ? `Eigene Seiten gibt es für ${c.label} in ${list(s.combos)}; dort steht nur die Schnittmenge aus Kategorie und Stadt.`
        : 'Sobald genug Models dieser Kategorie aus einer Stadt zusammenkommen, bekommt die Kombination eine eigene Seite.';
      const how = pick(
        [
          'Die Kategorie vergeben wir selbst, nach einem Blick auf den öffentlichen Feed und die Selbstbeschreibung des Models; eigene Hashtags übernehmen wir nicht. Sie gilt in allen sechs Sprachausgaben des Verzeichnisses gleich, und ein Account trägt meist zwei bis vier davon.',
          'Zugeordnet wird die Kategorie von uns, nicht vom Model: Wir sehen uns den öffentlichen Feed an, gleichen ihn mit der Selbstbeschreibung ab und vergeben zwei bis vier Labels aus einer festen Liste, die in allen Sprachausgaben identisch ist.',
          'Jedes Label auf dieser Seite stammt aus einer kurzen, festen Liste, die wir pflegen. Wir vergeben es nach dem öffentlichen Feed und prüfen es bei jeder Neuverifizierung; ändert ein Model die Richtung, wandert der Eintrag in eine andere Kategorie.',
        ],
        s,
      );
      return [
        `${blurbOfCategory(c.id)} Aktuell tragen ${s.count} geprüfte Models ${DACH} diese Kategorie, ${s.indexableCount} davon mit vollständigem Profil.`,
        `${cities} ${combos}`,
        `${how} ${linkTypesSentence(s)}`,
        `${methodSentence(s)} Die vollständigsten Profile über alle Kategorien hinweg stehen in der ${a(s.hrefs.best, 'Rangliste')}, die neuesten unter ${a(s.hrefs.new, 'Neu')}.`,
      ];
    },
    faq: categoryFaq,
  },

  // --- category × city combos (docs/03 §5) ------------------------------------------------------------------
  combo: {
    h1: (s) => `${s.category.label} OnlyFans ${s.city.label}`,
    lead: (s) => `${s.count} ${s.category.label} Models ${s.city.locative}, geprüft und mit direktem Link zur offiziellen Seite.`,
    prose: (s) => [
      `${s.count} geprüfte Models ${s.city.locative} tragen die Kategorie ${s.category.label}; ${s.indexableCount} davon haben ein vollständiges Profil. Diese Seite ist die Schnittmenge aus ${a(s.hrefs.category, `allen ${s.category.label}-Models ${DACH}`)} und ${a(s.hrefs.city, `allen Models ${s.city.locative}`)}; beide Listen sind deutlich länger.`,
      `${blurbOfCategory(s.category.id)} ${blurbOfCity(s.city.label)}`,
      `${linkTypesSentence(s)} ${methodSentence(s)}`,
    ],
    faq: comboFaq,
  },

  // --- free hub (docs/03 §6, prompts/11: "free onlyfans deutsch") -------------------------------------------
  free: {
    h1: 'Free OnlyFans Deutschland',
    lead: (s) => `${s.count} geprüfte OnlyFans Models ${DACH}, die eine kostenlose Seite führen. Kein Login, keine Leaks, nur offizielle Links.`,
    prose: (s) => [
      `Ein Free OnlyFans Account ist eine Seite ohne Abo-Gebühr: Du folgst kostenlos, siehst den regulären Feed und entscheidest selbst, ob du für einzelne Inhalte oder Nachrichten bezahlst. Für Models ist die kostenlose Seite ein Schaufenster, für dich die risikofreie Möglichkeit, ein Profil kennenzulernen, bevor du Geld ausgibst. Diese Liste enthält ausschließlich Models, deren kostenlose Seite wir bei der letzten Prüfung geöffnet und bestätigt haben; derzeit sind das ${s.count} von allen gelisteten Accounts ${DACH}.`,
      `Kostenlos heißt nicht ohne Kosten. Auf einer Free-Seite ist der Feed offen, aber einzelne Posts können hinter einer Bezahlschranke liegen, Nachrichten kosten oft extra, und viele Models nutzen die kostenlose Seite, um auf ihre bezahlte VIP-Seite zu verweisen. Das ist legitim und normal; wichtig ist nur, dass du es vorher weißt. Auf jeder Profilseite zeigen die Buttons genau, welche Linktypen ein Model anbietet: kostenlose Seite, ${a(s.hrefs.trials, 'Probeabo')} oder VIP-Seite, in jeder Kombination.`,
      `Der Unterschied zum Probeabo: Eine kostenlose Seite bleibt kostenlos, solange sie existiert. Ein Probeabo ist ein zeitlich begrenzter Gratis-Zugang zur sonst bezahlten Seite, der nach Ablauf entweder endet oder in ein bezahltes Abo übergeht. Wer die volle Seite sehen will, ohne sofort zu zahlen, ist auf dem ${a(s.hrefs.trials, 'Probeabo-Hub')} richtig; wer dauerhaft kostenlos folgen will, hier.${s.trialCount ? ` ${s.trialCount} der Models auf dieser Seite bieten zusätzlich ein Probeabo an.` : ''}`,
      `${s.topTags.length ? `Nach Kategorien sind ${list(s.topTags)} unter den kostenlosen Accounts am häufigsten. ` : ''}${s.topCities.length ? `Regional kommen die meisten aus ${list(s.topCities.slice(0, 4))}; ` : 'Die Models verteilen sich auf den ganzen DACH-Raum; '}die Stadt- und Kategorielinks unten führen zu den jeweiligen Listen, und die Profilseiten verlinken jede Kategorie einzeln. Die Reihenfolge auf dieser Seite folgt der Aktivität bei der letzten Prüfung, dann der Vollständigkeit des Profils, dann dem Datum der Aufnahme.`,
      `Woran du echte kostenlose Accounts erkennst: Der Link führt direkt zur Plattform, nicht über eine Zwischenseite; das Profil zeigt einen echten Namen und Handle, keinen generischen Nutzernamen; Social-Accounts sind verlinkt und aktiv; und die Seite verlangt vor dem Folgen keine Zahlungsdaten. Alles, was hier gelistet ist, erfüllt diese Punkte, weil wir sie prüfen. ${methodSentence(s)}`,
      `Was diese Seite nicht ist: eine Sammlung von Leaks, Downloads oder „kostenlosen“ Kopien bezahlter Inhalte. Solche Seiten gibt es viele, sie schaden den Models, und sie sind in Deutschland strafbar. Wir listen, was Models selbst kostenlos anbieten, und sonst nichts. Wenn du ein bestimmtes Model suchst, das hier fehlt, hat es entweder keine kostenlose Seite, hat die Altersprüfung nicht dokumentiert oder hat den Eintrag entfernen lassen; in allen drei Fällen hilft nur die offizielle Seite. Die vollständigsten Profile insgesamt findest du in der ${a(s.hrefs.best, 'Rangliste')}, die neuesten unter ${a(s.hrefs.new, 'Neu')}.`,
    ],
    faq: (s) => [
      { q: 'Ist OnlyFans wirklich kostenlos?', a: 'Die Plattform selbst kostet nichts. Ob ein Account kostenlos ist, entscheidet das Model: Eine kostenlose Seite hat keine Abo-Gebühr, kann aber einzelne Inhalte und Nachrichten bezahlpflichtig machen. Diese Liste enthält nur Models mit kostenloser Seite.' },
      { q: 'Brauche ich einen Account, um kostenlosen Seiten zu folgen?', a: 'Ja, ein kostenloses Konto auf der Plattform mit E-Mail-Adresse. Zahlungsdaten musst du erst hinterlegen, wenn du etwas kaufst oder abonnierst.' },
      { q: 'Wie viele Free OnlyFans Accounts aus Deutschland gibt es hier?', a: `Aktuell ${s.count} geprüfte Models ${DACH} mit bestätigter kostenloser Seite. Die Zahl ändert sich mit jedem Datenlauf.` },
      { q: 'Kann ich hier Inhalte kostenlos herunterladen?', a: 'Nein. Wir hosten keine Inhalte und verlinken keine Leaks. Alle Inhalte liegen auf den offiziellen Seiten der Models, und dort gelten deren Bedingungen.' },
    ],
  },

  // --- trials hub (docs/03 §6, prompts/11: "onlyfans probeabo") ---------------------------------------------
  trials: {
    h1: 'OnlyFans Probeabo',
    lead: (s) => `${s.count} geprüfte OnlyFans Models ${DACH} mit aktivem Probeabo: gratis Testzugang zur vollen Seite, zeitlich begrenzt, direkt verlinkt.`,
    prose: (s) => [
      `Ein OnlyFans Probeabo ist ein Gratis-Testzugang zur sonst bezahlten Seite eines Models. Das Model erzeugt einen Probelink mit einer Laufzeit von meist einigen Tagen bis zu einem Monat, du löst ihn auf der Plattform ein und siehst für diese Zeit denselben Inhalt wie zahlende Abonnenten. Nach Ablauf entscheidest du, ob du bleibst. Diese Liste enthält ausschließlich Models, deren Probelink wir bei der letzten Prüfung geöffnet haben; derzeit sind das ${s.count} Accounts ${DACH}.`,
      `So löst du ein Probeabo ein: Klicke auf den Button „Probeabo“ auf der Profilseite, melde dich auf der Plattform an oder registriere dich kostenlos, und bestätige den Testzugang. Manche Probelinks verlangen eine hinterlegte Zahlungsmethode, auch wenn der Testzeitraum selbst nichts kostet. Prüfe in deinen Abo-Einstellungen, ob die automatische Verlängerung aktiv ist, und schalte sie ab, wenn du nach dem Test nicht bleiben willst. Was das Abo nach der Testphase kostet, legt das Model fest; wir zeigen keine Preise, weil sie sich ständig ändern.`,
      `Probeabo, kostenlose Seite oder Rabatt: Die kostenlose Seite ist ein dauerhaft offener Feed ohne Abo-Gebühr, das Probeabo ein zeitlich begrenzter Blick hinter die Bezahlschranke, ein Rabatt eine vergünstigte, aber bezahlte Laufzeit. Wer sich das Modell erst einmal ansehen will, ohne etwas zu bezahlen, beginnt am besten mit der ${a(s.hrefs.free, 'kostenlosen Seite')}, falls es eine gibt; wer die volle Seite sehen will, nimmt das Probeabo.${s.freeCount ? ` ${s.freeCount} der Models hier führen zusätzlich eine kostenlose Seite.` : ''}`,
      `Probelinks sind begrenzt: Ein Model kann festlegen, wie viele Personen den Link einlösen dürfen und bis wann. Deshalb kann ein Link, der bei unserer Prüfung funktioniert hat, ein paar Tage später ausgeschöpft sein. Auf jeder Profilseite steht das Datum der letzten Prüfung; findest du einen Link, der nicht mehr geht, verschwindet er nach der nächsten Prüfung von selbst, und über die ${a(s.hrefs.method, 'Prüfseite')} kannst du uns vorher Bescheid geben.`,
      `${s.topTags.length ? `Nach Kategorien sind ${list(s.topTags)} unter den Probeabos am häufigsten. ` : ''}${s.topCities.length ? `Regional kommen die meisten aus ${list(s.topCities.slice(0, 4))}. ` : ''}Die Reihenfolge folgt der Aktivität bei der letzten Prüfung, dann der Vollständigkeit des Profils, dann dem Datum der Aufnahme; die Stadt- und Kategorielinks unten führen zu den jeweiligen Listen.`,
      `Ein Wort zu Fakes: Probelinks führen immer auf die Plattform selbst. Ein „Probeabo“, das dich auf eine fremde Seite schickt, Zahlungsdaten außerhalb der Plattform verlangt oder „Leaks“ verspricht, ist keins. Alles, was hier gelistet ist, haben wir geprüft, und wir hosten selbst nichts. Die vollständigsten Profile insgesamt findest du in der ${a(s.hrefs.best, 'Rangliste')}, die neuesten Einträge unter ${a(s.hrefs.new, 'Neu')}.`,
    ],
    faq: (s) => [
      { q: 'Wie lange läuft ein OnlyFans Probeabo?', a: 'Das legt das Model fest, meist zwischen einem Tag und einem Monat. Die Laufzeit steht beim Einlösen des Links auf der Plattform.' },
      { q: 'Verlängert sich ein Probeabo automatisch?', a: 'Das hängt von den Einstellungen auf der Plattform ab. Prüfe nach dem Einlösen in deinen Abo-Einstellungen, ob die automatische Verlängerung aktiv ist, und schalte sie ab, wenn du nach dem Test nicht bezahlen willst.' },
      { q: 'Brauche ich eine Kreditkarte für ein Probeabo?', a: 'Manche Probelinks verlangen eine hinterlegte Zahlungsmethode, andere nicht. Der Testzeitraum selbst kostet in beiden Fällen nichts.' },
      { q: 'Wie viele Models mit Probeabo gibt es hier?', a: `Aktuell ${s.count} geprüfte Models ${DACH}. Probelinks können ausgeschöpft sein; das Datum der letzten Prüfung steht auf jeder Profilseite.` },
    ],
  },

  // --- /neu/ (docs/03 §7; gate 10 needs 150 words, so this carries its own copy) ----------------------------
  new: {
    h1: 'Neue OnlyFans Models',
    lead: (s) => `Die ${s.count} zuletzt aufgenommenen OnlyFans Models ${DACH}, gelistet zwischen ${s.from} und ${s.to}.`,
    prose: (s) => [
      `Diese Seite zeigt die neuesten Einträge im Verzeichnis, sortiert nach dem Datum der Aufnahme: ${s.count} Models, aufgenommen zwischen ${s.from} und ${s.to}. Neu heißt neu bei uns, nicht neu auf der Plattform; ein Model kann seit Jahren aktiv sein und trotzdem erst jetzt hier stehen, weil die Altersprüfung erst jetzt dokumentiert war oder der Account erst jetzt genug Angaben hatte.`,
      `Jeder Eintrag hier hat dieselbe Prüfung durchlaufen wie alle anderen: Altersnachweis mit Quelle, gesperrte Begriffe, offizielle Links, Vollständigkeit. ${s.freeCount ? `${s.freeCount} der neuen Models führen eine ${a(s.hrefs.free, 'kostenlose Seite')}` : `Keines der neuen Models führt derzeit eine ${a(s.hrefs.free, 'kostenlose Seite')}`}${s.trialCount ? `, ${s.trialCount} bieten ein ${a(s.hrefs.trials, 'Probeabo')} an` : ''}.${s.topTags.length ? ` Die häufigsten Kategorien unter den Neuzugängen sind ${list(s.topTags)}.` : ''}${s.topCities.length ? ` Die meisten kommen aus ${list(s.topCities.slice(0, 3))}.` : ''}`,
      `Die Liste wird mit jedem Datenlauf neu gebaut und ist auf die letzten ${s.count} Einträge begrenzt; was hier herausfällt, bleibt über die Stadt- und Kategorieseiten erreichbar. Neue Profile stehen anfangs oft weiter hinten in der ${a(s.hrefs.best, 'Rangliste')}, weil die Dauer im Verzeichnis dort mitzählt; das ändert sich mit jeder bestätigten Neuprüfung. ${methodSentence(s)}`,
    ],
  },

  // --- /beste/ (docs/06 §E) ---------------------------------------------------------------------------------
  best: {
    h1: 'Beste OnlyFans Models',
    note: (s) => `Diese Reihenfolge ist eine Sortierung nach Datenqualität und Aktualität, kein Urteil über die gelisteten Personen: Vollständigkeit des Profils (40 %), Aktivität bei der letzten Prüfung (30 %), Datum der letzten Prüfung (20 %) und Dauer im Verzeichnis (10 %), bei Gleichstand nach Kennung. ${a(s.hrefs.method, 'So prüfen wir')}.`,
    lead: (s) => `Die ${s.shown} vollständigsten und aktuellsten OnlyFans Profile ${DACH}, aus ${s.indexableCount} vollständigen Einträgen berechnet.`,
    prose: (s) => [
      `Die Rangliste beantwortet eine einfache Frage: Welche Profile im Verzeichnis sind am vollständigsten, am aktivsten und am zuverlässigsten geprüft? Sie misst also die Qualität unseres Datensatzes zu einem Model, nicht das Model. Ein Account, der Bild, Stadt, Sprachen, Kategorien, Social-Links und alle Linktypen liefert, bei der letzten Prüfung online war und seit Monaten ohne Aussetzer gelistet ist, landet vorn. Ein hervorragendes Model mit lückenhaftem Profil landet weiter hinten, und das ist eine Aussage über das Profil, nicht über die Person.`,
      `Die Formel ist fix und läuft bei jedem Build neu: Vollständigkeit (0 bis 100 Punkte) zählt zu 40 Prozent, die Aktivität bei der letzten Prüfung zu 30, das Alter der letzten Prüfung zu 20 und die Zeit im Verzeichnis zu 10 Prozent; bei gleicher Punktzahl entscheidet die Kennung des Datensatzes. Es gibt keine bezahlten Plätze und keine redaktionelle Einordnung. Ändert sich eine Position, ändert sich auch das Änderungsdatum dieser Seite, weil der Inhalt sich tatsächlich geändert hat.`,
      `Im aktuellen Top ${s.shown}${s.cities.length ? ` sind ${list(s.cities)} vertreten` : ' ist keine Stadt doppelt vertreten'}${s.categories.length ? `, die häufigsten Kategorien sind ${list(s.categories)}` : ''}. ${s.freeCount ? `${s.freeCount} der Profile führen eine ${a(s.hrefs.free, 'kostenlose Seite')}` : `Keines der Profile führt derzeit eine ${a(s.hrefs.free, 'kostenlose Seite')}`}${s.trialCount ? `, ${s.trialCount} bieten ein ${a(s.hrefs.trials, 'Probeabo')} an` : ''}. Wer Neuzugänge sucht, die noch keine Zeit hatten, in dieser Liste aufzusteigen, findet sie unter ${a(s.hrefs.new, 'Neu')}.`,
      `Die Liste wird mit jedem Datenlauf neu berechnet, in der Regel mehrmals täglich. Sie wird erst dann für Suchmaschinen freigegeben, wenn mindestens zwanzig vollständige Profile vorliegen; darunter wäre ein „Top 30“ ein leeres Versprechen. ${methodSentence(s)}`,
    ],
    faq: (s) => [
      { q: 'Wonach ist die Rangliste sortiert?', a: 'Nach Datenqualität und Aktualität: Vollständigkeit des Profils zu 40 Prozent, Aktivität bei der letzten Prüfung zu 30, Alter der letzten Prüfung zu 20 und Dauer im Verzeichnis zu 10 Prozent. Es ist keine Bewertung der Models.' },
      { q: 'Kann man sich einen Platz in der Rangliste kaufen?', a: 'Nein. Die Formel ist fix, läuft automatisch bei jedem Build und kennt keine bezahlten oder redaktionellen Plätze.' },
      { q: 'Wie oft ändert sich die Rangliste?', a: `Mit jedem Datenlauf, in der Regel mehrmals täglich. Derzeit werden ${s.shown} Profile aus ${s.indexableCount} vollständigen Einträgen gezeigt.` },
    ],
  },

  magazine: {
    h1: 'Magazin',
    intro: [
      'Das Magazin ist die Ratgeber-Ebene dieses Verzeichnisses: Artikel zu den Fragen, die vor dem ersten Abo auftauchen und die die Plattform selbst nicht beantwortet. Wie du echte kostenlose Accounts von Fallen unterscheidest, wie ein Probeabo genau funktioniert und was nach Ablauf passiert, wie sich die Szene über die deutschsprachigen Städte verteilt und wie du bezahlst, ohne mehr von dir preiszugeben als nötig.',
      'Jeder Artikel ist von Hand geschrieben, nennt Autor und Datum, verlinkt auf die passenden Listen im Verzeichnis und wird überarbeitet, wenn sich etwas ändert. Was du hier nicht findest: Preise (sie ändern sich täglich), Bewertungen einzelner Models (das ist nicht unsere Aufgabe) und Leaks (die gibt es hier nie). Neue Artikel erscheinen etwa zweimal im Monat.',
    ],
  },

  notFound: {
    title: 'Seite nicht gefunden',
    h1: 'Seite nicht gefunden',
    description: 'Diese Seite gibt es nicht oder nicht mehr. Zurück zur Startseite, zu den kostenlosen Accounts oder zu den Probeabos.',
    body: '<p>Diese Adresse gibt es nicht oder nicht mehr. Wenn du von einem alten Link kommst, wurde der Eintrag vielleicht auf Wunsch des Models entfernt; solche Einträge kommen nicht zurück. Über die Navigation oben erreichst du die Startseite, die kostenlosen Accounts, die Probeabos und die neuesten Einträge.</p>',
  },
};
