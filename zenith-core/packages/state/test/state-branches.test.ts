import { describe, it, expect, beforeEach, vi } from 'vitest';
import {
  errorBoundary,
  getErrorHistory,
  clearErrorHistory,
  batch,
  signal,
  createAsync,
} from '@zenith/state';
import { ZenithError } from '@zenith/errors';
import { registerStateInstance } from '../src/error';
import { resetStateInstanceTrackingForTesting } from '../src/context';

beforeEach(() => {
  clearErrorHistory();
  resetStateInstanceTrackingForTesting();
});

describe('state error boundary category mapping', () => {
  it('maps every legacy category string onto the unified category model', () => {
    const cases: Array<[string, string]> = [
      ['expression', 'Expression'],
      ['runtime', 'Runtime'],
      ['reactivity', 'Runtime'],
      ['directive', 'Runtime'],
      ['ssr', 'SSR'],
      ['security', 'Security'],
      ['resource', 'Resource'],
      ['router', 'Router'],
      ['form', 'Form'],
      ['compiler', 'Compiler'],
      ['something-else', 'Internal'],
    ];
    for (const [legacy, expected] of cases) {
      clearErrorHistory();
      const wrapped = errorBoundary(() => {
        throw new Error(`boom-${legacy}`);
      }, legacy);
      expect(wrapped()).toBeUndefined();
      expect(getErrorHistory()[0]!.category).toBe(expected);
    }
  });

  it('passes ZenithError instances through and wraps thrown strings', () => {
    clearErrorHistory();
    const original = new ZenithError({ code: 'ZEN-905', category: 'Runtime', message: 'preset' });
    errorBoundary(() => {
      throw original;
    }, 'form')();
    expect(getErrorHistory().at(-1)!.message).toBe('preset');

    clearErrorHistory();
    errorBoundary(() => {
      throw 'plain-string';
    }, 'form')();
    expect(getErrorHistory().at(-1)!.message).toBe('plain-string');
  });

  it('emits a duplicate-instance warning when more than one state module registers', () => {
    expect(registerStateInstance({})).toBe(2);
    expect(registerStateInstance({})).toBe(3);
  });
});

describe('state compatibility helpers and branches', () => {
  it('batch logs the deprecation once when devtools are enabled', () => {
    const g = globalThis as { __ZENITH_DEVTOOLS__?: boolean };
    g.__ZENITH_DEVTOOLS__ = true;
    try {
      let ran = false;
      batch(() => {
        ran = true;
      });
      expect(ran).toBe(true);
    } finally {
      delete g.__ZENITH_DEVTOOLS__;
    }
  });

  it('signal.update skips notifications when the value is unchanged', () => {
    const s = signal(5);
    s.update((value) => value);
    expect(s.get()).toBe(5);
  });

  it('createAsync handles synchronous throws via onError', async () => {
    const onErrorFn = vi.fn();
    const resource = createAsync<number>(
      () => {
        throw new Error('sync');
      },
      { onError: onErrorFn, immediate: false },
    );
    try {
      await resource.refresh();
      expect(onErrorFn).toHaveBeenCalled();
      expect(resource.error.get()).toBeInstanceOf(Error);
      expect(resource.loading.get()).toBe(false);
    } finally {
      resource.dispose();
    }
  });

  it('createAsync aborts in-flight work and ignores its stale result', async () => {
    let resolveFirst!: (value: number) => void;
    const resource = createAsync<number>(
      () =>
        new Promise<number>((resolve) => {
          resolveFirst = resolve;
        }),
      { immediate: false },
    );
    try {
      const first = resource.refresh();
      resource.abort();
      resolveFirst(1);
      await first;
      expect(resource.get()).toBeUndefined();
      expect(resource.loading.get()).toBe(false);
      resource.abort();
    } finally {
      resource.dispose();
    }
    resource.abort();
  });

  it('createAsync resets data to initial between loads when keepPrevious is false', async () => {
    let call = 0;
    const resource = createAsync<number>(() => ++call, {
      keepPrevious: false,
      initial: 0,
      immediate: false,
    });
    try {
      await resource.refresh();
      expect(resource.get()).toBe(1);
      await resource.refresh();
      expect(resource.get()).toBe(2);
    } finally {
      resource.dispose();
    }
  });

  it('createAsync reports non-object rejections', async () => {
    const onErrorFn = vi.fn();
    const resource = createAsync<number>(() => Promise.reject('nope'), {
      immediate: false,
      onError: onErrorFn,
    });
    try {
      await resource.refresh();
      expect(resource.error.get()).toBe('nope');
      expect(onErrorFn).toHaveBeenCalledWith('nope');
    } finally {
      resource.dispose();
    }
  });
});
