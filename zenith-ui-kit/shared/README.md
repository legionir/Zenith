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
