# دموهای فریم‌ورکی Zenith UI Kit

یک اپلیکیشن «میز پشتیبانی و مدیریت تیکت‌ها» با **API شبیه‌سازی‌شدهٔ درون‌مرورگری** (`@zenith/mock`) به‌صورت یکسان در فریم‌ورک‌ها و حالت‌های مختلف پیاده‌سازی شده است. همهٔ دموها یک قرارداد رفتاری مشترک دارند و با یک تست e2e مشترک ۱۰ مرحله‌ای سنجیده می‌شوند: ۴ کارت آمار، جدول صفحه‌بندی‌شده (۹ تیکت، ۸ ردیف، ۲ صفحه)، فیلتر وضعیت/اولویت، جست‌وجوی کلاینتی، حذف فقط برای تیکت‌های بسته، ثبت تیکت با اعتبارسنجی، دیالوگ جزئیات و قوانین گردش کار، پاسخ کارشناس، تیکت بستهٔ فقط‌خواندنی و حذف با تأیید، و نبود خطای کنسول/صفحه.

## فهرست دموها

| دمو | فریم‌ورک / حالت | پوشه | رندر | سرور تست |
| --- | --- | --- | --- | --- |
| React | React 19 | [`react/`](./react) | CSR (کلاینتی) | استاتیک ۴۳۳۱ |
| Vue | Vue 3 | [`vue/`](./vue) | CSR | استاتیک ۴۳۳۱ |
| Angular | Angular 21 (standalone + signals + zoneless) | [`angular/`](./angular) | CSR | استاتیک ۴۳۳۱ |
| Lit | Lit 3 | [`lit/`](./lit) | CSR (Web Component) | استاتیک ۴۳۳۱ |
| Svelte | Svelte 5 (runes) | [`svelte/`](./svelte) | CSR | استاتیک ۴۳۳۱ |
| Solid | Solid 1.9 | [`solid/`](./solid) | CSR | استاتیک ۴۳۳۱ |
| React SSR | React 19 `renderToString` + `hydrateRoot` | [`ssr/`](./ssr) | SSR + hydration | Node جدا (۴۳۴۱) |
| Next.js | Next.js 16 App Router (Server + Client Component) | [`next/`](./next) | SSR + hydration | Next جدا (۴۳۴۲) |
| Nuxt | Nuxt 4 + Nitro API route | [`nuxt/`](./nuxt) | SSR + hydration | Nitro جدا (۴۳۴۳) |
| Web Components | سه اپ کامل با کامپوننت‌های بومی Zenith | [`../angular/demos/`](../angular/demos) | CSR (بدون فریم‌ورک) | `serve-demos` (۴۳۲۰) |

سه دموی **Web Components** در `zenith-ui-kit/angular/demos` قرار دارند و با کامپوننت‌های خود UI Kit (`zen-data-table`, `zen-stat-card`, `zen-dialog`, `zen-smart-select`, `zen-timeline`, `zen-qr-code` و …) و `@zenith/ui-elements/core/zen-signals` ساخته شده‌اند: `clinic-desk` (پذیرش کلینیک)، `inventory-board` (انبار و موجودی) و `tickets-desk` (همان میز پشتیبانی). جزئیات در [`angular/demos/README.md`](../angular/demos/README.md).

## پیش‌نیازها

- بیلد بودن بسته‌های `zenith-core` (`cd zenith-core && npm run build`) چون باندل دموها به `zenith-core/packages/*/dist` وابسته است.
- نصب وابستگی‌های `zenith-ui-kit` (`cd zenith-ui-kit && npm ci`). React، Vue، Angular، Lit، Svelte، Solid، Next.js و Nuxt در `devDependencies` ریشهٔ `zenith-ui-kit` هستند.
- برای تست e2e: Playwright و Chrome؛ مسیر مرورگر با `PLAYWRIGHT_BROWSER_PATH` قابل تنظیم است (پیش‌فرض در اسکریپت‌ها `/usr/bin/google-chrome`).

## ساخت و اجرا

همهٔ دموهای CSR و React SSR و باندل mock مشترک:

```bash
cd zenith-ui-kit
npm run frameworks:build        # esbuild برای react/vue/lit/svelte/solid + ssr + shared/mock-api.bundle.mjs
```

دموهای Angular، Next.js و Nuxt بیلد جدا دارند:

