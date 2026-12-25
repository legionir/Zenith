import { defineConfig } from 'tsup';

/**
 * Library build for @zenith/ui-react (the Vite portal in src/portal and the
 * clinic demo in src/demos stay out of the published bundle).
 *
 * - Only the kit entry (adapter/tags/hooks/provider/components) is built.
 * - react/react-dom and all @zenith/* packages stay external (peers).
 */
export default defineConfig({
  entry: ['src/index.ts'],
  format: ['esm'],
  outDir: 'dist-lib',
  dts: true,
  clean: true,
  sourcemap: false,
  treeshake: true,
  external: ['react', 'react-dom', 'react/jsx-runtime', /^@zenith\//, /^@zenith-core\//],
});
