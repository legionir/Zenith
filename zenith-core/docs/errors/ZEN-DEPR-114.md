# ZEN-DEPR-114

> هشدار deprecation • حذف در نسخهٔ **2.0.0** (DEC-026) • لینک آنلاین: https://zenith.dev/errors/ZEN-DEPR-114

## علت

API قدیمی `processSuspense children callback (node, context, disposes)` فراخوانی شده است. این نام در نسخهٔ 2.0.0 حذف می‌شود.

## نمونهٔ کد خطادار

```ts
import { processSuspense } from '@zenith/…'; // ❌ منسوخ
```

## رفع

از `processSuspense children callback (node, { context, disposes })` استفاده کنید.

```ts
processSuspense children callback (node, { context, disposes })
```

---

[فهرست کدها](./README.md) • [docsUrl](https://zenith.dev/errors/ZEN-DEPR-114) = `errorDocsUrl('ZEN-DEPR-114')`
