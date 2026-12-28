// packages/transition/src/transition-group.ts
//
// نام‌های transition و animateGroup — استخراج مکانیکی از transition.ts،
// بدون تغییر رفتار (#40).

// ── CSS Transition Names ──
/**
 * The `TRANSITION_NAMES` constant.
 *
 * @public
 */
export const TRANSITION_NAMES = new Set<string>(['fade', 'slide', 'scale', 'slide-fade']);

/**
 * اعتبارسنجی easing string برای استفاده در CSS transitions / WAAPI.
 *
 * IMP-TRN-02: پشتیبانی از easing سفارشی (cubic-bezier).
 *
 * @param easing - رشته easing
 * @returns easing معتبر یا 'ease' پیش‌فرض
 *
 * @public
 */
export function validateEasing(easing: string): EffectTiming['easing'] {
  const builtin = [
    'linear',
    'ease',
    'ease-in',
    'ease-out',
    'ease-in-out',
    'step-start',
    'step-end',
  ];
  if (builtin.includes(easing)) return easing;
  if (/^cubic-bezier\([\d.]+,\s*[\d.]+,\s*[\d.]+,\s*[\d.]+\)$/.test(easing)) return easing;
  if (/^steps\(\d+,\s*(start|end)\)$/.test(easing)) return easing;
  return 'ease';
}
