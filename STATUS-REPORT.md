# گزارش وضعیت CI مخزن Zenith

- تاریخ گزارش (UTC): `2026-12-28T19:05:03Z`
- کامیت مبنای اجراهای CI: `cebb65c` (`cebb65c486032bb721fbbaf1d249d7a276a04a27`)، شاخهٔ `main`
- مخزن: <https://github.com/legionir/Zenith>
- روش بازتولید جدول (خروجی خام JSON):

```bash
for wf in zenith-core.yml zenith-ui-kit.yml zenith-demo.yml; do
  gh run list --workflow="$wf" --branch main --limit 5 \
    --json databaseId,headSha,status,conclusion,createdAt,url
done
# تأیید هر conclusion با: gh run view <id> --json conclusion,headSha,status
```

## ۵ اجرای آخر هر workflow روی `main`

| Workflow | Run ID / لینک | کامیت | تاریخ UTC | Conclusion |
| --- | --- | --- | --- | --- |
| `zenith-core.yml` | [52360821705](https://github.com/legionir/Zenith/actions/runs/52360821705) | `cebb65c` | 2026-12-28 18:43:09 | ✅ success |
| `zenith-core.yml` | [52352456647](https://github.com/legionir/Zenith/actions/runs/52352456647) | `d93cefe` | 2026-12-28 17:55:36 | ❌ failure |
| `zenith-core.yml` | [52351179516](https://github.com/legionir/Zenith/actions/runs/52351179516) | `59de529` | 2026-12-28 17:48:16 | ❌ failure |
| `zenith-core.yml` | [52350481832](https://github.com/legionir/Zenith/actions/runs/52350481832) | `b93004f` | 2026-12-28 17:44:19 | ❌ failure |
| `zenith-core.yml` | [52282329921](https://github.com/legionir/Zenith/actions/runs/52282329921) | `34540cb` | 2026-12-28 11:09:03 | ❌ failure |
| `zenith-ui-kit.yml` | [52360821782](https://github.com/legionir/Zenith/actions/runs/52360821782) | `cebb65c` | 2026-12-28 18:43:09 | ✅ success |
| `zenith-ui-kit.yml` | [52352456573](https://github.com/legionir/Zenith/actions/runs/52352456573) | `d93cefe` | 2026-12-28 17:55:36 | ✅ success |
| `zenith-ui-kit.yml` | [52350481836](https://github.com/legionir/Zenith/actions/runs/52350481836) | `b93004f` | 2026-12-28 17:44:19 | ✅ success |
| `zenith-ui-kit.yml` | [52281430754](https://github.com/legionir/Zenith/actions/runs/52281430754) | `eaf28ad` | 2026-12-28 11:03:30 | ✅ success |
| `zenith-ui-kit.yml` | [52276390348](https://github.com/legionir/Zenith/actions/runs/52276390348) | `bc6c86f` | 2026-12-28 10:31:13 | ✅ success |
| `zenith-demo.yml` | [52360821857](https://github.com/legionir/Zenith/actions/runs/52360821857) | `cebb65c` | 2026-12-28 18:43:09 | ✅ success |
| `zenith-demo.yml` | [52352456959](https://github.com/legionir/Zenith/actions/runs/52352456959) | `d93cefe` | 2026-12-28 17:55:37 | ✅ success |
| `zenith-demo.yml` | [52350481928](https://github.com/legionir/Zenith/actions/runs/52350481928) | `b93004f` | 2026-12-28 17:44:19 | ✅ success |
| `zenith-demo.yml` | [52281430683](https://github.com/legionir/Zenith/actions/runs/52281430683) | `eaf28ad` | 2026-12-28 11:03:30 | ✅ success |
| `zenith-demo.yml` | [52276390410](https://github.com/legionir/Zenith/actions/runs/52276390410) | `bc6c86f` | 2026-12-28 10:31:13 | ✅ success |

## گیت‌های قرارداد API (Z-25 / DEC-065)

- **وضعیت: بسته‌شده** (DEC-065، `zenith-core/docs/decisions/DEC-065-api-contract-gates-nonblocking.md`).
- وضعیت اولیه (پیش از فاز ۹، روی `58fe0c5`): `api:strict` → exit 1 با `{"failed":153,"entries":161,"publicAny":0,"unclassified":9}` (۶٬۵۰۴ warning + ۱۱ error API Extractor، ۳۱ mismatch، ۹ unclassified)؛ `check:positional-config:published` → exit 1 با `9294 published signatures; 110 positional configuration violations.`
- وضعیت پس از Z-28..Z-45 (اجرای لوکال روی HEAD پس از `b93004f` و تأیید در CI روی `cebb65c`):
  - `npm run api:strict` → exit 0: `{"failed":0,"entries":161,"publicAny":0,"unclassified":0}`.
  - `npm run check:positional-config:published` → exit 0: `9334 published signatures; 0 positional configuration violations.`
  - `npm run check:positional-config` → exit 0: `2376` امضا، `115` ردیف allowlist مستند.
- در Z-46 گام‌های `api:strict` و `check:positional-config:published` در `.github/workflows/zenith-core.yml` بدون `continue-on-error: true` و کامنت `TEMP` و به‌صورت بلوکه‌کننده اجرا می‌شوند؛ هیچ گیت/allowlist/آستانه‌ای تضعیف نشد.

## کامیت‌های فاز ۷ و ۸ (Z-23..Z-26)

| تسک | کامیت | توضیح |
| --- | --- | --- |
| Z-23 | [`bae6a09`](https://github.com/legionir/Zenith/commit/bae6a09) | `test(perf): replace timing assertions with 100k benchmark` |
| Z-24 | [`4b661a2`](https://github.com/legionir/Zenith/commit/4b661a2) | `chore(git): mark API snapshot files as generated` |
| Z-25 | [`891d2cd`](https://github.com/legionir/Zenith/commit/891d2cd) | `docs(api): record non-blocking API contract gate debt` |
| اصلاح lint | [`634b094`](https://github.com/legionir/Zenith/commit/634b094) | `fix(lint): clean up test-only lint errors` |
| اصلاح رگرسیون‌های فاز ۷ | [`a72bee4`](https://github.com/legionir/Zenith/commit/a72bee4) | `fix(core): repair phase 7 doc and test regressions` |
| Z-26 | همین کامیت گزارش | به‌روزرسانی `STATUS-REPORT.md` |

## کامیت‌های فاز ۹ (Z-28..Z-47)

| تسک | کامیت | توضیح |
| --- | --- | --- |
| Z-28 | [`bcadfb0`](https://github.com/legionir/Zenith/commit/bcadfb0) | `docs(api,z-28): add phase 9 API contract remediation checklist` |
| Z-29 | [`9d4d820`](https://github.com/legionir/Zenith/commit/9d4d820) | `fix(api,z-29): support custom TSDoc tags in API reports` |
| Z-30 | [`31076f2`](https://github.com/legionir/Zenith/commit/31076f2) | `fix(api,z-30): document UI, a11y, theme, icons and chart APIs` |
| Z-31 | [`50063fa`](https://github.com/legionir/Zenith/commit/50063fa) | `fix(api,z-31): document SSR and rendering layer APIs` |
| Z-32 | [`d741b3f`](https://github.com/legionir/Zenith/commit/d741b3f) | `fix(api,z-32): document form and schema APIs` |
| Z-33 | [`443c390`](https://github.com/legionir/Zenith/commit/443c390) | `fix(api,z-33): document language tooling and plugin APIs` |
| Z-34 | [`79af9a1`](https://github.com/legionir/Zenith/commit/79af9a1) | `fix(api,z-34): document runtime and scheduler APIs` |
| Z-35 | [`4542d0c`](https://github.com/legionir/Zenith/commit/4542d0c) | `fix(api,z-35): document storage and data delivery APIs` |
| Z-36 | [`dcb5fd9`](https://github.com/legionir/Zenith/commit/dcb5fd9) | `fix(api,z-36): document auth and security APIs` |
| Z-37 | [`faad527`](https://github.com/legionir/Zenith/commit/faad527) | `fix(api,z-37): document i18n, templates and SSG APIs` |
| Z-38 | [`fa4ec1e`](https://github.com/legionir/Zenith/commit/fa4ec1e) | `fix(api,z-38): document devtools, analytics and logger APIs` |
| Z-39 | [`b1edca1`](https://github.com/legionir/Zenith/commit/b1edca1) | `fix(api,z-39): document data-table and state APIs` |
| Z-40 | [`dd3e29f`](https://github.com/legionir/Zenith/commit/dd3e29f) | `fix(api,z-40): document testing, routing and adapter APIs` |
| Z-41 | [`8134897`](https://github.com/legionir/Zenith/commit/8134897) | `fix(api,z-41): document CLI, CRUD and Vite plugin APIs` |
| Z-42 | [`bc6c86f`](https://github.com/legionir/Zenith/commit/bc6c86f) | `fix(api,z-42): align release tags and export references` |
| Z-43 | [`eaf28ad`](https://github.com/legionir/Zenith/commit/eaf28ad) | `fix(api,z-43): underscore internal exports and clear warnings` |
| Z-44 | [`34540cb`](https://github.com/legionir/Zenith/commit/34540cb) | `fix(api,z-44): attribute callables to declaration owner` |
| Z-45 | [`b93004f`](https://github.com/legionir/Zenith/commit/b93004f) | `fix(api,z-45): migrate remaining positional config APIs` |
| Z-46 | [`59de529`](https://github.com/legionir/Zenith/commit/59de529) | `ci(api,z-46): make API contract gates blocking` |
| Z-47 | [`d93cefe`](https://github.com/legionir/Zenith/commit/d93cefe)، [`cebb65c`](https://github.com/legionir/Zenith/commit/cebb65c) | `fix(events,z-47): allowlist run-scoped handler cancel` و `docs(cache,z-47): fix callback examples for options API` |

## وضعیت فعلی و قدم‌های بعدی

- روی کامیت `cebb65c` (آخرین کامیت کد فاز ۹)، آخرین اجرای هر سه workflow موفق است: Core `52360821705`، UI Kit `52360821782` و Demo `52360821857`.
- گیت‌های قرارداد API در CI همان اجرا بلوکه‌کننده و سبز هستند (`failed:0` و `0 positional configuration violations`).
- فاز ۹ کامل و push شده است؛ کامیت مستندات/گزارش بعدی فقط `STATUS-REPORT.md` و `docs/PHASE9-API-REMEDIATION.md` ریشه را تغییر می‌دهد و در path filterهای CI نیست.
- تسک مسدود: موردی وجود ندارد. بدهی گیت‌های API در DEC-065 ثبت و در فاز ۹ بسته شده است.
- این گزارش فقط اجراهای واقعی GitHub Actions را ثبت می‌کند؛ نتیجهٔ تست‌ها و گیت‌های لوکال در این فایل ادعا نشده است.
