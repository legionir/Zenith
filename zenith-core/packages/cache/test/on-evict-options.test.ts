import { afterEach, expect, it } from 'vitest';
import { resetDeprecationWarnings } from '@zenith/errors';
import { _setHostPrinter as setHostPrinter } from '@zenith/errors/internal';
import { createCache } from '../src';
const releases: Array<() => void> = [];
afterEach(() => {
  for (const release of releases.splice(0).reverse()) release();
  resetDeprecationWarnings();
});
function diagnostics(): string[] {
  const messages: string[] = [];
  releases.push(setHostPrinter((_severity, { title }) => messages.push(title)));
  return messages;
}
it('passes { value, reason } to canonical onEvict and warns once for legacy positional callbacks', () => {
  const messages = diagnostics();
  const canonical: unknown[] = [];
  const c = createCache<number>({
    maxSize: 1,
    onEvict: (key, options) => canonical.push([key, options.value, options.reason]),
  });
  c.set('a', 1);
  c.set('b', 2);
  expect(canonical).toEqual([['a', 1, 'size']]);
  expect(messages.some((message) => message.includes('ZEN-DEPR-111'))).toBe(false);
  c.dispose();

  const method: unknown[] = [];
  const m = createCache<number>({ maxSize: 1 });
  const off = m.onEvict((key, options) => method.push([key, options.value, options.reason]));
  m.set('a', 1);
  m.set('b', 2);
  off();
  m.dispose();
  expect(method).toEqual([['a', 1, 'size']]);

  const legacy: unknown[] = [];
  const l = createCache<number>({
    onEvict: (key, value, reason) => legacy.push([key, value, reason]),
  });
  l.set('a', 1);
  l.delete('a');
  expect(legacy).toEqual([['a', 1, 'manual']]);
  expect(messages.filter((message) => message.includes('ZEN-DEPR-111'))).toHaveLength(1);
  l.dispose();
});
