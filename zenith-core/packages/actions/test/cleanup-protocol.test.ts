// @vitest-environment jsdom
//
// #116 — پروتکل یکسان cleanup برای ActionRegistry:
//   * dispose() idempotent است و middleware/actionها را پاک می‌کند (تست نشت).
//   * registerAction (module-level) یک Cleanup برمی‌گرداند؛ فراخوانی دوم بی‌اثر.
import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import { resetDeprecationWarnings } from '@zenith/errors';
import { ActionRegistry, registerAction, getAction, clearActions } from '../src/index';

describe('#116 ActionRegistry dispose/cleanup', () => {
  beforeEach(() => resetDeprecationWarnings());
  afterEach(() => {
    resetDeprecationWarnings();
    // eslint-disable-next-line @typescript-eslint/no-explicit-any -- test mutates a host global to exercise this runtime branch
    delete (globalThis as any).__ZENITH_DEV__;
  });

  it('dispose() drains actions and middleware (leak check) and is idempotent', async () => {
    const r = new ActionRegistry();
    r.register('cart.save', () => {});
    let mwCount = 0;
    r.use((_name, _ctx, next) => {
      mwCount++;
      return next();
    });
    r.dispose();
    expect(r.list()).toHaveLength(0);
    await expect(r.execute('cart.save', {} as never)).rejects.toThrow();
    // dispose دوباره نباید خطا بدهد.
    expect(() => r.dispose()).not.toThrow();
    expect(() => r.dispose()).not.toThrow();
    expect(mwCount).toBe(0); // هیچ middleware اجرا نشده
  });

  it('registerAction returns an idempotent Cleanup removing only its own fn', () => {
    const fnA = () => {};
    const cleanupA = registerAction('mod.a', fnA);
    expect(typeof cleanupA).toBe('function');
    cleanupA();
    cleanupA(); // دومی بی‌اثر
    expect(() => cleanupA()).not.toThrow();

    // بازنویسی: cleanup قدیمی نباید entry جدید را حذف کند.
    const fnOld = () => {};
    const fnNew = () => {};
    const cleanupOld = registerAction('mod.b', fnOld);
    registerAction('mod.b', fnNew);
    cleanupOld();
    expect(getAction('mod.b')).toBe(fnNew);
    clearActions(); // پاک‌سازی registry پیش‌فرض بین تست‌ها
  });
});
