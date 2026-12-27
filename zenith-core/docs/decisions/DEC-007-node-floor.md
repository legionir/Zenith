# DEC-007 — حداقل Node به ≥22.0.0 ارتقا یافت (حذف Node 18 و 20 EOL)

- **تاریخ:** 2026-10-09 (به‌روزرسانی: 2026-12-27)
- **وضعیت:** پذیرفته‌شده
- **issue:** #14 (AUDIT.md A10، PRODUCTION-READINESS §6)

## زمینه

`process.getBuiltinModule` — تنها راه دسترسی sync به `node:async_hooks` برای
ایزولاسیون per-request روتر در SSR (packages/router/src/router.ts:96) — از
Node ۱۸٫۱۹ به بعد موجود است. با `engines: ">=18"` روی نسخه‌های قدیمی‌تر Node 18،
ایزولاسیون بی‌صدا (فقط با یک console.warn) غیرفعال می‌شد: دو رندر همزمان SSR روی
یک routeSignal مشترک می‌نوشتند. در ۲۰۲۶-۱۲-۲۷، چون Node 18 (آوریل ۲۰۲۵) و
Node 20 (آوریل ۲۰۲۶) هر دو EOL هستند، کف و ماتریس CI دوباره ارتقا یافت.

## تصمیم و دلیل

**`>=22.0.0` با ماتریس CI `['22', '24']`.** دلایل:

1. Node 18 و Node 20 به پایان چرخهٔ عمر رسیده‌اند و تست/بیلد روی آن‌ها دیگر
   پشتیبانی واقعی نیست؛ Node 22 حداقل نسخهٔ LTS پشتیبانی‌شده است.
2. Node 24 (Active LTS) هم در ماتریس بیلد تمرین می‌شود تا artifacts روی نسخهٔ
   جاری LTS نیز تأیید شوند.
3. مسیر SSR و ایزولاسیون per-request بدون تغییر باقی می‌ماند؛ کف قبلی فقط
   به‌خاطر `process.getBuiltinModule` انتخاب شده بود و اکنون بالاتر از آن است.

## اجرا

- `engines.node = ">=22.0.0"` در package.json ریشه + همهٔ پکیج‌های workspace
  (از جمله vscode-extension) + lockfile (با `npm install` sync).
- ماتریس CI در `.github/workflows/zenith-core.yml` به `['22', '24']` تغییر کرد.
- سیاست پشتیبانی در README ریشه، SECURITY.md و docs/README.md به‌روز شد.
- قرارداد اجرایی: `scripts/test/engines.test.mjs` (ریشه، همهٔ پکیج‌ها، lockfile،
  ماتریس CI) — red قبل از fix، green بعد از آن.

## پیامد برای مصرف‌کننده

کسانی که روی Node 18 یا 20 قفل هستند با `npm install --engine-strict` رد
می‌شوند؛ سازگاری Node ۱۸٫۱۹+ فقط برای خط‌های پشتیبانی‌شدهٔ قدیمی حفظ می‌شود.
بازمهاجرت: ارتقای Node به 22.0.0+ (پیشنهادی برای ابزارهای dev: 22.12+).
