# Zenith UI Kit — Vue

آداپتر **Vue 3** و composableهای Zenith روی هستهٔ مشترک [`@zenith/ui-elements`](../shared/README.md).

- `@zenith/ui-vue`: `0.1.0` — **آزمایشی و خصوصی (`private: true`)، بدون انتشار تا تصمیم جداگانه (D-05/D-07)**
- `peerDependencies`: `@zenith/ui-elements@0.1.0`، پکیج‌های `zenith-core@^2.0.0-rc.1` و `vue@^3.0.0`

```ts
import { ZenVueAdapter } from '@zenith/ui-vue';

ZenVueAdapter.install(app); // ثبت zen-* به عنوان custom element + `$zenith` روی globalProperties

// در setup:
const count = useZenSignal(countSignal); // Ref<number> واکنش‌گرا
```

- `src/adapter.ts` — کلاس `ZenVueAdapter` (`install`، `isZenTag`، `bindZenModel`) و رابط `VueAppLike`
- `src/use-zen-signal.ts` — composable `useZenSignal`

پیش‌نیاز build: ساخت `zenith-core` (`npm run build` در `../../zenith-core`). aliasهای TypeScript در `tsconfig.json` به `../shared/src` و `../../zenith-core/packages/*/dist` اشاره می‌کنند.
