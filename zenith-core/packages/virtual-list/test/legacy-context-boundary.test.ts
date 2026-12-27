// @vitest-environment jsdom
// Z-21 — processVirtualList was removed in 2.0; canonical engine remains.
import { afterEach, expect, it, vi } from 'vitest';
import * as api from '../src';
import { virtualListConfigToOptions } from '../src/virtual-list';

afterEach(() => {
  vi.unstubAllGlobals();
});

it('does not expose the removed processVirtualList directive wrapper', () => {
  expect('processVirtualList' in api).toBe(false);
  expect(typeof virtualListConfigToOptions).toBe('function');
});
