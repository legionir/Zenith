// packages/ssr/src/render-pool.ts
//
// استخر DOM و کش قالب‌ها — استخراج مکانیکی از render.ts،
// بدون تغییر رفتار (#40).

import type { SSRDOMWindow } from './dom-types';

/** Represents the `PooledDOMEntry` API type. */
export interface PooledDOMEntry {
  /** The `window` property. */
  window: SSRDOMWindow;
  /** The `templates` property. */
  templates: Map<string, HTMLTemplateElement>;
}

/** The `MAX_DOM_POOL_SIZE` constant. */
export const MAX_DOM_POOL_SIZE = 8;
/** The `MAX_TEMPLATE_CACHE_ENTRIES` constant. */
export const MAX_TEMPLATE_CACHE_ENTRIES = 128;
/** The `_jsdomPool` constant. */
export const _jsdomPool: PooledDOMEntry[] = [];
const _templateParseCounts = new Map<string, number>();
/** The `templateCacheEpoch` constant. */
export let templateCacheEpoch = 0;
/** Handles the `recordTemplateParse` operation. */
export function recordTemplateParse(html: string): void {
  const count = _templateParseCounts.get(html) ?? 0;
  _templateParseCounts.delete(html);
  if (_templateParseCounts.size >= MAX_TEMPLATE_CACHE_ENTRIES) {
    const oldest = _templateParseCounts.keys().next().value;
    if (oldest !== undefined) _templateParseCounts.delete(oldest);
  }
  _templateParseCounts.set(html, count + 1);
}

/**
 * #91: پاک‌سازی کش قالب‌های SSR و استخر JSDOM.
 *
 * @public
 */
export function clearSSRTemplateCache(): void {
  templateCacheEpoch++;
  _templateParseCounts.clear();
  while (_jsdomPool.length > 0) {
    const entry = _jsdomPool.pop();
    try {
      entry?.window?.close?.();
    } catch {
      /* ignore close errors */
    }
  }
}

/**
 * #91: آمار کش قالب‌های SSR برای تست و مانیتورینگ عملکرد.
 *
 * @public
 */
export function getSSRTemplateCacheStats(): {
  cachedTemplates: number;
  pooledDOMInstances: number;
  parseCountFor: (html: string) => number;
} {
  return {
    cachedTemplates: _templateParseCounts.size,
    pooledDOMInstances: _jsdomPool.length,
    parseCountFor: (html: string) => _templateParseCounts.get(html) ?? 0,
  };
}
