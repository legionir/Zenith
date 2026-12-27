import { defineConfig } from 'vitest/config';
import { fileURLToPath } from 'node:url';
import { resolve } from 'node:path';

const demoRoot = fileURLToPath(new URL('.', import.meta.url));
const packagesDir = resolve(demoRoot, '../zenith-core/packages');

export default defineConfig({
  resolve: {
    alias: [
      // Subpath imports such as @zenith/data-table/core, @zenith/ui/date-picker or
      // @zenith/state/internal map to the built zenith-core dist files, matching
      // the /packages/* mapping used by scripts/serve.mjs in the browser.
      {
        find: /^@zenith\/([^/]+)\/(.+)$/,
        replacement: `${packagesDir}/$1/dist/$2.js`,
      },
      {
        find: /^@zenith\/([^/]+)$/,
        replacement: `${packagesDir}/$1/dist/index.js`,
      },
    ],
  },
  test: {
    include: ['scripts/test/**/*.test.mjs'],
    environment: 'node',
  },
});
