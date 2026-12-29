# DEC-027: حداقل Node به `>=22.0.0` ارتقا یافت؛ ESM-first با CJS فقط برای ابزارها

- وضعیت: پذیرفته‌شده (به‌روزرسانی ۲۰۲۶-۱۲-۲۷) • issueهای مرتبط: #175 (main)، #14/DEC-007 (engines فعلی)، #20 (Node 18 EOL)، SPEC §۰.۶

## زمینه

`NEW-PACKAGES-SPEC.md` ریسک ۸: «`Node` حداقل و dual ESM/CJS». مخزن پیش‌تر کف
پایین‌تری داشت تا مصرف‌کننده‌های Node 18 را حفظ کند، اما Node 18 در ۲۰۲۵-۰۴ و
Node 20 در ۲۰۲۶-۰۴ EOL شدند. اکنون ریشه و همهٔ ۳۵+ پکیج workspace
`engines: >=22.0.0` دارند (#14، گیت `scripts/test/engines.test.mjs`) و exports
شرطی `import`+`require` برای ابزارهای legacy حفظ شده است.

## گزینه‌ها

- **الف) نگه‌داشتن کف Node 18/20** — هر دو EOL هستند و تست/بیلد روی آن‌ها دیگر
  پشتیبانی واقعی نیست. ❌
- **ب) ارتقای کف به `>=22.0.0` و ماتریس CI روی 22/24** — حداقل LTS پشتیبانی‌شده
  و تأیید artifacts روی Active LTS. ✅
- **ج) حذف کامل CJS (ESM-only)** — ابزارهایی که در اکوسیستم CJS (jest قدیمی،
  scss-loaderهای سازمانی) مصرف می‌شوند می‌شکنند؛ SPEC خود «CJS برای ابزارها» را
  نگه داشته. ❌

## تصمیم و دلیل

گزینهٔ ب برای floor و قرارداد موجود برای format:
- **Floor:** `>=22.0.0` طبق #14/DEC-007 — Node 18 و 20 حذف شده‌اند و CI روی
  `['22', '24']` اجرا می‌شود؛ تست `scripts/test/engines.test.mjs` این کف را در
  ریشه، همهٔ پکیج‌ها، lockfile و ماتریس CI تضمین می‌کند.
- **Format:** SPEC §۰.۶ — ESM اولویت؛ `require` export فقط برای پکیج‌های tooling
  (`cli`, `vite-plugin`, `unplugin-*`, `codemod`, `create-zenith`,
  `eslint-plugin`, `language-server`؛ این‌ها امروز dual‌اند و بیلد `.cjs`
  می‌سازند). پکیج‌های جدید runtime/L2 از ابتدا **ESM-only** با `exports` شرطی
  بدون `require` (publint #74 این را چک می‌کند)؛ دلیل‌های فنی: top-level await در
  بعضی مسیرها، tree-shaking دقیق‌تر، و حذف دمسیرگیِ بیلد از پکیج‌های غیرابزاری
  (#20).

## پیامدها

- تست engines (#14) با کف `>=22.0.0` و ماتریس `['22', '24']` سبز است.
- `.size-limit`/build بدون تغییر؛ پکیج‌های جدید wave 2 با `format: module` و
  بدون `.cjs` متولد می‌شوند.
- #20 (cleanup) جدول سازگاری Node را در README به‌روز می‌کند؛ #80–#85 release notes
  شرط‌های انتشار را pre-flight checklist می‌کنند.

## به‌روزرسانی ۲۰۲۶-۱۲-۲۹ — Pure ESM در کل ورک‌اسپیس

گزینهٔ «ج» (حذف کامل CJS) اکنون پذیرفته و پیاده‌سازی شده است: هر ۶۴ پکیج فقط ESM + `.d.ts`
منتشر می‌کنند، شرط `require` و خروجی‌های `.cjs`/`.d.cts` حذف شدند، و مصرف CommonJS از طریق
`require(esm)` (Node `>= 22.12`) با شرط `default` انجام می‌شود. کف `engines` همچنان `>=22.0.0`
است. جزئیات در [`docs/ESM-MIGRATION.md`](../../../docs/ESM-MIGRATION.md) و `DEC-034` ثبت شده است.
