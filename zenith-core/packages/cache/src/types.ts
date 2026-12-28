// packages/cache/src/types.ts
//
// #144 — انواع @zenith/cache (SPEC §۲.۴). صفر runtime.
//
// قوانین لایه (گیت test/layering.test.ts):
//   • هیچ یالی به state/scheduler ندارد؛ `signal` از طریق adapter تزریق می‌شود
//     (DEC-021 — الگوی #141: publish-edge ساختاری حتی type-only ممنوع).
//   • آمار دقیقاً شکل `expressions.getCacheStats` است + فیلدهای اختیاری جدید.
import type { Cleanup, Disposable, Readable } from '@zenith/shared';

/**
 * دلیل خروج یک entry از کش (SPEC §۲.۴ onEvict).
 *
 * @public
 */
export type EvictReason = 'ttl' | 'size' | 'manual';

/**
 * ttl داخلی entry: عدد ms؛ `null` یعنی بدون انقضا ('never'/0).
 *
 * @public
 */
export type EntryTtl = number | null;

/**
 * چکان value برای آداپتور/invalidation (key, value).
 *
 * @public
 */
export type CachePredicate<V = unknown, K = string> = (key: K, value: V | undefined) => boolean;

/**
 * شکل بازگشتی `parseCacheAttr` (SPEC §۲.۴ + گرامر §۰.۳).
 * `ttl`/`staleWhileRevalidate` بر حسب ms؛ `'never'` یعنی بدون انقضا؛
 * `NaN` یعنی ورودی نامعتبر (directive مسئول گزارش UI است).
 *
 * @public
 */
export interface CachePolicy {
  /** در حالت `disabled` کلید `ttl` وجود ندارد (parseCacheAttr('false')). */
  ttl?: number | 'never';
  /** The `staleWhileRevalidate` property. */
  staleWhileRevalidate?: number;
  /** The `tags` property. */
  tags?: string[];
  /** The `disabled` property. */
  disabled?: boolean;
}

/**
 * گزینه‌های `createCache` (SPEC §۲.۴).
 *
 * @public
 */
export interface CacheOptions<V = unknown, K = string> {
  /** ttl پیش‌فرض entryها (ms) یا `'never'`؛ `0` یعنی بدون انقضا (کاتالوگ ZEN-1201). @default 'never' */
  ttl?: number | 'never';
  /** پنجرهٔ stale-while-revalidate پس از ttl (ms). @default 0 @unit ms */
  staleWhileRevalidate?: number;
  /** حداکثر تعداد entry. @default 500 */
  maxSize?: number;
  /** بودجهٔ بایتی (نیازمند `sizeOf`). */
  maxBytes?: number;
  /** اندازه‌گیر value برای `maxBytes`. */
  sizeOf?: (value: V) => number;
  /** سیاست خروج. @default 'lru' */
  policy?: 'lru' | 'fifo';
  /** ساعت تزریقی (برای تست/SSR قطعی). @default Date.now */
  clock?: () => number;
  /** نام برای رجیستری devtools (auto-register). */
  name?: string;
  /** callback خروج (SPEC §۲.۴). */
  onEvict?: {
    /** Callable signature. */
    (key: K, options: { value: V | undefined; reason: EvictReason }): void;
    /**
     * Callable signature.
     *
     * @deprecated #55 — positional form; use `(key, { value, reason })`.
     */
    (key: K, value: V | undefined, reason: EvictReason): void;
  };
}

/**
 * گزینه‌های per-entry هنگام `set`/`getOrLoad`.
 *
 * @public
 */
export interface EntryOptions {
  /** The `ttl` property. */
  ttl?: number | 'never';
  /** The `tags` property. */
  tags?: string[];
}

/** Options for `Cache.getOrLoad(key, options)` — the loader moves into the options bag. @public */
export interface CacheLoadOptions<V = unknown> extends EntryOptions {
  /** The `loader` property. */
  loader: () => V | Promise<V>;
}

/**
 * آمار سازگار با `expressions.getCacheStats` (+ فیلدهای اختیاری جدید).
 *
 * @public
 */
export interface CacheStats {
  /** The `size` property. */
  size: number;
  /** The `maxSize` property. */
  maxSize: number;
  /** The `hits` property. */
  hits: number;
  /** The `misses` property. */
  misses: number;
  /** The `staleHits` property. */
  staleHits: number;
  /** The `evictions` property. */
  evictions: number;
  /** The `hitRatio` property. */
  hitRatio: number;
  /** فقط وقتی `sizeOf` داده شده باشد. */
  bytes?: number;
  /** تعداد loaderهای در جریان (تست نشت). */
  pending: number;
  /** تعداد سطل‌های tag فعال (تست نشت). */
  tagKeys: number;
}

/**
 * آداپتور سیگنال: L1+ (مثل state) تابع ساخت `Readable` را در زمان اجرا تزریق
 * می‌کند؛ خودِ cache هرگز state را import نمی‌کند (DEC-021/#141).
 *
 * @public
 */
export type SignalAdapter<V = unknown, K = string> = (
  key: K,
  cache: Cache<V, K>,
) => Readable<V | undefined>;

/**
 * قرارداد SPEC §۲.۴ — `Cache` یک `Disposable` است.
 *
 * @public
 */
export interface Cache<V = unknown, K = string> extends Disposable {
  /** The `size` property. */
  readonly size: number;
  /** The `name` property. */
  readonly name?: string;

  /** مقدار fresh؛ در پنجرهٔ SWR مقدار stale را برمی‌گرداند و staleHit می‌شمارد. */
  get(key: K): V | undefined;
  /** بدون touch recency و بدون شمارش آمار. */
  peek(key: K): V | undefined;
  /** Handles the `set` operation. */
  set(key: K, value: V, opts?: EntryOptions): V;
  /** Handles the `has` operation. */
  has(key: K): boolean;
  /** Handles the `delete` operation. */
  delete(key: K): boolean;
  /** Handles the `clear` operation. */
  clear(): void;
  /** مقدار جدید را روی entry موجود (حتی stale) می‌نشیند و ttl را reset؛ روی کلید ناموجود `false`. */
  revalidate(key: K, value: V): boolean;
  /** آیا entry در پنجرهٔ stale است؟ (بدون تغییر آمار). */
  isStale(key: K): boolean;

  /** Handles the `invalidate` operation. */
  invalidate(tagsOrPredicate: string | string[] | CachePredicate<V, K>): K[];
  /** Handles the `getOrLoad` operation. */
  getOrLoad(key: K, options: CacheLoadOptions<V>): Promise<V>;
  /**
   * Handles the `getOrLoad` operation.
   *
   * @deprecated Use `getOrLoad(key, { loader, ...options })` instead.
   */
  getOrLoad(key: K, loader: () => V | Promise<V>, opts?: EntryOptions): Promise<V>;

  /** Handles the `keys` operation. */
  keys(): K[];
  /** Handles the `stats` operation. */
  stats(): CacheStats;
  /** Handles the `onEvict` operation. */
  onEvict(cb: {
    /** Callable signature. */
    (key: K, options: { value: V | undefined; reason: EvictReason }): void;
    /**
     * Callable signature.
     *
     * @deprecated #55 — positional form; use `(key, { value, reason })`.
     */
    (key: K, value: V | undefined, reason: EvictReason): void;
  }): Cleanup;
  /** Handles the `signal` operation. */
  signal(key: K): Readable<V | undefined>;
}
