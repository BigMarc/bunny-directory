// City deck (prompts/12 §City deck): FR, BE, CH and CA-QC. `locative` = "à {ville}" (every city in this deck takes "à");
// `adjective` = the feminine plural demonym, used as "créatrices {adjective}". Slugs are the ASCII transliteration of the
// label (docs/02 §A); fr-locale.test.ts enforces slug === slugify(label).
import type { CityEntry } from '@directory/core/site/types.ts';

export const cities: CityEntry[] = [
  { label: 'Paris', slug: 'paris', locative: 'à Paris', adjective: 'parisiennes' },
  { label: 'Marseille', slug: 'marseille', locative: 'à Marseille', adjective: 'marseillaises' },
  { label: 'Lyon', slug: 'lyon', locative: 'à Lyon', adjective: 'lyonnaises' },
  { label: 'Toulouse', slug: 'toulouse', locative: 'à Toulouse', adjective: 'toulousaines' },
  { label: 'Nice', slug: 'nice', locative: 'à Nice', adjective: 'niçoises' },
  { label: 'Nantes', slug: 'nantes', locative: 'à Nantes', adjective: 'nantaises' },
  { label: 'Montpellier', slug: 'montpellier', locative: 'à Montpellier', adjective: 'montpelliéraines' },
  { label: 'Strasbourg', slug: 'strasbourg', locative: 'à Strasbourg', adjective: 'strasbourgeoises' },
  { label: 'Bordeaux', slug: 'bordeaux', locative: 'à Bordeaux', adjective: 'bordelaises' },
  { label: 'Lille', slug: 'lille', locative: 'à Lille', adjective: 'lilloises' },
  { label: 'Rennes', slug: 'rennes', locative: 'à Rennes', adjective: 'rennaises' },
  { label: 'Reims', slug: 'reims', locative: 'à Reims', adjective: 'rémoises' },
  { label: 'Toulon', slug: 'toulon', locative: 'à Toulon', adjective: 'toulonnaises' },
  { label: 'Grenoble', slug: 'grenoble', locative: 'à Grenoble', adjective: 'grenobloises' },
  { label: 'Dijon', slug: 'dijon', locative: 'à Dijon', adjective: 'dijonnaises' },
  { label: 'Angers', slug: 'angers', locative: 'à Angers', adjective: 'angevines' },
  { label: 'Bruxelles', slug: 'bruxelles', locative: 'à Bruxelles', adjective: 'bruxelloises' },
  { label: 'Liège', slug: 'liege', locative: 'à Liège', adjective: 'liégeoises' },
  { label: 'Anvers', slug: 'anvers', locative: 'à Anvers', adjective: 'anversoises' },
  { label: 'Genève', slug: 'geneve', locative: 'à Genève', adjective: 'genevoises' },
  { label: 'Lausanne', slug: 'lausanne', locative: 'à Lausanne', adjective: 'lausannoises' },
  { label: 'Zurich', slug: 'zurich', locative: 'à Zurich', adjective: 'zurichoises' },
  { label: 'Montréal', slug: 'montreal', locative: 'à Montréal', adjective: 'montréalaises' },
  { label: 'Québec', slug: 'quebec', locative: 'à Québec', adjective: 'québécoises' },
];
