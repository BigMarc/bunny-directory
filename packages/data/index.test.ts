import { describe, expect, it } from 'vitest';
import * as data from './index.ts';

describe('@directory/data barrel', () => {
  it('exposes the public surface', () => {
    expect(Object.keys(data).sort()).toEqual([
      'BANNED_PATTERNS', 'BLOCKS', 'BannedPatternError', 'LOCALES', 'TAGS', 'THRESHOLDS', 'assertNoBannedPatterns', 'buildCreatorProse', 'buildFacets',
      'buildSlots', 'containsBannedPattern', 'decks', 'findBannedPattern', 'fold', 'hashToInt', 'isBestHubIndexable', 'isCategoryHubIndexable',
      'isCityHubIndexable', 'isComboIndexable', 'isCountryHubIndexable', 'isCreatorIndexable', 'isRenderable', 'isTag', 'jaccard', 'pickVariant', 'publicRecord', 'relatedCreators', 'relatedScore',
      'score', 'sha256', 'shingles', 'similarity', 'sortCreators', 'tokens', 'varyingFieldCount', 'wordCount',
    ]);
  });
});
