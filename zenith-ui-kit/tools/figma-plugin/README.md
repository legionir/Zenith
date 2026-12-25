# @zenith/figma-plugin

Figma token bridge for Zenith UI Kit themes.

- نسخه: `0.1.0` (مستقل از هستهٔ `zenith-core` و `@zenith/ui-elements`)
- `peerDependencies`: `@zenith/ui-elements@0.1.0` و پکیج‌های `zenith-core@^2.0.0-rc.1` (اختیاری)

## API

`ZenFigmaPlugin` — تبدیل توکن‌های Figma به CSS variables و تم Zenith.

ابزارهای UI Kit به‌صورت مشترک بین کیت‌های Angular، React و Vue زیر `zenith-ui-kit/tools` قرار دارند و از `@zenith/ui-elements` (`../../shared/src`) استفاده می‌کنند.

## ساخت

پیش‌نیاز: `npm run build` در `zenith-core` (aliasهای `tsconfig.json` به `../../../zenith-core/packages/*/dist` و `../../shared/src` اشاره می‌کنند).
