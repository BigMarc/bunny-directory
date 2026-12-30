// Drawn pictures for page headers and the magazine list: one glyph printed on a ticket. Strokes in a 100 × 100 box.
export const GLYPHS = {
  check: 'M18 54 42 76 84 28',
  clock: 'M50 14a36 36 0 1 1 0 72 36 36 0 0 1 0-72ZM50 30v22l14 9',
  card: 'M20 24h60a8 8 0 0 1 8 8v36a8 8 0 0 1-8 8H20a8 8 0 0 1-8-8V32a8 8 0 0 1 8-8ZM12 42h76M26 60h20',
  mail: 'M20 24h60a8 8 0 0 1 8 8v36a8 8 0 0 1-8 8H20a8 8 0 0 1-8-8V32a8 8 0 0 1 8-8ZM14 30l36 27 36-27',
  drop: 'M50 12c16 22 28 34 28 49a28 28 0 0 1-56 0c0-15 12-27 28-49ZM38 62a12 12 0 0 0 12 12',
  eye: 'M8 50c18-28 66-28 84 0-18 28-66 28-84 0ZM50 38a12 12 0 1 1 0 24 12 12 0 0 1 0-24ZM20 84l60-68',
  search: 'M42 14a28 28 0 1 1 0 56 28 28 0 0 1 0-56ZM63 63l24 24',
  shield: 'M50 10l34 12v26c0 22-16 36-34 42-18-6-34-20-34-42V22ZM34 50l12 12 21-24',
  person: 'M50 14a17 17 0 1 1 0 34 17 17 0 0 1 0-34ZM16 88c2-20 16-28 34-28s32 8 34 28',
  contract: 'M24 10h38l16 16v64H24ZM38 40h26M38 54h26M36 74c8-14 11 4 17-3s8 1 13 0',
  tools: 'M12 30h20M50 30h38M12 70h38M68 70h20M41 21v18M59 61v18',
  doc: 'M24 10h38l16 16v64H24ZM38 44h26M38 58h26M38 72h14',
  pin: 'M50 92C30 66 20 55 20 40a30 30 0 0 1 60 0c0 15-10 26-30 52ZM50 30a10 10 0 1 1 0 20 10 10 0 0 1 0-20Z',
  label: 'M14 14h36l38 38-36 36-38-38ZM33 30v6',
  spark: 'M50 8l11 31 31 11-31 11-11 31-11-31L8 50l31-11Z',
  podium: 'M12 88V58h26M38 88V22h25v66M63 44h25v44H12',
  book: 'M50 28C38 18 24 17 12 20v60c12-3 26-2 38 8 12-10 26-11 38-8V20c-12-3-26-2-38 8v60',
  bin: 'M16 28h68M38 28V14h24v14M26 28l5 60h38l5-60M44 44v28M57 44v28',
  lost: 'M32 34c0-26 38-24 38 0 0 16-20 16-20 32M50 84v2',
} as const;
export type Glyph = keyof typeof GLYPHS;
export type Tone = 'mint' | 'amber' | 'pink';
export type Art = readonly [Glyph, Tone];

// ponytail: matched on words in the path; a page no rule knows gets the document. Add a word when a page needs its own.
const RULES: [RegExp, Art][] = [
  [/refund|charge|rembours|erstatt|reembols|visszat|vracen/, ['card', 'pink']],
  [/email|e-mail|contact|kontakt|kapcsolat/, ['mail', 'amber']],
  [/leak|dmca/, ['drop', 'pink']],
  [/anonym|privacy|datenschutz|confidential|privacidad|adatved|soukrom|cookie/, ['eye', 'mint']],
  [/search|suche|recherche|busca|buscar|keres|hleda/, ['search', 'amber']],
  [/safe|sicher|secur|segur|biztons|bezpec|verif|pruef|ellen|over/, ['shield', 'mint']],
  [/management|agenc|agent/, ['contract', 'amber']],
  [/software|tool/, ['tools', 'amber']],
  [/removal|entfernung|suppression|eliminar|eltavol|odstran/, ['bin', 'pink']],
  [/about|creator|ueber|propos|sobre|rolunk|o-nas/, ['person', 'mint']],
];
export const artFor = (path: string): Art => RULES.find(([words]) => words.test(path))?.[1] ?? ['doc', 'mint'];
