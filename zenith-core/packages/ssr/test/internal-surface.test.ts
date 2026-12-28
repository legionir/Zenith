import { expect, it } from 'vitest';
import * as root from '../src/index';
import * as internal from '../src/internal';
import { renderToString } from '../src/index';
import { _domAls, _getDOMGlobals } from '../src/internal';
import type { _AsyncContextStore, _DOMGlobals } from '../src/internal';

it('#56 `@zenith/ssr/internal` exposes the same host-integration symbols as the root (one ALS graph)', () => {
  const names = [
    '_domAls',
    '_getDOMGlobals',
    '_installDOMGlobalGetters',
    '_isAsyncLocalStorageAvailable',
    '_createAsyncContextStore',
    '_getSSRRuntimeEnv',
  ] as const;
  const legacyNames = [
    'domAls',
    'getDOMGlobals',
    'installDOMGlobalGetters',
    'isAsyncLocalStorageAvailable',
    'createAsyncContextStore',
    'getSSRRuntimeEnv',
  ] as const;
  // #56: the host-integration surface moved OUT of the root entirely —
  // the internal entry is canonical now, and the root no longer exports it.
  // Internal-entry names are underscore-prefixed (API Extractor), and the
  // `_SSRDocument` / `_SSRDOMWindow` / `_ServerComponent` re-exports are
  // type-only so they never appear in `Object.keys`.
  for (const name of names) {
    expect((root as Record<string, unknown>)[name], name).toBeUndefined();
    expect((internal as Record<string, unknown>)[name], name).toBeDefined();
  }
  for (const name of legacyNames) {
    expect((internal as Record<string, unknown>)[name], name).toBeUndefined();
  }
  expect(Object.keys(internal).sort()).toEqual([...names].sort());
  // One ALS graph: the root's renderer reads the same `_domAls` instance
  // this entry exposes — a render inside `_domAls.run` sees the store.
  const marker = { marker: 'internal-als' } as unknown as _DOMGlobals;
  const seen = _domAls.run(marker, () => _getDOMGlobals());
  expect(seen).toBe(marker);
  expect(_getDOMGlobals()).toBeUndefined();
});

it('#56 the root renderer shares the internal ALS store during render', async () => {
  // The renderer's `app` callback runs inside the render's ALS scope: the
  // globals it sees through the internal entry must be the render's own
  // (same `_domAls` instance the renderer writes — not a second copy).
  const { createApp } = await import('@zenith/runtime-core');
  let seen: _DOMGlobals | undefined;
  let sawUndefinedBefore = false;
  expect(_getDOMGlobals()).toBeUndefined();
  await renderToString(
    '<main>als</main>',
    {},
    {
      route: '/als-check',
      app: async () => {
        seen = _getDOMGlobals();
        if (seen === undefined) sawUndefinedBefore = true;
        return createApp();
      },
    },
  );
  expect(sawUndefinedBefore).toBe(false);
  expect(seen).toBeDefined();
  expect(_getDOMGlobals()).toBeUndefined();
});

// Type surface rides the same self-specifier facade (erased at runtime).
const _types: { store: _AsyncContextStore<unknown>; globals: _DOMGlobals } | null = null;
void _types;
