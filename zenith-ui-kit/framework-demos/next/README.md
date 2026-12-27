# میز پشتیبانی — دموی Next.js (SSR)

اپلیکیشن کامل «میز پشتیبانی و مدیریت تیکت‌ها» با **Next.js 16 App Router** و رندر سمت سرور واقعی:

- `app/page.jsx` یک **Server Component** با `dynamic = 'force-dynamic'` است که در هر درخواست دادهٔ اولیه (`/api/meta`، `/api/tickets`، `/api/stats`) را از هندلرهای مشترک `@zenith/mock` (اجراشده در Node با `server.dispatch`) می‌گیرد.
- `app/TicketsApp.jsx` یک **Client Component** است که همان دادهٔ اولیه را برای hydration می‌گیرد و تعامل‌ها (فیلترها، ثبت تیکت، پاسخ، حذف) را با mock درون‌مرورگری انجام می‌دهد. `backend.server.listen()` فقط در مرورگر اجرا می‌شود.
- استایل و helperها از `framework-demos/shared` مشترک با بقیهٔ دموها هستند.

## اجرا

```bash
cd zenith-ui-kit/framework-demos/next
npm run build          # prebundle mock مشترک + next build → .next/
npm run serve          # http://127.0.0.1:4340/
```

## تست

```bash
cd zenith-ui-kit/framework-demos
PLAYWRIGHT_BROWSER_PATH=/usr/bin/google-chrome node e2e/smoke.mjs next
```

`smoke.mjs` سرور production نکست را روی پورت ۴۳۴۱ اجرا می‌کند و همان ۱۰ سناریوی مشترک را روی آن می‌راند.
