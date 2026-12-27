# Zenith Production

ساختار محصولی Zenith در یک monorepo با سه محصول مستقل که مرزهای روشنی دارند:

| محصول | پوشه | نسخه | مسئولیت |
| :--- | :--- | :--- | :--- |
| **Zenith Core** | [`zenith-core/`](zenith-core/README.md) | `2.0.0-rc.1` | پکیج‌های هسته (۶۴ پکیج)، ابزارها، مستندات پایه و ۲۰ دموی پایه |
| **Zenith Demo** | [`zenith-demo/`](zenith-demo/README.md) | `0.1.0` | دموهای کاربردی و کامل: کلینیک، انبار، میز پشتیبانی، داشبورد و فروشگاه |
| **Zenith UI Kit** | [`zenith-ui-kit/`](zenith-ui-kit/README.md) | هسته `0.1.0` + کیت‌ها و ابزارها `0.1.0` | کیت‌های رابط کاربری Angular، React و Vue روی یک هستهٔ مشترک (`@zenith/ui-elements`) به‌همراه ابزارهای مشترک |

## نقشهٔ پوشه‌ها

```text
zenith-core/            # monorepo پکیج‌های هسته + docs + demos پایه
  packages/             # ۶۴ پکیج @zenith/*
  tools/                # vscode-extension، devtools-extension
  docs/                 # مستندات، تصمیم‌ها (DEC-*)
  demos/                # ۲۰ دموی پایه
  scripts/              # build/test/audit scripts
  e2e/                  # تست‌های e2e دموهای پایه
zenith-demo/            # دموهای کاربردی (مصرف‌کنندهٔ zenith-core)
  demos/{clinic,warehouse,helpdesk}/
  dashboard/
  ecommerce-demo/
  scripts/serve.mjs     # سرور محلی 8090 + نگاشت /packages/* به zenith-core
  e2e/                  # تست‌های Playwright دموهای کاربردی
  scripts/test/         # تست‌های واحد منطق دموها
zenith-ui-kit/          # کیت‌های فریم‌ورک روی هستهٔ مشترک
  shared/               # @zenith/ui-elements 0.1.0
  angular/              # @zenith/ui-angular 0.1.0 (پرتال + آداپتر + دموها)
  react/                # @zenith/ui-react 0.1.0
  vue/                  # @zenith/ui-vue 0.1.0
  tools/                # cli، figma-plugin، storybook-preset، optimizer
  docs/                 # plans (ردیابی‌شده) و reports/ui-kit (خارج از git)
scripts/publish-all.mjs # اسکریپت انتشار هماهنگ پکیج‌ها
.github/workflows/      # CI جداگانه برای هر محصول
```

## نسخه‌بندی

نسخهٔ هر محصول مستقل است:

- **zenith-core**: `2.0.0-rc.1` (در `zenith-core/package.json` و پکیج‌های `packages/*`)
- **zenith-demo**: `0.1.0` (private)
- **zenith-ui-kit**: هستهٔ مشترک `@zenith/ui-elements@0.1.0`؛ کیت‌ها (`@zenith/ui-angular`، `@zenith/ui-react`، `@zenith/ui-vue`) و ابزارها (`@zenith/ui-cli`، `@zenith/figma-plugin`، `@zenith/storybook-preset`، `@zenith/ui-optimizer`) هر کدام `0.1.0`. همهٔ کیت‌ها پکیج‌های هسته را با `^2.0.0-rc.1` به‌عنوان `peerDependencies` اعلام می‌کنند.

کیت Angular نسخه را فقط از `angular/package.json` می‌خواند (`src/app/version.ts`) و تست `version.spec.ts` هم‌خوانی را تضمین می‌کند؛ هیچ نسخهٔ دستی در عنوان صفحه یا manifest تکرار نشده است. جزئیات در [ARCHITECTURE.md](ARCHITECTURE.md).

## شروع سریع

ترتیب ساخت مهم است (کیت‌های UI و دموهای کاربردی به خروجی build هسته وابسته‌اند):

```bash
# 1) هسته
cd zenith-core
npm ci
npm run build
npm test

# 2) دموهای کاربردی
cd ../zenith-demo
npm ci
npm test
npm run serve          # http://127.0.0.1:8090/

# 3) کیت رابط کاربری (workspace ریشه + کیت Angular/shared)
cd ../zenith-ui-kit
npm ci
npm start              # ng serve
npm test
npm run build
npm run demos:build && npm run demos:serve
```

## نکات

- `zenith-demo` فقط فایل‌های موردنیاز خود را نگه می‌دارد و پکیج‌های `zenith-core` را از طریق `/packages/*` در سرور محلی مصرف می‌کند.
- `zenith-ui-kit/shared` هیچ وابستگی به Angular/React/Vue ندارد؛ آداپترهای فریم‌ورک داخل خود کیت‌های فریم‌ورک (`angular/`، `react/`، `vue/`) قرار دارند و ابزارهای `CLI/Figma/Storybook/Optimizer` زیر `zenith-ui-kit/tools` مشترک‌اند.
- `zenith-ui-kit` یک npm workspace است: `npm ci` در ریشهٔ `zenith-ui-kit/` انجام می‌شود و تنها قفل آن `zenith-ui-kit/package-lock.json` است (کیت Angular به‌صورت workspace لینک می‌شود).
- پوشهٔ `zenith-ui-kit/docs/plans/` در git ردیابی می‌شود؛ گزارش‌ها و اسکرین‌شات‌های UI Kit در `zenith-ui-kit/docs/reports/ui-kit/` تولید می‌شوند اما با `.gitignore` خارج از git نگه داشته می‌شوند.
- `package-lock.json` منبع اصلی قفل وابستگی‌هاست؛ خروجی‌های build و پوشه‌های `node_modules`/`dist`/`.angular` و فایل‌های قفل غیرnpm وارد مخزن نمی‌شوند.

## مشارکت

قواعد commit، تست، CI و ارسال تغییرات در [CONTRIBUTING.md](CONTRIBUTING.md) آمده است.

ارجاع‌های تاریخی `#NN` در کد و تست‌ها که به issueهای تاریخچهٔ پیش از بازآرایی مربوط‌اند در [docs/ISSUE-REFERENCES.md](docs/ISSUE-REFERENCES.md) توضیح داده شده‌اند.
