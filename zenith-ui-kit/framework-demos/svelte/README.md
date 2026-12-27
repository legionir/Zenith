# میز پشتیبانی — دموی Svelte

اپلیکیشن کامل و کاربردی «میز پشتیبانی و مدیریت تیکت‌ها» با **Svelte 5** (حالت runes: `$state`، `$derived`، `$effect`) که از esbuild-svelte برای کامپایل تک‌فایلی استفاده می‌کند و داده‌هایش را از REST API شبیه‌سازی‌شدهٔ درون‌مرورگری با `@zenith/mock` می‌گیرد.

## قابلیت‌ها

- داشبورد آماری از `/api/stats`
- فیلتر سمت سرور بر اساس وضعیت و اولویت + جست‌وجو و صفحه‌بندی سمت کلاینت
- فرم ثبت تیکت با اعتبارسنجی کامل
- دیالوگ جزئیات تیکت: تایم‌لاین مکاتبات، تغییر وضعیت/اولویت/کارشناس، ارسال پاسخ
- قوانین کاری سمت mock: «در حال بررسی» نیازمند کارشناس است، تیکت بسته‌شده فقط‌خواندنی است و فقط تیکت بسته‌شده قابل حذف است
- دیالوگ تأیید حذف و اعلان‌های toast

## اجرا

```bash
cd zenith-ui-kit/framework-demos/svelte
npm run build          # خروجی: dist/app.js + dist/app.css
npm run serve          # http://localhost:4330/svelte/
```

## تست

```bash
cd zenith-ui-kit/framework-demos
PLAYWRIGHT_BROWSER_PATH=/usr/bin/google-chrome node e2e/smoke.mjs svelte
```

## فایل‌ها

| فایل | توضیح |
| --- | --- |
| `src/main.js` | راه‌اندازی mock backend و mount کردن اپ |
| `src/App.svelte` | کل اپلیکیشن با Svelte 5 runes |
| `../shared/mock-api.js` | REST API مشترک با `@zenith/mock` |
| `../shared/format.js` | تاریخ جلالی، ارقام فارسی و صفحه‌بندی |
| `../shared/styles.css` | استایل مشترک دموها |
