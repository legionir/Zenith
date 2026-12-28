// packages/storage/src/storage-helpers.ts
//
// helperهای createStorage (پیش‌فرض‌ها، اعتبارسنجی، sync-bus) — استخراج
// مکانیکی از storage.ts، بدون تغییر رفتار (#40).

import { createReservedError, deprecate } from '@zenith/errors';
import { defineDefaults, isServer } from '@zenith/shared';
import { driverByName } from './drivers';
import type { DataValidator, DriverName, Serializer, StorageDriver, SyncBus } from './types';

/**
 * پیش‌فرض‌های فریزشده (SPEC §۰.۲).
 *
 * @public
 */
export const DEFAULTS = defineDefaults({
  namespace: 'zen',
  version: 1,
  ttl: 'never' as number | 'never',
  sync: true,
  sensitive: false,
  onQuotaExceeded: 'evict-oldest' as const,
  serializer: JSON as Serializer,
  cookie: { path: '/', sameSite: 'Strict' as const, secure: true },
});

/** Handles the `isQuotaError` operation. */
export function isQuotaError(err: unknown): boolean {
  const name = (err as { name?: string })?.name ?? '';
  return /quota|exceed|full/i.test(name);
}

/** Handles the `runValidate` operation. */
export function runValidate(validate: DataValidator | undefined, value: unknown): unknown {
  if (!validate) return value;
  return typeof validate === 'function' ? validate(value) : validate.validate(value);
}

// باس پیش‌فرض: رویداد StorageEvent مرورگر (فقط DOM؛ publish no-op).
/** Handles the `defaultSyncBus` operation. */
export function defaultSyncBus(): SyncBus {
  type SyncSubscriber = Parameters<SyncBus['subscribe']>[0];
  const cbs = new Set<SyncSubscriber>();
  const notify = (cb: SyncSubscriber, key: string, removed: boolean, localWrite: boolean): void => {
    if ((cb as unknown as { length: number }).length >= 3) {
      deprecate(
        'ZEN-DEPR-115',
        'SyncBus.subscribe(onMessage(key, removed, localWrite))',
        'SyncBus.subscribe(onMessage(key, { removed, localWrite }))',
      );
      cb(key, removed, localWrite);
      return;
    }
    cb(key, { removed, localWrite });
  };
  // storage event هرگز در تبِ ناشر fire نمی‌شود ⇒ localWrite=false
  const handler = (event: Event) => {
    const e = event as StorageEvent;
    if (e.key) for (const cb of [...cbs]) notify(cb, e.key, e.newValue === null, false);
  };
  let attached = false;
  return {
    subscribe(cb) {
      cbs.add(cb);
      if (!attached && !isServer()) {
        globalThis.window.addEventListener('storage', handler);
        attached = true;
      }
      return () => void cbs.delete(cb);
    },
    // مرورگر خودش نوشتن‌ها را به تب‌های دیگر می‌رساند؛ اینجا کاری نیست.
    publish() {},
    close() {
      // attached فقط در مرورگر true می‌شود ⇒ شرط اضافه لازم نیست
      if (attached) globalThis.window.removeEventListener('storage', handler);
      attached = false;
      cbs.clear();
    },
  };
}

/** نام درایور قابل‌شناسایی؛ هر چیز ناشناخته مثل «bogus» غیرمجاز است. */
export const KNOWN_DRIVERS = ['local', 'session', 'memory', 'cookie', 'indexeddb'];

/**
 * Handles the `isStorageAvailable` operation.
 *
 * @public
 */
export function isStorageAvailable(driver: DriverName | StorageDriver): boolean {
  try {
    if (typeof driver === 'string') {
      if (!KNOWN_DRIVERS.includes(driver)) return false;
      return driverByName(driver).available();
    }
    return driver.available();
  } catch {
    return false;
  }
}

/** Handles the `validateTtl` operation. */
export function validateTtl(ttl: number): number | null {
  if (ttl === 0) return null;
  if (!Number.isFinite(ttl) || ttl < 0) {
    // همان کاتالوگ ttl نامعتبر #171 (cache از ZEN-1201 استفاده می‌کند).
    throw createReservedError('ZEN-1201', { context: { ttl } });
  }
  return ttl;
}
