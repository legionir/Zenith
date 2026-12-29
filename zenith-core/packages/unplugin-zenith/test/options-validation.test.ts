// #52 — اعتبارسنجی گزینه‌های @zenith/unplugin-zenith در مرز ورودی
// (moved from vite-plugin in #164؛ DEFAULTS حالا superset یکپارچه است)
import { describe, it, expect } from 'vitest';
import { ZenithError } from '@zenith/errors';
import {
  zenithVite,
  transformHtml,
  UNPLUGIN_OPTIONS_DEFAULTS,
  COMPILE_OPTIONS_DEFAULTS,
  resolveUnpluginOptions,
  resolveCompileOptions,
} from '../src/index';

function catchError(fn: () => unknown): ZenithError {
  try {
    fn();
  } catch (err) {
    expect(err).toBeInstanceOf(ZenithError);
    return err as ZenithError;
  }
  throw new Error('Expected function to throw ZenithError');
}

async function catchAsyncError(fn: () => Promise<unknown>): Promise<ZenithError> {
  try {
    await fn();
  } catch (err) {
    expect(err).toBeInstanceOf(ZenithError);
    return err as ZenithError;
  }
  throw new Error('Expected async function to reject with ZenithError');
}

describe('@zenith/unplugin-zenith options validation (#52, unified in #164)', () => {
  it('exports frozen DEFAULTS and resolves the unified superset defaults', () => {
    expect(Object.isFrozen(UNPLUGIN_OPTIONS_DEFAULTS)).toBe(true);
    expect(Object.isFrozen(COMPILE_OPTIONS_DEFAULTS)).toBe(true);

    expect(resolveCompileOptions()).toEqual({
      enabled: true,
      include: ['**/*.html'],
      exclude: ['node_modules/**'],
      strict: false,
      mode: 'hydrate',
    });

    expect(resolveUnpluginOptions()).toEqual({
      include: ['**/*.html'],
      exclude: ['node_modules/**'],
      strict: false,
      compile: {
        enabled: true,
        include: ['**/*.html'],
        exclude: ['node_modules/**'],
        strict: false,
        mode: 'hydrate',
      },
      meta: false,
      watchPatterns: [],
      autoInjectDevtools: true,
      enableHtmlHMR: true,
    });
  });

  it('rejects invalid types, empty pattern items, and unknown keys on zenithVite()', () => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any -- deliberately invalid input for a runtime validation assertion
    const typeErr = catchError(() => zenithVite({ autoInjectDevtools: 'false' as any }));
    expect(typeErr.code).toBe('ZEN-1001');
    // eslint-disable-next-line @typescript-eslint/no-explicit-any -- validation error details are asserted structurally in this test
    expect((typeErr.details as any).path).toBe('autoInjectDevtools');

    const emptyPatternErr = catchError(() => zenithVite({ watchPatterns: [''] }));
    expect(emptyPatternErr.code).toBe('ZEN-1004');
    // eslint-disable-next-line @typescript-eslint/no-explicit-any -- validation error details are asserted structurally in this test
    expect((emptyPatternErr.details as any).path).toBe('watchPatterns.0');

    // eslint-disable-next-line @typescript-eslint/no-explicit-any -- deliberately invalid input for a runtime validation assertion
    const nestedCompileErr = catchError(() => zenithVite({ compile: { strict: 'yes' as any } }));
    expect(nestedCompileErr.code).toBe('ZEN-1001');
    // eslint-disable-next-line @typescript-eslint/no-explicit-any -- validation error details are asserted structurally in this test
    expect((nestedCompileErr.details as any).path).toBe('compile.strict');

    // eslint-disable-next-line @typescript-eslint/no-explicit-any -- deliberately invalid input for a runtime validation assertion
    const unknownKeyErr = catchError(() => zenithVite({ hmr: true } as any));
    expect(unknownKeyErr.code).toBe('ZEN-1002');
    // eslint-disable-next-line @typescript-eslint/no-explicit-any -- validation error details are asserted structurally in this test
    expect((unknownKeyErr.details as any).path).toBe('hmr');
  });

  it('validates CompileOptions at transformHtml() entry boundary', async () => {
    const err = await catchAsyncError(() =>
      // eslint-disable-next-line @typescript-eslint/no-explicit-any -- deliberately invalid input for a runtime validation assertion
      transformHtml('<div>hello</div>', 'index.html', { unknownOption: 1 } as any),
    );
    expect(err.code).toBe('ZEN-1002');
    // eslint-disable-next-line @typescript-eslint/no-explicit-any -- validation error details are asserted structurally in this test
    expect((err.details as any).path).toBe('unknownOption');
  });
});
