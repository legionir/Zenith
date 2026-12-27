# Zenith UI Kit

کیت رابط کاربری Zenith — یک هستهٔ مشترک و بدون وابستگی به فریم‌ورک (`@zenith/ui-elements`) با آداپترهایی برای **Angular** (به‌همراه پرتال مستندات و دموهای انگور)، **React** و **Vue**.

> بخشی از خانوادهٔ محصولات Zenith: [Zenith Core](../zenith-core/README.md) (پکیج‌های هسته) · [Zenith Demo](../zenith-demo/README.md) (دموهای کاربردی) · **Zenith UI Kit** (این پوشه).

## ساختار

```text
zenith-ui-kit/
  package.json            ریشهٔ workspace (نصب وابستگی‌ها و اسکریپت‌های یکپارچه)
  package-lock.json       قفل واحد وابستگی‌های workspace
  shared/                 @zenith/ui-elements 0.1.0  ← هستهٔ مشترک (Web Components، core، i18n، توکن‌ها)
  angular/                @zenith/ui-angular 0.1.0   ← پرتال مستندات + آداپتر Angular
    src/angular/          ZenAngularAdapter، ZenTDirective، provideZenith، سرویس‌ها
    demos/                دموهای مستقل Angular (clinic-desk، inventory-board، tickets-desk)
  react/                  @zenith/ui-react 0.1.0     ← ZenReactAdapter + wrapperهای React (۱۰۲ تگ) + ZenithProvider/hookها
  vue/                    @zenith/ui-vue 0.1.0       ← ZenVueAdapter + useZenSignal
  tools/
    cli/                  @zenith/ui-cli            ← ZenCLI
    figma-plugin/         @zenith/figma-plugin      ← ZenFigmaPlugin
    storybook-preset/     @zenith/storybook-preset  ← ZenStorybookPlugin
    optimizer/            @zenith/ui-optimizer      ← ZenTreeShaker، ZenCodeSplitter، ...
  docs/
    plans/implementation-plan.md
    reports/ui-kit/       خروجی اسکریپت‌های audit/smoke/screenshot (خارج از git)
```

## نسخه‌بندی مستقل

| بسته | نسخه |
| :--- | :--- |
| `@zenith/ui-elements` | `0.1.0` |
| `@zenith/ui-angular` | `0.1.0` |
| `@zenith/ui-react` | `0.1.0` |
| `@zenith/ui-vue` | `0.1.0` |
| ابزارها (`@zenith/ui-cli`، `@zenith/figma-plugin`، `@zenith/storybook-preset`، `@zenith/ui-optimizer`) | `0.1.0` |
| پکیج‌های `zenith-core` (peer) | `^2.0.0-rc.1` |

## وضعیت انتشار

هیچ بستهٔ این پوشه هنوز روی npm منتشر نشده است. وضعیت فعلی (D-05):

| بسته | مسیر | وضعیت انتشار |
| :--- | :--- | :--- |
| `@zenith/ui-elements` | `shared/` | قابل انتشار عمومی (`publishConfig.access: public`) — **هنوز منتشر نشده** |
| `@zenith/ui-react` | `react/` | قابل انتشار عمومی (`publishConfig.access: public`) — **هنوز منتشر نشده** |
| `@zenith/ui-angular` | `angular/` | خصوصی (`private: true`) — پرتال مستندات/دموهای انگور؛ منتشر نمی‌شود |
| `@zenith/ui-vue` | `vue/` | خصوصی و آزمایشی (`private: true`) — بدون انتشار تا تصمیم جداگانه (D-05) |
| `@zenith/ui-cli` | `tools/cli/` | خصوصی و آزمایشی (`private: true`) — منتشر نمی‌شود (D-04) |
| `@zenith/figma-plugin` | `tools/figma-plugin/` | خصوصی و آزمایشی (`private: true`) — منتشر نمی‌شود (D-04) |
| `@zenith/storybook-preset` | `tools/storybook-preset/` | خصوصی و آزمایشی (`private: true`) — منتشر نمی‌شود (D-04) |
| `@zenith/ui-optimizer` | `tools/optimizer/` | خصوصی و آزمایشی (`private: true`) — منتشر نمی‌شود (D-04) |

