# ZEN-DEPR-113

> هشدار deprecation • حذف در نسخهٔ **2.0.0** (DEC-026) • لینک آنلاین: https://zenith.dev/errors/ZEN-DEPR-113

## علت

API قدیمی `processFetch children callback (node, context, disposes)` فراخوانی شده است. این نام در نسخهٔ 2.0.0 حذف می‌شود.

## نمونهٔ کد خطادار

```ts
import { processFetch } from '@zenith/…'; // ❌ منسوخ
```

## رفع

از `processFetch children callback (node, { context, disposes })` استفاده کنید.

```ts
processFetch children callback (node, { context, disposes })
```

---

[فهرست کدها](./README.md) • [docsUrl](https://zenith.dev/errors/ZEN-DEPR-113) = `errorDocsUrl('ZEN-DEPR-113')`
