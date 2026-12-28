// @vitest-environment jsdom
import { afterEach, expect, it } from 'vitest';
import { resetDeprecationWarnings } from '@zenith/errors';
import { _setHostPrinter as setHostPrinter } from '@zenith/errors/internal';
import { defaultSyncBus } from '../src/storage-helpers';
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
it('passes { removed, localWrite } to canonical subscribers and warns once for legacy positional subscribers', () => {
  const messages = diagnostics();
  const bus = defaultSyncBus();
  releases.push(() => bus.close());
  const canonical: unknown[] = [];
  const offCanonical = bus.subscribe((key, options) =>
    canonical.push([key, options.removed, options.localWrite]),
  );
  window.dispatchEvent(new StorageEvent('storage', { key: 'a', newValue: '1' }));
  window.dispatchEvent(new StorageEvent('storage', { key: 'a', newValue: null }));
  expect(canonical).toEqual([
    ['a', false, false],
    ['a', true, false],
  ]);
  expect(messages.some((message) => message.includes('ZEN-DEPR-115'))).toBe(false);
  offCanonical();

  const legacy: unknown[] = [];
  const offLegacy = bus.subscribe((key, removed, localWrite) =>
    legacy.push([key, removed, localWrite]),
  );
  window.dispatchEvent(new StorageEvent('storage', { key: 'b', newValue: '2' }));
  expect(legacy).toEqual([['b', false, false]]);
  expect(messages.filter((message) => message.includes('ZEN-DEPR-115'))).toHaveLength(1);
  offLegacy();
});
