# گزارش وضعیت و تست‌های مخزن Zenith

- تاریخ اجرا: ۲۶–۲۷ دسامبر ۲۰۲۶
- مخزن: `https://github.com/legionir/zenith` (شاخهٔ `main`، کامیت پایه `3fa0e12`)
- محیط: Node `v22.24.0` و npm `10.9.9` (از toolchain محلی)، مرورگر سیستم `/usr/bin/google-chrome`
- هیچ فایل سورسی تغییر نکرده است؛ تنها خروجی‌های تولیدشده در پوشه‌های gitignore شده (`node_modules`، `dist`، `docs/reports`) ساخته شده‌اند.

## ۱) نتیجهٔ تست‌ها

### zenith-core

| بررسی | نتیجه | توضیح |
| --- | --- | --- |
| `npm ci` | ✅ | ۶۷۳ بسته |
| `npm run build:libraries` | ✅ | ۶۴ از ۶۴ پکیج ساخته شد |
| `npm run build:tools` و `build:browser` | ✅ | ابزارها و باندل مرورگری ساخته شد |
| Vitest پکیج‌ها و ابزارها (`packages` + `tools`) | ❌ ۶ فایل / ۷ تست | ۳۱۶ فایل و ۲۵۹۰ تست پاس؛ جزئیات پایین |
| Vitest اسکریپت‌ها (`scripts/test`) | ❌ ۱ فایل | ۱۰۷ فایل و ۱۰۱۳ تست پاس؛ یک فایل اصلاً لود نمی‌شود |
| e2e کرومیوم (۱۹ فایل، ۹۰ تست) | ❌ | ۶۳ پاس / ۲۷ شکست در اجرای اول (هم‌زمان با smoke)؛ اجرای تمیز فایل‌های شکست‌خورده: ۴۸ پاس / ۱۰ شکست |

شکست‌های واقعی و پایدار هسته:

1. `packages/store/test/ecommerce-demo-cart.test.ts` — مسیر `../../../ecommerce-demo/src/store.js` وجود ندارد؛ دمو به `zenith-demo/ecommerce-demo` منتقل شده است.
2. `packages/cli/test/templates-e2e.test.ts` — `zenith-core/ecommerce-demo/index.html` و `dashboard/index.html` وجود ندارد (به `zenith-demo/` منتقل شده‌اند).
3. `scripts/test/bug-regression-suite.test.mjs` — ماژول `scripts/check-traceability.mjs` حذف شده و کل suite لود نمی‌شود.
4. `packages/jalali/test/jalali.test.ts` — ۲ تست سنگین (نمونه‌گیری ۱۲۰٬۰۰۰ تاریخی) با سقف ۲۰ ثانیه timeout می‌خورند؛ در اجرای تمیز هم تکرار شد.
5. `packages/virtual-list/test/scale-100k-rtl.test.ts` — تست کارایی `mountMs < 50` در این محیط با ۱۶۳ms شکست می‌خورد.
6. `e2e/web-vitals.spec.ts` — هر ۱۰ تست در اجرای تمیز شکست: `cls 0.149 > 0.1` در دموها، `cls 0.808 > 0.1` و `inp 496–656ms > 200ms` در integration، `lcp 2712ms > 2500ms` و ۲ timeout.

شکست‌هایی که در اجرای تمیز پاس شدند (فقط timeout ناشی از بار موازی): `adapter-node/render-contract`، `ssr/request-registry-isolation`، `e2e/axe`، `e2e/date-picker`، `e2e/events`، `e2e/testing-fixtures`، `e2e/ui-components`.

اجرا نشده: e2e فایرفاکس/وب‌کیت (مرورگر نصب نیست)، پوشش coverage با آستانه‌های ۸۰٪، تست‌های templates-matrix (نیازمند ساخت fixture).

### zenith-demo

| بررسی | نتیجه | توضیح |
| --- | --- | --- |
| `npm install` | ⚠️ سپس ✅ | با npm 10.9.9 خطای `Cannot read properties of null (reading 'edgesOut')`؛ با `--legacy-peer-deps` نصب شد |
| تست‌های واحد (`npm test`) | ❌ ۳ فایل از ۴ | `@zenith/mock` در محیط Node قابل resolve نیست (alias/لینک workspace در `vitest.config.ts` وجود ندارد)؛ فقط warehouse پاس شد (۱۱ تست) |
| e2e Playwright (`npm run test:e2e`) | ✅ | ۲۵ از ۲۵ تست با Chrome سیستم |

### zenith-ui-kit

| بررسی | نتیجه | توضیح |
| --- | --- | --- |
| `npm ci` | ✅ | ۷۴۷ بسته |
| `npm run test:audit` | ✅ | ۵ از ۵ |
| `npm run audit` | ✅ | همهٔ متریک‌ها صفر؛ ۱۰۲ تگ / ۱۷۲ مسیر / ۱۵۵ سند با امتیاز ۵ از ۵ |
| `npm run lint` | ✅ | بدون خطا |
| `npm test` (Angular) | ✅ | ۴۷ از ۴۷ تست در ۴ فایل |
| `npm run typecheck:react` | ✅ | — |
| `npm run test:react` | ✅ | ۳۳ از ۳۳ تست در ۳ فایل |
| `npm run build` (پرتال SSR) | ✅ | ۱۷۳ مسیر prerender شد (هشدار غیرمخرب sideEffects برای `@zenith/logger`) |
| `npm run demos:build` | ✅ | ۳ دمو ساخته شد |
| `node scripts/smoke-crawl.mjs --concurrency 4` | ✅ | ۶۸۸ از ۶۸۸ چک (۱۷۲ مسیر × ۲ ویوپورت × ۲ تم) |

