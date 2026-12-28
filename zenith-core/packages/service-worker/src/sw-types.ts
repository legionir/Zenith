// packages/service-worker/src/sw-types.ts
//
// تایپ‌های runtime اسکریپت SW — استخراج مکانیکی از sw.ts،
// بدون تغییر رفتار (#40).

import type { CacheStrategyName } from './strategies.js';

/**
 * The `CACHE_STRATEGIES` constant.
 *
 * @public
 */
export const CACHE_STRATEGIES = [
  'cacheFirst',
  'networkFirst',
  'staleWhileRevalidate',
  'networkOnly',
  'cacheOnly',
  'cacheThenNetwork',
] as const satisfies readonly CacheStrategyName[];

/**
 * FEATURE (v0.4.0): RouteMatcher — تطبیق‌دهنده‌ی مسیر.
 *
 * یک route را می‌توان با:
 *   - URL pattern (regex یا string).
 *   - method (GET/POST/...).
 * تطبیق داد و به آن یک استراتژی اختصاص داد.
 *
 * اگر چند route match شوند، اولین match برنده است.
 *
 * @public
 */
export interface RouteMatcher {
  /**
   * الگوی URL. می‌تواند regex یا string باشد. در صورت string، با `includes` بررسی می‌شود.
   * مثال: /\/api\/users/ یا '/api/users'.
   */
  urlPattern: RegExp | string;
  /** متد HTTP برای تطبیق. اگر ست نشود، همه‌ی متدها match می‌شوند. */
  method?: string;
  /** استراتژی که باید اعمال شود. */
  strategy: CacheStrategyName;
  /** نام cache برای این route. اگر ست نشود، defaultCacheName استفاده می‌شود. */
  cacheName?: string;
  /** timeout برای networkFirst (میلی‌ثانیه). */
  timeout?: number;
}

/**
 * FEATURE (v0.4.0): پیکربندی SW.
 *
 * این شیء در main thread ساخته می‌شود و به `setupSW` در SW پاس داده می‌شود.
 * در عمل، کاربر این پیکربندی را inline در فایل sw.js (که import می‌کند `./sw.js`)
 * به `setupSW` می‌دهد.
 *
 * @public
 */
export interface SWRuntimeConfig {
  /** لیست URLهایی که در install event باید pre-cache شوند. */
  precache: string[];
  /** لیست route ها. */
  routes: RouteMatcher[];
  /** نام cache پیش‌فرض برای استراتژی‌ها. */
  defaultCacheName?: string;
  /** پیشوند برای نام cacheها (مثل 'zenith-'). */
  cachePrefix?: string;
  /** استراتژی پیش‌فرض برای requestهایی که هیچ route مچ نمی‌شوند. */
  defaultStrategy?: CacheStrategyName;
  /** نام cache برای queued mutations (background sync). */
  backgroundSyncQueueName?: string;
  /** #96: نسخهٔ کش (پیش‌فرض: 1). با افزایش این عدد، کش‌های نسخه‌های قدیمی در activate پاک می‌شوند. */
  cacheVersion?: number;
  /** آیا در install event skipWaiting کنیم؟ */
  skipWaiting?: boolean;
  /** آیا در activate event clients.claim کنیم؟ */
  clientsClaim?: boolean;
}

/**
 * FEATURE (v0.4.0): ساختار یک mutation در صف (background sync).
 *
 * FEATURE (v0.5.0): فیلد `id` برای کلیدِ autoIncrementِ IndexedDB اضافه شد تا
 * بتوانیم سطرها را به‌صورت تک‌تک حذف/به‌روز کنیم.
 */
export interface QueuedMutation {
  /** کلیدِ autoIncrement در IndexedDB (بعد از ذخیره‌سازی ست می‌شود). */
  id?: number;
  /** The `url` property. */
  url: string;
  /** The `method` property. */
  method: string;
  /** The `headers` property. */
  headers?: Record<string, string>;
  /** The `body` property. */
  body?: string;
  /** The `timestamp` property. */
  timestamp: number;
  /** The `retryCount` property. */
  retryCount: number;
}

/**
 * #52: RouteConfig — یک route برای پلاگین/ثبت SW (هم‌شکل با RouteMatcher).
 * @public
 */
export interface RouteConfig {
  /** الگوی URL (regex یا string). */
  urlPattern: RegExp | string;
  /** متد HTTP برای تطبیق؛ اگر ست نشود همهٔ متدها match می‌شوند. */
  method?: string;
  /** استراتژی کش برای این route. */
  strategy: CacheStrategyName;
  /** نام cache برای این route. */
  cacheName?: string;
  /** timeout برای networkFirst (میلی‌ثانیه). */
  timeout?: number;
}

/**
 * پیکربندی SW برای `zenithSWPlugin` (main thread).
 * @public
 */
export interface SWConfig {
  /**
   * The `swUrl` property.
   *
   * @default '/sw.js'
   */
  swUrl?: string;
  /**
   * The `scope` property.
   *
   * @default '/'
   */
  scope?: string;
  /**
   * The `routes` property.
   *
   * @default []
   */
  routes?: RouteConfig[];
  /**
   * The `precache` property.
   *
   * @default []
   */
  precache?: string[];
  /**
   * The `defaultStrategy` property.
   *
   * @default 'networkOnly'
   */
  defaultStrategy?: CacheStrategyName;
  /**
   * The `skipWaiting` property.
   *
   * @default false
   */
  skipWaiting?: boolean;
  /**
   * The `clientsClaim` property.
   *
   * @default false
   */
  clientsClaim?: boolean;
}

/**
 * گزینه‌های `registerSW`.
 * @public
 */
export interface RegisterSWOptions {
  /**
   * The `scope` property.
   *
   * @default '/'
   */
  scope?: string;
  /** وقتی SW جدیدی در حال نصب است. */
  onUpdateFound?: (registration: ServiceWorkerRegistration) => void;
  /** وقتی SW جدید کنترل را به‌دست می‌گیرد. */
  onControllerChange?: (controller: ServiceWorker | null) => void;
  /** خطای ثبت SW. */
  onError?: (error: Error) => void;
}

/**
 * Controller بازگشتی از `registerSW`.
 * @public
 */
export interface SWController {
  /** The `registration` property. */
  readonly registration: ServiceWorkerRegistration | null;
  /** The `supported` property. */
  readonly supported: boolean;
  /** Handles the `update` operation. */
  update(): Promise<boolean>;
  /** Handles the `unregister` operation. */
  unregister(): Promise<boolean>;
  /** Handles the `skipWaiting` operation. */
  skipWaiting(): void;
  /** Handles the `dispose` operation. */
  dispose(): void;
}

/**
 * ساختار حداقلی `Zen` که پلاگین SW به آن نیاز دارد.
 * ساختار حداقلی پلاگین Zenith (بدون وابستگی به \@zenith/runtime). @public
 */
export interface ZenLikeForSW {
  /** The `sw` property. */
  sw?: SWController;
  /** The `action` property. */
  action?: (name: string, handler: () => void | Promise<void>) => void;
}

/** ساختار حداقلی پلاگین Zenith (بدون وابستگی به \@zenith/runtime). @public */
export interface ZenithPluginStructural {
  /** The `name` property. */
  name: string;
  /** The `install` property. */
  install: (zen: ZenLikeForSW, options?: unknown) => void;
}
