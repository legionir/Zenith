# میز پشتیبانی — دموی Vue

اپلیکیشن کامل و کاربردی «میز پشتیبانی و مدیریت تیکت‌ها» با **Vue 3** (build کامل `vue.esm-bundler.js` و کامپوننت تک‌فایلی `setup()` با template) که داده‌هایش را از REST API شبیه‌سازی‌شدهٔ درون‌مرورگری با `@zenith/mock` می‌گیرد.

## قابلیت‌ها

- داشبورد آماری (باز، در حال بررسی، حل‌شده، بدون کارشناس)
- فیلتر سمت سرور بر اساس وضعیت و اولویت + جست‌وجو و صفحه‌بندی سمت کلاینت
- فرم ثبت تیکت با اعتبارسنجی (موضوع، مشتری، تلفن، دسته، اولویت، شرح)
- دیالوگ جزئیات تیکت: تایم‌لاین مکاتبات، تغییر وضعیت/اولویت/کارشناس، ارسال پاسخ
- قوانین کاری سمت mock: «در حال بررسی» نیازمند کارشناس است، تیکت بسته‌شده فقط‌خواندنی است و فقط تیکت بسته‌شده قابل حذف است
- دیالوگ تأیید حذف و اعلان‌های toast

## اجرا

```bash
cd zenith-ui-kit/framework-demos/vue
npm run build          # خروجی: dist/app.js + dist/app.css
npm run serve          # http://localhost:4330/vue/
```

## تست

```bash
cd zenith-ui-kit/framework-demos
PLAYWRIGHT_BROWSER_PATH=/usr/bin/google-chrome node e2e/smoke.mjs vue
```

## نکتهٔ Vue

`scripts/build.mjs` بستهٔ `vue` را به `vue/dist/vue.esm-bundler.js` نگاشت می‌کند تا کامپایلر template درون باندل موجود باشد و نیاز به مرحلهٔ SFC جدا نباشد. ماژول `@zenith/ui-vue` نیز در `zenith-ui-kit/vue` برای پروژه‌های SFC/Vite آماده است.
