# معماری Zenith Production

## نمای کلی

```text
                    ┌──────────────────────────────┐
                    │        zenith-core           │
                    │ packages/* (64 pkg) 2.0.0-rc.1 │
                    │  tools/* · docs · base demos │
                    └──────────────┬───────────────┘
                                   │ dist/* (aliasهای tsconfig و /packages/*)
              ┌────────────────────┼───────────────────────┐
              │                    │                       │
     ┌────────▼────────┐  ┌────────▼────────────┐  ┌───────▼────────┐
     │   zenith-demo   │  │  zenith-ui-kit      │  │  zenith-ui-kit │
     │ clinic/warehouse│  │  shared             │  │  tools         │
     │ helpdesk/       │  │  @zenith/ui-elements│  │  cli/figma/    │
     │ dashboard/      │  │        0.1.0        │  │  storybook/    │
     │ ecommerce-demo/ │  └────────┬────────────┘  │  optimizer     │
     │ 0.1.0           │           │ peer 0.1.0    └───────┬────────┘
     └─────────────────┘  ┌────────┼──────────────┐       │
                          │        │              │       │
                  ┌───────▼──┐ ┌───▼──────┐ ┌─────▼────┐  │
                  │ angular  │ │  react   │ │   vue    │  │
                  │ adapter  │ │ adapter  │ │ adapter  │  │
                  │ + portal │ │ + hook   │ │ + comp.  │  │
                  └──────────┘ └──────────┘ └──────────┘  │
                          └──────── همه re-export در @zenith/ecosystem ─────┘
```

## اصول

1. **سه محصول مستقل، یک مخزن.**
   - `zenith-core` مالک پکیج‌های هسته (`@zenith/*`)، مستندات، ابزارها و دموهای پایه است.
   - `zenith-demo` فقط دموهای کاربردی را دارد و خود کد پکیج‌های هسته را کپی نمی‌کند؛ در زمان اجرا از `../zenith-core/packages` تغذیه می‌شود.
   - `zenith-ui-kit` مالک `@zenith/ui-elements` (`shared/`) و کیت‌های فریم‌ورک است.

2. **یک هستهٔ مشترک برای همهٔ کیت‌ها.** `shared/src` هیچ ایمپورت فریم‌ورکی (`@angular/*`، React یا Vue) ندارد و فقط به `@zenith-core/*` (dist پکیج‌های هسته) و ماژول‌های داخلی خودش وابسته است. توکن‌های طراحی در `shared/ui-tokens.css` قرار دارند.

3. **آداپترها داخل کیت خودشان‌اند.**
   - `ZenAngularAdapter` + `ZenTDirective` + `provideZenith` + سرویس‌ها در `zenith-ui-kit/angular/src/angular/`
   - `ZenReactAdapter` + `useZenSignal` در `zenith-ui-kit/react/src/`
   - `ZenVueAdapter` + `useZenSignal` در `zenith-ui-kit/vue/src/`
   - `@zenith/ecosystem` در پکیج Angular فقط یک barrel برای دسترسی یک‌جا به آداپترها و ابزارهاست.

4. **ابزارهای مشترک.** `ZenCLI`، `ZenFigmaPlugin`، `ZenStorybookPlugin` و Optimizer (‏`ZenTreeShaker`، `ZenCodeSplitter`، `ZenImageOptimizer`، `ZenFontSubset`، `ZenCriticalCSS`) زیر `zenith-ui-kit/tools/*` هستند و همهٔ کیت‌ها از آن‌ها استفاده می‌کنند.

5. **نسخه‌بندی مستقل.**
   - `zenith-core`: `2.0.0-rc.1` (پکیج‌های داخل `packages/*` هم `2.0.0-rc.1`)
   - `zenith-demo`: `0.1.0`
   - `zenith-ui-kit`: `@zenith/ui-elements@0.1.0`، کیت‌ها و ابزارها `0.1.0`؛ peer روی هسته `^2.0.0-rc.1`
   - نسخهٔ پکیج Angular تنها منبع: `angular/package.json` ← `src/app/version.ts` ← عنوان/فوتر و تست `src/app/version.spec.ts`

6. **مسیرهای TypeScript (aliasها).**
   - `@zenith-core/*` → `zenith-core/packages/*/dist/index` (نیازمند build هسته)
   - `@zenith/ui-elements` و `@zenith/ui-elements/*` → `zenith-ui-kit/shared/src`
   - `@zenith/angular` → `angular/src/angular/index.ts`؛ `@zenith/ecosystem` → `angular/src/ecosystem/index.ts`
   - `@zenith/vue`، `@zenith/react` و `@zenith/cli`/`@zenith/figma-plugin`/`@zenith/storybook-preset`/`@zenith/ui-optimizer` → پوشه‌های متناظر
   - `@zenith/*` (به‌جز مسیرهای دقیق هسته مثل `@zenith/state/internal`) → `zenith-ui-kit/shared/src/*`
   - در دموهای Angular، `demos/shared/zenith-client.ts` و `demos/shared/demo.css` مستقیم به `../../../shared/src` و `../../../shared/ui-tokens.css` اشاره می‌کنند و `scripts/build-demos.mjs` پکیج‌های `@zenith-core/*` را از `../../zenith-core/packages` می‌گیرد.

## جریان build و تست

1. `zenith-core`: `npm ci && npm run build` → تولید `packages/*/dist`.
2. `zenith-demo`: `scripts/serve.mjs` روی پورت `8090` فایل‌های دمو را سرو می‌کند، `/packages/*` را به `../zenith-core/packages/*` نگاشت می‌کند و `/api/products` mock را برای دموی فروشگاه فراهم می‌کند. تست‌های واحد با Vitest (`scripts/test/**`) و e2e با Playwright (`e2e/**`) اجرا می‌شوند.
3. `zenith-ui-kit/angular`:
   - `npm ci`، `npm start` / `npm run build` (خروجی SSR در `dist/app/server/server.mjs`)
   - `npm test` (Vitest/TestBed)، `npm run lint`
   - `npm run audit` و `npm run test:audit` (audit ایستا روی `../shared/src` به‌عنوان منبع کامپوننت‌ها؛ گزارش در `../docs/reports/ui-kit/`)
   - `npm run demos:build` و `npm run demos:serve` برای دموهای مستقل Angular
4. CI هر محصول در `.github/workflows/` جداگانه تعریف شده است (`zenith-core.yml`، `zenith-demo.yml`، `zenith-ui-kit.yml`) و تغییرات هر مسیر فقط workflow خودش را اجرا می‌کند؛ workflow کیت و دمو ابتدا هسته را build می‌کنند.

## مستندات و گزارش‌ها

- برنامهٔ پیاده‌سازی UI Kit: `zenith-ui-kit/docs/plans/implementation-plan.md`
- گزارش‌ها و اسکرین‌شات‌ها: `zenith-ui-kit/docs/reports/ui-kit/` (در `.gitignore`، خارج از git)
- مستندات هسته: `zenith-core/docs/` و `zenith-core/README.md`
