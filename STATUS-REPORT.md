# گزارش وضعیت CI مخزن Zenith

- تاریخ گزارش (UTC): `2026-12-28T08:07:55Z`
- کامیت مبنای اجراهای CI: `a72bee4` (`a72bee4a7aebec93f6527852a76e9823ea08537a`)، شاخهٔ `main`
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
| `zenith-core.yml` | [52252304095](https://github.com/legionir/Zenith/actions/runs/52252304095) | `a72bee4` | 2026-12-28 07:58:14 | ✅ success |
| `zenith-core.yml` | [52158039353](https://github.com/legionir/Zenith/actions/runs/52158039353) | `49bc54f` | 2026-12-27 19:13:50 | ✅ success |
| `zenith-core.yml` | [52153277794](https://github.com/legionir/Zenith/actions/runs/52153277794) | `48e331f` | 2026-12-27 18:34:43 | ✅ success |
| `zenith-core.yml` | [52151970538](https://github.com/legionir/Zenith/actions/runs/52151970538) | `e8e06db` | 2026-12-27 18:24:05 | ✅ success |
| `zenith-core.yml` | [52148554363](https://github.com/legionir/Zenith/actions/runs/52148554363) | `864304a` | 2026-12-27 17:56:43 | ❌ failure |
| `zenith-ui-kit.yml` | [52252304006](https://github.com/legionir/Zenith/actions/runs/52252304006) | `a72bee4` | 2026-12-28 07:58:14 | ✅ success |
| `zenith-ui-kit.yml` | [52161361606](https://github.com/legionir/Zenith/actions/runs/52161361606) | `debfe5c` | 2026-12-27 19:41:31 | ✅ success |
| `zenith-ui-kit.yml` | [52158039320](https://github.com/legionir/Zenith/actions/runs/52158039320) | `49bc54f` | 2026-12-27 19:13:50 | ✅ success |
| `zenith-ui-kit.yml` | [52147500335](https://github.com/legionir/Zenith/actions/runs/52147500335) | `d745a0e` | 2026-12-27 17:47:53 | ✅ success |
| `zenith-ui-kit.yml` | [52134645801](https://github.com/legionir/Zenith/actions/runs/52134645801) | `defb5a0` | 2026-12-27 16:04:00 | ✅ success |
| `zenith-demo.yml` | [52252304008](https://github.com/legionir/Zenith/actions/runs/52252304008) | `a72bee4` | 2026-12-28 07:58:14 | ✅ success |
| `zenith-demo.yml` | [52158039260](https://github.com/legionir/Zenith/actions/runs/52158039260) | `49bc54f` | 2026-12-27 19:13:50 | ✅ success |
| `zenith-demo.yml` | [52147500322](https://github.com/legionir/Zenith/actions/runs/52147500322) | `d745a0e` | 2026-12-27 17:47:53 | ✅ success |
| `zenith-demo.yml` | [52134645800](https://github.com/legionir/Zenith/actions/runs/52134645800) | `defb5a0` | 2026-12-27 16:04:00 | ✅ success |
| `zenith-demo.yml` | [52127677799](https://github.com/legionir/Zenith/actions/runs/52127677799) | `be6486e` | 2026-12-27 15:07:56 | ✅ success (workflow_dispatch) |

## گیت‌های قرارداد API (Z-25 / DEC-065)

- **وضعیت: بسته‌شده** (DEC-065، `zenith-core/docs/decisions/DEC-065-api-contract-gates-nonblocking.md`).
- وضعیت اولیه (پیش از فاز ۹، روی `58fe0c5`): `api:strict` → exit 1 با `{"failed":153,"entries":161,"publicAny":0,"unclassified":9}` (۶٬۵۰۴ warning + ۱۱ error API Extractor، ۳۱ mismatch، ۹ unclassified)؛ `check:positional-config:published` → exit 1 با `9294 published signatures; 110 positional configuration violations.`
- وضعیت پس از Z-28..Z-45 (اجرای لوکال روی HEAD پس از `b93004f`):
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

## وضعیت فعلی و قدم‌های بعدی

- روی کامیت `a72bee4`، آخرین اجرای هر سه workflow موفق است: Core `52252304095`، UI Kit `52252304006` و Demo `52252304008`.
- فاز ۷ کامل و push شده است؛ کامیت این گزارش فقط `STATUS-REPORT.md` ریشه را تغییر می‌دهد و در path filterهای CI نیست. برای تأیید روی HEAD نهایی، هر سه workflow با `workflow_dispatch` روی `main` اجرا می‌شوند.
- تسک مسدود: موردی وجود ندارد. بدهی گیت‌های API در DEC-065 ثبت و در فاز ۹ بسته شد.
- این گزارش فقط اجراهای واقعی GitHub Actions را ثبت می‌کند؛ نتیجهٔ تست‌ها و گیت‌های لوکال در این فایل ادعا نشده است.
