// packages/transition/src/transition-types.ts
//
// تایپ‌های transition — استخراج مکانیکی از transition.ts،
// بدون تغییر رفتار (#40).

/**
 * Represents the `TransitionDirection` API type.
 *
 * @public
 */
export type TransitionDirection = 'enter' | 'leave';

/**
 * Represents the `TransitionClasses` API type.
 *
 * @public
 */
export interface TransitionClasses {
  /** کلاس حالت آغاز ورود. */
  enterFrom?: string;
  /** کلاس فعال هنگام ورود. */
  enterActive?: string;
  /** کلاس حالت پایان ورود. */
  enterTo?: string;
  /** کلاس حالت آغاز خروج. */
  leaveFrom?: string;
  /** کلاس فعال هنگام خروج. */
  leaveActive?: string;
  /** کلاس حالت پایان خروج. */
  leaveTo?: string;
}

/**
 * Represents the `TransitionOptions` API type.
 *
 * @public
 */
export interface TransitionOptions {
  /** مدت زمان transition به میلی‌ثانیه (پیش‌فرض: 300) — فقط fallback. */
  duration?: number;
  /** نام transition (مثل 'fade'). در createTransition از آرگومان اول گرفته می‌شود. */
  name?: string;
  /** callback سازگاری برای پایان transitionهای قدیمی. */
  onComplete?: () => void;
  /** جایگزین‌های اختیاری برای کلاس‌های پیش‌فرض zen-enter-* و zen-leave-*. */
  classes?: TransitionClasses;
  /** قبل از آغاز transition ورود فراخوانی می‌شود. */
  onBeforeEnter?: (el: HTMLElement) => void;
  /** بعد از تکمیل transition ورود فراخوانی می‌شود. */
  onAfterEnter?: (el: HTMLElement) => void;
  /** قبل از آغاز transition خروج فراخوانی می‌شود. */
  onBeforeLeave?: (el: HTMLElement) => void;
  /** بعد از تکمیل transition خروج فراخوانی می‌شود. */
  onAfterLeave?: (el: HTMLElement) => void;
}

/**
 * نتیجه اجرای یک transition قابل انتظار و قابل لغو.
 *
 * @public
 */
export interface TransitionRun {
  /** پس از اتمام طبیعی یا لغو transition resolve می‌شود. */
  readonly finished: Promise<void>;
  /**
   * transition فعال را لغو و کلاس‌های موقت را پاکسازی می‌کند.
   * #116/DEC-032: `cancel` نام *رفتاری* است (لغو یک اجرای در حال انجام)،
   * نه چرخهٔ عمر — خودِ controller متد `dispose()` دارد؛ بنابراین alias
   * `dispose` برای این عضو معنی ندارد و در گیت cleanup-hygiene allowlist شده.
   */
  cancel(): void;
}

/**
 * کنترلر reusable برای اجرای transition روی عناصر متعدد.
 *
 * @public
 */
export interface TransitionController {
  /** اجرای transition ورود. */
  enter(element: HTMLElement): TransitionRun;
  /** اجرای transition خروج. */
  leave(element: HTMLElement): TransitionRun;
  /** لغو تمام transitionهای فعال و غیرقابل‌استفاده کردن کنترلر. */
  dispose(): void;
}
