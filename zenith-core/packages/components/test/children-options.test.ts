// @vitest-environment jsdom
import { afterEach, beforeEach, expect, it } from 'vitest';
import { resetDeprecationWarnings } from '@zenith/errors';
import { _setHostPrinter as setHostPrinter } from '@zenith/errors/internal';
import { clearComponents, registerComponent } from '../src/index';
import { processComponent } from '../src/processor';
const releases: Array<() => void> = [];
beforeEach(() => clearComponents());
afterEach(() => {
  for (const release of releases.splice(0).reverse()) release();
  resetDeprecationWarnings();
  clearComponents();
  document.body.innerHTML = '';
});
function diagnostics(): string[] {
  const messages: string[] = [];
  releases.push(setHostPrinter((_severity, { title }) => messages.push(title)));
  return messages;
}
function template(html: string): HTMLTemplateElement {
  const t = document.createElement('template');
  t.innerHTML = html;
  return t;
}
it('passes { context, disposes, isSlotContent } to canonical children and warns once for legacy positional callbacks', () => {
  const messages = diagnostics();
  const parent = { $title: 'Parent' };
  registerComponent('x-opt-canonical', template('<b>canonical</b>'));
  const host = document.createElement('x-opt-canonical');
  document.body.append(host);
  const seen: Array<{
    tag: string;
    context: Record<string, unknown>;
    disposes: number;
    isSlot: boolean;
  }> = [];
  const cleanup = processComponent(
    host,
    parent,
    (node, options) => {
      seen.push({
        tag: node.tagName,
        context: options.context,
        disposes: options.disposes.length,
        isSlot: options.isSlotContent,
      });
      expect(options.context).toBeInstanceOf(Object);
    },
    [],
  );
  expect(seen).toHaveLength(1);
  expect(seen[0]?.tag).toBe('B');
  expect(seen[0]?.isSlot).toBe(false);
  expect(typeof seen[0]?.disposes).toBe('number');
  expect(Object.getPrototypeOf(seen[0]?.context)).toBe(parent);
  expect(messages.some((message) => message.includes('ZEN-DEPR-112'))).toBe(false);
  cleanup();

  registerComponent('x-opt-legacy', template('<i>legacy</i>'));
  const legacyHost = document.createElement('x-opt-legacy');
  document.body.append(legacyHost);
  const legacy: Array<[string, boolean]> = [];
  const legacyCleanup = processComponent(
    legacyHost,
    parent,
    (node, context, disposes, isSlotContent) => {
      legacy.push([node.tagName, isSlotContent]);
      expect(context).toBeInstanceOf(Object);
      expect(Array.isArray(disposes)).toBe(true);
    },
    [],
  );
  expect(legacy).toEqual([['I', false]]);
  expect(messages.filter((message) => message.includes('ZEN-DEPR-112'))).toHaveLength(1);
  legacyCleanup();
});
