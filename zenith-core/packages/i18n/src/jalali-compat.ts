// packages/i18n/src/jalali-compat.ts
//
// Persian/RTL helpers — legacy Jalali aliases were removed in 2.0;
// use @zenith/jalali for calendar functions.

import { toPersianDigits } from '@zenith/jalali';

/**
 * تبدیل اعداد انگلیسی به فارسی.
 *
 * @public
 */
export function toPersianNums(n: number | string): string {
  return toPersianDigits(n);
}

/**
 * تبدیل اعداد انگلیسی به عربی.
 *
 * @public
 */
export function toArabicNums(n: number | string): string {
  return String(n).replace(/[0-9]/g, (d) => '٠١٢٣٤٥٦٧٨٩'.charAt(+d));
}

/**
 * فرمت‌بندی عدد با جداکننده هزارگان (فارسی).
 *
 * @public
 */
export function formatNumber(n: number): string {
  return toPersianNums(n.toLocaleString('en-US').replace(/,/g, '٬'));
}

/**
 * فرمت‌بندی قیمت به تومان.
 *
 * @public
 */
export function formatPrice(n: number): string {
  return formatNumber(n) + ' تومان';
}

/**
 * RTL direction helper.
 *
 * @public
 */
export function isRTL(text?: string): boolean {
  if (typeof document === 'undefined') return false;
  if (document.dir === 'rtl') return true;
  if (typeof document.documentElement !== 'undefined' && document.documentElement.dir === 'rtl')
    return true;
  if (typeof document.documentElement !== 'undefined') {
    const lang = document.documentElement.lang?.split('-')[0] || '';
    if (['fa', 'ar', 'he', 'ur'].includes(lang)) return true;
  }
  if (text) {
    const rtlChars = /[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF]/;
    if (rtlChars.test(text)) return true;
  }
  return false;
}
