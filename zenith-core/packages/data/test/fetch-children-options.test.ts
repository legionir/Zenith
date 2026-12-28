// @vitest-environment jsdom
import { afterEach, expect, it, vi } from 'vitest';
import { resetDeprecationWarnings } from '@zenith/errors';
import { _setHostPrinter as setHostPrinter } from '@zenith/errors/internal';
import { signal } from '@zenith/state';
import { processFetch } from '../src/fetcher';
const releases: Array<() => void> = [];
afterEach(() => {
  vi.unstubAllGlobals();
  for (const release of releases.splice(0).reverse()) release();
  resetDeprecationWarnings();
  document.body.innerHTML = '';
});
function diagnostics(): string[] {
  const messages: string[] = [];
  releases.push(setHostPrinter((_severity, { title }) => messages.push(title)));
  return messages;
}
function makeElement(): HTMLElement {
  const el = document.createElement('div');
  el.setAttribute('zen-fetch', '"/api/items"');
  el.innerHTML = '<span></span>';
  return el;
}
it('passes { context, disposes } to canonical fetch children and warns once for legacy positional callbacks', () => {
  vi.stubGlobal(
    'fetch',
    vi.fn().mockResolvedValue({
      ok: true,
      status: 200,
      json: async () => ({ items: [] }),
      text: async () => '{"items":[]}',
      headers: new Map(),
    }),
  );
  const messages = diagnostics();
  const context = { $base: 'x' };
  const url = signal('https://api.example.test/items');
  Object.defineProperty(context, '$url', { get: () => url.get(), enumerable: true });
  const canonical: Array<{ tag: string; context: Record<string, unknown>; hasDisposes: boolean }> =
    [];
  const cleanup = processFetch(
    makeElement(),
    '$url',
    context,
    (node, options) => {
      canonical.push({
        tag: node.tagName,
        context: options.context,
        hasDisposes: Array.isArray(options.disposes),
      });
    },
    [],
  );
  expect(canonical).toHaveLength(1);
  expect(canonical[0]?.tag).toBe('SPAN');
  expect(canonical[0]?.context).toBeInstanceOf(Object);
  expect(canonical[0]?.hasDisposes).toBe(true);
  expect(messages.some((message) => message.includes('ZEN-DEPR-113'))).toBe(false);
  cleanup();

  const legacy: string[] = [];
  const legacyCleanup = processFetch(
    makeElement(),
    '$url',
    context,
    (node, legacyContext, disposes) => {
      legacy.push(node.tagName);
      expect(legacyContext).toBeInstanceOf(Object);
      expect(Array.isArray(disposes)).toBe(true);
    },
    [],
  );
  expect(legacy).toEqual(['SPAN']);
  expect(messages.filter((message) => message.includes('ZEN-DEPR-113'))).toHaveLength(1);
  legacyCleanup();
});
