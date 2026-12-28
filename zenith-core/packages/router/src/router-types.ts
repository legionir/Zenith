// packages/router/src/router-types.ts
//
// تایپ‌های مسیر و helpers پایه — استخراج مکانیکی از router.ts،
// بدون تغییر رفتار (#40).

import { routeSignal } from './route-state';

/**
 * Route definition interface.
 *
 * @public
 */
export interface Route {
  /** The `path` property. */
  path: string;
  /** The `component` property. */
  component?: string | (() => Promise<unknown>);
  /** The `lazy` property. */
  lazy?: boolean;
  /** The `prefetch` property. */
  prefetch?: boolean;
  /** The `guard` property. */
  guard?: (params: Record<string, string>) => boolean | Promise<boolean>;
  /** Arbitrary metadata for the route (e.g. auth guards, page title). */
  meta?: Record<string, unknown>;
  /** The `children` property. */
  children?: Route[];
}

/**
 * Current route information.
 *
 * @public
 */
export interface RouteContext {
  /** The `path` property. */
  path: string;
  /** The `params` property. */
  params: Record<string, string>;
  /** The `query` property. */
  query: Record<string, string>;
  /** The `name` property. */
  name?: string;
}

/**
 * Define application routes.
 *
 * @public
 */
export function defineRoutes(routes: Route[]): Route[] {
  return routes;
}

/**
 * Get current route context.
 *
 * @public
 */
export function useRoute(): RouteContext {
  const current = routeSignal.get();
  return {
    path: current.path,
    params: current.params,
    query: {},
  };
}
