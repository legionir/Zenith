// Z-21 — legacy Jalali aliases were removed from @zenith/i18n in 2.0;
// Persian/RTL helpers stay and calendar APIs live in @zenith/jalali.
import { describe, it, expect, vi } from 'vitest';
import { toPersianNums, toArabicNums, formatNumber, formatPrice, isRTL } from '../src';
import * as i18n from '../src';

describe('i18n removed Jalali aliases', () => {
  it('does not export legacy Jalali aliases', () => {
    for (const name of [
      'toJalali',
      'jalaliNow',
      'formatJalali',
      'parseJalaliParts',
      'fromJalali',
      'compareJalali',
      'addDaysJalali',
      'isJalaliLeap',
      'jalaliMonthDays',
      'jalaliMonthName',
    ] as const) {
      expect(name in i18n).toBe(false);
    }
  });

  it('keeps Persian/Arabic digit helpers', () => {
    expect(toPersianNums(1234)).toBe('۱۲۳۴');
    expect(toPersianNums('1,000')).toBe('۱,۰۰۰');
    expect(toArabicNums('1234')).toBe('١٢٣٤');
    expect(formatNumber(1234)).toBe('۱٬۲۳۴');
    expect(formatPrice(1234)).toContain('تومان');
    expect(typeof isRTL).toBe('function');
  });

  it('digit helpers do not emit deprecation warnings', () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
    try {
      toPersianNums(1);
      expect(warn.mock.calls.filter((c) => String(c[0]).includes('ZEN-DEPR'))).toHaveLength(0);
    } finally {
      warn.mockRestore();
    }
  });
});
