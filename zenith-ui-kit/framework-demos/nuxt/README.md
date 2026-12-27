# میز پشتیبانی — دموی Nuxt (SSR)

اپلیکیشن کامل «میز پشتیبانی و مدیریت تیکت‌ها» با **Nuxt 4** و رندر سمت سرور:

- `app/app.vue` با `useAsyncData` دادهٔ اولیه را در سرور از مسیر داخلی `/api/initial` می‌گیرد (SSR) و در payload صفحه به مرورگر منتقل می‌کند.
- `server/api/initial.get.ts` یک API route در Nitro است که همان هندلرهای REST مشترک `@zenith/mock` را در Node اجرا می‌کند.
- پس از hydration، تعامل‌ها (فیلترها، ثبت تیکت، پاسخ، حذف) با mock درون‌مرورگری انجام می‌شوند؛ `backend.server.listen()` فقط در مرورگر اجرا می‌شود.
- استایل و helperها از `framework-demos/shared` مشترک با بقیهٔ دموها هستند.

## اجرا

```bash
cd zenith-ui-kit/framework-demos/nuxt
npm run build          # prebundle mock مشترک + nuxt build → .output/
npm run serve          # http://127.0.0.1:4340/ (PORT قابل تنظیم است)
```

## تست

```bash
cd zenith-ui-kit/framework-demos
PLAYWRIGHT_BROWSER_PATH=/usr/bin/google-chrome node e2e/smoke.mjs nuxt
```

`smoke.mjs` سرور Nitro را روی پورت ۴۳۴۲ اجرا می‌کند و همان ۱۰ سناریوی مشترک را روی آن می‌راند.
