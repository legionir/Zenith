// @zenith/virtual-list — legacy VirtualListConfig helpers.
//
// The directive processor `processVirtualList` was removed in 2.0; this module
// keeps the legacy config-to-options bridge for compatibility.

import type { VirtualItemSize, VirtualListDirection, VirtualListOptions } from './controller';

export { type VirtualRange, type VirtualListController } from './virtual-list-config';

/**
 * Represents the `VirtualListConfig` API type.
 *
 * @deprecated از `VirtualListOptions<T>` API مبنا استفاده کنید (#47).
 *
 * یکی‌سازی #47: این تایپ دیگر ساختار مستقلی نیست — صرفاً نمای قدیمی
 * (`itemHeight`/`buffer`) از فیلدهای مشترک `VirtualListOptions` است و
 * type-check تضمین می‌کند هر وقت دو طرف واگرا شوند اینجا می‌شکند.
 * ترجمهٔ اجرایی با `virtualListConfigToOptions` انجام می‌شود.
 * (#50: تعریف متعارف اینجاست، نه در `virtual-list-config.ts`.)
 *
 * @deprecated ترجیحاً `VirtualListOptions<T>` را مستقیم به
 * `createVirtualList` بدهید؛ این config قدیمی فقط برای سازگاری مانده است.
 * @public
 */
export interface VirtualListConfig {
  /** The `itemHeight` property. */
  itemHeight: number;
  /** The `buffer` property. */
  buffer: number;
  /** فقط wrapper مصرف می‌کند (measure/height style) — خارج از options موتور. */
  dynamicHeights: boolean;
  /** The `direction` property. */
  direction: 'vertical' | 'horizontal';
  /** فقط wrapper مصرف می‌کند (انیمیشن mount/unmount آیتم). */
  animateMount: string | null;
  /** The `animateUnmount` property. */
  animateUnmount: string | null;
}

/**
 * Handles the `virtualListConfigToOptions` operation.
 *
 * @deprecated ترجیحاً `createVirtualList(VirtualListOptions<T>)` مستقیم؛ این
 * helper همان پل config→options است که داخل wrapper دایرکتیو هم استفاده می‌شود
 * تا فقط یک مسیر ترجمه وجود داشته باشد (#47 — «یکی کردن VirtualListConfig و
 * VirtualListOptions\<T\>»). فیلدهای فقط-wrapper (dynamicHeights/animateMount/
 * animateUnmount) به options موتور ترجمه نمی‌شوند؛ موتور از آن‌ها بی‌خبر است.
 *
 * @public
 */
export function virtualListConfigToOptions<
  T,
  B extends Pick<VirtualListOptions<T>, 'items' | 'container'>,
>(
  config: VirtualListConfig,
  base: B,
): B & {
  itemSize: VirtualItemSize<T>;
  overscan: number;
  direction: VirtualListDirection;
} {
  const itemSize: VirtualItemSize<T> = config.dynamicHeights
    ? () => config.itemHeight
    : config.itemHeight;
  return {
    ...base,
    itemSize,
    overscan: config.buffer,
    direction: config.direction,
  };
}
