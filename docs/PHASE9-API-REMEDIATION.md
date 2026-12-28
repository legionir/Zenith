# فاز ۹ — رفع کامل بدهی گیت‌های قرارداد API (DEC-065)

این سند چک‌لیست ردیف‌دار فاز ۹ است. منبع اعداد، اجرای کامل گیت‌ها روی `58fe0c5` است:

- `npm run api:strict`: `failed:153/161`، `6504` warning + `11` error از API Extractor، `31` mismatch بین tag و releaseLevel، `9` unclassified، `publicAny:0`.
- `npm run check:positional-config:published`: `9294` امضای منتشرشده، `110` تخلف (۵۹ ترکیب یکتای pkg/name/params؛ ۴۲ مورد در allowlist بازبینی‌شدهٔ منبع و ۱۰ مورد واقعاً پوشش‌داده‌نشده پس از اصلاح انتساب pkg).

## توزیع کامل api:strict (پس از حذف تکرار ESM/CJS: 4267 تشخیص یکتا)

| پکیج | warning | error | تشخیص‌ها |
|---|---:|---:|---|
| `@zenith/ui` | 340 | 0 | ae-undocumented:326, tsdoc-escape-right-brace:4, tsdoc-malformed-inline-tag:4, tsdoc-undefined-tag:6 |
| `@zenith/ssr` | 234 | 1 | ae-undocumented:200, tsdoc-undefined-tag:7, tsdoc-at-sign-in-word:1, tsdoc-escape-greater-than:2, tsdoc-malformed-inline-tag:5, tsdoc-escape-right-brace:5, tsdoc-param-tag-missing-hyphen:6, ae-missing-release-tag:1, ae-internal-missing-underscore:8 |
| `@zenith/form` | 189 | 0 | ae-undocumented:166, tsdoc-escape-right-brace:10, tsdoc-malformed-inline-tag:10, tsdoc-undefined-tag:3 |
| `@zenith/language-server` | 174 | 0 | ae-undocumented:155, tsdoc-escape-greater-than:3, tsdoc-undefined-tag:10, tsdoc-escape-right-brace:3, tsdoc-malformed-inline-tag:3 |
| `@zenith/unplugin-zenith` | 158 | 0 | ae-undocumented:42, tsdoc-code-span-missing-delimiter:12, tsdoc-undefined-tag:48, tsdoc-escape-right-brace:22, tsdoc-malformed-inline-tag:22, tsdoc-at-sign-in-word:10, tsdoc-param-tag-missing-hyphen:2 |
| `@zenith/runtime` | 149 | 0 | ae-undocumented:74, tsdoc-undefined-tag:4, tsdoc-escape-right-brace:10, tsdoc-malformed-inline-tag:10, tsdoc-param-tag-missing-hyphen:34, tsdoc-at-sign-in-word:3, tsdoc-escape-greater-than:2, tsdoc-html-tag-missing-greater-than:1, ae-internal-missing-underscore:11 |
| `@zenith/realtime` | 136 | 0 | ae-undocumented:96, tsdoc-undefined-tag:34, tsdoc-escape-greater-than:1, tsdoc-characters-after-block-tag:5 |
| `@zenith/auth` | 127 | 0 | ae-undocumented:119, tsdoc-escape-greater-than:3, tsdoc-at-sign-in-word:1, tsdoc-undefined-tag:2, ae-internal-missing-underscore:2 |
| `@zenith/service-worker` | 112 | 0 | ae-undocumented:59, tsdoc-undefined-tag:8, tsdoc-characters-after-block-tag:2, tsdoc-at-sign-in-word:4, tsdoc-escape-right-brace:18, tsdoc-malformed-inline-tag:18, tsdoc-param-tag-missing-hyphen:3 |
| `@zenith/i18n` | 110 | 0 | tsdoc-characters-after-block-tag:5, ae-undocumented:93, tsdoc-at-sign-without-tag-name:2, tsdoc-escape-right-brace:5, tsdoc-malformed-inline-tag:5 |
| `@zenith/storage` | 105 | 0 | ae-undocumented:88, tsdoc-undefined-tag:15, tsdoc-characters-after-block-tag:2 |
| `@zenith/devtools-core` | 103 | 0 | ae-undocumented:96, tsdoc-escape-right-brace:2, tsdoc-malformed-inline-tag:2, tsdoc-characters-after-block-tag:1, ae-internal-missing-underscore:2 |
| `@zenith/data-table` | 98 | 1 | ae-undocumented:92, tsdoc-escape-right-brace:2, tsdoc-malformed-inline-tag:2, tsdoc-undefined-tag:2, ae-forgotten-export:1 |
| `@zenith/runtime-core` | 92 | 0 | ae-undocumented:90, tsdoc-characters-after-block-tag:2 |
| `@zenith/devtools` | 91 | 0 | ae-undocumented:77, tsdoc-escape-right-brace:6, tsdoc-malformed-inline-tag:6, tsdoc-undefined-tag:2 |
| `@zenith/schema` | 84 | 0 | ae-undocumented:76, tsdoc-escape-right-brace:2, tsdoc-malformed-inline-tag:2, tsdoc-undefined-tag:2, tsdoc-param-tag-missing-hyphen:2 |
| `@zenith/testing` | 82 | 0 | ae-undocumented:59, tsdoc-escape-greater-than:3, tsdoc-malformed-inline-tag:9, tsdoc-escape-right-brace:9, tsdoc-undefined-tag:2 |
| `@zenith/analytics` | 79 | 0 | ae-undocumented:64, tsdoc-undefined-tag:14, tsdoc-characters-after-block-tag:1 |
| `@zenith/auth-oauth` | 79 | 0 | ae-undocumented:74, tsdoc-escape-right-brace:1, tsdoc-malformed-inline-tag:1, tsdoc-undefined-tag:2, tsdoc-characters-after-block-tag:1 |
| `@zenith/errors` | 77 | 0 | ae-undocumented:68, tsdoc-undefined-tag:1, ae-internal-missing-underscore:8 |
| `@zenith/state` | 72 | 5 | tsdoc-at-sign-in-word:2, tsdoc-escape-right-brace:5, tsdoc-malformed-inline-tag:5, ae-undocumented:45, tsdoc-escape-greater-than:1, tsdoc-html-tag-missing-greater-than:1, tsdoc-param-tag-missing-hyphen:4, tsdoc-undefined-tag:2, ae-missing-release-tag:3, ae-internal-missing-underscore:6, tsdoc-characters-after-block-tag:1, ae-forgotten-export:2 |
| `@zenith/mock` | 71 | 0 | ae-undocumented:69, tsdoc-undefined-tag:2 |
| `@zenith/expressions` | 69 | 0 | ae-undocumented:23, tsdoc-param-tag-missing-hyphen:7, tsdoc-escape-greater-than:5, tsdoc-escape-right-brace:13, tsdoc-malformed-inline-tag:13, tsdoc-code-fence-opening-indent:2, ae-internal-missing-underscore:4, tsdoc-malformed-html-name:2 |
| `@zenith/adapter-node` | 66 | 0 | ae-undocumented:58, tsdoc-undefined-tag:6, tsdoc-escape-right-brace:1, tsdoc-malformed-inline-tag:1 |
| `@zenith/shared` | 62 | 0 | ae-undocumented:49, tsdoc-escape-right-brace:3, tsdoc-malformed-inline-tag:3, tsdoc-param-tag-missing-hyphen:5, ae-internal-missing-underscore:2 |
| `@zenith/data` | 60 | 0 | tsdoc-undefined-tag:7, ae-undocumented:39, tsdoc-escape-right-brace:3, tsdoc-malformed-inline-tag:3, tsdoc-param-tag-missing-hyphen:7, tsdoc-escape-greater-than:1 |
| `@zenith/notifications` | 60 | 0 | ae-undocumented:59, ae-internal-missing-underscore:1 |
| `@zenith/a11y` | 59 | 0 | ae-undocumented:50, tsdoc-escape-right-brace:2, tsdoc-malformed-inline-tag:2, tsdoc-undefined-tag:5 |
| `@zenith/events` | 58 | 0 | ae-undocumented:24, tsdoc-undefined-tag:4, tsdoc-escape-right-brace:9, tsdoc-malformed-inline-tag:9, tsdoc-param-tag-missing-hyphen:9, tsdoc-escape-greater-than:2, tsdoc-html-tag-missing-equals:1 |
| `@zenith/http` | 58 | 0 | ae-undocumented:58 |
| `@zenith/head` | 54 | 0 | ae-undocumented:50, tsdoc-escape-right-brace:1, tsdoc-malformed-inline-tag:1, tsdoc-undefined-tag:2 |
| `@zenith/router` | 53 | 0 | ae-undocumented:41, tsdoc-param-tag-missing-hyphen:6, tsdoc-characters-after-block-tag:2, tsdoc-escape-right-brace:1, tsdoc-malformed-inline-tag:1, tsdoc-undefined-tag:2 |
| `@zenith/cache` | 52 | 0 | ae-undocumented:40, tsdoc-undefined-tag:9, tsdoc-escape-right-brace:1, tsdoc-malformed-inline-tag:1, ae-internal-missing-underscore:1 |
| `@zenith/testing-e2e` | 52 | 0 | ae-undocumented:39, tsdoc-undefined-tag:11, tsdoc-escape-right-brace:1, tsdoc-malformed-inline-tag:1 |
| `@zenith/virtual-list` | 51 | 0 | ae-undocumented:46, tsdoc-escape-right-brace:1, tsdoc-malformed-inline-tag:1, tsdoc-undefined-tag:3 |
| `@zenith/transition` | 46 | 0 | ae-undocumented:31, tsdoc-param-tag-missing-hyphen:8, tsdoc-escape-right-brace:2, tsdoc-malformed-inline-tag:2, tsdoc-undefined-tag:3 |
| `@zenith/compiler` | 44 | 0 | tsdoc-param-tag-missing-hyphen:2, ae-undocumented:32, tsdoc-escape-right-brace:4, tsdoc-malformed-inline-tag:4, tsdoc-undefined-tag:2 |
| `@zenith/actions` | 43 | 0 | tsdoc-undefined-tag:6, ae-undocumented:19, tsdoc-param-tag-missing-hyphen:16, tsdoc-escape-right-brace:1, tsdoc-malformed-inline-tag:1 |
| `@zenith/logger` | 43 | 0 | ae-undocumented:39, tsdoc-escape-right-brace:1, tsdoc-malformed-inline-tag:1, tsdoc-undefined-tag:2 |
| `@zenith/jalali` | 41 | 0 | ae-undocumented:29, tsdoc-undefined-tag:5, tsdoc-escape-right-brace:1, tsdoc-malformed-inline-tag:1, tsdoc-param-tag-missing-hyphen:5 |
| `@zenith/permission` | 41 | 0 | tsdoc-param-tag-missing-hyphen:13, ae-undocumented:11, tsdoc-characters-after-block-tag:1, tsdoc-at-sign-in-word:4, tsdoc-escape-right-brace:5, tsdoc-malformed-inline-tag:5, tsdoc-escape-greater-than:2 |
| `@zenith/components` | 37 | 0 | ae-undocumented:14, tsdoc-param-tag-missing-hyphen:12, tsdoc-escape-greater-than:2, tsdoc-malformed-html-name:2, tsdoc-escape-right-brace:2, tsdoc-malformed-inline-tag:2, tsdoc-undefined-tag:3 |
| `@zenith/error-boundary` | 35 | 0 | ae-undocumented:27, tsdoc-param-tag-missing-hyphen:4, tsdoc-escape-right-brace:1, tsdoc-malformed-inline-tag:1, tsdoc-undefined-tag:2 |
| `@zenith/charts` | 34 | 0 | ae-undocumented:30, tsdoc-escape-right-brace:1, tsdoc-malformed-inline-tag:1, tsdoc-undefined-tag:2 |
| `@zenith/scheduler` | 34 | 0 | ae-undocumented:28, tsdoc-characters-after-block-tag:2, tsdoc-param-tag-missing-hyphen:3, ae-internal-missing-underscore:1 |
| `@zenith/feature-flags` | 32 | 0 | ae-undocumented:28, tsdoc-escape-right-brace:1, tsdoc-malformed-inline-tag:1, tsdoc-undefined-tag:2 |
| `@zenith/theme` | 32 | 0 | ae-undocumented:28, tsdoc-escape-right-brace:1, tsdoc-malformed-inline-tag:1, tsdoc-undefined-tag:2 |
| `zenith` | 31 | 0 | ae-undocumented:31 |
| `@zenith/store` | 30 | 0 | ae-undocumented:26, tsdoc-escape-right-brace:1, tsdoc-malformed-inline-tag:1, tsdoc-undefined-tag:2 |
| `@zenith/adapter-edge` | 29 | 0 | ae-undocumented:24, tsdoc-escape-right-brace:1, tsdoc-malformed-inline-tag:1, tsdoc-undefined-tag:3 |
| `@zenith/suspense` | 28 | 0 | ae-undocumented:21, tsdoc-escape-right-brace:2, tsdoc-malformed-inline-tag:2, tsdoc-undefined-tag:3 |
| `@zenith/create-zenith` | 27 | 0 | ae-undocumented:27 |
| `@zenith/templates` | 26 | 0 | tsdoc-undefined-tag:4, ae-undocumented:20, tsdoc-param-tag-missing-hyphen:2 |
| `@zenith/resource` | 21 | 0 | ae-undocumented:12, tsdoc-param-tag-missing-hyphen:5, tsdoc-characters-after-block-tag:1, tsdoc-escape-greater-than:1, tsdoc-escape-right-brace:1, tsdoc-malformed-inline-tag:1 |
| `@zenith/security` | 21 | 0 | ae-undocumented:15, tsdoc-escape-right-brace:2, tsdoc-malformed-inline-tag:2, tsdoc-undefined-tag:2 |
| `@zenith/icons` | 16 | 0 | ae-undocumented:15, tsdoc-characters-after-block-tag:1 |
| `@zenith/eslint-plugin` | 13 | 0 | ae-undocumented:8, tsdoc-param-tag-missing-hyphen:1, tsdoc-param-tag-with-invalid-optional-name:1, tsdoc-param-tag-with-invalid-type:1, tsdoc-escape-right-brace:1, tsdoc-malformed-inline-tag:1 |
| `@zenith/codemod` | 12 | 0 | tsdoc-escape-right-brace:1, tsdoc-malformed-inline-tag:1, tsdoc-undefined-tag:2, ae-undocumented:8 |
| `@zenith/stateful` | 12 | 0 | tsdoc-param-tag-missing-hyphen:12 |
| `@zenith/dependency-graph` | 6 | 0 | ae-undocumented:1, tsdoc-param-tag-missing-hyphen:5 |
| `@zenith/crud` | 5 | 0 | ae-undocumented:2, tsdoc-param-tag-missing-hyphen:3 |
| `@zenith/ssg` | 5 | 0 | ae-undocumented:2, tsdoc-undefined-tag:3 |

