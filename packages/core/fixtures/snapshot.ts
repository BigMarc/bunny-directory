// Deterministic synthetic snapshot for a locale, so a site can be built and every gate exercised before the
// ingest has real inventory for it. Names, handles and bios are invented; images are content-hash placeholders.
// This is scaffolding for the pilot's gate validation — never ship it as production data.
import { score } from '@directory/data/completeness.ts';
import { FIXTURE_IMAGES } from './images.ts';
import { hashToInt, sha256 } from '@directory/data/hash.ts';
import { slugify } from '@directory/data/slug.ts';
import { TAGS } from '@directory/data/tags.ts';
import type { Creator } from '@directory/data/types.ts';

/** `cities` = [city, weight, country?]; a city without a country falls back to the profile's `country`. An empty city with a country yields a country-only record. */
type Profile = { names: string[]; cities: [string, number, string?][]; bios: string[]; languages: string[][]; country: string; handleSuffixes?: string[] };

const PROFILES = {
  // Czechia + Slovakia (prompts/15): SK traffic converts on Czech pages, so a few Bratislava/Košice records land in cs.
  cs: {
    names: [
      'Tereza', 'Karolína', 'Eliška', 'Adéla', 'Natálie', 'Kristýna', 'Veronika', 'Barbora', 'Nikola', 'Lucie', 'Michaela', 'Markéta', 'Denisa', 'Kateřina', 'Simona', 'Aneta',
      'Klára', 'Nela', 'Sabina', 'Vanesa', 'Zuzana', 'Petra', 'Monika', 'Jana', 'Lenka', 'Dominika', 'Iveta', 'Andrea', 'Šárka', 'Radka', 'Gabriela', 'Alena',
      'Bára', 'Daniela', 'Ema', 'Hana', 'Ivana', 'Jitka', 'Kamila', 'Linda', 'Magdaléna', 'Nikol', 'Olga', 'Pavla', 'Renata', 'Silvie', 'Tamara', 'Viktorie',
      'Alexandra', 'Beáta', 'Cecílie', 'Dita', 'Eva', 'Františka', 'Helena', 'Irena', 'Johana', 'Květa', 'Laura', 'Miriam',
    ],
    cities: [
      ['Praha', 20], ['Brno', 9], ['Ostrava', 7], ['Plzeň', 6], ['Liberec', 5], ['Olomouc', 4], ['České Budějovice', 3], ['Hradec Králové', 3], ['Ústí nad Labem', 2],
      ['Pardubice', 2], ['Zlín', 2], ['Karlovy Vary', 1], ['Kladno', 1], ['', 4], ['Bratislava', 3, 'SK'], ['Košice', 2, 'SK'], ['', 1, 'SK'],
    ],
    bios: [
      'Každý den nový příspěvek, na zprávy odpovídám večer. Každý měsíc nová série.',
      'Fitness, cestování a trocha drzosti. Napiš bez obav, odpovídám všem.',
      'Tetování, černé oblečení a hodně kávy. Zkušební odkaz je omezený, pospěš si.',
      'Přirozená, i bez make-upu. Tady vidíš to, co jinde neukazuju.',
      'Cosplay s novou postavou každý měsíc, přání posílej do soukromých zpráv.',
      'Holka z malého města s velkoměstským tempem. Na stránce zdarma se něco děje každý den.',
      'Glamour focení a zákulisí několikrát týdně.',
      'Hráčka a streamerka, večer jsem tady. Na VIP stránce čeká celý archiv.',
      'Ve dvou i každá zvlášť. Ptej se klidně, ale podrobnosti jsou na oficiální stránce.',
      'Obyčejná holka, žádné divadlo. Kdo mě sleduje, ví, co je u mě nového.',
    ],
    languages: [['cs'], ['cs'], ['cs', 'en'], ['cs', 'en'], ['cs', 'sk']],
    country: 'CZ',
    handleSuffixes: ['', '_cz', 'xo', '.official', '_x', '92', '_vip', '_sk'],
  },
  hu: {
    names: [
      'Vivien', 'Dóra', 'Fanni', 'Réka', 'Boglárka', 'Lilla', 'Zsófia', 'Petra', 'Noémi', 'Kitti', 'Anett', 'Bianka', 'Dorina', 'Eszter', 'Fruzsina', 'Gréta',
      'Hanna', 'Janka', 'Kinga', 'Laura', 'Mira', 'Nóra', 'Orsolya', 'Panna', 'Ramóna', 'Szonja', 'Tímea', 'Vanda', 'Zita', 'Alexa', 'Barbara', 'Csenge',
      'Emese', 'Flóra', 'Gabriella', 'Henrietta', 'Ivett', 'Johanna', 'Klaudia', 'Léna', 'Melinda', 'Nikolett', 'Odett', 'Patrícia', 'Rebeka', 'Szilvia', 'Tünde', 'Viktória',
      'Adél', 'Beáta', 'Cintia', 'Dalma', 'Enikő', 'Fatime', 'Gyöngyi', 'Hajnalka', 'Ildikó', 'Judit', 'Krisztina', 'Lívia',
    ],
    cities: [['Budapest', 22], ['Debrecen', 8], ['Szeged', 7], ['Pécs', 6], ['Győr', 6], ['Miskolc', 4], ['Nyíregyháza', 3], ['Kecskemét', 2], ['Székesfehérvár', 2], ['Sopron', 2], ['Eger', 1], ['Veszprém', 1], ['Vác', 1], ['', 5]],
    bios: [
      'Napi posztok, gyors válaszok privátban, minden hónapban új sorozat.',
      'Fitnesz, utazás és egy kis csintalanság. Írj bátran, mindenkinek válaszolok.',
      'Tetoválások, fekete ruhák és sok kávé. A próbalinkem korlátozott, siess.',
      'Természetes, smink nélkül is. Itt azt kapod, amit a többi oldalon nem mutatok.',
      'Cosplay minden hónapban egy új karakterrel, a kívánságokat privátban várom.',
      'Vidéki lány nagyvárosi tempóval. Az ingyenes oldalamon minden nap történik valami.',
      'Glamour fotózások és kulisszák mögötti tartalom, hetente többször.',
      'Gamer, streamer, esténként itt. A VIP oldalon a teljes archívum vár.',
      'Párban is, külön is. Kérdezz nyugodtan, de a részletek a hivatalos oldalon vannak.',
      'Hétköznapi lány, semmi felhajtás. Aki követ, az látja, mi újság velem.',
    ],
    languages: [['hu'], ['hu'], ['hu', 'en'], ['hu', 'en'], ['hu', 'de']],
    country: 'HU',
  },
  // Spain + LATAM (prompts/13): weights follow the market sizes so some country hubs clear the 10-creator gate and some do not,
  // and Córdoba appears in both Argentina and Spain to exercise the disambiguation.
  es: {
    names: [
      'Lucía', 'Valentina', 'Camila', 'Sofía', 'Martina', 'Paula', 'Daniela', 'Andrea', 'Carla', 'Julia', 'Alba', 'Marta', 'Noa', 'Ariadna', 'Claudia', 'Irene',
      'Elena', 'Laura', 'Sara', 'Nerea', 'Ainhoa', 'Mariana', 'Renata', 'Ximena', 'Fernanda', 'Regina', 'Isabella', 'Catalina', 'Antonella', 'Florencia', 'Agustina', 'Malena',
      'Guadalupe', 'Jimena', 'Rocío', 'Pilar', 'Inés', 'Natalia', 'Gabriela', 'Adriana', 'Beatriz', 'Carolina', 'Débora', 'Estefanía', 'Fabiana', 'Gisela', 'Helena', 'Ivana',
      'Josefina', 'Karina', 'Leticia', 'Micaela', 'Nadia', 'Olivia', 'Patricia', 'Romina', 'Silvana', 'Tamara', 'Verónica', 'Yolanda',
    ],
    cities: [
      ['Madrid', 12, 'ES'], ['Barcelona', 9, 'ES'], ['Valencia', 5, 'ES'], ['Sevilla', 4, 'ES'], ['Málaga', 3, 'ES'], ['Córdoba', 5, 'ES'], ['Bilbao', 2, 'ES'], ['', 3, 'ES'],
      ['Ciudad de México', 10, 'MX'], ['Guadalajara', 5, 'MX'], ['Monterrey', 4, 'MX'], ['', 3, 'MX'],
      ['Bogotá', 7, 'CO'], ['Medellín', 5, 'CO'], ['Cali', 2, 'CO'], ['', 2, 'CO'],
      ['Buenos Aires', 7, 'AR'], ['Córdoba', 6, 'AR'], ['Rosario', 2, 'AR'], ['', 1, 'AR'],
      ['Santiago', 4, 'CL'], ['Lima', 4, 'PE'], ['Caracas', 3, 'VE'], ['', 2, 'VE'], ['Quito', 2, 'EC'], ['Guayaquil', 1, 'EC'], ['Montevideo', 2, 'UY'], ['Miami', 3, 'US'], ['', 2, 'US'],
    ],
    bios: [
      'Publico todos los días y respondo los mensajes por la noche. Cada mes una serie nueva.',
      'Fitness, viajes y un poco de picardía. Escríbeme sin miedo, contesto a todo el mundo.',
      'Tatuajes, ropa negra y mucho café. Mi enlace de prueba es limitado, date prisa.',
      'Natural, sin maquillaje también. Aquí ves lo que no muestro en ninguna otra red.',
      'Cosplay con un personaje nuevo cada mes; las peticiones, por mensaje privado.',
      'De ciudad pequeña con ritmo de capital. En mi página gratis pasa algo cada día.',
      'Sesiones glamour y contenido de detrás de cámaras varias veces por semana.',
      'Gamer y streamer, por las noches estoy aquí. En la página VIP te espera el archivo completo.',
      'En pareja y por separado. Pregunta lo que quieras, pero los detalles están en la página oficial.',
      'Una chica normal, sin artificios. Quien me sigue sabe qué hay de nuevo conmigo.',
    ],
    languages: [['es'], ['es'], ['es', 'en'], ['es', 'en'], ['es', 'pt']],
    country: 'ES',
    handleSuffixes: ['', '_mx', 'xo', '.oficial', '_x', '92', '_vip', '_ar', '_co'],
  },
  // DACH (prompts/11): Berlin / München / Hamburg heavy so the Fitness / Tattoos / MILF combos the incumbent left open clear the gate
  // at ~300 records, mid-size cities sit around the city threshold, AT/CH carry their own country codes, and one non-deck US city
  // exercises the "city not in deck" path.
  de: {
    names: [
      'Lena', 'Mia', 'Hannah', 'Lea', 'Anna', 'Emma', 'Laura', 'Sophie', 'Marie', 'Lisa', 'Sarah', 'Julia', 'Nina', 'Leonie', 'Jana', 'Katharina',
      'Vanessa', 'Michelle', 'Jessica', 'Nadine', 'Melanie', 'Sabrina', 'Jasmin', 'Celine', 'Chiara', 'Amelie', 'Franziska', 'Theresa', 'Carina', 'Alina', 'Selina', 'Larissa',
      'Kim', 'Luisa', 'Paula', 'Antonia', 'Maja', 'Isabel', 'Vivien', 'Romy', 'Elif', 'Aylin', 'Miriam', 'Svenja', 'Tamara', 'Yvonne', 'Bianca', 'Denise',
      'Fiona', 'Greta', 'Helena', 'Ida', 'Josefine', 'Klara', 'Lotta', 'Marlene', 'Nele', 'Ronja', 'Stella', 'Valerie',
    ],
    cities: [
      ['Berlin', 30, 'DE'], ['München', 22, 'DE'], ['Hamburg', 18, 'DE'], ['Köln', 9, 'DE'], ['Frankfurt', 7, 'DE'], ['Düsseldorf', 5, 'DE'], ['Stuttgart', 5, 'DE'],
      ['Leipzig', 4, 'DE'], ['Dortmund', 3, 'DE'], ['Essen', 2, 'DE'], ['Bremen', 2, 'DE'], ['Dresden', 2, 'DE'], ['Hannover', 2, 'DE'], ['Nürnberg', 2, 'DE'], ['Bochum', 1, 'DE'],
      ['Wien', 9, 'AT'], ['Graz', 2, 'AT'], ['Linz', 1, 'AT'], ['Salzburg', 1, 'AT'], ['Zürich', 6, 'CH'], ['Basel', 2, 'CH'], ['Bern', 1, 'CH'], ['Genf', 1, 'CH'],
      ['Washington', 1, 'US'], ['', 4, 'DE'], ['', 1, 'AT'],
    ],
    bios: [
      'Tägliche Posts, schnelle Antworten in den Nachrichten, jeden Monat eine neue Serie.',
      'Fitness, Reisen und ein bisschen Unfug. Schreib mir ruhig, ich antworte allen.',
      'Tattoos, schwarze Klamotten und viel Kaffee. Mein Probelink ist begrenzt, also schnell sein.',
      'Natürlich, auch ohne Make-up. Hier siehst du, was ich auf den anderen Plattformen nicht zeige.',
      'Cosplay mit jedem Monat einem neuen Charakter, Wünsche bitte per Nachricht.',
      'Vom Land in die Großstadt. Auf meiner kostenlosen Seite passiert jeden Tag etwas.',
      'Glamour-Shootings und Blicke hinter die Kulissen, mehrmals pro Woche.',
      'Gamerin und Streamerin, abends bin ich hier. Auf der VIP-Seite wartet das komplette Archiv.',
      'Zu zweit und allein. Frag ruhig, aber die Details stehen auf der offiziellen Seite.',
      'Ganz normale Frau, kein Tamtam. Wer mir folgt, weiß, was bei mir los ist.',
    ],
    languages: [['de'], ['de'], ['de', 'en'], ['de', 'en'], ['de', 'fr']],
    country: 'DE',
    handleSuffixes: ['', '_de', 'xo', '.official', '_x', '92', '_vip', '_at', '_ch'],
  },
  // France, Belgium, Switzerland and Québec (prompts/12): weights let Paris, Bruxelles, Lyon, Montréal, Marseille and Genève clear the city gate.
  fr: {
    names: [
      'Léa', 'Chloé', 'Manon', 'Camille', 'Inès', 'Jade', 'Louise', 'Emma', 'Sarah', 'Lina', 'Zoé', 'Alice', 'Clara', 'Anaïs', 'Maëlys', 'Nora',
      'Élise', 'Margot', 'Océane', 'Mélina', 'Noémie', 'Laura', 'Julie', 'Eva', 'Salomé', 'Lucie', 'Ambre', 'Célia', 'Romane', 'Aurélie', 'Justine', 'Mathilde',
      'Pauline', 'Charlotte', 'Élodie', 'Marion', 'Amandine', 'Coralie', 'Estelle', 'Fanny', 'Gaëlle', 'Hélène', 'Iris', 'Jeanne', 'Karine', 'Laurine', 'Maéva', 'Nina',
      'Ophélie', 'Perrine', 'Rose', 'Solène', 'Tiphaine', 'Valentine', 'Yasmine', 'Axelle', 'Bérénice', 'Capucine', 'Diane', 'Eloïse',
    ],
    cities: [
      ['Paris', 20, 'FR'], ['Lyon', 8, 'FR'], ['Marseille', 7, 'FR'], ['Toulouse', 5, 'FR'], ['Lille', 4, 'FR'], ['Bordeaux', 3, 'FR'], ['Nantes', 3, 'FR'], ['Nice', 2, 'FR'], ['Strasbourg', 1, 'FR'], ['Rennes', 1, 'FR'], ['', 4, 'FR'],
      ['Bruxelles', 8, 'BE'], ['Liège', 2, 'BE'], ['Anvers', 1, 'BE'], ['', 1, 'BE'],
      ['Genève', 6, 'CH'], ['Lausanne', 2, 'CH'], ['Zurich', 1, 'CH'],
      ['Montréal', 7, 'CA'], ['Québec', 2, 'CA'], ['', 1, 'CA'],
    ],
    bios: [
      'Je publie tous les jours et je réponds aux messages le soir. Chaque mois, une nouvelle série.',
      'Fitness, voyages et un peu de malice. Écris-moi sans hésiter, je réponds à tout le monde.',
      'Tatouages, vêtements noirs et beaucoup de café. Mon lien d’essai est limité, dépêche-toi.',
      'Naturelle, sans maquillage aussi. Ici tu vois ce que je ne montre sur aucun autre réseau.',
      'Cosplay avec un nouveau personnage chaque mois ; les demandes, en message privé.',
      'De province avec un rythme de capitale. Sur ma page gratuite il se passe quelque chose chaque jour.',
      'Séances glamour et coulisses plusieurs fois par semaine.',
      'Gameuse et streameuse, le soir je suis ici. Sur la page VIP, toute l’archive t’attend.',
      'En couple et en solo. Pose tes questions, mais les détails sont sur la page officielle.',
      'Une fille comme les autres, sans chichi. Qui me suit sait ce qui se passe chez moi.',
    ],
    languages: [['fr'], ['fr'], ['fr', 'en'], ['fr', 'en'], ['fr', 'de']],
    country: 'FR',
    handleSuffixes: ['', '_fr', 'xo', '.officiel', '_x', '92', '_vip', '_be', '_qc'],
  },
  // English (prompts/10): US-heavy with UK, IE, CA, AU and NZ so a dozen city hubs and several category×city combos clear their
  // gates at ~400 records; a few country-only records and one non-deck city (Winnipeg) exercise the "no city hub" paths.
  en: {
    names: [
      'Ava', 'Mia', 'Chloe', 'Sophie', 'Emily', 'Grace', 'Lily', 'Zoe', 'Ella', 'Ruby', 'Isla', 'Freya', 'Harper', 'Aria', 'Layla', 'Nora',
      'Scarlett', 'Violet', 'Hazel', 'Ivy', 'Luna', 'Stella', 'Willow', 'Aurora', 'Savannah', 'Brooklyn', 'Paisley', 'Skylar', 'Naomi', 'Elena', 'Kennedy', 'Madison',
      'Amber', 'Jade', 'Sienna', 'Poppy', 'Imogen', 'Georgia', 'Holly', 'Rosie', 'Lexi', 'Maya', 'Tessa', 'Piper', 'Sadie', 'Quinn', 'Riley', 'Jordan',
      'Bianca', 'Carmen', 'Dahlia', 'Esme', 'Fiona', 'Gemma', 'Heidi', 'Iris', 'Jasmine', 'Kiara', 'Lola', 'Margot',
    ],
    cities: [
      ['New York', 30, 'US'], ['Los Angeles', 24, 'US'], ['Chicago', 12, 'US'], ['Miami', 12, 'US'], ['Houston', 8, 'US'], ['Atlanta', 8, 'US'], ['Dallas', 7, 'US'],
      ['Las Vegas', 6, 'US'], ['Phoenix', 5, 'US'], ['Austin', 4, 'US'], ['Seattle', 4, 'US'], ['Tampa', 4, 'US'], ['Denver', 3, 'US'], ['Boston', 3, 'US'],
      ['Philadelphia', 3, 'US'], ['San Diego', 3, 'US'], ['Orlando', 3, 'US'], ['Nashville', 3, 'US'], ['Washington', 3, 'US'], ['Portland', 2, 'US'],
      ['Charlotte', 2, 'US'], ['Richmond', 2, 'US'], ['', 8, 'US'],
      ['London', 22, 'GB'], ['Manchester', 5, 'GB'], ['Birmingham', 3, 'GB'], ['Leeds', 2, 'GB'], ['Glasgow', 2, 'GB'], ['Liverpool', 2, 'GB'], ['Bristol', 2, 'GB'], ['', 2, 'GB'],
      ['Dublin', 4, 'IE'], ['Toronto', 8, 'CA'], ['Vancouver', 4, 'CA'], ['Montreal', 2, 'CA'], ['Winnipeg', 1, 'CA'],
      ['Sydney', 7, 'AU'], ['Melbourne', 5, 'AU'], ['Brisbane', 2, 'AU'], ['', 1, 'AU'], ['Auckland', 2, 'NZ'],
    ],
    bios: [
      'New post every day, messages answered every evening. A fresh series each month.',
      'Fitness, travel and a bit of attitude. Say hi, I reply to everyone.',
      'Tattoos, black clothes and far too much coffee. The trial link is limited, so be quick.',
      'Natural, even without make-up. Here you see what I do not show anywhere else.',
      'Cosplay with a new character every month; send requests by direct message.',
      'Small-town girl with big-city pace. Something happens on the free page every day.',
      'Glamour shoots and behind-the-scenes content several times a week.',
      'Gamer and streamer, online most evenings. The full archive lives on the VIP page.',
      'Together and separately. Ask anything, but the details are on the official page.',
      'Ordinary girl, no theatre. Follow along and you will see what is new with me.',
    ],
    languages: [['en'], ['en'], ['en'], ['en', 'es'], ['en', 'fr']],
    country: 'US',
    handleSuffixes: ['', '_official', 'xo', '.free', '_x', '99', '_vip', '_uk', '_au'],
  },
} satisfies Record<string, Profile>;
export type FixtureLocale = keyof typeof PROFILES;

