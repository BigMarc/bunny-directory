/// <reference types="vitest/config" />
import { getViteConfig } from 'astro/config';

export default getViteConfig(
  {
  test: {
    include: ['packages/**/*.test.ts'],
    coverage: {
      provider: 'v8',
      include: ['packages/data/**/*.ts', 'packages/core/**/*.ts'],
      exclude: ['**/*.test.ts', '**/*.d.ts', '**/.astro/**', 'packages/core/gates/cli.ts'],
      thresholds: {
        'packages/data/**/*.ts': { branches: 100, functions: 100, lines: 100, statements: 100 },
      },
    },
  },
  },
  // no dev-toolbar source annotations (data-astro-source-*) in rendered test output
  { devToolbar: { enabled: false } },
);