اجرا نشده: `verify-demos.mjs` (۷۴ چک دموهای Angular).

## ۲) وضعیت فعلی و کارهای نیمه‌کاره

- **GitHub:** مخزن عمومی است؛ `open_issues_count = 0` و PR بازی وجود ندارد. آخرین check-run موجود (`ui-kit`) روی آخرین کامیت موفق است.
- **هیچ پکیجی روی npm منتشر نشده:** `@zenith/ui-elements`، `@zenith/ui-react`، `@zenith/ui-angular` و `@zenith/state` در رجیستری npm «Not found» هستند. کامیت `chore(publish): prepare npm publishing for ui-elements + ui-react (paused on 2FA)` نشان می‌دهد انتشار متوقف مانده است.
- **ناهماهنگی نسخه:** `package.json` و README هسته نسخهٔ `2.0.0-rc.1` را نشان می‌دهند، اما `ROADMAP.md` و `CHANGELOG.md` از همگام‌سازی روی `2.0.0` و «آمادهٔ انتشار» صحبت می‌کنند.
- **نقشهٔ راه هسته (`ROADMAP.md`):** سه مورد باز است: انتشار رسمی `v2.0.0` (تگ/Trusted Publisher)، حذف متدهای `@deprecated` (`ZEN-DEPR-001` تا `041`)، و مهاجرت کامل به Pure ESM.
- **پرتال React:** در ۲۵ دسامبر ساخته شد (`feat(react-portal): port all 172 Angular doc pages to React`) و روز بعد در کامیت `chore(react): remove React docs portal` با حدود ۱۴٬۲۷۹ خط حذف، کنار گذاشته شد. README کیت React اکنون می‌گوید مستندات در پرتال Angular ارائه می‌شوند.
- **UI Kit:** همهٔ ۲۱ تسک `docs/plans/implementation-plan.md` تیک دارند و شواهد تأیید نهایی (audit، ۴۷ تست، lint، build، smoke) با اجرای امروز هم‌خوان است.
- **بدهی تست ناشی از جداسازی monorepo:** سه فایل تست هنوز مسیرهای قبل از انتقال (`ecommerce-demo` و `dashboard` در ریشهٔ `zenith-core`) یا ماژول حذف‌شدهٔ `scripts/check-traceability.mjs` را ارجاع می‌دهند.
- **تست واحد دموها** در CI (`npm test` در `zenith-demo`) به شکست می‌خورد مگر `@zenith/mock` برای Vitest قابل resolve شود.
- **TODOهای کد:** `zenith-core/tools/vscode-extension/src/extension.ts:906` («`// TODO: implement action logic`») و placeholderهای عمدی در قالب CLI و codemod.

## ۳) اولویت پیشنهادی برای ادامه

1. **بازگرداندن سبز به تست‌های هسته (فوری):** اصلاح سه ارجاع قدیمی (`store/ecommerce-demo-cart`، `cli/templates-e2e`، `bug-regression-suite`) یا حذف/بازنویسی آن‌ها؛ سپس اجرای کامل `packages`، `scripts/test` و e2e در حالت سری.
2. **تعیین تکلیف انتشار:** یکسان‌سازی نسخه (`2.0.0-rc.1` یا `2.0.0`)، سپس انتشار npm و تگ `v2.0.0` (نیازمند تصمیم مالک و عبور از 2FA/Trusted Publisher). تا آن زمان README به issue #66 ارجاع می‌دهد.
3. **اصلاح resolution دموها:** افزودن alias برای `@zenith/*` در `zenith-demo/vitest.config.ts` یا لینک workspace؛ همچنین پایدارسازی `npm install` دمو (قفل یا رفع خطای arborist).
4. **بودجهٔ Web Vitals و تست‌های زمان‌بر:** بررسی رگرسیون واقعی CLS (`0.808` در integration، `0.149` در دموها) و INP؛ بازبینی سقف‌های سخت مثل ۵۰ms برای `virtual-list` و timeout ۲۰ ثانیه‌ای `jalali` یا جدا کردن آن‌ها از تست‌های واحد معمول.
5. **پاکسازی و مستندسازی:** تصمیم دربارهٔ پرتال React (حذف‌شده)، تکمیل TODO افزونهٔ VS Code، به‌روزرسانی `ROADMAP`/`CHANGELOG`/`README` برای همگامی نسخه‌ها.
6. **ادامهٔ مسیر بلندمدت:** اجرای دائمی `verify-demos` در CI، سپس حذف APIهای deprecated مطابق `DEPRECATION-POLICY` و مهاجرت Pure ESM.
