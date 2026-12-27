# میز پشتیبانی — دموی React

اپلیکیشن کامل و کاربردی «میز پشتیبانی و مدیریت تیکت‌ها» با **React 19** (بدون هیچ کتابخانهٔ UI خارجی) که داده‌هایش را از یک REST API شبیه‌سازی‌شدهٔ درون‌مرورگری با `@zenith/mock` می‌گیرد.

## قابلیت‌ها

- داشبورد آماری (باز، در حال بررسی، حل‌شده، بدون کارشناس)
- فیلتر سمت سرور بر اساس وضعیت و اولویت + جست‌وجو و صفحه‌بندی سمت کلاینت
- فرم ثبت تیکت جدید با اعتبارسنجی کامل (موضوع، مشتری، تلفن، دسته، اولویت، شرح)
- دیالوگ جزئیات تیکت: تایم‌لاین مکاتبات، تغییر وضعیت/اولویت/کارشناس، ارسال پاسخ
- قوانین کاری سمت mock: «در حال بررسی» نیازمند کارشناس است، تیکت بسته‌شده فقط‌خواندنی است و فقط تیکت بسته‌شده قابل حذف است
- دیالوگ تأیید حذف و اعلان‌های toast

## اجرا

```bash
# از ریشهٔ zenith-ui-kit نصب وابستگی‌ها (esbuild، react و …) یک‌بار انجام شود
cd zenith-ui-kit/framework-demos/react
npm run build          # خروجی: dist/app.js + dist/app.css
npm run serve          # http://localhost:4330/react/
```

یا از ریشهٔ `framework-demos`:

```bash
node scripts/build.mjs react
node scripts/serve.mjs --port 4330
```

## تست

```bash
cd zenith-ui-kit/framework-demos
PLAYWRIGHT_BROWSER_PATH=/usr/bin/google-chrome node e2e/smoke.mjs react
```

## فایل‌ها

| فایل | توضیح |
| --- | --- |
| `index.html` | صفحهٔ میزبان RTL |
| `src/main.jsx` | کل اپلیکیشن React |
| `../shared/mock-api.js` | REST API مشترک با `@zenith/mock` (۹ تیکت اولیه، اعتبارسنجی و قوانین کاری) |
| `../shared/format.js` | تبدیل تاریخ جلالی، ارقام فارسی، `api()` و صفحه‌بندی |
| `../shared/styles.css` | استایل مشترک همهٔ دموهای فریم‌ورکی |
