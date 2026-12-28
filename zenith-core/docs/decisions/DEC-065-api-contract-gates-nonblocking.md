# DEC-065: گیت‌های قرارداد API: ثبت بدهی و باقی‌ماندن غیربلوکه تا رفع

- **وضعیت:** بسته‌شده
- **تاریخ:** 2026-12-27
- **تاریخ بستن:** 2026-12-28
- **مرتبط:** review:Z-25، Z-21

## زمینه

در ورک‌فلو `zenith-core.yml` دو گام `api:strict` و `check:positional-config:published` با `continue-on-error: true` و کامنت `TEMP` اجرا می‌شدند. طبق Z-25 پس از حذف APIهای منسوخ (Z-21) خروجی واقعی هر دو گام بررسی شد تا یا بلوکه‌کننده شوند یا بدهی آن‌ها با شمارش دقیق ثبت شود. هر دو گام روی HEAD پس از Z-24 با کد خروج ۱ شکست می‌خورند؛ این شکست‌ها drift جدید نیستند، بلکه بدهی مستندسازی/برچسب‌گذاری و امضاهای positional قدیمی‌اند.

## گزینه‌ها

- **گزینهٔ الف — برداشتن فوری `continue-on-error` و بلوکه‌کردن CI** — تا رفع کامل بدهی، هر اجرای CI با ۱۵۳ شکست API و ۱۱۰ تخلف positional قرمز می‌شد و مانع هر تغییر دیگری می‌بود.
- **گزینهٔ ب — تضعیف گیت، allowlist گسترده یا حذف گام** — بدهی را پنهان می‌کرد و خلاف قرارداد «بدون allowlist/گذر خاموش» در `docs/api/CONTRACT-GATES.md` بود.
- **گزینهٔ ج — ثبت DEC با شمارش دقیق و باقی‌ماندن غیربلوکه تا رفع** — وضعیت واقعی را شفاف نگه می‌دارد، گیت‌ها را دست‌نخورده نگه می‌دارد و مسیر رفع را مشخص می‌کند.

## تصمیم و دلیل

گزینهٔ ج انتخاب شد: هر دو گام در ورک‌فلو با `continue-on-error: true` و کامنت `TEMP` باقی می‌مانند تا زمانی که واقعاً سبز شوند؛ هیچ آستانه، قاعده یا allowlistی تضعیف/حذف نمی‌شود. وضعیت در `STATUS-REPORT.md` هم با همین متن ثبت شده است. خروجی‌های واقعی (اجرای لوکال، 2026-12-27):

### ۱) `npm run api:strict` → exit 1

```json
{"failed":153,"entries":161,"publicAny":0,"unclassified":9}
```

- از ۱۶۱ ورودی اعلان، ۱۵۲ ورودی حداقل یک تشخیص API Extractor داشتند: **۶٬۵۰۴ warning + ۱۱ error = ۶٬۵۱۵ تشخیص**.
- یک شکست اضافه سطح surface: از ۳٬۷۵۳ اعلان، ۳٬۶۶۵ `public`، ۷۹ `internal` و ۹ `unclassified` هستند؛ ۳۱ اعلان `tag != releaseLevel` دارند. مجموع `failed = 152 + 1 = 153`. `publicAny = 0`.

| شناسهٔ تشخیص | تعداد |
|---|---|
| `ae-undocumented` | 5025 |
| `tsdoc-undefined-tag` | 347 |
| `tsdoc-param-tag-missing-hyphen` | 336 |
| `tsdoc-escape-right-brace` | 286 |
| `tsdoc-malformed-inline-tag` | 286 |
| `ae-internal-missing-underscore` | 60 |
| `tsdoc-escape-greater-than` | 49 |
| `tsdoc-characters-after-block-tag` | 42 |
| `tsdoc-at-sign-in-word` | 40 |
| `tsdoc-code-span-missing-delimiter` | 12 |
| `ae-missing-release-tag` | 8 |
| `tsdoc-malformed-html-name` | 6 |
| `tsdoc-code-fence-opening-indent` | 4 |
| `tsdoc-html-tag-missing-greater-than` | 4 |
| `ae-forgotten-export` | 3 |
| `tsdoc-at-sign-without-tag-name` | 3 |
| `tsdoc-html-tag-missing-equals` | 2 |
| `tsdoc-param-tag-with-invalid-optional-name` | 1 |
| `tsdoc-param-tag-with-invalid-type` | 1 |

