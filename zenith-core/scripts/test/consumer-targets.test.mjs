import { expect, it } from 'vitest';
import { consumerTargetsOf } from '../install-import-check.mjs';
const esm = { types: './dist/index.d.ts', import: './dist/index.js', default: './dist/index.js' };
it('omits every ESM entry from CommonJS checks without require(esm)', () => {
  const targets = consumerTargetsOf(
    {
      name: '@zenith/router',
      exports: { '.': esm, './node': esm, './package.json': './package.json' },
    },
    false,
  );
  expect(targets).toEqual([
    { spec: '@zenith/router', cjs: false },
    { spec: '@zenith/router/node', cjs: false },
  ]);
});
it('checks require(esm) for every entry where the runtime supports it', () => {
  expect(
    consumerTargetsOf({ name: '@zenith/example', exports: { '.': esm, './esm': esm } }, true),
  ).toEqual([
    { spec: '@zenith/example', cjs: true },
    { spec: '@zenith/example/esm', cjs: true },
  ]);
});
it('does not import executable root entries but retains their library subpaths', () => {
  expect(
    consumerTargetsOf(
      { name: '@zenith/example', bin: './dist/index.js', exports: { '.': esm, './library': esm } },
      true,
    ),
  ).toEqual([{ spec: '@zenith/example/library', cjs: true }]);
});
