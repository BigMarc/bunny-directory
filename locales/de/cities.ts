// prompts/11-de.md §City deck. Display label keeps umlauts, slug transliterates (ü→ue, ö→oe, ä→ae).
// `locative` and `adjective` are stored, never generated ("in München", "Münchner"). `blurb` is one authored
// sentence about the place itself — geography and language, never invented statistics; the numbers on a city
// page come from live inventory.
import type { CityEntry } from '@directory/core/site/types.ts';

export type DeCity = CityEntry & { country: 'DE' | 'AT' | 'CH'; blurb: string };

const city = (label: string, slug: string, adjective: string, country: DeCity['country'], blurb: string): DeCity => ({ label, slug, locative: `in ${label}`, adjective, country, blurb });

export const cities: DeCity[] = [
  city('Berlin', 'berlin', 'Berliner', 'DE', 'Berlin ist die größte Stadt im deutschsprachigen Raum und zieht Models aus ganz Europa an; entsprechend gemischt sind Sprachen und Stile in der Berliner Liste.'),
  city('Hamburg', 'hamburg', 'Hamburger', 'DE', 'Hamburg ist Hafenstadt und Medienstandort; die Hamburger Liste deckt die ganze Metropolregion bis nach Lübeck und Lüneburg ab.'),
  city('München', 'muenchen', 'Münchner', 'DE', 'München ist die Landeshauptstadt Bayerns und eine der teuersten Städte des Landes; Models aus dem Umland bis nach Rosenheim geben oft München als Basis an.'),
  city('Köln', 'koeln', 'Kölner', 'DE', 'Köln ist die größte Stadt Nordrhein-Westfalens und Karnevalshochburg; die Kölner Liste umfasst auch das nahe Umland bis Leverkusen und Bergisch Gladbach.'),
  city('Frankfurt', 'frankfurt', 'Frankfurter', 'DE', 'Frankfurt ist Bankenstadt und Drehkreuz für das gesamte Rhein-Main-Gebiet; viele Models pendeln zwischen Frankfurt, Offenbach, Wiesbaden und Mainz.'),
  city('Stuttgart', 'stuttgart', 'Stuttgarter', 'DE', 'Stuttgart liegt im Talkessel am Neckar und ist das Zentrum Baden-Württembergs; die Liste umfasst auch Esslingen, Ludwigsburg und Böblingen.'),
  city('Düsseldorf', 'duesseldorf', 'Düsseldorfer', 'DE', 'Düsseldorf ist Landeshauptstadt und Modestadt am Rhein, mit der Königsallee als bekanntester Adresse und einer Szene, die zwischen Köln und dem Ruhrgebiet liegt.'),
  city('Leipzig', 'leipzig', 'Leipziger', 'DE', 'Leipzig ist die größte Stadt Sachsens und seit Jahren die am schnellsten wachsende Stadt im Osten, mit einer Kreativszene rund um Plagwitz und die Südvorstadt.'),
  city('Dortmund', 'dortmund', 'Dortmunder', 'DE', 'Dortmund ist die größte Stadt des Ruhrgebiets; die Grenzen zu Bochum, Essen und Gelsenkirchen sind fließend, und viele Models posten für die ganze Region.'),
  city('Essen', 'essen', 'Essener', 'DE', 'Essen liegt mitten im Ruhrgebiet, zwischen Duisburg und Dortmund, und teilt sich Publikum und Models mit den Nachbarstädten entlang der A40.'),
  city('Bremen', 'bremen', 'Bremer', 'DE', 'Bremen ist Stadtstaat an der Weser und das Zentrum des Nordwestens; die Bremer Liste umfasst auch Bremerhaven, Oldenburg und Delmenhorst.'),
  city('Dresden', 'dresden', 'Dresdner', 'DE', 'Dresden ist Sachsens Landeshauptstadt an der Elbe; die Dresdner Liste reicht bis in die Sächsische Schweiz und nach Meißen.'),
  city('Hannover', 'hannover', 'Hannoveraner', 'DE', 'Hannover ist Messestadt und Landeshauptstadt Niedersachsens; als Verkehrsknoten in der Mitte Deutschlands zieht es Models aus dem ganzen Umland an.'),
  city('Nürnberg', 'nuernberg', 'Nürnberger', 'DE', 'Nürnberg ist die zweitgrößte Stadt Bayerns und das Zentrum Frankens; die Liste deckt auch Fürth und Erlangen ab, die praktisch zusammengewachsen sind.'),
  city('Duisburg', 'duisburg', 'Duisburger', 'DE', 'Duisburg liegt am Zusammenfluss von Rhein und Ruhr und hat den größten Binnenhafen Europas; die Szene hängt eng mit Essen, Oberhausen und Düsseldorf zusammen.'),
  city('Bochum', 'bochum', 'Bochumer', 'DE', 'Bochum liegt zwischen Essen und Dortmund im Herzen des Ruhrgebiets; Models von hier sind oft in mehreren Ruhrgebietsstädten unterwegs.'),
  city('Wuppertal', 'wuppertal', 'Wuppertaler', 'DE', 'Wuppertal ist die Stadt der Schwebebahn im Bergischen Land, zwischen Düsseldorf und dem Ruhrgebiet gelegen.'),
  city('Bielefeld', 'bielefeld', 'Bielefelder', 'DE', 'Bielefeld ist das Zentrum Ostwestfalens am Teutoburger Wald; die Liste umfasst auch Gütersloh, Herford und Paderborn.'),
  city('Bonn', 'bonn', 'Bonner', 'DE', 'Bonn ist die frühere Bundeshauptstadt am Rhein, direkt südlich von Köln; viele Models geben Bonn als Wohnort an und posten von Events in beiden Städten.'),
  city('Münster', 'muenster', 'Münsteraner', 'DE', 'Münster ist Fahrradstadt und Zentrum des Münsterlandes; die Liste reicht bis Osnabrück und in die westfälische Fläche.'),
  city('Mannheim', 'mannheim', 'Mannheimer', 'DE', 'Mannheim liegt in der Metropolregion Rhein-Neckar und teilt sich Publikum und Models mit Ludwigshafen und Heidelberg.'),
  city('Karlsruhe', 'karlsruhe', 'Karlsruher', 'DE', 'Karlsruhe ist Fächerstadt und Technologiestandort am Oberrhein, mit kurzen Wegen nach Pforzheim, Baden-Baden und ins Elsass.'),
  city('Augsburg', 'augsburg', 'Augsburger', 'DE', 'Augsburg ist die drittgrößte Stadt Bayerns und eine halbe Stunde von München entfernt; viele Models posten für beide Städte.'),
  city('Wiesbaden', 'wiesbaden', 'Wiesbadener', 'DE', 'Wiesbaden ist Hessens Landeshauptstadt und Kurstadt, direkt gegenüber von Mainz und eine halbe Stunde von Frankfurt entfernt.'),
  city('Wien', 'wien', 'Wiener', 'AT', 'Wien ist Österreichs Hauptstadt und mit Abstand die größte Stadt des Landes; die Wiener Liste deckt auch das Umland bis Sankt Pölten und Baden ab.'),
  city('Graz', 'graz', 'Grazer', 'AT', 'Graz ist die zweitgrößte Stadt Österreichs und das Zentrum der Steiermark, mit einer bekannten Kultur- und Musikszene.'),
  city('Linz', 'linz', 'Linzer', 'AT', 'Linz ist die Landeshauptstadt Oberösterreichs an der Donau, zwischen Wien und Salzburg gelegen.'),
  city('Salzburg', 'salzburg', 'Salzburger', 'AT', 'Salzburg ist Festspielstadt an der Grenze zu Bayern; die Liste umfasst auch das Salzburger Land und das nahe bayerische Umland.'),
  city('Zürich', 'zuerich', 'Zürcher', 'CH', 'Zürich ist die größte Stadt der Schweiz und ihr Finanzzentrum; die Zürcher Liste deckt auch Winterthur und das Zürcher Oberland ab.'),
  city('Basel', 'basel', 'Basler', 'CH', 'Basel liegt im Dreiländereck zwischen Deutschland, Frankreich und der Schweiz; Deutsch, Französisch und Englisch kommen hier auf denselben Accounts vor.'),
  city('Bern', 'bern', 'Berner', 'CH', 'Bern ist die Bundesstadt der Schweiz, mit einer UNESCO-geschützten Altstadt an der Aare und einer überschaubaren Szene.'),
  city('Genf', 'genf', 'Genfer', 'CH', 'Genf ist die größte Stadt der französischsprachigen Schweiz; Models von hier posten meist auf Französisch und Englisch und erscheinen auch in der französischen Ausgabe des Verzeichnisses.'),
];

export const cityByLabel = new Map(cities.map((c) => [c.label, c]));
