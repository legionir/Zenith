# میز پشتیبانی — دموی React SSR

اپلیکیشن کامل «میز پشتیبانی و مدیریت تیکت‌ها» با **رندر سمت سرور (SSR) واقعی**: یک سرور Node با React 19 `renderToString` صفحه را از داده‌های `@zenith/mock` رندر می‌کند و مرورگر با `hydrateRoot` همان مارک‌آپ را زنده می‌کند. API شبیه‌سازی‌شده هم در سرور (برای دادهٔ اولیه) و هم در مرورگر (برای تعامل‌ها) با `@zenith/mock` اجرا می‌شود.

## معماری

1. `src/server.jsx` در هر درخواست، هندلرهای REST مشترک (`shared/mock-api.js`) را در Node با `backend.server.dispatch(...)` اجرا می‌کند و دادهٔ اولیه (`/api/meta`، `/api/tickets`، `/api/stats`) را می‌گیرد.
2. همان کامپوننت `src/App.jsx` با `renderToString` به HTML تبدیل و داخل `template.html` تزریق می‌شود (به‌همراه `window.__INITIAL_DATA__`).
3. مرورگر `dist/client.js` را بارگذاری می‌کند، mock را درون‌صفحه فعال می‌کند و با `hydrateRoot` اپ را hydration می‌کند؛ تعامل‌های بعدی از mock مرورگری استفاده می‌کنند.

## اجرا

```bash
cd zenith-ui-kit/framework-demos/ssr
npm run build          # خروجی: dist/{server.mjs, client.js, app.css, template.html}
npm run serve          # http://127.0.0.1:4340/ (PORT قابل تنظیم است)
```

## تست

```bash
cd zenith-ui-kit/framework-demos
PLAYWRIGHT_BROWSER_PATH=/usr/bin/google-chrome node e2e/smoke.mjs ssr
```