- خطاهای ارتقایافته در حالت strict (۱۱):
  - `ae-missing-release-tag` (۸): `renderServerComponent` در `@zenith/ssr` (index.d.ts و index.d.cts)، `InspectedSignal` در `@zenith/state` (index.d.ts و index.d.cts)، و `SignalInfo`/`StateChange` در `@zenith/state/internal` (هرکدام d.ts و d.cts).
  - `ae-forgotten-export` (۳): `SortDirection` در `packages/data-table/dist/core.d.ts`؛ `InspectedSignal` در `@zenith/state/internal` (d.ts و d.cts).
- ۳۱ ناسازگاری tag/releaseLevel: ۲۲ مورد `public` در ورودی‌های `internal` (auth، devtools-core، expressions، i18n×۷، runtime×۲، shared×۳، ssr×۳، state×۴ با دو فرمت d.ts/d.cts)؛ ۵ مورد `unclassified` با releaseLevel=`public` (`renderServerComponent`×۳ شامل preset ریشه، `InspectedSignal`×۲)؛ و ۴ مورد `unclassified` با releaseLevel=`internal` (`SignalInfo`/`StateChange` در d.ts/d.cts).

### ۲) `npm run check:positional-config:published` → exit 1

```
9294 published signatures; 110 positional configuration violations.
```

| گروه ورودی/بسته | تعداد تخلف |
|---|---|
| `zenith / presets (ریشه)` | 80 |
| `@zenith/runtime` | 10 |
| `@zenith/stateful` | 4 |
| `@zenith/adapter-edge` | 2 |
| `@zenith/cache` | 2 |
| `@zenith/components` | 2 |
| `@zenith/data` | 2 |
| `@zenith/devtools` | 2 |
| `@zenith/state` | 2 |
| `@zenith/suspense` | 2 |
| `@zenith/adapter-node` | 1 |
| `@zenith/storage` | 1 |

شمارش شامل امضاهای تکراری ESM/CJS (`.d.ts` و `.d.cts`) به‌صورت جداگانه است. فهرست کامل ۱۱۰ تخلف:

