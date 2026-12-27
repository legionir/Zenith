import { fileURLToPath } from 'node:url';
import { resolve } from 'node:path';
import { defineConfig } from 'vitest/config';

const root = resolve(fileURLToPath(new URL('.', import.meta.url)));

export default defineConfig({
  resolve: {
    alias: [
      { find: /^@zenith\/ui-elements$/, replacement: resolve(root, '../shared/src/index.ts') },
      { find: /^@zenith\/ui-elements\/(.+)$/, replacement: `${resolve(root, '../shared/src')}/$1` },
      { find: /^@zenith-core\/(.+)\/internal$/, replacement: `${resolve(root, '../../zenith-core/packages')}/$1/dist/internal.js` },
      { find: /^@zenith-core\/(.+)$/, replacement: `${resolve(root, '../../zenith-core/packages')}/$1/dist/index.js` },
      { find: /^@zenith\/(.+)\/internal$/, replacement: `${resolve(root, '../../zenith-core/packages')}/$1/dist/internal.js` },
      { find: /^@zenith\/(.+)$/, replacement: `${resolve(root, '../../zenith-core/packages')}/$1/dist/index.js` },
    ],
    dedupe: ['react', 'react-dom'],
  },
  test: {
    environment: 'jsdom',
    include: ['src/__tests__/**/*.test.{ts,tsx}', 'test/**/*.test.{ts,tsx}'],
    pool: 'forks',
    fileParallelism: false,
    testTimeout: 30000,
    hookTimeout: 30000,
  },
});
