# اسکرین‌شات دموها

اسکرین‌شات صفحهٔ اصلی هر ۱۲ دمو در اندازهٔ `1440x900` با Playwright + Chromium headless (`/usr/bin/google-chrome`) و در حالی که API شبیه‌سازی‌شدهٔ درون‌مرورگری (`@zenith/mock`) داده‌ها را بارگذاری کرده است گرفته شده‌اند. دموهای SSR (`ssr`، `next`، `nuxt`) با سرور Node خودشان و سه دموی Web Components با سرور `angular/scripts/serve-demos.mjs` اجرا شدند.

| دمو | فایل | توضیح |
| --- | --- | --- |
| React 19 | [`react.png`](./react.png) | دموی CSR میز پشتیبانی |
| Vue 3 | [`vue.png`](./vue.png) | دموی CSR میز پشتیبانی |
| Angular 21 | [`angular.png`](./angular.png) | دموی CSR میز پشتیبانی |
| Lit 3 | [`lit.png`](./lit.png) | دموی CSR میز پشتیبانی |
| Svelte 5 | [`svelte.png`](./svelte.png) | دموی CSR میز پشتیبانی |
| Solid 1.9 | [`solid.png`](./solid.png) | دموی CSR میز پشتیبانی |
| React SSR | [`ssr.png`](./ssr.png) | رندر سمت سرور + hydration |
| Next.js 16 | [`next.png`](./next.png) | App Router با Server/Client Component |
| Nuxt 4 | [`nuxt.png`](./nuxt.png) | SSR با API route داخلی Nitro |
| Web Components — clinic-desk | [`clinic-desk.png`](./clinic-desk.png) | سامانهٔ پذیرش و نوبت‌دهی کلینیک |
| Web Components — inventory-board | [`inventory-board.png`](./inventory-board.png) | انبار و کنترل موجودی |
| Web Components — tickets-desk | [`tickets-desk.png`](./tickets-desk.png) | میز پشتیبانی و تیکت‌ها |
