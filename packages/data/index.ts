// Public surface of @directory/data — pure functions, zero I/O.
export * from './types.ts';
export { score } from './completeness.ts';
export { publicRecord } from './public-record.ts';
export * from './index-gates.ts';
export { buildFacets, sortCreators, type ComboEntry, type FacetEntry, type Facets } from './facets.ts';
export { relatedCreators, relatedScore } from './related.ts';
export { jaccard, shingles, similarity, tokens } from './similarity.ts';
export { hashToInt, sha256 } from './hash.ts';
export { BLOCKS, buildCreatorProse, buildSlots, decks, pickVariant, wordCount, type Block, type Deck, type Slots, type Variant } from './copy/index.ts';
export { TAGS, isTag, type Tag } from './tags.ts';
