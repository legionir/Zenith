# میز پشتیبانی — دموی Solid

اپلیکیشن کامل و کاربردی «میز پشتیبانی و مدیریت تیکت‌ها» با **SolidJS 1.9** (سیگنال‌های ریزدانه: `createSignal`، `createMemo`، `createEffect`، `For` و `Show`) که JSX آن با `babel-preset-solid` به DOM واقعی کامپایل می‌شود و داده‌هایش را از REST API شبیه‌سازی‌شدهٔ درون‌مرورگری با `@zenith/mock` می‌گیرد.

## قابلیت‌ها

- داشبورد آماری از `/api/stats`
- فیلتر سمت سرور بر اساس وضعیت و اولویت + جست‌وجو و صفحه‌بندی سمت کلاینت
- فرم ثبت تیکت با اعتبارسنجی کامل
- دیالوگ جزئیات تیکت: تایم‌لاین مکاتبات، تغییر وضعیت/اولویت/کارشناس، ارسال پاسخ
- قوانین کاری سمت mock: «در حال بررسی» نیازمند کارشناس است، تیکت بسته‌شده فقط‌خواندنی است و فقط تیکت بسته‌شده قابل حذف است
- دیالوگ تأیید حذف و اعلان‌های toast

## اجرا

```bash
cd zenith-ui-kit/framework-demos/solid
npm run build          # خروجی: dist/app.js + dist/app.css
npm run serve          # http://localhost:4330/solid/
```

## تست

```bash
cd zenith-ui-kit/framework-demos
PLAYWRIGHT_BROWSER_PATH=/usr/bin/google-chrome node e2e/smoke.mjs solid
```

## فایل‌ها

| فایل | توضیح |
| --- | --- |
| `src/main.jsx` | کل اپلیکیشن با SolidJS (بدون JSX runtime مجازی؛ DOM واقعی) |
| `../shared/mock-api.js` | REST API مشترک با `@zenith/mock` |
| `../shared/format.js` | تاریخ جلالی، ارقام فارسی و صفحه‌بندی |
| `../shared/styles.css` | استایل مشترک دموها |
