// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import {
  buildCookieString,
  cookieDriver,
  driverByName,
  indexedDBDriver,
  localDriver,
  memoryDriver,
  sessionDriver,
} from '../src';

beforeEach(() => {
  vi.spyOn(console, 'warn').mockImplementation(() => {});
  document.cookie.split(';').forEach((part) => {
    const key = part.split('=')[0]!.trim();
    if (key) document.cookie = `${key}=; path=/; max-age=0`;
  });
  localStorage.clear();
  sessionStorage.clear();
});

afterEach(() => {
  vi.restoreAllMocks();
  delete (globalThis as { indexedDB?: unknown }).indexedDB;
});

describe('@zenith/storage drivers', () => {
  it('memoryDriver round-trips keys and clears', () => {
    const driver = memoryDriver();
    expect(driver.name).toBe('memory');
    expect(driver.available()).toBe(true);
    expect(driver.get('missing')).toBeUndefined();
    driver.set('a', '1');
    driver.set('b', '2');
    expect(driver.keys()).toEqual(['a', 'b']);
    driver.remove('a');
    expect(driver.get('a')).toBeUndefined();
    driver.clear();
    expect(driver.keys()).toEqual([]);
  });

  it('local and session drivers read/write and handle unavailable storage', () => {
    for (const [driver, storage] of [
      [localDriver, localStorage],
      [sessionDriver, sessionStorage],
    ] as const) {
      expect(driver.available()).toBe(true);
      driver.set('k', 'v');
      expect(driver.get('k')).toBe(storage.getItem('k'));
      expect(driver.keys()).toContain('k');
      driver.remove('k');
      expect(driver.get('k')).toBeUndefined();
      driver.clear();
      storage.setItem('other', 'x');
      driver.clear();
      expect(storage.length).toBe(0);
    }

    const originalLocal = globalThis.localStorage;
    Object.defineProperty(globalThis, 'localStorage', { configurable: true, value: undefined });
    try {
      expect(localDriver.available()).toBe(false);
      expect(localDriver.get('k')).toBeUndefined();
      expect(localDriver.keys()).toEqual([]);
      expect(() => localDriver.set('k', 'v')).toThrow(/unavailable/);
      localDriver.remove('k');
      localDriver.clear();
    } finally {
      Object.defineProperty(globalThis, 'localStorage', {
        configurable: true,
        value: originalLocal,
      });
    }
  });

  it('builds cookie strings with defaults and explicit options', () => {
    expect(buildCookieString('a', 'hello world', undefined)).toBe(
      'a=hello%20world; path=/; samesite=Strict; secure',
    );
    expect(
      buildCookieString('b', 'x', {
        path: '/app',
        domain: 'example.com',
        sameSite: 'Lax',
        secure: false,
        maxAge: 60,
      }),
    ).toBe('b=x; path=/app; domain=example.com; max-age=60; samesite=Lax');
  });

  it('cookie driver reads, writes, removes, clears and computes keys', () => {
    const driver = cookieDriver();
    expect(driver.name).toBe('cookie');
    expect(driver.available()).toBe(true);
    driver.set('one', 'val=1');
    driver.set('two', '2');
    expect(driver.get('one')).toBe('val=1');
    expect(driver.keys().sort()).toEqual(['one', 'two']);
    driver.remove('one');
    expect(driver.get('one')).toBeUndefined();
    driver.clear();
    expect(driver.keys()).toEqual([]);
    expect(driver.get('missing')).toBeUndefined();

    // Cookie string without '=' is ignored by readAll.
    document.cookie = 'flag; path=/';
    expect(driver.keys()).toEqual([]);

    const originalDocument = globalThis.document;
    Object.defineProperty(globalThis, 'document', { configurable: true, value: undefined });
    try {
      expect(driver.available()).toBe(false);
      expect(driver.get('x')).toBeUndefined();
      expect(driver.keys()).toEqual([]);
      driver.remove('x');
      expect(() => driver.set('x', '1')).toThrow(/document unavailable/);
    } finally {
      Object.defineProperty(globalThis, 'document', {
        configurable: true,
        value: originalDocument,
      });
    }
  });

  it('driverByName resolves all drivers in both option shapes', () => {
    expect(driverByName('local')).toBe(localDriver);
    expect(driverByName('session')).toBe(sessionDriver);
    expect(driverByName('memory').name).toBe('memory');
    expect(driverByName('cookie', { cookie: { path: '/x' } }).name).toBe('cookie');
    expect(driverByName('indexeddb', { indexedDB: { db: 'x' } }).name).toBe('indexeddb');
    const legacy = driverByName('cookie', { path: '/legacy' });
    expect(legacy.name).toBe('cookie');
  });

  it('indexedDB driver reports unavailable without indexedDB or window', async () => {
    delete (globalThis as { indexedDB?: unknown }).indexedDB;
    const driver = indexedDBDriver();
    expect(driver.name).toBe('indexeddb');
    expect(driver.available()).toBe(false);
    expect(driver.get('a')).toBeUndefined();
    expect(driver.keys()).toEqual([]);
    await expect(driver.ready!()).rejects.toThrow('indexedDB-unavailable');
    await expect(driver.ready!()).rejects.toThrow('indexedDB-unavailable');
    // Writes before ready stay in the in-memory snapshot and invoke sinks safely.
    const errors: unknown[] = [];
    driver.onWriteError((err) => errors.push(err));
    driver.onWriteError(() => {
      throw new Error('broken sink');
    });
    driver.set('a', '1');
    expect(driver.get('a')).toBe('1');
    expect(driver.keys()).toEqual(['a']);
    driver.remove('a');
    driver.set('b', '2');
    driver.clear();
    expect(driver.keys()).toEqual([]);
    expect(errors).toEqual([]);

    const originalIndexedDB = (globalThis as { indexedDB?: unknown }).indexedDB;
    (globalThis as { indexedDB?: unknown }).indexedDB = {};
    const originalWindow = globalThis.window;
    Object.defineProperty(globalThis, 'window', { configurable: true, value: undefined });
    try {
      expect(driver.available()).toBe(false);
    } finally {
      Object.defineProperty(globalThis, 'window', { configurable: true, value: originalWindow });
      (globalThis as { indexedDB?: unknown }).indexedDB = originalIndexedDB;
    }
  });
});
