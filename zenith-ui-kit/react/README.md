# Zenith UI Kit — React

آداپتر **React** و hookهای Zenith روی هستهٔ مشترک [`@zenith/ui-elements`](../shared/README.md).

- `@zenith/ui-react`: `0.1.0`
- `peerDependencies`: `@zenith/ui-elements@0.1.0`، پکیج‌های `zenith-core@^2.0.0-rc.1` و `react@>=18.0.0`

```tsx
import { ZenReactAdapter } from '@zenith/ui-react';

const ZenButton = ZenReactAdapter.createWrapper('zen-button', React);
<ZenButton variant="primary" onZenClick={handler}>ذخیره</ZenButton>

// در کامپوننت:
const count = useZenSignal(countSignal);
```

- `src/adapter.ts` — کلاس `ZenReactAdapter` (`mapProps`، `createWrapper`) و رابط `ReactRuntimeLike`
- `src/use-zen-signal.ts` — hook `useZenSignal` مبتنی بر `useSyncExternalStore`

پیش‌نیاز build: ساخت `zenith-core` (`npm run build` در `../../zenith-core`). aliasهای TypeScript در `tsconfig.json` به `../shared/src` و `../../zenith-core/packages/*/dist` اشاره می‌کنند.
