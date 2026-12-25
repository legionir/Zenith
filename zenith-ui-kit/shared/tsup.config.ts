import { defineConfig } from 'tsup';

/**
 * Library build for @zenith/ui-elements (source-consumed inside the monorepo,
 * published as compiled ESM + d.ts on npm).
 *
 * - Entry points mirror the package exports ("." and "./*").
 * - `@zenith/*` core packages stay external: consumers install them as peers.
 * - `jsbarcode`/`qrcode` are bundled only if imported by a component; they
 *   are also declared as dependencies so the published package is standalone.
 */
export default defineConfig({
  entry: ['src/index.ts', 'src/components/index.ts'],
  format: ['esm'],
  outDir: 'dist',
  dts: true,
  clean: true,
  sourcemap: false,
  treeshake: true,
  external: [/^@zenith\//, /^@zenith-core\//],
});
