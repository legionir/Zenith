# میز پشتیبانی — دموی Lit

اپلیکیشن کامل و کاربردی «میز پشتیبانی و مدیریت تیکت‌ها» به‌صورت یک **Web Component واقعی با Lit 3** (`<lit-tickets>` با light DOM) که داده‌هایش را از REST API شبیه‌سازی‌شدهٔ درون‌مرورگری با `@zenith/mock` می‌گیرد. همین اپ ثابت می‌کند Zenith UI Kit و mock API آن در هر پروژه‌ای که از Custom Elements پشتیبانی می‌کند (بدون نیاز به فریم‌ورک) قابل استفاده است.

## قابلیت‌ها

- داشبورد آماری از `/api/stats`
- فیلتر سمت سرور بر اساس وضعیت و اولویت + جست‌وجو و صفحه‌بندی سمت کلاینت
- فرم ثبت تیکت با اعتبارسنجی کامل
- دیالوگ جزئیات تیکت: تایم‌لاین مکاتبات، تغییر وضعیت/اولویت/کارشناس، ارسال پاسخ
- قوانین کاری سمت mock: «در حال بررسی» نیازمند کارشناس است، تیکت بسته‌شده فقط‌خواندنی است و فقط تیکت بسته‌شده قابل حذف است
- دیالوگ تأیید حذف و اعلان‌های toast

## اجرا

```bash
cd zenith-ui-kit/framework-demos/lit
npm run build          # خروجی: dist/app.js + dist/app.css
npm run serve          # http://localhost:4330/lit/
```

## تست

```bash
cd zenith-ui-kit/framework-demos
PLAYWRIGHT_BROWSER_PATH=/usr/bin/google-chrome node e2e/smoke.mjs lit
```
