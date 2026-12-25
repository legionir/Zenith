# @zenith/ui-elements

هستهٔ مشترک **Zenith UI Kit** — بدون وابستگی به فریم‌ورک (Angular، React یا Vue). شامل:

- `src/components` — کامپوننت‌های Web Component با تگ‌های `zen-*`
- `src/core` — پل واکنش‌گری (`zenSignal`، `zenComputed`، `zenEffect`) و `Zen`
- `src/i18n` — `ZenI18n` و ابزارهای تاریخ/عدد فارسی
- `src/state`، `src/services`، `src/mobile`، `src/dx`، `src/pwa`، `src/dev`، `src/test`
- `ui-tokens.css` — متغیرهای طراحی و توکن‌ها

## نسخه‌بندی

نسخهٔ این بسته (`0.1.0`) مستقل از `zenith-core` (`2.0.0-rc.1`) و از کیت‌های فریم‌ورک سمت مصرف‌کننده است. همهٔ کیت‌ها (Angular، React، Vue) روی همین هستهٔ مشترک سوار می‌شوند.

## مصرف

کیت‌های فریم‌ورک از طریق aliasهای TypeScript به `../shared/src` اشاره می‌کنند؛ پکیج `@zenith/ui-elements` از هستهٔ `zenith-core` (ساخت‌شده در `../../zenith-core/packages/*/dist`) تغذیه می‌شود. پیش از build کیت‌ها، در `zenith-core` دستور `npm run build` را اجرا کنید.

## انتشار روی npm

این پکیج برای انتشار عمومی آماده شده است: `main`/`types`/`exports` به خروجی `tsup` در `dist/` اشاره می‌کنند (در مونوریپو همچنان از سورس مصرف می‌شود). پکیج‌های `@zenith/*` هسته به‌صورت **peer اختیاری** نگه داشته شده‌اند تا `npm install` در workspace محلی (که هسته هنوز روی npm منتشر نشده) خطای 404 ندهد؛ فقط `jsbarcode` و `qrcode` وابستگی runtime هستند.

ترتیب انتشار (از ریشهٔ ریپو): `node scripts/publish-all.mjs` — اول ۶۴ پکیج `zenith-core` با برچسب `rc` (نسخهٔ `2.0.0-rc.1`)، بعد `@zenith/ui-elements` و `@zenith/ui-react` (`0.1.0`). انتشار به تأیید دومرحله‌ای npm نیاز دارد: یا توکن Granular Access با «Bypass 2FA» در `.npmrc` محلی (در git نادیده گرفته می‌شود)، یا اجرای تعاملی با `--otp`. توکن را هرگز در چت، گیت یا خط فرمان نفرستید.