## چک‌لیست Z-28 به بعد

### زیرساخت

- [x] **Z-28** — استخراج کامل خروجی هر دو گیت، دسته‌بندی بر اساس پکیج/نوع خطا و ثبت این چک‌لیست.
- [x] **Z-29** — افزودن `tsdoc.json` برای برچسب‌های سفارشی (`@default`, `@since`, `@unit`, `@property`) و پاک‌سازی سراسری TSDoc: escape `{}`/`<>`/`@`، `@param` با hyphen، ادغام JSDocهای تکراری، رفع HTML/backtick/code-fence.

### مستندسازی پکیج‌ها (ae-undocumented و TSDoc)

- [x] **Z-30** — UI و head/a11y — مجموع 567 تشخیص — `@zenith/ui` (340)، `@zenith/head` (54)، `@zenith/a11y` (59)، `@zenith/icons` (16)، `@zenith/theme` (32)، `@zenith/charts` (34)، `@zenith/feature-flags` (32)
- [x] **Z-31** — SSR و لایهٔ نمایش — مجموع 546 تشخیص — `@zenith/ssr` (234+1err)، `@zenith/components` (37)، `@zenith/transition` (46)، `@zenith/suspense` (28)، `@zenith/error-boundary` (35)، `@zenith/notifications` (60)، `@zenith/virtual-list` (51)، `@zenith/head` (54)
- [x] **Z-32** — فرم و اسکیما — مجموع 273 تشخیص — `@zenith/form` (189)، `@zenith/schema` (84)
- [x] **Z-33** — ابزار زبان و پلاگین‌ها — مجموع 357 تشخیص — `@zenith/language-server` (174)، `@zenith/unplugin-zenith` (158)، `@zenith/eslint-plugin` (13)، `@zenith/codemod` (12)
- [x] **Z-34** — Runtime و زمان‌بند — مجموع 281 تشخیص — `@zenith/runtime` (149)، `@zenith/runtime-core` (92)، `@zenith/scheduler` (34)، `@zenith/dependency-graph` (6)
- [x] **Z-35** — داده، شبکه، ذخیره‌سازی و کش — مجموع 479 تشخیص — `@zenith/storage` (105)، `@zenith/http` (58)، `@zenith/service-worker` (112)، `@zenith/cache` (52)، `@zenith/data` (60)، `@zenith/mock` (71)، `@zenith/resource` (21)
- [x] **Z-36** — احراز هویت و امنیت — مجموع 345 تشخیص — `@zenith/auth` (127)، `@zenith/auth-oauth` (79)، `@zenith/permission` (41)، `@zenith/security` (21)، `@zenith/errors` (77)
- [x] **Z-37** — بین‌المللی‌سازی و قالب‌ها — مجموع 209 تشخیص — `@zenith/i18n` (110)، `@zenith/jalali` (41)، `@zenith/templates` (26)، `@zenith/ssg` (5)، `@zenith/create-zenith` (27)
- [x] **Z-38** — DevTools، تحلیل و لاگ — مجموع 316 تشخیص — `@zenith/devtools` (91)، `@zenith/devtools-core` (103)، `@zenith/analytics` (79)، `@zenith/logger` (43)
- [x] **Z-39** — جدول داده و Reactive — مجموع 450 تشخیص — `@zenith/data-table` (98+1err)، `@zenith/state` (72+5err)، `@zenith/stateful` (12)، `@zenith/store` (30)، `@zenith/shared` (62)، `@zenith/events` (58)، `@zenith/actions` (43)، `@zenith/expressions` (69)
- [x] **Z-40** — تست، Realtime و روتینگ — مجموع 493 تشخیص — `@zenith/testing` (82)، `@zenith/testing-e2e` (52)، `@zenith/realtime` (136)، `@zenith/router` (53)، `@zenith/compiler` (44)، `@zenith/adapter-node` (66)، `@zenith/adapter-edge` (29)، `zenith` (31)
- [x] **Z-41** — سایر پکیج‌ها — مجموع 5 تشخیص — `@zenith/crud` (5)

