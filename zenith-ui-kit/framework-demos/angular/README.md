# میز پشتیبانی — دموی Angular

اپلیکیشن کامل و کاربردی «میز پشتیبانی و مدیریت تیکت‌ها» با **Angular 21** (standalone component، signals، کنترل‌جریان `@if`/`@for` و change detection بدون Zone) که داده‌هایش را از REST API شبیه‌سازی‌شدهٔ درون‌مرورگری با `@zenith/mock` می‌گیرد.

## قابلیت‌ها

- داشبورد آماری از `/api/stats`
- فیلتر سمت سرور بر اساس وضعیت و اولویت + جست‌وجو و صفحه‌بندی سمت کلاینت
- فرم ثبت تیکت با اعتبارسنجی کامل
- دیالوگ جزئیات تیکت: تایم‌لاین مکاتبات، تغییر وضعیت/اولویت/کارشناس، ارسال پاسخ
- قوانین کاری سمت mock: «در حال بررسی» نیازمند کارشناس است، تیکت بسته‌شده فقط‌خواندنی است و فقط تیکت بسته‌شده قابل حذف است
- دیالوگ تأیید حذف و اعلان‌های toast

## اجرا

```bash
cd zenith-ui-kit/framework-demos/angular
npm run build          # Angular CLI → dist/index.html (خروجی: dist/)
npm run serve          # http://localhost:4330/angular/
```

یا از ریشهٔ `framework-demos`:

```bash
node scripts/serve.mjs --port 4330   # /angular/ را از dist/ سرو می‌کند
```

## تست

```bash
cd zenith-ui-kit/framework-demos
PLAYWRIGHT_BROWSER_PATH=/usr/bin/google-chrome node e2e/smoke.mjs angular
```

## فایل‌ها

| فایل | توضیح |
| --- | --- |
| `src/main.ts` | bootstrap با `provideZonelessChangeDetection` |
| `src/app/app.component.ts` | منطق اپ با signals و `api()` |
| `src/app/app.component.html` | قالب کامل RTL |
| `../shared/mock-api.js` | REST API مشترک با `@zenith/mock` |
| `../shared/styles.css` | استایل مشترک دموها (از طریق `angular.json` بارگذاری می‌شود) |
