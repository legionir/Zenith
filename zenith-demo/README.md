# Zenith Demo

پنج دموی کاربردی و کامل Zenith — جدا از بستهٔ هسته ([Zenith Core](../zenith-core/README.md)) و کیت رابط کاربری ([Zenith UI Kit](../zenith-ui-kit/README.md)).

> **پیش‌نیاز:** ابتدا پکیج‌های هسته را بسازید:

```bash
cd ../zenith-core
npm ci
npm run build
```

سپس از همین پوشه:

```bash
npm run serve          # http://127.0.0.1:8090/
npm test               # تست‌های واحد منطق دموها
npm run test:e2e       # تست‌های Playwright (نیازمند نصب مرورگر)
```

صفحهٔ خانهٔ `index.html` فهرست دموها را نشان می‌دهد و فایل `manifest.json` فهرست ماشینی آن‌هاست.

## دموها

| دمو | مسیر | توضیح |
| :--- | :--- | :--- |
| کلینیک نوبت‌دهی | `demos/clinic/index.html` | تقویم جلالی، جلوگیری از تعارض نوبت‌ها و زمان‌های جایگزین |
| پنل انبار و لجستیک | `demos/warehouse/index.html` | جدول دادهٔ واکنشی، فیلتر، مرتب‌سازی چندستونه و خروجی CSV |
| میز پشتیبانی | `demos/helpdesk/index.html` | تیکت، پاسخ، بستن و گزارش‌ها روی API شبیه‌سازی‌شده |
| داشبورد مدیریتی | `dashboard/index.html` | RBAC، نقش‌های admin/editor/viewer و صفحه‌های مدیریتی |
| فروشگاه | `ecommerce-demo/index.html` | سبد خرید، inventory و پرداخت مهمان |

سرور محلی `scripts/serve.mjs` فایل‌های این پوشه را سرو می‌کند، مسیر `/packages/*` را به `../zenith-core/packages/*` نگاشت می‌کند و یک API شبیه‌سازی‌شدهٔ `/api/products` برای دموی فروشگاه دارد.
