import { defineConfig } from 'vitest/config';
import { fileURLToPath } from 'node:url';
import { resolve } from 'node:path';

const demoRoot = fileURLToPath(new URL('.', import.meta.url));

export default defineConfig({
  resolve: {
    alias: {
      '@zenith/data-table/core': resolve(
        demoRoot,
        '../zenith-core/packages/data-table/dist/core.js',
      ),
    },
  },
  test: {
    include: ['scripts/test/**/*.test.mjs'],
    environment: 'node',
  },
});
