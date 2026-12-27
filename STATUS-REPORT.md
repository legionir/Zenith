# گزارش وضعیت CI مخزن Zenith

- تاریخ گزارش (UTC): `2026-12-27T18:31:43Z`
- کامیت مبنا: `e8e06db` (`e8e06db09b7ca8911b2b68ddba7178b8837aeed7`)، شاخهٔ `main`
- مخزن: <https://github.com/legionir/Zenith>
- روش بازتولید جدول (خروجی خام JSON):

```bash
for wf in zenith-core.yml zenith-ui-kit.yml zenith-demo.yml; do
  gh run list --workflow="$wf" --limit 5 \
    --json databaseId,headSha,status,conclusion,createdAt,url
done
# تأیید هر conclusion با: gh run view <id> --json conclusion,headSha,status
```

## ۵ اجرای آخر هر workflow

| Workflow | Run ID / لینک | کامیت | تاریخ UTC | Conclusion |
| --- | --- | --- | --- | --- |
| `zenith-core.yml` | [52151970538](https://github.com/legionir/Zenith/actions/runs/52151970538) | `e8e06db` | 2026-12-27 18:24:05 | ✅ success |
| `zenith-core.yml` | [52148554363](https://github.com/legionir/Zenith/actions/runs/52148554363) | `864304a` | 2026-12-27 17:56:43 | ❌ failure |
| `zenith-core.yml` | [52147500345](https://github.com/legionir/Zenith/actions/runs/52147500345) | `d745a0e` | 2026-12-27 17:47:53 | ❌ failure |
| `zenith-core.yml` | [52134645931](https://github.com/legionir/Zenith/actions/runs/52134645931) | `defb5a0` | 2026-12-27 16:04:00 | ❌ failure |
| `zenith-core.yml` | [51813358938](https://github.com/legionir/Zenith/actions/runs/51813358938) | `87256a9` | 2026-12-25 16:18:28 | ❌ failure |
| `zenith-ui-kit.yml` | [52147500335](https://github.com/legionir/Zenith/actions/runs/52147500335) | `d745a0e` | 2026-12-27 17:47:53 | ✅ success |
| `zenith-ui-kit.yml` | [52134645801](https://github.com/legionir/Zenith/actions/runs/52134645801) | `defb5a0` | 2026-12-27 16:04:00 | ✅ success |
| `zenith-ui-kit.yml` | [52127116614](https://github.com/legionir/Zenith/actions/runs/52127116614) | `11c25eb` | 2026-12-27 15:03:29 | ✅ success |
| `zenith-ui-kit.yml` | [52107337273](https://github.com/legionir/Zenith/actions/runs/52107337273) | `92621c1` | 2026-12-27 12:18:04 | ❌ failure |
| `zenith-ui-kit.yml` | [52053243050](https://github.com/legionir/Zenith/actions/runs/52053243050) | `48d86fe` | 2026-12-27 03:53:19 | ❌ failure |
| `zenith-demo.yml` | [52147500322](https://github.com/legionir/Zenith/actions/runs/52147500322) | `d745a0e` | 2026-12-27 17:47:53 | ✅ success |
| `zenith-demo.yml` | [52134645800](https://github.com/legionir/Zenith/actions/runs/52134645800) | `defb5a0` | 2026-12-27 16:04:00 | ✅ success |
| `zenith-demo.yml` | [52127677799](https://github.com/legionir/Zenith/actions/runs/52127677799) | `be6486e` | 2026-12-27 15:07:56 | ✅ success (workflow_dispatch) |
| `zenith-demo.yml` | [52127672745](https://github.com/legionir/Zenith/actions/runs/52127672745) | `be6486e` | 2026-12-27 15:07:53 | ✅ success |
| `zenith-demo.yml` | [52127116695](https://github.com/legionir/Zenith/actions/runs/52127116695) | `11c25eb` | 2026-12-27 15:03:29 | ❌ failure |

## گیت‌های قرارداد API (Z-25)

- **وضعیت: غیربلوکه تا رفع** (DEC-065، `zenith-core/docs/decisions/DEC-065-api-contract-gates-nonblocking.md`).
- `npm run api:strict` → exit 1: `{"failed":153,"entries":161,"publicAny":0,"unclassified":9}`. از ۱۶۱ ورودی، ۱۵۲ ورودی تشخیص API Extractor داشتند (۶٬۵۰۴ warning + ۱۱ error) و یک شکست سطح surface وجود دارد: ۳٬۷۵۳ اعلان (۳٬۶۶۵ public، ۷۹ internal، ۹ unclassified) با ۳۱ مورد `tag != releaseLevel`؛ `publicAny=0`.
- `npm run check:positional-config:published` → exit 1: `9294 published signatures; 110 positional configuration violations.` (جزئیات گروه‌بندی و فهرست کامل در DEC-065).
- هر دو گام در `.github/workflows/zenith-core.yml` با `continue-on-error: true` و کامنت `TEMP` مانده‌اند؛ هیچ گیت/allowlistی تضعیف نشد.

## وضعیت فعلی و قدم‌های بعدی

- روی کامیت `e8e06db`، هر سه workflow آخرین اجرای موفق دارند: Core `52151970538`، UI Kit `52147500335` (روی `d745a0e`) و Demo `52147500322` (روی `d745a0e`).
- اجرای `52151970538` همهٔ جاب‌های Core CI از جمله `Browser e2e (Chromium, Firefox, WebKit)` را سبز گذراند؛ این تنها اجرای موفق Core در این جدول است.
- شکست‌های قبلی Core در همین جدول تاریخی‌اند (از جمله `52148554363` به‌دلیل `inp-missing` و `52147500345` به‌دلیل CRLF ویندوز/e2e).
- قدم بعدی طبق `zenith-implementation-plan.md`: فاز ۴ (اصلاح صداقت مستندات: Z-09 انجام شد، Z-10 در انتظار) و سپس فازهای ۵ تا ۸.
- این گزارش فقط اجراهای واقعی GitHub Actions را ثبت می‌کند؛ نتیجهٔ تست‌های لوکال در این فایل ادعا نشده است.