- @zenith/adapter-edge.: createFetchHandler() (request: Request, env?: Env, context?: EdgeExecutionContext) — packages/adapter-edge/dist/index.d.ts:67
- @zenith/adapter-edge.: createCloudflareHandler().fetch (request: Request, env?: Env | undefined, context?: EdgeExecutionContext) — packages/adapter-edge/dist/index.d.ts:70
- @zenith/adapter-node.: NodeHandler, NodeServer.handler, createNodeHandler(), createNodeServer().handler, toExpressMiddleware.parameter:handler, toFastifyHandler.parameter:handler (req: IncomingMessage, res: ServerResponse, next?: () => void) — packages/adapter-node/dist/index.d.ts:91
- @zenith/cache.: Cache.onEvict.parameter:cb, SignalAdapter.parameter:cache.onEvict.parameter:cb, createCache().onEvict.parameter:cb (key: K, value: V | undefined, reason: EvictReason) — packages/cache/dist/index.d.ts:103
- @zenith/cache.: getCache().onEvict.parameter:cb, registerCache.parameter:cache.onEvict.parameter:cb, setSignalAdapter.parameter:adapter.parameter:cache.onEvict.parameter:cb (key: K, value: V | undefined, reason: EvictReason) — packages/cache/dist/index.d.ts:103
- @zenith/components.: processComponent.parameter:processChildren (node: HTMLElement, context: Record<string, unknown>, disposes: (() => void)[], isSlotContent: boolean) — packages/components/dist/index.d.ts:107
- @zenith/components.: processComponent.parameter:processChildren (node: HTMLElement, context: Record<string, unknown>, disposes: (() => void)[], isSlotContent: boolean) — packages/components/dist/index.d.cts:107
- @zenith/data.: processFetch.parameter:processChildren (node: HTMLElement, context: Record<string, unknown>, disposes: (() => void)[]) — packages/data/dist/index.d.ts:107
- @zenith/data.: processFetch.parameter:processChildren (node: HTMLElement, context: Record<string, unknown>, disposes: (() => void)[]) — packages/data/dist/index.d.cts:107
- @zenith/devtools.: replay (from: number, to: number, opts?: { speed?: number; }) — packages/devtools-core/dist/index.d.ts:236
- @zenith/devtools.: replay (from: number, to: number, opts?: { speed?: number; }) — packages/devtools-core/dist/index.d.ts:236
- @zenith/runtime.: processFetch (el: HTMLElement, expr: string, context: Record<string, unknown>, processChildren: (node: HTMLElement, context: Record<string, unknown>, disposes: (() => void)[]) => void, disposes: (() => void)[]) — packages/data/dist/index.d.ts:107
- @zenith/runtime.: processFetch (el: HTMLElement, expr: string, context: Record<string, unknown>, processChildren: (node: HTMLElement, context: Record<string, unknown>, disposes: (() => void)[]) => void, disposes: (() => void)[]) — packages/data/dist/index.d.cts:107
- @zenith/runtime.: processFetch.parameter:processChildren (node: HTMLElement, context: Record<string, unknown>, disposes: (() => void)[]) — packages/data/dist/index.d.ts:107
- @zenith/runtime.: processFetch.parameter:processChildren (node: HTMLElement, context: Record<string, unknown>, disposes: (() => void)[]) — packages/data/dist/index.d.cts:107
- @zenith/runtime.: Zen.action, Zen.action.register, ZenApi.action, ZenApi.action.register, ZenithPlugin.install.parameter:zen.action, ZenithPlugin.install.parameter:zen.action.register, getPlugin().install.parameter:zen.action, getPlugin().install.parameter:zen.action.register, registerAction (name: string, fn: ActionFn, metadata?: ActionMetadata) — packages/actions/dist/index.d.ts:244
- @zenith/runtime.: Zen.action, Zen.action.register, ZenApi.action, ZenApi.action.register, ZenithPlugin.install.parameter:zen.action, ZenithPlugin.install.parameter:zen.action.register, getPlugin().install.parameter:zen.action, getPlugin().install.parameter:zen.action.register, registerAction (name: string, fn: ActionFn, metadata?: ActionMetadata) — packages/actions/dist/index.d.cts:244
- @zenith/runtime.: reportError (error: unknown, source: string, context?: { expression?: string; element?: HTMLElement; }) — packages/error-boundary/dist/index.d.ts:38
- @zenith/runtime.: reportError (error: unknown, source: string, context?: { expression?: string; element?: HTMLElement; }) — packages/error-boundary/dist/index.d.cts:38
- @zenith/runtime.: scheduleEffect (effectFn: () => void, priority?: PriorityInput, disposed?: () => boolean) — packages/scheduler/dist/index.d.ts:64
- @zenith/runtime.: scheduleEffect (effectFn: () => void, priority?: PriorityInput, disposed?: () => boolean) — packages/scheduler/dist/index.d.cts:64
- @zenith/state.: setErrorLogger.parameter:next (severity: ErrorSeverity | 'devgroup', title: string, payload?: Record<string, unknown>) — packages/errors/dist/index.d.ts:377
- @zenith/state.: setErrorLogger.parameter:next (severity: ErrorSeverity | 'devgroup', title: string, payload?: Record<string, unknown>) — packages/errors/dist/index.d.cts:377
- @zenith/stateful.: ZenithStatefulPlugin.install.parameter:zen.action, ZenithStatefulPlugin.install.parameter:zen.action.register (name: string, fn: ActionFn, metadata?: ActionMetadata) — packages/actions/dist/index.d.ts:244
- @zenith/stateful.: ZenithStatefulPlugin.install.parameter:zen.action, ZenithStatefulPlugin.install.parameter:zen.action.register (name: string, fn: ActionFn, metadata?: ActionMetadata) — packages/actions/dist/index.d.cts:244
- @zenith/stateful.: ZenithStatefulPlugin.install.parameter:zen.start (root: HTMLElement, state?: Record<string, unknown>, options?: ZenStartOptions) — packages/runtime/dist/index.d.ts:169
- @zenith/stateful.: ZenithStatefulPlugin.install.parameter:zen.start (root: HTMLElement, state?: Record<string, unknown>, options?: ZenStartOptions) — packages/runtime/dist/index.d.cts:169
- @zenith/storage.: StorageOptions.syncBus().subscribe.parameter:onMessage, SyncBus.subscribe.parameter:onMessage, createStorage.parameter:options.syncBus().subscribe.parameter:onMessage (key: string, removed: boolean, localWrite: boolean) — packages/storage/dist/index.d.ts:69
- @zenith/suspense.: processSuspense.parameter:processChildren (node: HTMLElement, ctx: Record<string, unknown>, disposes: (() => void)[]) — packages/suspense/dist/index.d.ts:84
- @zenith/suspense.: processSuspense.parameter:processChildren (node: HTMLElement, ctx: Record<string, unknown>, disposes: (() => void)[]) — packages/suspense/dist/index.d.cts:84
- zenith.: events.applyBehaviorModifiers (event: Event, modifiers: string[], options?: ApplyBehaviorModifiersOptions) — packages/events/dist/index.d.ts:37
- zenith.: form.AsyncFieldValidationRule, form.defineAsyncRule.parameter:fn, form.getAsyncRule() (value: unknown, allValues: Record<string, unknown>, param?: string, signal?: AbortSignal) — packages/form/dist/index.d.ts:18
- zenith.: components.AsyncProcessChildren, components.processAsyncComponent.parameter:processChildren (el: HTMLElement, context: Record<string, unknown>, disposes: (() => void)[]) — packages/components/dist/index.d.ts:181
- zenith.: storage.buildCookieString (key: string, value: string, opts: Partial<CookieOptions> | undefined) — packages/storage/dist/index.d.ts:209
- zenith.: cache.Cache.onEvict.parameter:cb, cache.SignalAdapter.parameter:cache.onEvict.parameter:cb, cache.createCache().onEvict.parameter:cb (key: K, value: V | undefined, reason: EvictReason) — packages/cache/dist/index.d.ts:103
- zenith.: cache.getCache().onEvict.parameter:cb, cache.registerCache.parameter:cache.onEvict.parameter:cb, cache.setSignalAdapter.parameter:adapter.parameter:cache.onEvict.parameter:cb (key: K, value: V | undefined, reason: EvictReason) — packages/cache/dist/index.d.ts:103
- zenith.: cache.Cache.set, cache.SignalAdapter.parameter:cache.set, cache.createCache().set (key: K, value: V, opts?: EntryOptions) — packages/cache/dist/index.d.ts:89
- zenith.: cache.getCache().set, cache.registerCache.parameter:cache.set, cache.setSignalAdapter.parameter:adapter.parameter:cache.set (key: K, value: V, opts?: EntryOptions) — packages/cache/dist/index.d.ts:89
- zenith.: cache.CacheOptions.onEvict, cache.createCache.parameter:options.onEvict (key: K, value: V | undefined, reason: EvictReason) — packages/cache/dist/index.d.ts:45
- zenith.: components.processComponent.parameter:processChildren (node: HTMLElement, context: Record<string, unknown>, disposes: (() => void)[], isSlotContent: boolean) — packages/components/dist/index.d.ts:107
- zenith.: ui.DatePickerConstructor().attributeChangedCallback, ui.DatePickerElement.attributeChangedCallback, ui.ZenDatePicker().attributeChangedCallback, ui.ZenDatePicker.attributeChangedCallback, ui.ZenDatePickerBase().attributeChangedCallback (name: string, oldValue: string | null, newValue: string | null) — packages/ui/dist/index.d.ts:374
- zenith.: schema.defineOptions (name: string, schema: Schema<T>, defaults?: Partial<T>) — packages/schema/dist/index.d.ts:205
- zenith.: form.FieldValidationRule, form.defineRule.parameter:fn, form.getRule() (value: unknown, allValues: Record<string, unknown>, param?: string) — packages/form/dist/index.d.ts:16
- zenith.: jalali.formatJalali (date: Date | string | JalaliParts, fmt?: string, options?: JalaliOptions) — packages/jalali/dist/index.d.ts:161
- zenith.: i18n.formatRelativeTime (value: number, unit: Intl.RelativeTimeFormatUnit, options?: LocaleFormatOptions<Intl.RelativeTimeFormatOptions>) — packages/i18n/dist/index.d.ts:248
- zenith.: i18n.formatTemplate (template: string, params: I18nParams, hooks: FormatHooks) — packages/i18n/dist/index.d.ts:389
- zenith.: form.FormValidationLifecycle.onFieldChange, form.LifecycleValidationOptions.lifecycle.onFieldChange, form.validateWithLifecycle.parameter:lifecycle.onFieldChange, form.validateWithLifecycle.parameter:options.lifecycle.onFieldChange (name: string, value: unknown, allValues: Record<string, unknown>) — packages/form/dist/index.d.ts:26
- zenith.: form.FormValidationLifecycle.onFieldError, form.LifecycleValidationOptions.lifecycle.onFieldError, form.validateWithLifecycle.parameter:lifecycle.onFieldError, form.validateWithLifecycle.parameter:options.lifecycle.onFieldError (name: string, error: string, allValues: Record<string, unknown>) — packages/form/dist/index.d.ts:28
- zenith.: jalali.fromJalaliParts (y: number, m: number, d: number, options?: JalaliOptions) — packages/jalali/dist/index.d.ts:97
- zenith.: jalali.gregorianToJalali (gy: number, gm: number, gd: number) — packages/jalali/dist/index.d.ts:107
- zenith.: notifications.handleNotifyDirective (element: HTMLElement, type: NotificationType, message: string, options?: NotifyOptions) — packages/notifications/dist/index.d.ts:223
- zenith.: jalali.isValidJalali (y: number, m: number, d: number) — packages/jalali/dist/index.d.ts:80
- zenith.: jalali.jalaliToGregorian (y: number, m: number, d: number) — packages/jalali/dist/index.d.ts:100
- zenith.: schema.parseConfigAttr (el: Element, attr: string, schema: Schema<T>) — packages/schema/dist/index.d.ts:212
- zenith.: jalali.parseJalali (str: string, fmt?: string, options?: JalaliOptions) — packages/jalali/dist/index.d.ts:168
- zenith.: transition.processAnimate (el: HTMLElement, attrValue: string, _context?: Record<string, unknown>) — packages/transition/dist/index.d.ts:259
- zenith.: components.processAsyncComponent (el: HTMLElement, context: Record<string, unknown>, processChildren: AsyncProcessChildren) — packages/components/dist/index.d.ts:202
- zenith.: components.processComponent (el: HTMLElement, parentContext: Record<string, unknown>, processChildren: (node: HTMLElement, context: Record<string, unknown>, disposes: (() => void)[], isSlotContent: boolean) => void, disposes: (() => void)[]) — packages/components/dist/index.d.ts:107
- zenith.: router.processRouter (el: HTMLElement, processChildren: (node: HTMLElement, disposes: (() => void)[]) => void, parentDisposes: (() => void)[]) — packages/router/dist/index.d.ts:235
- zenith.: suspense.processSuspense (el: HTMLElement, processChildren: (node: HTMLElement, ctx: Record<string, unknown>, disposes: (() => void)[]) => void, context: Record<string, unknown>, disposes: (() => void)[]) — packages/suspense/dist/index.d.ts:84
- zenith.: errorBoundary.redactPIIValue (value: unknown, extraKeys?: ReadonlySet<string>, seen?: WeakSet<object>) — packages/error-boundary/dist/index.d.ts:78
- zenith.: actions.action.register, actions.registerAction (name: string, fn: ActionFn, metadata?: ActionMetadata) — packages/actions/dist/index.d.ts:244
- zenith.: notifications.renderAccessibleDialog (options: AlertOptions | ConfirmOptions, idPrefix?: string, doc?: Document) — packages/notifications/dist/index.d.ts:245
- zenith.: errorBoundary.reportError (error: unknown, source: string, context?: { expression?: string; element?: HTMLElement; }) — packages/error-boundary/dist/index.d.ts:38
- zenith.: schema.safeValidate (schema: Schema<T>, input: unknown, opts?: Omit<ValidateOptions, 'mode'>) — packages/schema/dist/index.d.ts:184
- zenith.: scheduleEffect (effectFn: () => void, priority?: PriorityInput, disposed?: () => boolean) — packages/scheduler/dist/index.d.ts:64
- zenith.: form.setNestedValue (values: Record<string, unknown>, path: string, value: unknown) — packages/form/dist/index.d.ts:97
- zenith.: suspense.processSuspense.parameter:processChildren (node: HTMLElement, ctx: Record<string, unknown>, disposes: (() => void)[]) — packages/suspense/dist/index.d.ts:84
- zenith.: storage.StorageOptions.syncBus().subscribe.parameter:onMessage, storage.SyncBus.subscribe.parameter:onMessage, storage.createStorage.parameter:options.syncBus().subscribe.parameter:onMessage (key: string, removed: boolean, localWrite: boolean) — packages/storage/dist/index.d.ts:69
- zenith.: schema.validate (schema: Schema<T>, input: unknown, opts?: ValidateOptions) — packages/schema/dist/index.d.ts:192
- zenith.: logger.warnDeprecated (oldName: string, newName: string, since: string, opts?: OnceOptions) — packages/logger/dist/index.d.ts:153
- zenith.: logger.warnOnce (key: string, msg: string, opts?: OnceOptions) — packages/logger/dist/index.d.ts:159
- zenith./browser: ZenithBrowser.scheduleEffect, installBrowserGlobal().scheduleEffect, scheduleEffect (effectFn: () => void, priority?: PriorityInput, disposed?: () => boolean) — packages/scheduler/dist/index.d.ts:64
- zenith./core: scheduleEffect (effectFn: () => void, priority?: PriorityInput, disposed?: () => boolean) — packages/scheduler/dist/index.d.ts:64
- zenith./presets/full: components.AsyncProcessChildren, components.processAsyncComponent.parameter:processChildren (el: HTMLElement, context: Record<string, unknown>, disposes: (() => void)[]) — packages/components/dist/index.d.ts:181
- zenith./presets/full: storage.buildCookieString (key: string, value: string, opts: Partial<CookieOptions> | undefined) — packages/storage/dist/index.d.ts:209
- zenith./presets/full: cache.Cache.onEvict.parameter:cb, cache.SignalAdapter.parameter:cache.onEvict.parameter:cb, cache.createCache().onEvict.parameter:cb (key: K, value: V | undefined, reason: EvictReason) — packages/cache/dist/index.d.ts:103
- zenith./presets/full: cache.getCache().onEvict.parameter:cb, cache.registerCache.parameter:cache.onEvict.parameter:cb, cache.setSignalAdapter.parameter:adapter.parameter:cache.onEvict.parameter:cb (key: K, value: V | undefined, reason: EvictReason) — packages/cache/dist/index.d.ts:103
- zenith./presets/full: cache.Cache.set, cache.SignalAdapter.parameter:cache.set, cache.createCache().set (key: K, value: V, opts?: EntryOptions) — packages/cache/dist/index.d.ts:89
- zenith./presets/full: cache.getCache().set, cache.registerCache.parameter:cache.set, cache.setSignalAdapter.parameter:adapter.parameter:cache.set (key: K, value: V, opts?: EntryOptions) — packages/cache/dist/index.d.ts:89
- zenith./presets/full: cache.CacheOptions.onEvict, cache.createCache.parameter:options.onEvict (key: K, value: V | undefined, reason: EvictReason) — packages/cache/dist/index.d.ts:45
- zenith./presets/full: components.processComponent.parameter:processChildren (node: HTMLElement, context: Record<string, unknown>, disposes: (() => void)[], isSlotContent: boolean) — packages/components/dist/index.d.ts:107
- zenith./presets/full: jalali.formatJalali (date: Date | string | JalaliParts, fmt?: string, options?: JalaliOptions) — packages/jalali/dist/index.d.ts:161
- zenith./presets/full: jalali.fromJalaliParts (y: number, m: number, d: number, options?: JalaliOptions) — packages/jalali/dist/index.d.ts:97
- zenith./presets/full: jalali.gregorianToJalali (gy: number, gm: number, gd: number) — packages/jalali/dist/index.d.ts:107
- zenith./presets/full: jalali.isValidJalali (y: number, m: number, d: number) — packages/jalali/dist/index.d.ts:80
- zenith./presets/full: jalali.jalaliToGregorian (y: number, m: number, d: number) — packages/jalali/dist/index.d.ts:100
- zenith./presets/full: jalali.parseJalali (str: string, fmt?: string, options?: JalaliOptions) — packages/jalali/dist/index.d.ts:168
- zenith./presets/full: transition.processAnimate (el: HTMLElement, attrValue: string, _context?: Record<string, unknown>) — packages/transition/dist/index.d.ts:259
- zenith./presets/full: components.processAsyncComponent (el: HTMLElement, context: Record<string, unknown>, processChildren: AsyncProcessChildren) — packages/components/dist/index.d.ts:202
- zenith./presets/full: components.processComponent (el: HTMLElement, parentContext: Record<string, unknown>, processChildren: (node: HTMLElement, context: Record<string, unknown>, disposes: (() => void)[], isSlotContent: boolean) => void, disposes: (() => void)[]) — packages/components/dist/index.d.ts:107
- zenith./presets/full: suspense.processSuspense (el: HTMLElement, processChildren: (node: HTMLElement, ctx: Record<string, unknown>, disposes: (() => void)[]) => void, context: Record<string, unknown>, disposes: (() => void)[]) — packages/suspense/dist/index.d.ts:84
- zenith./presets/full: actions.action.register, actions.registerAction (name: string, fn: ActionFn, metadata?: ActionMetadata) — packages/actions/dist/index.d.ts:244
- zenith./presets/full: suspense.processSuspense.parameter:processChildren (node: HTMLElement, ctx: Record<string, unknown>, disposes: (() => void)[]) — packages/suspense/dist/index.d.ts:84
- zenith./presets/full: storage.StorageOptions.syncBus().subscribe.parameter:onMessage, storage.SyncBus.subscribe.parameter:onMessage, storage.createStorage.parameter:options.syncBus().subscribe.parameter:onMessage (key: string, removed: boolean, localWrite: boolean) — packages/storage/dist/index.d.ts:69
- zenith./presets/minimal: events.applyBehaviorModifiers (event: Event, modifiers: string[], options?: ApplyBehaviorModifiersOptions) — packages/events/dist/index.d.ts:37
- zenith./presets/spa: form.AsyncFieldValidationRule, form.defineAsyncRule.parameter:fn, form.getAsyncRule() (value: unknown, allValues: Record<string, unknown>, param?: string, signal?: AbortSignal) — packages/form/dist/index.d.ts:18
- zenith./presets/spa: form.FieldValidationRule, form.defineRule.parameter:fn, form.getRule() (value: unknown, allValues: Record<string, unknown>, param?: string) — packages/form/dist/index.d.ts:16
- zenith./presets/spa: i18n.formatRelativeTime (value: number, unit: Intl.RelativeTimeFormatUnit, options?: LocaleFormatOptions<Intl.RelativeTimeFormatOptions>) — packages/i18n/dist/index.d.ts:248
- zenith./presets/spa: i18n.formatTemplate (template: string, params: I18nParams, hooks: FormatHooks) — packages/i18n/dist/index.d.ts:389
- zenith./presets/spa: form.FormValidationLifecycle.onFieldChange, form.LifecycleValidationOptions.lifecycle.onFieldChange, form.validateWithLifecycle.parameter:lifecycle.onFieldChange, form.validateWithLifecycle.parameter:options.lifecycle.onFieldChange (name: string, value: unknown, allValues: Record<string, unknown>) — packages/form/dist/index.d.ts:26
- zenith./presets/spa: form.FormValidationLifecycle.onFieldError, form.LifecycleValidationOptions.lifecycle.onFieldError, form.validateWithLifecycle.parameter:lifecycle.onFieldError, form.validateWithLifecycle.parameter:options.lifecycle.onFieldError (name: string, error: string, allValues: Record<string, unknown>) — packages/form/dist/index.d.ts:28
- zenith./presets/spa: notifications.handleNotifyDirective (element: HTMLElement, type: NotificationType, message: string, options?: NotifyOptions) — packages/notifications/dist/index.d.ts:223
- zenith./presets/spa: router.processRouter (el: HTMLElement, processChildren: (node: HTMLElement, disposes: (() => void)[]) => void, parentDisposes: (() => void)[]) — packages/router/dist/index.d.ts:235
- zenith./presets/spa: errorBoundary.redactPIIValue (value: unknown, extraKeys?: ReadonlySet<string>, seen?: WeakSet<object>) — packages/error-boundary/dist/index.d.ts:78
- zenith./presets/spa: notifications.renderAccessibleDialog (options: AlertOptions | ConfirmOptions, idPrefix?: string, doc?: Document) — packages/notifications/dist/index.d.ts:245
- zenith./presets/spa: errorBoundary.reportError (error: unknown, source: string, context?: { expression?: string; element?: HTMLElement; }) — packages/error-boundary/dist/index.d.ts:38
- zenith./presets/spa: form.setNestedValue (values: Record<string, unknown>, path: string, value: unknown) — packages/form/dist/index.d.ts:97
- zenith./ssr: generateFullPage (result: SSRResult, head?: string, nonce?: string) — packages/ssr/dist/index.d.ts:347
- zenith./testing: expectSignal (sig: Signal<T> | ReadonlySignal<T>, matcher: (value: T) => boolean, options?: { timeout?: number; }) — packages/testing/dist/index.d.ts:72

