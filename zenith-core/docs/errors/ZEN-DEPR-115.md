# ZEN-DEPR-115

> هشدار deprecation • حذف در نسخهٔ **2.0.0** (DEC-026) • لینک آنلاین: https://zenith.dev/errors/ZEN-DEPR-115

## علت

API قدیمی `SyncBus.subscribe(onMessage(key, removed, localWrite))` فراخوانی شده است. این نام در نسخهٔ 2.0.0 حذف می‌شود.

## نمونهٔ کد خطادار

```ts
import { SyncBus } from '@zenith/…'; // ❌ منسوخ
```

## رفع

از `SyncBus.subscribe(onMessage(key, { removed, localWrite }))` استفاده کنید.

```ts
SyncBus.subscribe(onMessage(key, { removed, localWrite }))
```

---

[فهرست کدها](./README.md) • [docsUrl](https://zenith.dev/errors/ZEN-DEPR-115) = `errorDocsUrl('ZEN-DEPR-115')`
