import { fileURLToPath } from 'node:url';
import { resolve } from 'node:path';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

const root = resolve(fileURLToPath(new URL('.', import.meta.url)));

/** Same module resolution as vitest.config.ts so the portal/dev server and
 *  the tests always see the same sources (shared src + core dist). */
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: [
      { find: /^@portal-docs\/(.+)$/, replacement: `${resolve(root, 'src/portal/docs')}/$1` },
      { find: /^@zenith\/ui-elements$/, replacement: resolve(root, '../shared/src/index.ts') },
      { find: /^@zenith\/ui-elements\/(.+)$/, replacement: `${resolve(root, '../shared/src')}/$1` },
      { find: /^@zenith-core\/(.+)\/internal$/, replacement: `${resolve(root, '../../zenith-core/packages')}/$1/dist/internal.js` },
      { find: /^@zenith-core\/(.+)$/, replacement: `${resolve(root, '../../zenith-core/packages')}/$1/dist/index.js` },
      { find: /^@zenith\/(.+)\/internal$/, replacement: `${resolve(root, '../../zenith-core/packages')}/$1/dist/internal.js` },
      { find: /^@zenith\/(.+)$/, replacement: `${resolve(root, '../../zenith-core/packages')}/$1/dist/index.js` },
    ],
    dedupe: ['react', 'react-dom'],
  },
  server: {
    port: 5173,
    host: '127.0.0.1',
    // Aliases reach outside the Vite root (../shared and ../../zenith-core),
    // so dev must be allowed to serve those paths — otherwise Vite returns an
    // empty body with no JS MIME type and the browser blocks the module.
    fs: {
      allow: [root, resolve(root, '..'), resolve(root, '../shared'), resolve(root, '../../zenith-core')],
    },
  },
});
