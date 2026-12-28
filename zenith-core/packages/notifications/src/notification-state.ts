// packages/notifications/src/notification-state.ts
//
// state داخلی مرکز اعلان‌ها — استخراج مکانیکی از notifications.ts بدون
// تغییر رفتار (#40، code-first: نوشته‌شده، اجرا نشده).

import { signal } from '@zenith/state';
import {
  DEFAULTS,
  type AlertOptions,
  type ConfirmOptions,
  type Notification,
  type NotifyOptions,
} from './notification-types';

// ============================================================
// Internal State
// ============================================================

/**
 * The `notifications` constant.
 *
 * @public
 */
export const notifications = signal<Notification[]>([]);
/** The `queuedNotifications` constant. */
export const queuedNotifications = signal<Notification[]>([]);
/** The `activeAlerts` constant. */
export const activeAlerts = signal<
  Array<{ id: string; options: AlertOptions; resolve: () => void }>
>([]);
/** The `activeConfirms` constant. */
export const activeConfirms = signal<
  Array<{ id: string; options: ConfirmOptions; resolve: (value: boolean) => void }>
>([]);

let nextId = 1;
/** The `generateId` constant. */
export const generateId = () => `notif_${nextId++}_${Date.now().toString(36)}`;

// Default configuration — از DEFAULTS ساخته می‌شود تا دو منبع حقیقت نداشته باشیم.
/** The `defaultOptions` constant. */
export let defaultOptions: NotifyOptions = { ...DEFAULTS };

/** وضعیت هر تایمر auto-dismiss (برای pause/resume — #132). */
export interface TimerState {
  /** The `handle` property. */
  handle: ReturnType<typeof setTimeout> | null;
  /** میلی‌ثانیهٔ باقی‌ماندهٔ زمان‌بندی‌شده. */
  remaining: number;
  /** The `startedAt` property. */
  startedAt: number;
  /** #132: تایمر روی hover/focus متوقف شده است. */
  paused: boolean;
}
/** The `dismissTimers` constant. */
export const dismissTimers = new Map<string, TimerState>();

/**
 * #132: سقف نمایش مؤثرِ آخرین `notify` — هنگام خالی‌شدن یک جایگاه، صف با همین
 * سقف تخلیه می‌شود (پیش‌تر `defaultOptions` خوانده می‌شد و `maxVisible` هر
 * فراخوانی نادیده می‌ماند).
 */
export let currentMaxVisible: number = DEFAULTS.maxVisible;

// ============================================================
// Configuration
// ============================================================

/**
 * Set default options for all notifications
 *
 * @public
 */
export function setNotificationDefaults(options: Partial<NotifyOptions>): void {
  defaultOptions = { ...defaultOptions, ...options };
}

/**
 * Get current default notification options
 *
 * @public
 */
export function getNotificationDefaults(): NotifyOptions {
  return { ...defaultOptions };
}

/** #132: دیالوگ‌های DOMِ باز (برای آزادسازی در ریست سراسری). */
export const openDialogs = new Set<{ dispose(): void }>();
// ── #40: mutation helpers ──
//
// defaultOptions/currentMaxVisible/nextId در اصل letهای همین ماژول بودند و
// از ماژولهای دیگر (notify/reset) بازنویسی میشدند. چون rebinding روی live
// binding وارداتی ESM ممنوع است، بازنویسی فقط از همینجا انجام میشود.
// رفتار عین قبل است.
/** جایگزینی سقف نمایش مؤثر (فراخوانی از notify). */
export function setCurrentMaxVisible(n: number): void {
  currentMaxVisible = n;
}
/** جایگزینی کامل پیشفرضها (فراخوانی از ریست سراسری). */
export function replaceDefaultOptions(next: NotifyOptions): void {
  defaultOptions = next;
}
/** بازنشانی شمارنده شناسه (فراخوانی از ریست سراسری). */
export function resetToastId(): void {
  nextId = 1;
}
