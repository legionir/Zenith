// packages/service-worker/src/sw-options.ts
//
// اسکیماهای پیکربندی SW — استخراج مکانیکی از sw.ts، بدون تغییر رفتار (#40).

import { s, defineOptions, type Schema } from '@zenith/schema';
import { CACHE_STRATEGIES as SW_CACHE_STRATEGIES } from './sw-types';
import type {
  RouteConfig,
  RouteMatcher,
  RegisterSWOptions,
  SWConfig,
  SWRuntimeConfig,
} from './sw-types';
import { CACHE_VERSION } from './sw-state';

/**
 * FEATURE (v0.4.0): ثبت پیکربندی SW.
 *
 * این تابع در فایل sw.js توسط کاربر صدا زده می‌شود:
 *
 *   import \{ setupSW \} from '\@zenith/service-worker/sw';
 *   setupSW(\{
 *     precache: ['/index.html', '/app.js'],
 *     routes: [
 *       \{ urlPattern: '/api/users', strategy: 'networkFirst', cacheName: 'users' \},
 *       \{ urlPattern: /\/assets\//,  strategy: 'cacheFirst',  cacheName: 'assets' \},
 *     ],
 *     defaultStrategy: 'networkOnly',
 *   \});
 *
 * بعد از این، event listenerهای install/activate/fetch/sync ثبت می‌شوند.
 *
 * @public
 */
export const routeMatcherOptions = defineOptions<RouteMatcher>(
  'RouteMatcher',
  s.object({
    urlPattern: s.union([
      s.string({ min: 1 }),
      s.custom<RegExp>((v) => v instanceof RegExp, 'RegExp'),
    ]),
    method: s.optional(s.string({ min: 1 })),
    strategy: s.enum(SW_CACHE_STRATEGIES),
    cacheName: s.optional(s.string({ min: 1 })),
    timeout: s.optional(s.duration({ min: 0 })),
  }),
);

/**
 * The `swRuntimeConfigOptions` constant.
 *
 * @public
 */
export const swRuntimeConfigOptions = defineOptions<SWRuntimeConfig>(
  'SWRuntimeConfig',
  s.object({
    precache: s.default(s.array(s.string({ min: 1 })), []),
    routes: s.default(s.array(routeMatcherOptions.schema), []),
    defaultCacheName: s.default(s.string({ min: 1 }), 'zenith-cache'),
    cachePrefix: s.default(s.string(), 'zenith-'),
    defaultStrategy: s.default(s.enum(SW_CACHE_STRATEGIES), 'networkOnly'),
    backgroundSyncQueueName: s.default(s.string({ min: 1 }), 'zenith-bg-sync'),
    cacheVersion: s.default(s.number({ int: true, min: 1 }), CACHE_VERSION),
    skipWaiting: s.default(s.boolean(), false),
    clientsClaim: s.default(s.boolean(), false),
  }),
);

/**
 * The `SW_RUNTIME_CONFIG_DEFAULTS` constant.
 *
 * @public
 */
export const SW_RUNTIME_CONFIG_DEFAULTS = swRuntimeConfigOptions.DEFAULTS;
/**
 * The `swRuntimeConfigSchema` constant.
 *
 * @public
 */
export const swRuntimeConfigSchema = swRuntimeConfigOptions.schema;
/**
 * The `resolveSWRuntimeConfig` constant.
 *
 * @public
 */
export const resolveSWRuntimeConfig = (cfg?: unknown): SWRuntimeConfig =>
  swRuntimeConfigOptions.resolve(cfg);

// ── #52: گزینه‌های main-thread (RouteConfig / SWConfig / RegisterSWOptions) ──

/**
 * The `routeConfigOptions` constant.
 *
 * @public
 */
export const routeConfigOptions = defineOptions<RouteConfig>(
  'RouteConfig',
  s.object({
    urlPattern: s.union([
      s.string({ min: 1 }),
      s.custom<RegExp>((v) => v instanceof RegExp, 'RegExp'),
    ]),
    method: s.optional(s.string({ min: 1 })),
    strategy: s.enum(SW_CACHE_STRATEGIES),
    cacheName: s.optional(s.string({ min: 1 })),
    timeout: s.optional(s.duration({ min: 0 })),
  }),
);
/**
 * The `ROUTE_CONFIG_DEFAULTS` constant.
 *
 * @public
 */
export const ROUTE_CONFIG_DEFAULTS = routeConfigOptions.DEFAULTS;
/**
 * The `routeConfigSchema` constant.
 *
 * @public
 */
export const routeConfigSchema = routeConfigOptions.schema;
/**
 * The `resolveRouteConfig` constant.
 *
 * @public
 */
export const resolveRouteConfig = (cfg?: unknown): RouteConfig => routeConfigOptions.resolve(cfg);

/**
 * The `swConfigOptions` constant.
 *
 * @public
 */
export const swConfigOptions = defineOptions<Required<SWConfig>>(
  'SWConfig',
  s.object({
    swUrl: s.default(s.string({ min: 1 }), '/sw.js'),
    scope: s.default(s.string({ min: 1 }), '/'),
    routes: s.default(s.array(routeConfigOptions.schema), []),
    precache: s.default(s.array(s.string({ min: 1 })), []),
    defaultStrategy: s.default(s.enum(SW_CACHE_STRATEGIES), 'networkOnly'),
    skipWaiting: s.default(s.boolean(), false),
    clientsClaim: s.default(s.boolean(), false),
  }),
);
/**
 * The `SW_CONFIG_DEFAULTS` constant.
 *
 * @public
 */
export const SW_CONFIG_DEFAULTS = swConfigOptions.DEFAULTS;
/**
 * The `swConfigSchema` constant.
 *
 * @public
 */
export const swConfigSchema = swConfigOptions.schema;
/**
 * The `resolveSWConfig` constant.
 *
 * @public
 */
export const resolveSWConfig = (cfg?: unknown): Required<SWConfig> => swConfigOptions.resolve(cfg);

/**
 * The `registerSWOptions` constant.
 *
 * @public
 */
export const registerSWOptions = defineOptions<RegisterSWOptions>(
  'RegisterSWOptions',
  s.object({
    scope: s.default(s.string({ min: 1 }), '/'),
    onUpdateFound: s.optional(
      s.fn() as unknown as Schema<(registration: ServiceWorkerRegistration) => void>,
    ),
    onControllerChange: s.optional(
      s.fn() as unknown as Schema<(controller: ServiceWorker | null) => void>,
    ),
    onError: s.optional(s.fn() as unknown as Schema<(error: Error) => void>),
  }),
);
/**
 * The `REGISTER_SW_OPTIONS_DEFAULTS` constant.
 *
 * @public
 */
export const REGISTER_SW_OPTIONS_DEFAULTS = registerSWOptions.DEFAULTS;
/**
 * The `registerSWOptionsSchema` constant.
 *
 * @public
 */
export const registerSWOptionsSchema = registerSWOptions.schema;
/**
 * The `resolveRegisterSWOptions` constant.
 *
 * @public
 */
export const resolveRegisterSWOptions = (cfg?: unknown): RegisterSWOptions =>
  registerSWOptions.resolve(cfg);
