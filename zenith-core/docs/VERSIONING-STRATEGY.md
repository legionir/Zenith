# استراتژی نسخه‌گذاری و تولید خودکار CHANGELOG (`#72` — Versioning Strategy)

این سند تصمیم معماری و فرایند نسخه‌گذاری پکیج‌های منوریپوی Zenith را مشخص می‌کند.

---

## ۱. نسخه‌گذاری همگام (Lockstep Versioning — `DEC-029`)

تمام پکیج‌های قابل انتشار `@zenith/*` و پکیج چتر `zenith` از مدل **نسخه‌گذاری همگام (Lockstep)** پیروی می‌کنند:

1. **یک شمارهٔ نسخه برای کل فریم‌ورک**: نسخهٔ فعلی همهٔ پکیج‌های عمومی همواره یکسان است (مثلاً `2.0.0`) تا توسعه‌دهنده هرگز درگیر جدول سازگاری نسخه‌های متفرقه میان `@zenith/router`, `@zenith/state`, `@zenith/runtime` و `@zenith/ssr` نشود.
2. **وابستگی‌های Peer انعطاف‌پذیر (`^2.0.0`)**: پکیج‌های مصرف‌کننده، `@zenith/state` و `@zenith/scheduler` را در `peerDependencies` با بازهٔ `"^2.0.0"` اعلام می‌کنند (`scripts/peer-rule.mjs`) تا npm/pnpm/yarn در درخت وابستگی مصرف‌کننده همیشه یک کپی واحد را dedupe کند.
3. **پیکربندی Changesets (`.changeset/config.json`)**: آرایهٔ `"fixed": [["@zenith/*", "zenith"]]` تضمین می‌کند که هر تغییر در هر پکیج، نسخهٔ کل خانواده را به‌صورت همگام ارتقا می‌دهد.

---

## ۲. تولید خودکار CHANGELOG و تگ انتشار

1. **ثبت تغییر در PR**: هر PR تغییرمحور یک فایل در `.changeset/<slug>.md` ثبت می‌کند.
2. **محاسبهٔ نسخه و تولید Keep a Changelog**: اسکریپت `scripts/changeset.mjs` فایل‌های `.changeset/*.md` را پارس کرده، بالاترین سطح تغییر (`major` / `minor` / `patch`) را محاسبه می‌کند و بخش استاندارد [Keep a Changelog](https://keepachangelog.com/fa/1.0.0/) (`### Breaking Changes`, `### Added`, `### Fixed`) را تولید می‌نماید.
3. **انتشار خودکار از تگ**: با ثبت تگ `vX.Y.Z`، ورک‌فلوی `.github/workflows/zenith-github-release.yml` بیلد، تست، ساخت دارایی‌ها و انتشار GitHub Release را به‌طور خودکار انجام می‌دهد؛ انتشار npm ورک‌فلوی جدا و با تأیید مالک دارد.

---

## ۳. کانال انتشار RC (`DEC-048`) و نسخهٔ `2.0.0`

سیاست fail-closed کانال پیش‌انتشار (RC) در `DEC-048` و `scripts/lib/release-policy.mjs` تعریف شده
است: هر نسخهٔ پیش‌انتشار (مثل `2.0.0-rc.1`) dist-tag `rc` می‌گیرد، GitHub Release آن با
`prerelease` علامت می‌خورد و ترکیب پیش‌انتشار با `latest` رد می‌شود. قواعد کلیدی:

1. `--tag` دستی وجود ندارد؛ dist-tag تنها از نسخهٔ lockstep مشتق می‌شود.
2. **پیش‌انتشار + `latest`** رد می‌شود (و **stable + dist-tag غیرِ `latest`** هم رد می‌شود).
3. نسخهٔ نامعتبر/غیرِ semver پیش از هر publish در مرحلهٔ `release-lane` متوقف می‌شود.
4. انتشار واقعی روی npm فقط از رویداد push تگ و با OIDC (Trusted Publishing) ممکن است؛
   ورک‌فلوی `zenith-core-release.yml` در محیط `release` با **بازبین الزامی مالک** اجرا می‌شود،
   پس حتی با تگ‌خوردن، publish بدون تأیید انسانی آغاز نمی‌شود.

### وضعیت نسخهٔ `2.0.0`

| مورد | مقدار |
| --- | --- |
| نسخهٔ lockstep | `2.0.0` (در ریشه و همهٔ پکیج‌های عمومی) |
| تگ گیت | `v2.0.0` |
| کانال انتشار | GitHub Release (دارایی‌ها + `SHA256SUMS`)؛ **بدون npm publish** |
| GitHub Release | انتشار پایدار («Latest release»)، `prerelease: false` |

انتشار `2.0.0` در این مخزن فقط به‌صورت GitHub Release انجام می‌شود و `npm publish` در جریان
تگ‌خوردن اجرا نمی‌شود؛ هر انتشار آیندهٔ npm (با dist-tag `latest`) یک تصمیم و تأیید جداگانهٔ
مالک است.

انتشارهای بعدی RC همچنان طبق `DEC-048` عمل می‌کنند: نسخهٔ `X.Y.Z-rc.N` + dist-tag `rc`،
و ارتقا به stable یک انتشار دوم با نسخهٔ `X.Y.Z` و `latest` است، نه جابه‌جایی تگ RC.
