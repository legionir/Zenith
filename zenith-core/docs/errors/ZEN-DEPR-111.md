# ZEN-DEPR-111

> هشدار deprecation • حذف در نسخهٔ **2.0.0** (DEC-026) • لینک آنلاین: https://zenith.dev/errors/ZEN-DEPR-111

## علت

API قدیمی `onEvict(key, value, reason)` فراخوانی شده است. این نام در نسخهٔ 2.0.0 حذف می‌شود.

## نمونهٔ کد خطادار

```ts
import { onEvict } from '@zenith/…'; // ❌ منسوخ
```

## رفع

از `onEvict(key, { value, reason })` استفاده کنید.

```ts
onEvict(key, { value, reason })
```

---

[فهرست کدها](./README.md) • [docsUrl](https://zenith.dev/errors/ZEN-DEPR-111) = `errorDocsUrl('ZEN-DEPR-111')`
