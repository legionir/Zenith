// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import {
  calculateChecksum,
  clearHydrationData,
  deserializeState,
  deserializeStateFromString,
  getEnvironment,
  injectState,
  isClient,
  isHydrationMode,
  isServer,
  loadPreloadedState,
  runOnClient,
  runOnServer,
  serializeState,
  validateHydration,
  validateHydrationChecksum,
} from '../src';
import { isRouteSafe, safeScriptValue } from '../src/render-serialize';

beforeEach(() => {
  vi.spyOn(console, 'error').mockImplementation(() => {});
  vi.spyOn(console, 'warn').mockImplementation(() => {});
  document.body.innerHTML = '';
  clearHydrationData();
});

afterEach(() => {
  clearHydrationData();
  vi.restoreAllMocks();
});

describe('@zenith/ssr render serialization helpers', () => {
  it('serializes state while dropping functions and injects it before </head>', () => {
    const state = serializeState({
      count: 2,
      label: 'ok',
      skipped: () => 'nope',
      nested: { fn: () => 1, kept: true },
    });
    expect(JSON.parse(state)).toEqual({ count: 2, label: 'ok', nested: { kept: true } });

    const html = '<html><head><title>x</title></head><body></body></html>';
    expect(injectState(html, state)).toBe(
      `<html><head><title>x</title><script id="zenith-state" type="application/json">${state}</script></head><body></body></html>`,
    );
    expect(validateHydration({ a: 1 }, { a: 1 })).toBe(true);
    expect(validateHydration({ a: 1 }, { a: 2 })).toBe(false);
  });

  it('escapes script-breaking characters and validates routes and checksums', () => {
    expect(safeScriptValue('{"a":"</script><x>\u2028\u2029"}')).toBe(
      '{"a":"\\u003c/script\\u003e\\u003cx\\u003e\\u2028\\u2029"}',
    );
    expect(isRouteSafe(undefined)).toBe(true);
    expect(isRouteSafe(null)).toBe(true);
    expect(isRouteSafe('/safe')).toBe(true);
    expect(isRouteSafe('/bad</script>')).toBe(false);

    expect(calculateChecksum('hello')).toBe(calculateChecksum('hello'));
    expect(calculateChecksum('')).toBe('0');
    const root = document.createElement('div');
    root.innerHTML = '<p>hello</p>';
    expect(validateHydrationChecksum('<p>hello</p>', root)).toBe(true);
    expect(validateHydrationChecksum('<p>other</p>', root)).toBe(false);
  });

  it('detects client environment and runs client/server guards', () => {
    expect(getEnvironment()).toBe('client');
    expect(isClient()).toBe(true);
    expect(isServer()).toBe(false);
    expect(runOnClient(() => 5)).toBe(5);
    expect(runOnServer(() => 5)).toBeUndefined();

    const originalWindow = globalThis.window;
    Object.defineProperty(globalThis, 'window', { configurable: true, value: undefined });
    try {
      expect(getEnvironment()).toBe('server');
      expect(isServer()).toBe(true);
      expect(isClient()).toBe(false);
      expect(runOnServer(() => 'server')).toBe('server');
      expect(runOnClient(() => 'client')).toBeUndefined();
    } finally {
      Object.defineProperty(globalThis, 'window', { configurable: true, value: originalWindow });
    }
  });
});

describe('@zenith/ssr hydration state helpers', () => {
  it('parses only plain object strings and loads the zenith-state script', () => {
    expect(deserializeStateFromString('{"a":1}')).toEqual({ a: 1 });
    expect(deserializeStateFromString('[1,2]')).toEqual({});
    expect(deserializeStateFromString('null')).toEqual({});
    expect(deserializeStateFromString('{bad')).toEqual({});

    expect(loadPreloadedState()).toBeNull();
    const script = document.createElement('script');
    script.id = 'zenith-state';
    script.type = 'application/json';
    script.textContent = '{"loaded":true}';
    document.body.appendChild(script);
    expect(loadPreloadedState()).toEqual({ loaded: true });
  });

  it('deserializes plain objects into signals and rejects prototypes and dangerous keys', () => {
    expect(deserializeState(null)).toEqual({});
    expect(deserializeState([])).toEqual({});
    expect(deserializeState('text')).toEqual({});
    const input = Object.create({ inherited: 1 }) as Record<string, unknown>;
    input.own = 2;
    input.__proto__ = 3;
    const state = deserializeState(input);
    expect(Object.keys(state)).toEqual(['own']);
    expect((state.own as { get: () => unknown }).get()).toBe(2);

    const polluted = JSON.parse('{"__proto__":{"x":1},"constructor":1,"prototype":1,"safe":true}');
    expect(Object.keys(deserializeState(polluted))).toEqual(['safe']);
  });

  it('tracks hydration mode and clears data', () => {
    expect(isHydrationMode()).toBe(false);
    (window as unknown as Record<string, unknown>).__ZENITH_STATE__ = { a: 1 };
    expect(isHydrationMode()).toBe(true);
    clearHydrationData();
    expect(isHydrationMode()).toBe(false);
  });
});

describe('@zenith/ssr hydrate success path', () => {
  it('hydrates state, skips server-component subtrees, and reports init errors', async () => {
    const { hydrate } = await import('../src');
    const root = document.createElement('main');
    root.innerHTML =
      '<!--zenith-server-component:Card--><div><span zen-text="$label">x</span></div><!--/zenith-server-component:Card--><p zen-text="$label">old</p>';
    document.body.appendChild(root);
    (window as unknown as Record<string, unknown>).__ZENITH_STATE__ = { label: 'fresh' };
    (window as unknown as Record<string, unknown>).__ZENITH_ROUTE__ = '/home';
    let initState: Record<string, unknown> | null = null;
    const result = await hydrate(root, (state) => {
      initState = state;
    });
    expect(result.success).toBe(true);
    expect(result.elementsAdopted).toBe(2);
    expect(result.serverComponentsSkipped).toBe(1);
    expect(initState).toBeTruthy();
    expect(root.querySelector('div span')!.hasAttribute('zen-text')).toBe(false);
    expect(root.querySelector('p')!.textContent).toBe('fresh');
    expect((window as unknown as Record<string, unknown>).__ZENITH_ROUTE__).toBe('/home');

    const failing = await hydrate(root, () => {
      throw new Error('init failed');
    });
    expect(failing.success).toBe(false);
    expect(failing.error).toBe('init failed');

    clearHydrationData();
  });
});