/** mulberry32 — tiny seeded PRNG, so the same seed always yields the same snapshot. */
function rng(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const pick = <T>(r: () => number, items: readonly T[]): T => items[Math.floor(r() * items.length)]!;
const weighted = <T extends [string, number, ...unknown[]]>(r: () => number, items: T[]): T => {
  const total = items.reduce((n, [, w]) => n + w, 0);
  let x = r() * total;
  for (const it of items) if ((x -= it[1]) < 0) return it;
  return items[0]!;
};
const isoDay = (start: string, days: number): string => new Date(Date.parse(start) + days * 86_400_000).toISOString().slice(0, 10);

export function fixtureSnapshot(locale: FixtureLocale, count = 48, seed = 14): Creator[] {
  const p: Profile = PROFILES[locale];
  const r = rng(seed);
  const checked = process.env.BUILD_DATE ?? new Date().toISOString().slice(0, 10);
  const out: Creator[] = [];
  const usedHandles = new Set<string>();
  for (let i = 0; i < count; i++) {
    const name = p.names[i % p.names.length]!;
    let handle = `${slugify(name).replace(/-/g, '')}${pick(r, p.handleSuffixes ?? ['', '_hu', 'xo', '.official', '_x', '92', '_vip'])}`;
    while (usedHandles.has(handle)) handle = `${handle}${Math.floor(r() * 9) + 1}`;
    usedHandles.add(handle);
    const id = sha256(`onlyfans:${handle}`);
    const [city, , cityCountry] = weighted(r, p.cities);
    const sparse = i % 9 === 8; // every ninth record is deliberately thin → noindex path exercised
    const tagCount = sparse ? 0 : 2 + Math.floor(r() * 3);
    const tags = [...new Set(Array.from({ length: tagCount }, () => pick(r, TAGS)))];
    const linkRoll = r();
    const links: Creator['links'] = {};
    if (linkRoll < 0.55) links.free = `https://onlyfans.com/${handle}`;
    if (linkRoll > 0.3 && linkRoll < 0.8) links.trial = `https://onlyfans.com/${handle}/trial/${sha256(handle).slice(0, 12)}`;
    if (linkRoll > 0.45) links.vip = `https://onlyfans.com/${handle}/c1`;
    if (!links.free && !links.trial && !links.vip) links.free = `https://onlyfans.com/${handle}`;
    const socialRoll = r();
    if (socialRoll > 0.35) links.socials = [{ platform: 'instagram', url: `https://instagram.com/${handle}` }];
    if (socialRoll > 0.7) links.socials!.push({ platform: pick(r, ['x', 'tiktok', 'telegram']), url: `https://example.invalid/${handle}` });
    const firstSeen = isoDay('2025-09-01', Math.floor(r() * 360));
    const lastVerified = isoDay('2026-07-01', Math.floor(r() * 70));
    const activity = pick(r, ['online', 'recent', 'recent', 'unknown', undefined] as const);
    const c: Creator = {
      id, slug: `${slugify(name)}-${slugify(handle)}`, name, handle, platform: 'onlyfans',
      verified_adult: true, verification_source: 'fixture:synthetic-pilot', suppressed: false,
      bio: sparse ? undefined : pick(r, p.bios), city: city || undefined, country: cityCountry ?? (city || r() > 0.3 ? p.country : undefined),
      languages: pick(r, p.languages), tags, links,
      // A real rendition from the fixture pool, not an invented hash: a usable image is worth 30
      // completeness points, so claiming one that 404s scores a creator as indexable on a file that
      // does not exist. Picked from `id`, never from r(), so the random stream is unchanged.
      images: sparse && r() > 0.5 ? [] : [{ ...FIXTURE_IMAGES[hashToInt(sha256(`img:${id}`)) % FIXTURE_IMAGES.length]!, primary: true }],
      activity, first_seen: firstSeen, last_verified: lastVerified < firstSeen ? firstSeen : lastVerified,
      // Single-locale on purpose. Each locale's fixture is generated independently from its own name profile, so
      // the locales share no slugs; a record claiming a twin in another locale would emit an hreflang alternate at a
      // URL that locale's dist never builds, and gate 8 would flag it in every whole-network verify. Real ingest data
      // carries real twins (the same creator, same slug, several locales); the multi-locale render path is covered by
      // packages/core/seo/hreflang.test.ts and by the explicit case in site/hu-locale.test.ts.
      locales: [locale], completeness: 0,
      // Permissions derived from the index, never from r(): one record in 11 has no consent and must never render.
      consent: i % 11 === 10 ? undefined : '2026-12-01', city_ok: i % 7 !== 6, photo_ok: i % 10 !== 9, links_checked: i % 5 === 4 ? undefined : checked,
    };
    c.completeness = score(c);
    out.push(c);
  }
  return out;
}
