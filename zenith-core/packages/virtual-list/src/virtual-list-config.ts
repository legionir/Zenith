// packages/virtual-list/src/virtual-list-config.ts
//
// تایپ‌های کنترلر و پل یکسان‌سازی config قدیمی — استخراج مکانیکی از
// virtual-list.ts، بدون تغییر رفتار (#40). `VirtualListConfig` و
// `virtualListConfigToOptions` در `virtual-list.ts` تعریف می‌شوند (#50:
// نام یکتای نوع عمومی در فایل ورودی پکیج).

import type { VirtualItemSize, VirtualListDirection, VirtualListOptions } from './controller';

// ── Types (قرارداد عمومی پکیج) ──

/**
 * #47 — پل نوعی: فیلدهای مشترک config قدیمی باید هم‌نوع با options موتور
 * بمانند (itemHeight:number ↔ itemSize شامل number، buffer:number ↔
 * overscan?: number، direction ↔ VirtualListDirection). واگرایی = خطای compile.
 */
const _configUnified: {
  itemHeight: number extends VirtualItemSize<unknown> ? true : false;
  buffer: number extends NonNullable<VirtualListOptions<unknown>['overscan']> ? true : false;
  direction: 'vertical' | 'horizontal' extends VirtualListDirection ? true : false;
} = { itemHeight: true, buffer: true, direction: true };
void _configUnified;

/**
 * Represents the `VirtualRange` API type.
 *
 * @public
 */
export interface VirtualRange {
  /** The `start` property. */
  start: number;
  /** The `end` property. */
  end: number;
  /** The `offsetY` property. */
  offsetY: number;
  /** The `totalHeight` property. */
  totalHeight: number;
}

/**
 * Represents the `VirtualListController` API type.
 *
 * @public
 */
export interface VirtualListController {
  /**
   * #116 cleanup protocol: controller قابل‌صدازدن است (امضای `Cleanup`) —
   * فراخوانی آن معادل `dispose()` عمل می‌کند (idempotent).
   */
  (): void;
  /** اسکرول به آیتم با index مشخص */
  scrollToIndex(index: number): void;
  /** بازسازی محاسبات offset (برای dynamic heights) */
  rebuild(): void;
  /** دریافت محدوده visible فعلی */
  getRange(): VirtualRange;
  /** #116: آزادسازی کامل (idempotent). */
  dispose(): void;
}