## پیامدها

- CI این دو گام را همچنان اجرا و شواهدشان (`declaration-api-reports`) را آپلود می‌کند، اما شکستشان تا رفع بدهی بلوکه‌کننده نیست؛ وضعیت در `STATUS-REPORT.md` صریح ثبت شده است.
- رفع `api:strict`: مستندسازی TSDoc (به‌ویژه `ae-undocumented` با ۵٬۰۲۵ مورد)، اصلاح برچسب‌های انتشار/`@internal` و حذف ۳۱ ناسازگاری tag/releaseLevel و ۱۱ خطای strict.
- رفع `check:positional-config:published`: مهاجرت ۱۱۰ امضای چندآرگومانی به الگوی options-object (DEC-036).
- پس از سبز شدن هر دو گام، `continue-on-error` و کامنت‌های `TEMP` از `zenith-core.yml` حذف می‌شوند.
- برای بازتولید شمارش‌ها: `npm run api:strict` و `npm run check:positional-config:published` (یا `-- --json` برای خروجی ساخت‌یافته).

## بستن بدهی (Z-28..Z-47)

در 2026-12-28 بدهی ثبت‌شدهٔ هر دو گیت به‌طور کامل رفع شد (Z-28..Z-45: مستندسازی TSDoc، هم‌راستاسازی برچسب‌های انتشار و `@internal`، حذف `ae-forgotten-export`/`ae-missing-release-tag`/`ae-internal-missing-underscore`، و مهاجرت ۷ اعلان positional باقی‌مانده به options-object با overload `@deprecated` و هشدار runtime `ZEN-DEPR-109..115`). نتیجهٔ اجراهای لوکال روی HEAD پس از Z-45:

- `npm run api:report` → exit 0: `{"failed":0,"entries":161,"publicAny":0,"unclassified":0}`.
- `npm run api:strict` → exit 0: `{"failed":0,"entries":161,"publicAny":0,"unclassified":0}`.
- `npm run check:positional-config:published` → exit 0: `9334 published signatures; 0 positional configuration violations.`
- `npm run check:positional-config` (منبع) → exit 0: `2376` امضا، `115` ردیف allowlist مستند.

در Z-46 گام‌های `api:strict` و `check:positional-config:published` در `.github/workflows/zenith-core.yml` بدون `continue-on-error: true` و بدون کامنت `TEMP` به‌صورت بلوکه‌کننده اجرا می‌شوند. هیچ آستانه، قاعده، تست یا allowlistی تضعیف نشد.
