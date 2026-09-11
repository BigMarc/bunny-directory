// prompts/11-de.md §Category labels. Canonical IDs from docs/02 §E; German label + ASCII slug. `blurb` defines the
// category and what to expect (docs/03 §4) — authored, one per category, no invented numbers.
import type { CategoryEntry } from '@directory/core/site/types.ts';
import { TAGS, type Tag } from '@directory/data/tags.ts';

export type DeCategory = CategoryEntry & { id: Tag; blurb: string };

const DECK: Record<Tag, [label: string, slug: string, blurb: string]> = {
  blonde: ['Blond', 'blond', 'Blond ist die meistgesuchte Haarfarbe im Verzeichnis. Die Kategorie sagt nichts über Stil oder Inhalte aus; sie beschreibt nur das Erscheinungsbild, mit dem das Model auf der öffentlichen Seite auftritt.'],
  brunette: ['Brünett', 'bruenett', 'Brünett fasst dunkelblonde bis dunkelbraune Haare zusammen. Wie bei allen Haarfarben ist das eine Beschreibung des Aussehens, keine Aussage über Inhalte oder Preise.'],
  redhead: ['Rothaarig', 'rothaarig', 'Rothaarig ist eine kleine, aber stark nachgefragte Kategorie. Wir vergeben sie nach dem öffentlichen Feed; ob gefärbt oder natürlich, spielt dabei keine Rolle.'],
  curvy: ['Kurvig', 'kurvig', 'Kurvig beschreibt Models mit betonten Kurven. Die Kategorie ist bewusst weit gefasst und überschneidet sich oft mit Natürlich und BBW.'],
  petite: ['Petite', 'petite', 'Petite steht für zierliche Models. Es geht um die Statur, um nichts anderes; jedes Model im Verzeichnis ist volljährig und verifiziert.'],
  fit: ['Fitness', 'fitness', 'Fitness sammelt Models, deren Feed sich um Training, Gym und einen sportlichen Körper dreht. Viele Fitness-Accounts führen einen öffentlichen Trainings-Feed neben der bezahlten Seite.'],
  tattooed: ['Tattoos', 'tattoos', 'Tattoos ist eine der großen Kategorien: Models mit sichtbaren, meist großflächigen Tätowierungen. Sie überschneidet sich stark mit Alt und Goth, aber nicht jedes tätowierte Model gehört in diese Ecke.'],
  alt: ['Alt', 'alt', 'Alt steht für alternative Ästhetik: gefärbte Haare, Piercings, Tattoos, ein Stil abseits des Mainstreams. Goth ist die dunklere Schwester dieser Kategorie.'],
  goth: ['Goth', 'goth', 'Goth beschreibt die dunkle, oft schwarz gehaltene Ästhetik mit Bezug zur Goth- und Metal-Szene. Kleiner als Alt, aber mit sehr treuem Publikum.'],
  milf: ['MILF', 'milf', 'MILF ist eine Selbstbezeichnung vieler Models über 30 und eine der am häufigsten gesuchten Kategorien überhaupt. Wir vergeben sie nur, wenn das Model sich selbst so präsentiert.'],
  latina: ['Latina', 'latina', 'Latina umfasst Models mit lateinamerikanischem Hintergrund, oft zweisprachig mit Spanisch oder Portugiesisch. Im deutschsprachigen Raum eine kleine Gruppe.'],
  asian: ['Asiatisch', 'asiatisch', 'Asiatisch fasst Models mit ost- und südostasiatischem Hintergrund zusammen. Die Kategorie beschreibt die Herkunft, nicht den Stil der Inhalte.'],
  ebony: ['Ebony', 'ebony', 'Ebony ist die in der Szene übliche Bezeichnung für schwarze Models. Wir übernehmen den Begriff, weil danach gesucht wird, und vergeben ihn nur, wenn das Model ihn selbst nutzt.'],
  cosplay: ['Cosplay', 'cosplay', 'Cosplay sammelt Models, deren Feed sich um Kostüme, Anime- und Gaming-Charaktere dreht. Oft mit aktiven Instagram- und TikTok-Accounts, auf denen die Kostüme entstehen.'],
  gamer: ['Gamer', 'gamer', 'Gamer steht für Models, die Gaming und Streaming zum Teil ihres Feeds machen, häufig mit Twitch- oder Discord-Anbindung. Überschneidet sich mit Cosplay.'],
  'girl-next-door': ['Girl next door', 'girl-next-door', 'Girl next door beschreibt einen natürlichen, unaufgeregten Stil ohne Studio-Inszenierung: Alltag statt Studio, Schlafzimmer statt Set, wenig Make-up.'],
  feet: ['Füße', 'fuesse', 'Füße ist eine Nischenkategorie mit sehr gezielter Nachfrage. Models hier bieten Fuß-Inhalte als Schwerpunkt oder als klar ausgewiesenen Teil ihres Feeds an.'],
  couples: ['Paare', 'paare', 'Paare sind Accounts, die von zwei Personen gemeinsam geführt werden. Der Eintrag läuft unter einem Namen, die Inhalte zeigen beide.'],
  bbw: ['BBW', 'bbw', 'BBW ist die in der Szene etablierte Bezeichnung für Plus-Size-Models. Wir übernehmen den Begriff, weil danach gesucht wird, und vergeben ihn nur bei Selbstbezeichnung.'],
  fetish: ['Fetisch', 'fetisch', 'Fetisch fasst Accounts mit einem klaren Fetisch-Schwerpunkt zusammen, von Latex bis Domination. Was genau, steht auf der offiziellen Seite des Models, nicht hier.'],
  natural: ['Natürlich', 'natuerlich', 'Natürlich steht für Models ohne Schönheitsoperationen und mit wenig Inszenierung. Eine Selbstbezeichnung, die wir übernehmen, nicht überprüfen.'],
  glamour: ['Glamour', 'glamour', 'Glamour beschreibt den inszenierten, hochwertig produzierten Stil: Studio-Licht, Styling, Mode. Das Gegenstück zu Girl next door.'],
};

export const categories: DeCategory[] = TAGS.map((id) => ({ id, label: DECK[id][0], slug: DECK[id][1], blurb: DECK[id][2] }));
export const categoryById = new Map(categories.map((c) => [c.id, c]));
