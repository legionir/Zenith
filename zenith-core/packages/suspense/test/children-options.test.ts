// @vitest-environment jsdom
import { afterEach, expect, it } from 'vitest';
import { resetDeprecationWarnings } from '@zenith/errors';
import { _setHostPrinter as setHostPrinter } from '@zenith/errors/internal';
import { processSuspense } from '../src';
const releases: Array<() => void> = [];
afterEach(() => {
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
  const el = document.createElement('zen-suspense');
  el.innerHTML = '<span>content</span>';
  document.body.append(el);
  return el;
}
it('passes { context, disposes } to canonical suspense children and warns once for legacy positional callbacks', () => {
  const messages = diagnostics();
  const parent = { payload: { id: 1 } };
  const canonical: Array<{ tag: string; context: Record<string, unknown>; hasDisposes: boolean }> =
    [];
  const cleanup = processSuspense(
    makeElement(),
    (node, options) => {
      canonical.push({
        tag: node.tagName,
        context: options.context,
        hasDisposes: Array.isArray(options.disposes),
      });
    },
    parent,
    [],
  );
  expect(canonical).toHaveLength(1);
  expect(canonical[0]?.tag).toBe('SPAN');
  expect(canonical[0]?.context).toBeInstanceOf(Object);
  expect(canonical[0]?.hasDisposes).toBe(true);
  expect(messages.some((message) => message.includes('ZEN-DEPR-114'))).toBe(false);
  cleanup();

  const legacy: string[] = [];
  const legacyCleanup = processSuspense(
    makeElement(),
    (node, context, disposes) => {
      legacy.push(node.tagName);
      expect(context).toBeInstanceOf(Object);
      expect(Array.isArray(disposes)).toBe(true);
    },
    parent,
    [],
  );
  expect(legacy).toEqual(['SPAN']);
  expect(messages.filter((message) => message.includes('ZEN-DEPR-114'))).toHaveLength(1);
  legacyCleanup();
});