اسکریپت انتشار ریشه (`scripts/publish-all.mjs`) دو بستهٔ عمومی کیت را با `--no-provenance` منتشر می‌کند؛ به همین دلیل `publishConfig` آن‌ها نیز `provenance` ندارد (D-06). فعال‌کردن provenance یک کار آینده است و باید فقط از CI با مجوز `id-token: write` انجام شود، نه از اجرای محلی.

هر کیت `@zenith/ui-elements@0.1.0` و پکیج‌های هسته را به‌صورت `peerDependencies` (اختیاری) اعلام می‌کند. نسخهٔ `@zenith/ui-angular` تنها از `angular/package.json` خوانده می‌شود و تست `angular/src/app/version.spec.ts` هم‌خوانی آن را تضمین می‌کند؛ عنوان صفحه و manifest هیچ نسخهٔ دستی ندارند.

## کلاس‌های کیت

| کلاس | محل | نقش |
| :--- | :--- | :--- |
| `ZenAngularAdapter` | `angular/src/angular/adapter.ts` | ثبت کامپوننت‌ها و `CUSTOM_ELEMENTS_SCHEMA` |
| `ZenReactAdapter` | `react/src/adapter.ts` | نگاشت props/events/properties، ثبت المنت‌ها و ساخت wrapper برای React (+ `ZenithProvider` و hookها در `react/src/provider.tsx`/`hooks.ts`) |
| `ZenVueAdapter` | `vue/src/adapter.ts` | `install`، تشخیص تگ `zen-*` و `v-model` bridge |
| `ZenCLI` | `tools/cli/src/index.ts` | اسکفولد و کد تولیدی |
| `ZenFigmaPlugin` | `tools/figma-plugin/src/index.ts` | پل توکن‌های Figma |
| `ZenStorybookPlugin` | `tools/storybook-preset/src/index.ts` | تولید story CSF3 |

`@zenith/ecosystem` در پکیج Angular همهٔ این کلاس‌ها را یک‌جا re-export می‌کند.

## راه‌اندازی

```bash
# 1) ساخت هسته (aliasهای TypeScript کیت‌ها به dist وابسته‌اند)
cd ../zenith-core && npm ci && npm run build

# 2) نصب وابستگی‌های workspace از ریشهٔ zenith-ui-kit
#    shared/src به بسته‌های jsbarcode/qrcode از node_modules همین ریشه نیاز دارد
cd ../zenith-ui-kit && npm ci

# 3) build، تست و اجرا از ریشه (اسکریپت‌ها به workspace «angular» ارجاع می‌دهند)
npm start            # ng serve
npm run build        # تولید dist/app (SSR: server.mjs)
npm test             # تست‌های واحد
npm run lint
npm run audit        # گزارش در docs/reports/ui-kit/
npm run test:audit
npm run demos:build && npm run demos:serve
npm run typecheck:react  # tsc کیت React
npm run test:react       # تست‌های Vitest کیت React (jsdom)

# یا مستقیم داخل پوشهٔ کیت Angular:
# cd angular && npm start

# ابزارها و کیت Vue از طریق aliasهای tsconfig مصرف می‌شوند؛ کیت React workspace لینک‌شده است
```

> `zenith-ui-kit` یک npm workspace است: تنها یک `package-lock.json` در ریشه وجود دارد و `angular/` و `react/` به‌عنوان workspace لینک می‌شوند. نصب را همیشه در ریشه (`zenith-ui-kit/`) انجام دهید تا `shared/` و کیت‌های دیگر هم به `node_modules` دسترسی داشته باشند.

مستندات تفصیلی هر بخش: [shared](shared/README.md) · [angular](angular/README.md) · [react](react/README.md) · [vue](vue/README.md) · [tools](tools/cli/README.md)
