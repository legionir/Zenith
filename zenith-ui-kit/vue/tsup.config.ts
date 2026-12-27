import { defineConfig } from 'tsup';

/**
 * Library build for @zenith/ui-vue (Vue 3 adapter and composables on the
 * shared @zenith/ui-elements core).
 *
 * - Only the kit entry (adapter + useZenSignal) is built.
 * - vue and all @zenith/* packages stay external (peers).
 */
export default defineConfig({
  entry: ['src/index.ts'],
  format: ['esm'],
  outDir: 'dist',
  dts: true,
  clean: true,
  sourcemap: false,
  treeshake: true,
  external: ['vue', /^@zenith\//, /^@zenith-core\//],
});
