import { defineConfig } from 'tsup';

/**
 * Library build for @zenith/ui-react (framework adapter, tags, hooks,
 * provider and wrapper components on the shared @zenith/ui-elements core).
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
