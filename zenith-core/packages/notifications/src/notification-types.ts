// packages/notifications/src/notification-types.ts
//
// تایپ‌ها و پیش‌فرض‌های @zenith/notifications — استخراج مکانیکی از
// notifications.ts بدون تغییر رفتار (#40، code-first: نوشته‌شده، اجرا نشده).

// ============================================================
// Types & Interfaces
// ============================================================

/**
 * Represents the `NotificationType` API type.
 *
 * @public
 */
export type NotificationType = 'success' | 'error' | 'warning' | 'info';
/**
 * Represents the `NotificationPosition` API type.
 *
 * @public
 */
export type NotificationPosition =
  'top-right' | 'top-left' | 'top-center' | 'bottom-right' | 'bottom-left' | 'bottom-center';

/**
 * Represents the `Notification` API type.
 *
 * @public
 */
export interface Notification {
  /** The `id` property. */
  id: string;
  /** The `type` property. */
  type: NotificationType;
  /** The `message` property. */
  message: string;
  /** The `title` property. */
  title?: string;
  /** The `duration` property. */
  duration: number;
  /** The `position` property. */
  position: NotificationPosition;
  /** The `createdAt` property. */
  createdAt: number;
  /** If true, notification won't auto-dismiss */
  persistent?: boolean;
  /** Custom action buttons */
  actions?: Array<{ label: string; onClick: () => void }>;
  /** #98 (WCAG 2.2 AA 4.1.3): نقش ARIA برای صفحه‌خوان‌ها */
  role: 'alert' | 'status';
  /** #98 (WCAG 2.2 AA 4.1.3): سطح aria-live */
  ariaLive: 'assertive' | 'polite';
  /** #98: خوانش یکپارچهٔ پیام */
  ariaAtomic: boolean;
  /** #132: آیا دکمهٔ بستن داشته باشد (از `DEFAULTS.dismissible`). */
  dismissible: boolean;
  /** DEC-060: accessible name (aria-label) for the close button; localized by the app. */
  dismissLabel?: string;
  /** #132: تعداد ادغام‌های تکراری (۱ = بدون ادغام). */
  count: number;
  /** #132: کاربر prefers-reduced-motion را درخواست کرده است. */
  reducedMotion: boolean;
}

/**
 * Represents the `NotifyOptions` API type.
 *
 * @public
 */
export interface NotifyOptions {
  /** The `type` property. */
  type?: NotificationType;
  /** The `title` property. */
  title?: string;
  /** The `duration` property. */
  duration?: number;
  /** The `position` property. */
  position?: NotificationPosition;
  /** The `persistent` property. */
  persistent?: boolean;
  /** The `dismissible` property. */
  dismissible?: boolean;
  /** DEC-060: accessible name (aria-label) for the close button (default: `بستن اعلان`). */
  dismissLabel?: string;
  /** The `actions` property. */
  actions?: Array<{ label: string; onClick: () => void }>;
  /** #132: حداکثر تعداد اعلان‌های هم‌زمان قابل‌نمایش (بقیه در صف قرار می‌گیرند) */
  maxVisible?: number;
  /** #132: ادغام اعلان‌های تکراری هم‌متن و هم‌نوع (به‌جای اعلان جدید، `count` بالا می‌رود) */
  deduplicate?: boolean;
}

/**
 * Represents the `ConfirmOptions` API type.
 *
 * @public
 */
export interface ConfirmOptions {
  /** The `title` property. */
  title?: string;
  /** The `message` property. */
  message: string;
  /** The `confirmText` property. */
  confirmText?: string;
  /** The `cancelText` property. */
  cancelText?: string;
  /** The `type` property. */
  type?: NotificationType;
  /** #132: فعال‌سازی focus trap داخل دیالوگ (پیش‌فرض: `true` در مسیر DOM). */
  focusTrap?: boolean;
}

/**
 * Represents the `AlertOptions` API type.
 *
 * @public
 */
export interface AlertOptions {
  /** The `title` property. */
  title?: string;
  /** The `message` property. */
  message: string;
  /** The `type` property. */
  type?: NotificationType;
  /** The `closeText` property. */
  closeText?: string;
  /** #132: فعال‌سازی focus trap داخل دیالوگ (پیش‌فرض: `true` در مسیر DOM). */
  focusTrap?: boolean;
}

/**
 * #53/#132: پیش‌فرض‌های منجمد — **منبع یکتا** برای `defaultOptions` داخلی.
 *
 * @default \{ type: 'info', duration: 3000, position: 'top-left', dismissible: true, maxVisible: 5, deduplicate: false \}
 * @unit ms (duration)
 * @since 1.4.0
 *
 * @public
 */
export const DEFAULTS = /* @__PURE__ */ Object.freeze({
  type: 'info' as const,
  duration: 3_000,
  position: 'top-left' as const,
  dismissible: true,
  maxVisible: 5,
  deduplicate: false,
});
