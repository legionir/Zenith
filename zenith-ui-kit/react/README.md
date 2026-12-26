# Zenith UI Kit — React

کیت **React** روی هستهٔ مشترک و بدون وابستگی به فریم‌ورک [`@zenith/ui-elements`](../shared/README.md).

- `@zenith/ui-react`: `0.1.0`
- `peerDependencies`: `@zenith/ui-elements@0.1.0`، پکیج‌های `zenith-core@^2.0.0-rc.1` و `react@>=18.0.0`
- این کیت داخل مونوریپو به‌صورت **source-consumed** مصرف می‌شود (aliasهای workspace)، ولی برای npm خروجی library واقعی دارد (`dist-lib/` با `tsup`، فقط entry کیت). مستندات همهٔ حالت‌ها از جمله React در پورتال مستندات Angular ارائه می‌شود.

## شروع سریع

```tsx
import {
  ZenithProvider,
  ZenButton,
  ZenDataTable,
  ZenInput,
  useZenSignal,
  useZenTheme,
  useZenNotification,
} from '@zenith/ui-react';
import { zenSignal } from '@zenith/ui-elements/core/zen-signals';

const countSignal = zenSignal(0);

export default function App() {
  const count = useZenSignal(countSignal);
  const { theme, toggleTheme } = useZenTheme();
  const notify = useZenNotification();

  return (
    <ZenithProvider config={{ theme: 'dark', rtl: true, keyboard: true, safeArea: true }}>
      <ZenButton variant="primary" onZenComplete={...} onClick={() => notify.success('انجام شد')}>
        ذخیره ({count})
      </ZenButton>
      <button type="button" onClick={toggleTheme}>تم: {theme}</button>
    </ZenithProvider>
  );
}
```

## قرارداد props و رویدادها

| React prop | رفتار روی custom element |
| :--- | :--- |
| `variant="primary"` | attribute رشته‌ای (`variant`) |
| `disabled` (boolean) | `true` → attribute `disabled="true"`؛ `false` → بدون attribute |
| `pageSize={20}` | attribute کباب (`page-size="20"`) |
| `columns={[...]}` / `data={[...]}` / `renderItem={fn}` | **property** روی المنت (setter اختصاصی کامپوننت) |
| `onZenChange={handler}` | listener نیتیو برای رویداد `zen-change` |
| `onZenDialogOpen={handler}` | listener برای `zen-dialog-open` |
| `onChange={handler}` / `onInput={handler}` | listener برای `change` / `input` (رویدادهای استاندارد فرم‌ها؛ `zen-chip` هم `remove` منتشر می‌کند) |
| `onClick={handler}` | listener نیتیو `click` |

نکتهٔ مهم: چند فلگ «پیش‌فرض روشن» در هسته با رشته مقایسه می‌شوند (`getAttribute(...) !== 'false'`) — مثل `overlay` در `zen-sidebar`، `display-value` در `zen-barcode`، `separator` در `zen-number-input` و `mask` در `zen-pin-input`. برای خاموش‌کردن این‌ها مقدار **رشته‌ای** `"false"` بدهید، نه boolean `false`.

```tsx
<ZenSidebar overlay="false">…</ZenSidebar>
<ZenDataTable columns={columns} data={rows} onZenRowSelect={handler} />
```

## wrapperهای آماده

هر ۱۰۲ تگ `zen-*` که `registerComponents()` در `shared` ثبت می‌کند، در این کیت wrapper React آماده دارد:

```tsx
import { ZenButton, ZenDataTable, ZenOtpInput, ZEN_REACT_COMPONENTS } from '@zenith/ui-react';

const AnyByTag = ZEN_REACT_COMPONENTS['zen-data-table'];
```

`ZenApp`، `ZenButton`، `ZenDataTable`، `ZenChart`، `ZenOtpInput` و … (نگاشت تگ → PascalCase). همهٔ wrapperها `forwardRef` دارند؛ ref به خود المنت custom element اشاره می‌کند (members مثل `show()`/`close()` قابل صدا زدن است).

## ساخت wrapper سفارشی

```tsx
import * as React from 'react';
import { ZenReactAdapter } from '@zenith/ui-react';

const ZenButton = ZenReactAdapter.createWrapper('zen-button', React);
// props/events دقیقاً مثل بالا نگاشت می‌شوند؛ `mapProps` قدیمی برای پل‌های فریم‌ورکی حفظ شده است.
```

## Provider و hookها

| API | نقش |
| :--- | :--- |
| `<ZenithProvider config={...}>` | ثبت المنت‌ها + ripple/safe-area/keyboard/back-handler (+ PWA/dev-panel اختیاری) + `Zen.init(config)` — معادل `provideZenith` در Angular |
| `useZenith()` | خواندن config از context (خارج از Provider خطا می‌دهد) |
| `useZenSignal(source)` | اشتراک در `zenSignal`/`zenComputed` با `useSyncExternalStore` |
| `useZenTheme()` | `theme`/`resolvedTheme`/`isDark`/`rawTheme` + `setTheme`/`toggleTheme` |
| `useZenKeyboard()` | وضعیت زندهٔ کیبورد مجازی از کانال event-bus یعنی `zen:keyboard` |
| `useZenNotification()` | `show/success/error/warning/info/dismiss/clear/configure` روی `ZenNotificationManager` |
| `useZenModal()` | `openSheet/openDialog/configure/getSheet/getDialog` + `openIds` |
| `useZenEvent(event, handler, deps?)` | اشتراک در event-bus سراسری Zenith با آخرین handler |

تنظیمات `ZenithProvider`: `theme`، `rtl`، `locale`، `debug` (از `ZenithConfig`) به‌علاوهٔ `keyboard`، `safeArea`، `backHandler`، `ripple`، `pwaServiceWorkerUrl` و `devPanel`.

## فایل‌ها

- `src/adapter.ts` — `ZenReactAdapter` (`mapProps` سازگار با گذشته، `splitProps`، `eventNameFromProp`، `register`، `createWrapper`) + `ReactRuntimeLike`
- `src/tags.ts` — فهرست ۱۰۲ تگ `zen-*` و تبدیل تگ به نام کامپوننت
- `src/components.tsx` — wrapper typed برای هر ۱۰۲ تگ + `ZEN_REACT_COMPONENTS`/`ZEN_COMPONENTS`
- `src/provider.tsx` — `ZenithProvider`، `ZenithContext`، `useZenith`
- `src/hooks.ts` — `useZenTheme`، `useZenKeyboard`، `useZenNotification`، `useZenModal`، `useZenEvent`
- `src/use-zen-signal.ts` — hook سیگنال
- `src/__tests__/` — تست‌های Vitest (adapter، wrapperها/events/ref، hooks/provider، SSR)

## توسعه و تست

پیش‌نیاز: ساخت `zenith-core` (`npm run build` در `../../zenith-core`) — aliasهای `tsconfig.json` و `vitest.config.ts` به `../shared/src` و `../../zenith-core/packages/*/dist` اشاره می‌کنند.

```bash
cd ../zenith-ui-kit && npm ci          # یک‌بار؛ workspace ریشه
npm run typecheck:react                 # tsc -p react/tsconfig.json
npm run test:react                      # vitest run (jsdom)
```

## مستندات React

پورتال React حذف شده است و تنها منبع مستندات زنیث، پورتال مستندات Angular است. در هر بلوک کد این پورتال، تب‌های Angular، React، Vue و Web Components نمونهٔ معادل همان بخش را نمایش می‌دهند.
