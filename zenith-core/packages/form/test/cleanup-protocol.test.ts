// @vitest-environment jsdom
//
// #116 — FormStore: dispose idempotency.
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { resetDeprecationWarnings } from '@zenith/errors';
import { FormStore } from '../src/form';

describe('#116 FormStore dispose/cleanup', () => {
  beforeEach(() => {
    resetDeprecationWarnings();
    vi.useFakeTimers();
  });
  afterEach(() => {
    vi.useRealTimers();
    resetDeprecationWarnings();
    // eslint-disable-next-line @typescript-eslint/no-explicit-any -- test mutates a host global to exercise this runtime branch
    delete (globalThis as any).__ZENITH_DEV__;
  });

  it('dispose() clears pending async-validation timers and is idempotent', () => {
    const form = new FormStore({ email: { initial: '' } });
    // یک تایمر شبیه‌سازی‌شده روی private map.
    const t = setTimeout(() => {}, 1000);
    // eslint-disable-next-line @typescript-eslint/no-explicit-any -- deliberately invalid input for a runtime validation assertion
    (form as any)._asyncValidationTimers.set('email', t);
    form.dispose();
    // eslint-disable-next-line @typescript-eslint/no-explicit-any -- test double/partial mock cast intentionally bypasses strict fixture typing
    expect((form as any)._asyncValidationTimers.size).toBe(0);
    expect(() => form.dispose()).not.toThrow();
    expect(() => form.dispose()).not.toThrow();
  });
});
