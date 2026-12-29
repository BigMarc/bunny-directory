// City deck (prompts/13): Spain + the LATAM capitals and second cities, hand-authored.
// `locative` = "en {city}", `adjective` = the feminine plural gentilicio used in prose ("creadoras madrileñas").
// Every entry carries its ISO country so the model can file a creator by city AND country: the two Córdobas
// (Argentina, Spain) share a `name` but get distinct slugs and labels that carry the country.
import type { CityEntry } from '@directory/core/site/types.ts';

export const cities: CityEntry[] = [
  // --- España ---------------------------------------------------------------------------------------
  { label: 'Madrid', slug: 'madrid', country: 'ES', locative: 'en Madrid', adjective: 'madrileñas' },
  { label: 'Barcelona', slug: 'barcelona', country: 'ES', locative: 'en Barcelona', adjective: 'barcelonesas' },
  { label: 'Valencia', slug: 'valencia', country: 'ES', locative: 'en Valencia', adjective: 'valencianas' },
  { label: 'Sevilla', slug: 'sevilla', country: 'ES', locative: 'en Sevilla', adjective: 'sevillanas' },
  { label: 'Zaragoza', slug: 'zaragoza', country: 'ES', locative: 'en Zaragoza', adjective: 'zaragozanas' },
  { label: 'Málaga', slug: 'malaga', country: 'ES', locative: 'en Málaga', adjective: 'malagueñas' },
  { label: 'Murcia', slug: 'murcia', country: 'ES', locative: 'en Murcia', adjective: 'murcianas' },
  { label: 'Bilbao', slug: 'bilbao', country: 'ES', locative: 'en Bilbao', adjective: 'bilbaínas' },
  { label: 'Alicante', slug: 'alicante', country: 'ES', locative: 'en Alicante', adjective: 'alicantinas' },
  { label: 'Palma', slug: 'palma', country: 'ES', locative: 'en Palma', adjective: 'palmesanas' },
  { label: 'Las Palmas', slug: 'las-palmas', country: 'ES', locative: 'en Las Palmas', adjective: 'palmenses' },
  { label: 'Vigo', slug: 'vigo', country: 'ES', locative: 'en Vigo', adjective: 'viguesas' },
  { label: 'Córdoba (España)', name: 'Córdoba', slug: 'cordoba-es', country: 'ES', locative: 'en Córdoba, España', adjective: 'cordobesas' },
  // --- México ---------------------------------------------------------------------------------------
  { label: 'Ciudad de México', slug: 'ciudad-de-mexico', country: 'MX', locative: 'en Ciudad de México', adjective: 'capitalinas' },
  { label: 'Guadalajara', slug: 'guadalajara', country: 'MX', locative: 'en Guadalajara', adjective: 'tapatías' },
  { label: 'Monterrey', slug: 'monterrey', country: 'MX', locative: 'en Monterrey', adjective: 'regiomontanas' },
  // --- Colombia -------------------------------------------------------------------------------------
  { label: 'Bogotá', slug: 'bogota', country: 'CO', locative: 'en Bogotá', adjective: 'bogotanas' },
  { label: 'Medellín', slug: 'medellin', country: 'CO', locative: 'en Medellín', adjective: 'medellinenses' },
  { label: 'Cali', slug: 'cali', country: 'CO', locative: 'en Cali', adjective: 'caleñas' },
  // --- Argentina ------------------------------------------------------------------------------------
  { label: 'Buenos Aires', slug: 'buenos-aires', country: 'AR', locative: 'en Buenos Aires', adjective: 'porteñas' },
  { label: 'Córdoba (Argentina)', name: 'Córdoba', slug: 'cordoba-ar', country: 'AR', locative: 'en Córdoba, Argentina', adjective: 'cordobesas' },
  { label: 'Rosario', slug: 'rosario', country: 'AR', locative: 'en Rosario', adjective: 'rosarinas' },
  // --- Chile, Perú, Venezuela, Ecuador, Uruguay --------------------------------------------------------
  { label: 'Santiago', slug: 'santiago', country: 'CL', locative: 'en Santiago', adjective: 'santiaguinas' },
  { label: 'Lima', slug: 'lima', country: 'PE', locative: 'en Lima', adjective: 'limeñas' },
  { label: 'Caracas', slug: 'caracas', country: 'VE', locative: 'en Caracas', adjective: 'caraqueñas' },
  { label: 'Quito', slug: 'quito', country: 'EC', locative: 'en Quito', adjective: 'quiteñas' },
  { label: 'Guayaquil', slug: 'guayaquil', country: 'EC', locative: 'en Guayaquil', adjective: 'guayaquileñas' },
  { label: 'Montevideo', slug: 'montevideo', country: 'UY', locative: 'en Montevideo', adjective: 'montevideanas' },
];
