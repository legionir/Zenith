# Zenith UI Kit — Angular

پرتال مستندات تعاملی و کیت **Angular 21** روی هستهٔ مشترک [`@zenith/ui-elements`](../shared/README.md).

## نسخه‌ها

- `@zenith/ui-angular`: `0.1.0` (از `package.json` — تنها منبع نسخه؛ تست `src/app/version.spec.ts` آن را تضمین می‌کند)
- `@zenith/ui-elements`: `0.1.0`
- پکیج‌های `zenith-core`: `^2.0.0-rc.1`

## آداپتر Angular

```ts
import { provideZenith, ZenAngularAdapter, ZenTDirective, ZenThemeService } from '@zenith/angular';

// در bootstrap یا app.config
provideZenith({ keyboard: true, safeArea: true });

// ثبت کامپوننت‌های Web Component پیش از استفاده از تگ‌های zen-*
ZenAngularAdapter.register();
```

- `ZenAngularAdapter` (`src/angular/adapter.ts`) — پل ثبت کامپوننت‌ها و خلاصهٔ تنظیمات
- `ZenTDirective` (`src/angular/zen-t.ts`) — دایرکتیو ترجمه `[zen-t]` با اشتراک در `ZenI18n.localeSignal`
- `provideZenith` و سرویس‌های `ZenThemeService` / `ZenKeyboardService` / `ZenModalService` / `ZenNotificationService`

## راه‌اندازی

پیش‌نیاز: ساخت هستهٔ `zenith-core` و نصب وابستگی‌های workspace از ریشهٔ `zenith-ui-kit`.

```bash
cd ../zenith-core && npm ci && npm run build
cd ../zenith-ui-kit && npm ci
cd angular
npm start              # ng serve
npm run build          # خروجی dist/app (SSR: dist/app/server/server.mjs)
npm test               # تست‌های واحد
npm run lint
npm run audit          # خروجی در ../docs/reports/ui-kit/
npm run test:audit
npm run demos:build    # باندل دموهای مستقل زیر demos/
npm run demos:serve    # http://localhost:4320
```

> ساخت `zenith-core` باید قبل از build/lint این پکیج انجام شده باشد، چون aliasهای `tsconfig.json` به `../../zenith-core/packages/*/dist` و `../shared/src` اشاره می‌کنند.
