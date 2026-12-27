# راهنمای مشارکت در Zenith

این مخزن یک monorepo با سه محصول استقلالی (`zenith-core/`، `zenith-demo/`، `zenith-ui-kit/`) است. قواعد کامل توسعه در [`zenith-core/CONTRIBUTING.md`](zenith-core/CONTRIBUTING.md) آمده؛ این صفحه حداقل قواعد الزامی این مخزن است.

## محیط

- Node.js `22 LTS` (توصیه‌شده `>=22.12`) و npm `10.9.2`.
- قبل از هر تغییر: `npm ci` در پوشهٔ محصول موردنظر؛ نسخهٔ ابزارها را با `package-lock.json` هم‌گام نگه دارید.

## Commit

- هویت commit باید `Legion <84238744+legionir@users.noreply.github.com>` باشد:
  `git config user.name Legion && git config user.email 84238744+legionir@users.noreply.github.com`
- پیام Conventional Commits با موضوع انگلیسی حداکثر ۷۲ کاراکتر؛ بدنهٔ کوتاه شامل دلیل تغییر و ارجاع `Refs: review #N`.
- یک تسک = یک commit مجزا؛ commitهای قبلی را amend یا rebase نکنید.

## کیفیت و تست

- هر تغییر رفتاری باید تست واحد یا E2E متناسب داشته باشد؛ حذف تست یا شل‌کردن آستانه‌ها/بودجه‌ها ممنوع است.
- قبل از push، بررسی‌های محلی مرتبط (تست‌ها، lint، format:check و build) را اجرا کنید.
- push فقط پس از سبز بودن بررسی‌های محلی و در پایان هر فاز انجام می‌شود؛ force-push و بازنویسی تاریخچهٔ `main` ممنوع است.
- پس از push، وضعیت CI را تا سبز شدن دنبال کنید و شکست‌ها را پیش از تسک بعدی رفع کنید.

## تصمیم‌های معماری

- تصمیم D-01: پورتال React و پوشهٔ `zenith-ui-kit/framework-demos` حذف شده‌اند؛ نمونه‌ها در پرتال Angular جمع شده‌اند و نباید پورتال React یا آن دموها را بازگرداند.