### خطاهای سخت، تگ‌ها و surface

- [x] **Z-42** — رفع خطاهای API Extractor: `ae-forgotten-export` (`SortDirection` در data-table، `InspectedSignal` در state)، `ae-missing-release-tag` (`renderServerComponent` در ssr، `InspectedSignal` و `SignalInfo`/`StateChange` در state)، هم‌راستاسازی ۳۱ mismatch تگ/releaseLevel و ۹ unclassified؛ APIهای داخلی `@internal` و حذف از entry عمومی.
- [x] **Z-43** — رفع `ae-internal-missing-underscore` (۶۰ مورد ESM/CJS؛ auth، cache، devtools-core، errors، runtime، state، expressions، shared، notifications، suspense، scheduler و…) با تغییر نام/جداکردن API داخلی و به‌روزرسانی مصرف‌کنندگان.

### positional-config منتشرشده

- [x] **Z-44** — اصلاح انتساب `pkg` در `published-callables.mjs` به پکیج واقعیِ دارندهٔ declaration (به‌جای پکیج entry بازصدورکننده) تا ۴۲ مورد از allowlist بازبینی‌شدهٔ منبع به‌درستی اعمال شود؛ بدون افزودن/threshold کم‌کردن.
- [x] **Z-45** — مهاجرت ۷ اعلان باقی‌ماندهٔ positional-config به options-object با overload قدیمی `@deprecated` + هشدار runtime یک‌باره (`ZEN-DEPR-109..115`) + تست‌های سازگاری + ثبت در CHANGELOG و API-CONVENTIONS (adapter-edge، adapter-node، Cache.onEvict، processComponent/processFetch/processSuspense children، SyncBus.subscribe).

### بستن بدهی و CI

- [x] **Z-46** — حذف `continue-on-error: true` و کامنت‌های `TEMP` گام‌های `api:strict` و `check:positional-config:published` از `.github/workflows/zenith-core.yml`، به‌روزرسانی DEC-065 به «بسته‌شده» و STATUS-REPORT.
- [x] **Z-47** — بازتولید API reports/snapshotها، اجرای کامل G7 + هر دو گیت سخت (هر دو exit 0، failed 0، violations 0)، push نهایی و سبزکردن Core/UI Kit/Demo CI روی HEAD نهایی (`cebb65c`).