```bash
cd zenith-ui-kit/framework-demos/angular
node ../../node_modules/@angular/cli/bin/ng.js build

cd ../next
node ../../node_modules/next/dist/bin/next build     # ابتدا mock مشترک را prebundle می‌کند

cd ../nuxt
node ../../node_modules/nuxt/bin/nuxt.mjs build      # ابتدا mock مشترک را prebundle می‌کند
```

اجرای دموهای CSR روی سرور استاتیک مشترک:

```bash
cd zenith-ui-kit
npm run frameworks:serve        # http://localhost:4330/ — فهرست دموها و لینک هر فریم‌ورک
# یا یک دمو:
node framework-demos/scripts/serve.mjs --only svelte --port 4330
```

دموهای SSR سرور اختصاصی دارند (پورت پیش‌فرض ۴۳۴۰، با `PORT` قابل تغییر):

```bash
cd zenith-ui-kit/framework-demos/ssr  && npm run serve    # node dist/server.mjs
cd zenith-ui-kit/framework-demos/next && npm run serve    # next start -p 4340
cd zenith-ui-kit/framework-demos/nuxt && npm run serve    # node .output/server/index.mjs
```

دموهای Web Components:

```bash
cd zenith-ui-kit/angular
npm run demos:build             # خروجی demos/<name>/dist/
npm run demos:serve             # http://localhost:4320/
```

## تست

تست مشترک همهٔ ۹ دموی فریم‌ورکی (بدون آرگومان) یا فقط دموهای انتخاب‌شده:

```bash
cd zenith-ui-kit/framework-demos
PLAYWRIGHT_BROWSER_PATH=/usr/bin/google-chrome node e2e/smoke.mjs                  # همه
PLAYWRIGHT_BROWSER_PATH=/usr/bin/google-chrome node e2e/smoke.mjs react vue        # چند دمو
PLAYWRIGHT_BROWSER_PATH=/usr/bin/google-chrome node e2e/smoke.mjs nuxt --port 4331 # با پورت پایهٔ دلخواه
```

`smoke.mjs` یک مرورگر headless اجرا می‌کند، سرور استاتیک را برای CSR و سرورهای Node را برای `ssr`/`next`/`nuxt` (روی پورت‌های پایه+۱۰ تا پایه+۱۲) خودش بالا می‌آورد و در پایان همه را می‌بندد. اگر دمویی ساخته نشده باشد، آن را skip می‌کند.

تست دموهای Web Components (سرور `demos:serve` باید روی ۴۳۲۰ در حال اجرا باشد):

```bash
cd zenith-ui-kit/angular
node scripts/serve-demos.mjs --port 4320 &
PLAYWRIGHT_BROWSER_PATH=/usr/bin/google-chrome node scripts/verify-demos.mjs      # ۷۴ بررسی
```

## ساختار مشترک

- `shared/mock-api.js` — هندلرهای REST مشترک `@zenith/mock` برای میز پشتیبانی؛ در مرورگر با `server.listen()` و در سرورهای SSR با `server.dispatch(new Request(...))` اجرا می‌شود.
- `shared/format.js` — helperهای مشترک قالب‌بندی فارسی/جلالی، صفحه‌بندی و `api()`.
- `shared/styles.css` — استایل تیرهٔ RTL مشترک همهٔ دموها.
- `shared/mock-api.bundle.mjs` — باندل ESM خودکفای mock برای Next.js/Nuxt (تولیدی و gitignored؛ با `node scripts/build.mjs shared` ساخته می‌شود).
- `scripts/build.mjs` — بیلد esbuild دموهای react/vue/lit/svelte/solid + SSR + باندل mock مشترک.
- `scripts/serve.mjs` — سرور استاتیک دموهای CSR (پیش‌فرض ۴۳۳۰).
- `e2e/smoke.mjs` — تست e2e مشترک ۱۰ مرحله‌ای برای همهٔ دموهای فریم‌ورکی.

## نکتهٔ پیاده‌سازی SSR

در هر سه دموی SSR، دادهٔ اولیه در Node از همان هندلرهای `@zenith/mock` گرفته می‌شود و در HTML اولیه/پیلود صفحه قرار می‌گیرد؛ mock مرورگری فقط پس از hydration فعال می‌شود تا تعامل‌ها بدون درخواست شبکه انجام شوند. در Next.js و Nuxt، `backend.server.listen()` فقط داخل `typeof window !== 'undefined'` اجرا می‌شود و باندل مشترک mock از طریق `shared/mock-api.bundle.mjs` ایمپورت می‌شود.
