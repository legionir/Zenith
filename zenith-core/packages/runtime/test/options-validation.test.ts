// @vitest-environment jsdom
// #52 — اعتبارسنجی گزینه‌های @zenith/runtime در مرز ورودی (ZenStartOptions)
import { describe, it, expect } from 'vitest';
import { ZenithError } from '@zenith/errors';
import { Zen, ZEN_START_OPTIONS_DEFAULTS, resolveZenStartOptions } from '../src/index';

function catchError(fn: () => unknown): ZenithError {
  try {
    fn();
  } catch (err) {
    expect(err).toBeInstanceOf(ZenithError);
    return err as ZenithError;
  }
  throw new Error('Expected function to throw ZenithError');
}

describe('@zenith/runtime ZenStartOptions validation (#52)', () => {
  it('exports frozen ZEN_START_OPTIONS_DEFAULTS and resolves defaults', () => {
    expect(Object.isFrozen(ZEN_START_OPTIONS_DEFAULTS)).toBe(true);
    expect(Object.isFrozen(ZEN_START_OPTIONS_DEFAULTS.ssr)).toBe(true);
    expect(resolveZenStartOptions()).toEqual({
      devtools: true,
      ssr: {
        preloadState: true,
        validateHydration: false,
      },
      strictParity: false,
    });
  });

  it('rejects invalid types, invalid delegationRoot, and unknown keys on Zen.start()', () => {
    const root = document.createElement('div');

    // eslint-disable-next-line @typescript-eslint/no-explicit-any -- deliberately invalid input for a runtime validation assertion
    const devtoolsErr = catchError(() => Zen.start(root, {}, { devtools: 'no' as any }));
    expect(devtoolsErr.code).toBe('ZEN-1001');
    // eslint-disable-next-line @typescript-eslint/no-explicit-any -- validation error details are asserted structurally in this test
    expect((devtoolsErr.details as any).path).toBe('devtools');

    const rootErr = catchError(() =>
      // eslint-disable-next-line @typescript-eslint/no-explicit-any -- deliberately invalid input for a runtime validation assertion
      Zen.start(root, {}, { delegationRoot: { nodeType: 3 } as any }),
    );
    expect(rootErr.code).toBe('ZEN-1001');
    // eslint-disable-next-line @typescript-eslint/no-explicit-any -- validation error details are asserted structurally in this test
    expect((rootErr.details as any).path).toBe('delegationRoot');

    // eslint-disable-next-line @typescript-eslint/no-explicit-any -- deliberately invalid input for a runtime validation assertion
    const ssrErr = catchError(() => Zen.start(root, {}, { ssr: { preloadState: 'true' as any } }));
    expect(ssrErr.code).toBe('ZEN-1001');
    // eslint-disable-next-line @typescript-eslint/no-explicit-any -- validation error details are asserted structurally in this test
    expect((ssrErr.details as any).path).toBe('ssr.preloadState');

    // eslint-disable-next-line @typescript-eslint/no-explicit-any -- deliberately invalid input for a runtime validation assertion
    const unknownErr = catchError(() => Zen.start(root, {}, { debugMode: true } as any));
    expect(unknownErr.code).toBe('ZEN-1002');
    // eslint-disable-next-line @typescript-eslint/no-explicit-any -- validation error details are asserted structurally in this test
    expect((unknownErr.details as any).path).toBe('debugMode');
  });
});
