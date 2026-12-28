# ZEN-DEPR-109

> هشدار deprecation • حذف در نسخهٔ **2.0.0** (DEC-026) • لینک آنلاین: https://zenith.dev/errors/ZEN-DEPR-109

## علت

API قدیمی `Edge fetch handler (request, env, executionContext)` فراخوانی شده است. این نام در نسخهٔ 2.0.0 حذف می‌شود.

## نمونهٔ کد خطادار

```ts
import { Edge } from '@zenith/…'; // ❌ منسوخ
```

## رفع

از `Edge fetch handler (request, { env, executionContext })` استفاده کنید.

```ts
Edge fetch handler (request, { env, executionContext })
```

---

[فهرست کدها](./README.md) • [docsUrl](https://zenith.dev/errors/ZEN-DEPR-109) = `errorDocsUrl('ZEN-DEPR-109')`
