# ZEN-DEPR-110

> هشدار deprecation • حذف در نسخهٔ **2.0.0** (DEC-026) • لینک آنلاین: https://zenith.dev/errors/ZEN-DEPR-110

## علت

API قدیمی `Node handler (req, res, next)` فراخوانی شده است. این نام در نسخهٔ 2.0.0 حذف می‌شود.

## نمونهٔ کد خطادار

```ts
import { Node } from '@zenith/…'; // ❌ منسوخ
```

## رفع

از `Node handler (req, { res, next })` استفاده کنید.

```ts
Node handler (req, { res, next })
```

---

[فهرست کدها](./README.md) • [docsUrl](https://zenith.dev/errors/ZEN-DEPR-110) = `errorDocsUrl('ZEN-DEPR-110')`
