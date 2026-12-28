# ZEN-DEPR-112

> هشدار deprecation • حذف در نسخهٔ **2.0.0** (DEC-026) • لینک آنلاین: https://zenith.dev/errors/ZEN-DEPR-112

## علت

API قدیمی `processComponent children callback (node, context, disposes, isSlotContent)` فراخوانی شده است. این نام در نسخهٔ 2.0.0 حذف می‌شود.

## نمونهٔ کد خطادار

```ts
import { processComponent } from '@zenith/…'; // ❌ منسوخ
```

## رفع

از `processComponent children callback (node, { context, disposes, isSlotContent })` استفاده کنید.

```ts
processComponent children callback (node, { context, disposes, isSlotContent })
```

---

[فهرست کدها](./README.md) • [docsUrl](https://zenith.dev/errors/ZEN-DEPR-112) = `errorDocsUrl('ZEN-DEPR-112')`
