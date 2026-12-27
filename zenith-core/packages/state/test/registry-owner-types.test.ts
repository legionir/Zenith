import { afterEach, expect, it, vi } from 'vitest';
import * as api from '../src';
import { signal } from '../src';
import {
  registerSignal,
  getSignalInfo,
  getAllSignals,
  getStateTimeline,
  clearRegistry,
} from './legacy-registry';
const cleanups: Array<() => void> = [];
afterEach(() => {
  for (const stop of cleanups.splice(0).reverse()) stop();
  clearRegistry();
  vi.unstubAllGlobals();
});
it('removes legacy registry facade from the public entry while keeping internal weak signal identity', () => {
  for (const name of [
    'registerSignal',
    'getSignalInfo',
    'getAllSignals',
    'getStateTimeline',
    'onStateChange',
    'nameSignal',
    'clearRegistry',
  ] as const)
    expect(name in api).toBe(false);
  vi.stubGlobal('__ZENITH_DEVTOOLS__', true);
  const source = signal({ payload: true });
  cleanups.push(() => source.dispose());
  const id = registerSignal(source, 'payload');
  const info = getSignalInfo(id)!;
  expect(info.signalRef.deref()).toBe(source);
  expect(info.value).toBe(source.peek());
  source.set({ payload: false });
  expect(getSignalInfo(id)?.value).toBe(source.peek());
  expect(getAllSignals()).toContain(info);
  expect(getStateTimeline().some((change) => change.signalId === id)).toBe(true);
  clearRegistry();
  expect(getSignalInfo(id)).toBeUndefined();
});
