# Legacy 2.0 deprecated APIs (not removed in 2.0.0)

This inventory lists every remaining `@deprecated` marker in package/tool source after the
2.0.0 removals catalogued by `ZEN-DEPR-001..041` in [the deprecation policy](../DEPRECATION-POLICY.md).
These legacy aliases/overloads stay source-compatible in 2.0, emit no runtime deprecation
warning, and are scheduled for removal no earlier than **3.0.0**. The row count is generated
from the source tree with a one-off `grep`/parser over `packages/*/src` and `tools/*/src`.

Total markers: **199** across **46** workspaces.

## `packages/actions` (2)

| File | Line | Declaration | Catalog code | Deprecation note |
|---|---:|---|---|---|
| [registry.ts](../../packages/actions/src/registry.ts#L131) | 131 | `register(name: string, fn: ActionFn, metadata?: ActionMetadata): this;` | — | Use `register(name, { fn, metadata })` instead. @param name نام اکشن. @param fn تابعی که هنگام رخ دادن رویداد اجرا می‌شود. @param metadata FEATURE (v1.3.0): متادیتای اختیاری برای DevTools. @returns `this` برای method chaining. |
| [types.ts](../../packages/actions/src/types.ts#L68) | 68 | `(name: string, ctx: ActionContext, next: () => void \| Promise<void>): void \| Promise<void>;` | — | #55 — positional form; use `middleware(name, { ctx, next })`. * |

## `packages/adapter-node` (5)

| File | Line | Declaration | Catalog code | Deprecation note |
|---|---:|---|---|---|
| [handler.ts](../../packages/adapter-node/src/handler.ts#L72) | 72 | `static?: StaticOptions & { root: string };` | — | Use staticDir and staticOptions. * |
| [handler.ts](../../packages/adapter-node/src/handler.ts#L79) | 79 | `(error: unknown, req: IncomingMessage, res: ServerResponse): void;` | — | #55 — positional form; use `(error, { req, res })`. * |
| [server.ts](../../packages/adapter-node/src/server.ts#L13) | 13 | `shutdownTimeout?: number;` | — | Use gracefulShutdownTimeout. * |
| [static.ts](../../packages/adapter-node/src/static.ts#L44) | 44 | `export function serveStatic(options: StaticOptions & { root: string }): StaticHandler;` | — | Use serveStatic(directory, options).  * |
| [template.ts](../../packages/adapter-node/src/template.ts#L15) | 15 | `export function prepareTemplate(` | — | Use `prepareTemplate(html, { url, nonce })`. * |

## `packages/analytics` (2)

| File | Line | Declaration | Catalog code | Deprecation note |
|---|---:|---|---|---|
| [legacy.ts](../../packages/analytics/src/legacy.ts#L11) | 11 | `export function createAnalytics(options: AnalyticsOptions = {}): Analytics {` | — | Import from @zenith/analytics.  * |
| [types.ts](../../packages/analytics/src/types.ts#L41) | 41 | `export type AnalyticsInstance = Analytics;` | — | Use Analytics.  * |

## `packages/auth` (1)

| File | Line | Declaration | Catalog code | Deprecation note |
|---|---:|---|---|---|
| [registry.ts](../../packages/auth/src/registry.ts#L287) | 287 | `export function clearAuth(): void {` | ZEN-DEPR-056 | Use resetForTesting() (@zenith/testing). ZEN-DEPR-056; removed in 2.0. * |

## `packages/cache` (1)

| File | Line | Declaration | Catalog code | Deprecation note |
|---|---:|---|---|---|
| [types.ts](../../packages/cache/src/types.ts#L121) | 121 | `getOrLoad(key: K, loader: () => V \| Promise<V>, opts?: EntryOptions): Promise<V>;` | — | Use `getOrLoad(key, { loader, ...options })` instead. * |

## `packages/cli` (1)

| File | Line | Declaration | Catalog code | Deprecation note |
|---|---:|---|---|---|
| [output.ts](../../packages/cli/src/output.ts#L69) | 69 | `export async function withOutputSession(` | — | Use `withOutputSession(command, { json, action })` instead. * |

## `packages/codemod` (7)

| File | Line | Declaration | Catalog code | Deprecation note |
|---|---:|---|---|---|
| [edits.ts](../../packages/codemod/src/edits.ts#L123) | 123 | `export function resolvesTo(checker: ts.TypeChecker, id: ts.Identifier, target: ts.Node): boolean;` | — | #55 — positional form; use `resolvesTo(id, { checker, target })`. * |
| [edits.ts](../../packages/codemod/src/edits.ts#L163) | 163 | `export function ensureNamedImports(` | — | #55 — positional form; use `ensureNamedImports(source, { text, module, wants })`. * |
| [edits.ts](../../packages/codemod/src/edits.ts#L211) | 211 | `export function ensureNamedImport(` | — | #55 — positional form; use `ensureNamedImport(source, { text, module, name, local })`. * |
| [edits.ts](../../packages/codemod/src/edits.ts#L248) | 248 | `export function removeImportSpecifier(` | — | #55 — positional form; use `removeImportSpecifier(source, { text, spec, parent })`. * |
| [edits.ts](../../packages/codemod/src/edits.ts#L306) | 306 | `export function removeSpecifiers(` | — | #55 — positional form; use `removeSpecifiers(source, { text, items })`. * |
| [edits.ts](../../packages/codemod/src/edits.ts#L358) | 358 | `export function manual(` | — | #55 — positional form; use `manual(file, { source, pos, transform, message })`. * |
| [runner.ts](../../packages/codemod/src/runner.ts#L52) | 52 | `export function transformText(path: string, text: string, ids?: readonly TransformId[]): TextResult;` | — | #55 — positional form; use `transformText(path, { text, transforms })`.  * |

## `packages/compiler` (3)

| File | Line | Declaration | Catalog code | Deprecation note |
|---|---:|---|---|---|
| [compiler.ts](../../packages/compiler/src/compiler.ts#L33) | 33 | `export type CompileOptions = CompilerOptions;` | — | Use CompilerOptions. * |
| [parity.ts](../../packages/compiler/src/parity.ts#L185) | 185 | `export function runParityTest(` | ZEN-DEPR-090 | Use runParityTest(suite, { runtimeRunner, compilerRunner }) (ZEN-DEPR-090; removal in 2.0). * |
| [parity.ts](../../packages/compiler/src/parity.ts#L241) | 241 | `export function runAllParityTests(` | ZEN-DEPR-091 | Use runAllParityTests({ runtimeRunner, compilerRunner }) (ZEN-DEPR-091; removal in 2.0). * |

## `packages/create-zenith` (2)

| File | Line | Declaration | Catalog code | Deprecation note |
|---|---:|---|---|---|
| [install.ts](../../packages/create-zenith/src/install.ts#L25) | 25 | `run(cmd: string, args: readonly string[], cwd: string): { status: number };` | — | Use `run(cmd, { args, cwd })`. * |
| [install.ts](../../packages/create-zenith/src/install.ts#L91) | 91 | `export function runInstall(pm: CreatePackageManager, cwd: string, spawn?: SpawnHost): number;` | — | Use `runInstall(pm, { cwd, spawn })`.  * |

## `packages/data` (6)

| File | Line | Declaration | Catalog code | Deprecation note |
|---|---:|---|---|---|
| [fetch-helpers.ts](../../packages/data/src/fetch-helpers.ts#L70) | 70 | `export function buildFetchContext(` | — | Use `buildFetchContext(parentContext, { stateName, fetchStateSignal })`. * |
| [fetcher.ts](../../packages/data/src/fetcher.ts#L86) | 86 | `export function getCachedData(url: string, ttl: number): unknown \| null;` | — | Use getCachedData(url, { ttl }). * |
| [fetcher.ts](../../packages/data/src/fetcher.ts#L107) | 107 | `export function readFetchCache(url: string, ttl: number): unknown \| null;` | ZEN-DEPR-070 | #55 — امضای positional؛ از `readFetchCache(url, { ttl })` استفاده کنید (ZEN-DEPR-070، حذف در ۲.۰). * |
| [fetcher.ts](../../packages/data/src/fetcher.ts#L134) | 134 | `export function setCachedData(url: string, data: unknown, tags?: string[]): void;` | — | Use setCachedData(url, data, { tags }). * |
| [fetcher.ts](../../packages/data/src/fetcher.ts#L228) | 228 | `export function processFetchWithCache(url: string, ttl?: number): Promise<unknown>;` | ZEN-DEPR-066 | #55 — امضای positional؛ از `processFetchWithCache(url, { ttl })` استفاده کنید (ZEN-DEPR-066).  * |
| [fetcher.ts](../../packages/data/src/fetcher.ts#L482) | 482 | `export function invalidate(tags?: string \| string[]): void {` | ZEN-DEPR-046 | #119 — نام `invalidate` با `@zenith/resource.invalidate` (باطل‌سازی Resourceها) هم‌نام و مبهم بود. از `invalidateFetchCache` استفاده کنید (ZEN-DEPR-046؛ حذف در ۲.۰). |

## `packages/data-table` (2)

| File | Line | Declaration | Catalog code | Deprecation note |
|---|---:|---|---|---|
| [engine.ts](../../packages/data-table/src/engine.ts#L174) | 174 | `function setColumnFilter(key: string, value: string, operator?: ColumnFilter['operator']): void;` | ZEN-DEPR-089 | Use the options overload (ZEN-DEPR-089). * |
| [types.ts](../../packages/data-table/src/types.ts#L166) | 166 | `setColumnFilter(key: string, value: string, operator?: ColumnFilter['operator']): void;` | ZEN-DEPR-089 | Use setColumnFilter(key, { value, operator }) (ZEN-DEPR-089). * |

## `packages/devtools` (13)

| File | Line | Declaration | Catalog code | Deprecation note |
|---|---:|---|---|---|
| [api.ts](../../packages/devtools/src/api.ts#L27) | 27 | `export type SignalInfo = DevToolsSignalInfo;` | — | از `SignalInfo` در `@zenith/devtools-core` یا `DevToolsSignalInfo` استفاده کنید (#50 / #147). |
| [api.ts](../../packages/devtools/src/api.ts#L65) | 65 | `export type StateChange = DevToolsStateChange;` | — | از `StateChange` در `@zenith/devtools-core` یا `DevToolsStateChange` استفاده کنید (#50 / #147). |
| [api.ts](../../packages/devtools/src/api.ts#L275) | 275 | `export function recordPanelStateChange(` | ZEN-DEPR-103 | Use recordPanelStateChange(id, { oldValue, newValue, signalName }) (ZEN-DEPR-103; removal in 2.0). * |
| [api.ts](../../packages/devtools/src/api.ts#L417) | 417 | `export function registerSignal(...args: Parameters<typeof registerPanelSignal>): void {` | ZEN-DEPR-044 | #119 — نام `registerSignal` با `@zenith/devtools-core.registerSignal` هم‌نام و مبهم بود؛ از `registerPanelSignal` استفاده کنید (ZEN-DEPR-044؛ حذف در ۲.۰). |
| [api.ts](../../packages/devtools/src/api.ts#L427) | 427 | `export function recordStateChange(...args: Parameters<typeof recordPanelStateChange>): void {` | ZEN-DEPR-045 | #119 — نام `recordStateChange` با `@zenith/devtools-core` هم‌نام بود؛ از `recordPanelStateChange` استفاده کنید (ZEN-DEPR-045؛ حذف در ۲.۰). |
| [hook.ts](../../packages/devtools/src/hook.ts#L93) | 93 | `addSignal(id: string, name: string, value: unknown): void;` | ZEN-DEPR-101 | Use addSignal(id, { name, value }) (ZEN-DEPR-101). * |
| [hook.ts](../../packages/devtools/src/hook.ts#L98) | 98 | `addDirective(id: string, type: string, elementSelector: string, expression?: string): void;` | ZEN-DEPR-102 | Use addDirective(id, { directiveType, elementSelector, expression }) (ZEN-DEPR-102). * |
| [hook.ts](../../packages/devtools/src/hook.ts#L113) | 113 | `addStaticFor(id: string, expr: string, itemCount: number): void;` | ZEN-DEPR-104 | Use addStaticFor(id, { expr, itemCount }) (ZEN-DEPR-104). * |
| [hook.ts](../../packages/devtools/src/hook.ts#L119) | 119 | `recordResourceDestroy(name: string, url: string, stack?: string): void;` | ZEN-DEPR-105 | Use recordResourceDestroy(name, { url, stack }) (ZEN-DEPR-105). * |
| [hook.ts](../../packages/devtools/src/hook.ts#L295) | 295 | `function addSignal(id: string, name: string, value: unknown): void;` | — | Use the options form. * |
| [hook.ts](../../packages/devtools/src/hook.ts#L304) | 304 | `function addDirective(id: string, type: string, selector: string, expression?: string): void;` | — | Use the options form. * |
| [hook.ts](../../packages/devtools/src/hook.ts#L317) | 317 | `function addStaticFor(id: string, expr: string, itemCount: number): void;` | — | Use the options form. * |
| [hook.ts](../../packages/devtools/src/hook.ts#L347) | 347 | `function recordResourceDestroy(name: string, url: string, stack?: string): void;` | — | Use the options form. * |

## `packages/devtools-core` (6)

| File | Line | Declaration | Catalog code | Deprecation note |
|---|---:|---|---|---|
| [core-install.ts](../../packages/devtools-core/src/core-install.ts#L114) | 114 | `export function registerCache(name: string, cache: unknown): Cleanup {` | ZEN-DEPR-042 | #119 — نام `registerCache` با `@zenith/cache.registerCache` (رجیستری واقعی کش) هم‌نام و مبهم بود؛ این تابع رجیستری **پنل devtools** است. از `registerDevtoolsCache` استفاده کنید (ZEN-DEPR-042؛ حذف در ۲.۰). |
| [core-install.ts](../../packages/devtools-core/src/core-install.ts#L125) | 125 | `export function registerStore(name: string, store: unknown): Cleanup {` | ZEN-DEPR-043 | #119 — نام `registerStore` با `@zenith/store.registerStore` (رجیستری واقعی storeها) هم‌نام و مبهم بود؛ این تابع رجیستری **پنل devtools** است. از `registerDevtoolsStore` استفاده کنید (ZEN-DEPR-043؛ حذف در ۲.۰). |
| [core-registry.ts](../../packages/devtools-core/src/core-registry.ts#L267) | 267 | `export function clearRegistry(): void {` | ZEN-DEPR-064 | Use resetForTesting() for an explicit process reset (ZEN-DEPR-064). * |
| [core-registry.ts](../../packages/devtools-core/src/core-registry.ts#L297) | 297 | `export const clearDevtoolsRegistry = clearRegistry;` | ZEN-DEPR-064 | Use resetForTesting() for an explicit process reset (ZEN-DEPR-064). * |
| [graph.ts](../../packages/devtools-core/src/graph.ts#L104) | 104 | `addSignal(id: string, name: string, value: unknown): void;` | ZEN-DEPR-101 | Use addSignal(id, { name, value }) (ZEN-DEPR-101; removal in 2.0). * |
| [graph.ts](../../packages/devtools-core/src/graph.ts#L147) | 147 | `addDirective(` | ZEN-DEPR-102 | Use addDirective(id, { directiveType, elementSelector, expression }) (ZEN-DEPR-102; removal in 2.0). * |

## `packages/error-boundary` (1)

| File | Line | Declaration | Catalog code | Deprecation note |
|---|---:|---|---|---|
| [directive.ts](../../packages/error-boundary/src/directive.ts#L70) | 70 | `export function processErrorBoundary(` | — | #55 — positional form; use `processErrorBoundary(el, { processChildren, disposes, ...options })`.  * |

## `packages/errors` (1)

| File | Line | Declaration | Catalog code | Deprecation note |
|---|---:|---|---|---|
| [hub.ts](../../packages/errors/src/hub.ts#L189) | 189 | `recoverable?: boolean;` | — | #115: فیلد `recoverable` مدل جدید نیست؛ برای سازگاری با فراخوانی‌های قدیمی state پذیرفته و نادیده گرفته می‌شود. |

## `packages/events` (2)

| File | Line | Declaration | Catalog code | Deprecation note |
|---|---:|---|---|---|
| [modifier-registry.ts](../../packages/events/src/modifier-registry.ts#L30) | 30 | `(event: Event, modifiers: string[], element: HTMLElement): boolean \| void;` | — | #55 — positional form; use `handler(event, { modifiers, element })`. * |
| [modifiers.ts](../../packages/events/src/modifiers.ts#L85) | 85 | `export function applyBehaviorModifiers(` | ZEN-DEPR-071 | #55 — امضای positional؛ از `applyBehaviorModifiers(event, modifiers, { element, listenerIsPassive })` استفاده کنید (ZEN-DEPR-071، حذف در ۲.۰). * |

## `packages/expressions` (1)

| File | Line | Declaration | Catalog code | Deprecation note |
|---|---:|---|---|---|
| [validator.ts](../../packages/expressions/src/validator.ts#L214) | 214 | `export function validate(node: ASTNode): void {` | ZEN-DEPR-049 | #119 — نام `validate` با `@zenith/schema.validate(schema, input)` هم‌نام و مبهم بود (این یکی AST را برای sandbox بررسی می‌کند). از `validateAst` استفاده کنید (ZEN-DEPR-049؛ حذف در ۲.۰). |

## `packages/form` (13)

| File | Line | Declaration | Catalog code | Deprecation note |
|---|---:|---|---|---|
| [form-advanced-validation.ts](../../packages/form/src/form-advanced-validation.ts#L101) | 101 | `export function createAdvancedValidation<T extends Record<string, unknown>>(` | — | Use createAdvancedValidation(scope, { ...options, state }) (removal in 2.0).  * |
| [form-arrays.ts](../../packages/form/src/form-arrays.ts#L36) | 36 | `export function moveItem(this: FormStore, fieldName: string, from: number, to: number): void;` | ZEN-DEPR-099 | Use `moveItem(fieldName, { from, to })` (ZEN-DEPR-099; removal in 2.0). * |
| [form-store.ts](../../packages/form/src/form-store.ts#L265) | 265 | `addField(name: string, initial: unknown, rules?: string): void;` | ZEN-DEPR-100 | Use addField({ name, initial, rules }) (ZEN-DEPR-100; removal in 2.0). * |
| [form-store.ts](../../packages/form/src/form-store.ts#L321) | 321 | `moveItem(fieldName: string, from: number, to: number): void;` | ZEN-DEPR-099 | Use moveItem(fieldName, { from, to }) (ZEN-DEPR-099; removal in 2.0). * |
| [form.ts](../../packages/form/src/form.ts#L50) | 50 | `export interface AdvancedFormOptions<T extends Record<string, unknown>> extends FormOptions<T> {` | — | از `FormOptions<T>` یکپارچه استفاده کنید (#50). |
| [validation-engine.ts](../../packages/form/src/validation-engine.ts#L28) | 28 | `export function validateField(` | ZEN-DEPR-095 | Use validateField(value, { rules, allValues }) (ZEN-DEPR-095; removal in 2.0). * |
| [validation-engine.ts](../../packages/form/src/validation-engine.ts#L56) | 56 | `export function validateFieldAsync(` | ZEN-DEPR-096 | Use validateFieldAsync(value, { rules, allValues, signal }) (ZEN-DEPR-096; removal in 2.0). * |
| [validation-engine.ts](../../packages/form/src/validation-engine.ts#L95) | 95 | `export function validateFormAsync(` | ZEN-DEPR-097 | Use validateFormAsync({ values, rules, signal }) (ZEN-DEPR-097; removal in 2.0). * |
| [validation-engine.ts](../../packages/form/src/validation-engine.ts#L131) | 131 | `export function validateWithLifecycle(` | ZEN-DEPR-098 | Use validateWithLifecycle(values, { rules, lifecycle, async }) (ZEN-DEPR-098; removal in 2.0). * |
| [validation-evaluate.ts](../../packages/form/src/validation-evaluate.ts#L12) | 12 | `export function evaluateField(` | — | Use `evaluateField(value, { rules, allValues })`. * |
| [validation-evaluate.ts](../../packages/form/src/validation-evaluate.ts#L50) | 50 | `export async function evaluateFieldAsync(` | — | Use `evaluateFieldAsync(value, { rules, allValues, signal })`. * |
| [validation-evaluate.ts](../../packages/form/src/validation-evaluate.ts#L124) | 124 | `export async function evaluateFormAsync(` | — | Use `evaluateFormAsync(values, { rules, signal })`. * |
| [validation-evaluate.ts](../../packages/form/src/validation-evaluate.ts#L168) | 168 | `export async function evaluateWithLifecycle(` | — | Use `evaluateWithLifecycle(values, { rules, lifecycle, async })`. * |

## `packages/http` (12)

| File | Line | Declaration | Catalog code | Deprecation note |
|---|---:|---|---|---|
| [http-request.ts](../../packages/http/src/http-request.ts#L336) | 336 | `function httpPost<T = unknown>(` | — | #55 — positional form; use `http.post(url, { data, ...options })`. * |
| [http-request.ts](../../packages/http/src/http-request.ts#L369) | 369 | `function httpPut<T = unknown>(` | — | #55 — positional form; use `http.put(url, { data, ...options })`. * |
| [http-request.ts](../../packages/http/src/http-request.ts#L402) | 402 | `function httpPatch<T = unknown>(` | — | #55 — positional form; use `http.patch(url, { data, ...options })`. * |
| [http-types.ts](../../packages/http/src/http-types.ts#L78) | 78 | `baseURL?: string;` | — | Prefer `zenith.baseURL` (#54) * |
| [http-types.ts](../../packages/http/src/http-types.ts#L80) | 80 | `timeout?: number;` | — | Prefer `zenith.timeout` (#54) * |
| [http-types.ts](../../packages/http/src/http-types.ts#L82) | 82 | `retry?: RetryConfig;` | — | Prefer `zenith.retry` (#54) * |
| [http-types.ts](../../packages/http/src/http-types.ts#L84) | 84 | `tags?: string[];` | — | Prefer `zenith.tags` (#54) * |
| [http-types.ts](../../packages/http/src/http-types.ts#L86) | 86 | `skipInterceptors?: boolean;` | — | Prefer `zenith.skipInterceptors` (#54) * |
| [http-types.ts](../../packages/http/src/http-types.ts#L150) | 150 | `post<T = unknown>(` | — | #55 — positional form; use `http.post(url, { data, ...options })`. * |
| [http-types.ts](../../packages/http/src/http-types.ts#L160) | 160 | `put<T = unknown>(` | — | #55 — positional form; use `http.put(url, { data, ...options })`. * |
| [http-types.ts](../../packages/http/src/http-types.ts#L170) | 170 | `patch<T = unknown>(` | — | #55 — positional form; use `http.patch(url, { data, ...options })`. * |
| [http.ts](../../packages/http/src/http.ts#L25) | 25 | `export { createRealtime, createWebSocket, createSSE } from '@zenith/realtime/legacy';` | — | Use @zenith/realtime; compatibility strings/testing bridge preserved. * |

## `packages/i18n` (9)

| File | Line | Declaration | Catalog code | Deprecation note |
|---|---:|---|---|---|
| [formatters.ts](../../packages/i18n/src/formatters.ts#L51) | 51 | `export function formatLocaleNumber(` | — | Use formatLocaleNumber(value, { locale, intl }). * |
| [formatters.ts](../../packages/i18n/src/formatters.ts#L67) | 67 | `export function formatCurrency(` | — | Use formatCurrency(value, { locale, currency, intl }). * |
| [formatters.ts](../../packages/i18n/src/formatters.ts#L114) | 114 | `export function formatRelativeTime(` | — | Use formatRelativeTime(value, unit, { locale, intl }). * |
| [formatters.ts](../../packages/i18n/src/formatters.ts#L138) | 138 | `export function formatDateTime(` | — | Use formatDateTime(value, { locale, intl }). * |
| [formatters.ts](../../packages/i18n/src/formatters.ts#L157) | 157 | `export function formatList(` | — | Use formatList(value, { locale, intl }). * |
| [types.ts](../../packages/i18n/src/types.ts#L143) | 143 | `t(key: string, params?: I18nParams, o?: TCallOptions): string;` | — | #55 — امضای positional؛ از `t(key, { params, ...o })` استفاده کنید (حذف در ۲.۰). * |
| [types.ts](../../packages/i18n/src/types.ts#L147) | 147 | `te(key: string, locale?: string): boolean;` | ZEN-DEPR-069 | #55 — امضای positional؛ از `te(key, { locale })` استفاده کنید (ZEN-DEPR-069، حذف در ۲.۰). * |
| [types.ts](../../packages/i18n/src/types.ts#L151) | 151 | `tm(key: string, locale?: string): string \| undefined;` | ZEN-DEPR-069 | #55 — امضای positional؛ از `tm(key, { locale })` استفاده کنید (ZEN-DEPR-069، حذف در ۲.۰). * |
| [types.ts](../../packages/i18n/src/types.ts#L165) | 165 | `addMessages(locale: string, messages: Messages, o?: { merge?: boolean }): Cleanup;` | — | #55 — امضای positional؛ از `addMessages(locale, { ...messages, merge })` استفاده کنید (حذف در ۲.۰). * |

## `packages/language-server` (10)

| File | Line | Declaration | Catalog code | Deprecation note |
|---|---:|---|---|---|
| [actions.ts](../../packages/language-server/src/actions.ts#L36) | 36 | `export function codeActionsFor(` | — | #55 — positional form; use `codeActionsFor(text, { uri, diagnostics })`.  * |
| [diagnostics.ts](../../packages/language-server/src/diagnostics.ts#L97) | 97 | `export function computeDiagnostics(` | — | Use computeDiagnostics(text, { ...options, uri }) (removal in 2.0).  * |
| [documents.ts](../../packages/language-server/src/documents.ts#L22) | 22 | `change(uri: LspDocumentUri, text: string, version: number): boolean;` | — | Use `change(uri, { text, version })`. * |
| [references.ts](../../packages/language-server/src/references.ts#L33) | 33 | `export function findSignalReferences(` | — | Use `findSignalReferences(text, { uri, name })`.  * |
| [references.ts](../../packages/language-server/src/references.ts#L80) | 80 | `export function findSignalDefinition(` | — | Use `findSignalDefinition(text, { uri, name })`.  * |
| [references.ts](../../packages/language-server/src/references.ts#L110) | 110 | `export function renameSignal(text: string, name: string, newName: string): ZenithRenameOutcome;` | — | Use `renameSignal(text, { name, newName })`.  * |
| [server.ts](../../packages/language-server/src/server.ts#L108) | 108 | `changeDocument(` | — | Use `changeDocument(uri, { changes, version })` instead. * |
| [server.ts](../../packages/language-server/src/server.ts#L123) | 123 | `referencesFor(` | — | Use `referencesFor(uri, { position, includeDeclaration })` instead. * |
| [server.ts](../../packages/language-server/src/server.ts#L133) | 133 | `renameFor(` | — | Use `renameFor(uri, { position, newName })` instead. * |
| [stdio.ts](../../packages/language-server/src/stdio.ts#L113) | 113 | `export function attachStdioTransport(` | — | Use `attachStdioTransport(server, { stdin, stdout, ...options })` instead.  * |

## `packages/logger` (1)

| File | Line | Declaration | Catalog code | Deprecation note |
|---|---:|---|---|---|
| [deprecate.ts](../../packages/logger/src/deprecate.ts#L68) | 68 | `export function deprecate(` | ZEN-DEPR-050 | #119 — نام `deprecate` با `@zenith/errors.deprecate(code, old, new)` (که کد رجیستری می‌گیرد، نه نام) هم‌نام و مبهم بود. از `warnDeprecated(old, new, since)` استفاده کنید (ZEN-DEPR-050؛ حذف در ۲.۰). |

## `packages/mock` (3)

| File | Line | Declaration | Catalog code | Deprecation note |
|---|---:|---|---|---|
| [http.ts](../../packages/mock/src/http.ts#L169) | 169 | `export async function resolveRequest(` | — | #55 — positional form; use `resolveRequest(handler, { request, params, signal })`.  * |
| [patch.ts](../../packages/mock/src/patch.ts#L26) | 26 | `export function patch(` | — | Use patch(target, { key, create }) (removal in 2.0).  * |
| [socket.ts](../../packages/mock/src/socket.ts#L52) | 52 | `export function socketPatch(` | — | Use `socketPatch(handlers, { sockets, onUnhandled, target, onWarning })`. * |

## `packages/notifications` (2)

| File | Line | Declaration | Catalog code | Deprecation note |
|---|---:|---|---|---|
| [notification-toasts.ts](../../packages/notifications/src/notification-toasts.ts#L273) | 273 | `export function alert(options: AlertOptions \| string): Promise<void> {` | ZEN-DEPR-052 | #132 — نام `alert` با `window.alert` مرورگر اشتباه گرفته می‌شد؛ از `showAlert` استفاده کنید (ZEN-DEPR-052؛ حذف در ۲.۰). |
| [notification-toasts.ts](../../packages/notifications/src/notification-toasts.ts#L316) | 316 | `export function confirm(options: ConfirmOptions \| string): Promise<boolean> {` | ZEN-DEPR-053 | #132 — نام `confirm` با `window.confirm` مرورگر اشتباه گرفته می‌شد؛ از `showConfirm` استفاده کنید (ZEN-DEPR-053؛ حذف در ۲.۰). |

## `packages/permission` (1)

| File | Line | Declaration | Catalog code | Deprecation note |
|---|---:|---|---|---|
| [permission-guards.ts](../../packages/permission/src/permission-guards.ts#L112) | 112 | `export function createGuard(` | — | #55 — positional form; use `createGuard(permissionOrRole, { type, failOpen })`.  * |

## `packages/realtime` (6)

| File | Line | Declaration | Catalog code | Deprecation note |
|---|---:|---|---|---|
| [legacy.ts](../../packages/realtime/src/legacy.ts#L14) | 14 | `export interface RealtimeClient<T = unknown> extends Realtime<T> {` | — | Import Realtime from @zenith/realtime.  * |
| [legacy.ts](../../packages/realtime/src/legacy.ts#L16) | 16 | `receiveMockMessage(data: T, topic?: string): void;` | — | Use @zenith/realtime/testing; this never opens a connection. * |
| [legacy.ts](../../packages/realtime/src/legacy.ts#L19) | 19 | `export function createRealtime<T = unknown>(options: RealtimeOptions<T>): RealtimeClient<T> {` | — | Import from @zenith/realtime. Raw string send behavior is preserved.  * |
| [legacy.ts](../../packages/realtime/src/legacy.ts#L31) | 31 | `export function createWebSocket<T = unknown>(` | — | Import from @zenith/realtime.  * |
| [legacy.ts](../../packages/realtime/src/legacy.ts#L38) | 38 | `export function createSSE<T = unknown>(` | — | Import from @zenith/realtime.  * |
| [testing.ts](../../packages/realtime/src/testing.ts#L12) | 12 | `export function injectRealtimeMessage<T>(client: Realtime<T>, data: T, topic?: string): void;` | — | Use `injectRealtimeMessage(client, { data, topic })`.  * |

## `packages/resource` (1)

| File | Line | Declaration | Catalog code | Deprecation note |
|---|---:|---|---|---|
| [directive.ts](../../packages/resource/src/directive.ts#L16) | 16 | `export function processResource(` | — | Pass (element, BindContext); positional support is transitional.  * |

## `packages/router` (4)

| File | Line | Declaration | Catalog code | Deprecation note |
|---|---:|---|---|---|
| [route-announce.ts](../../packages/router/src/route-announce.ts#L27) | 27 | `focusSelector?: string;` | — | Use mainSelector. * |
| [route-announce.ts](../../packages/router/src/route-announce.ts#L29) | 29 | `formatAnnouncement?: (to: string) => string;` | — | Use title or message. * |
| [route-announce.ts](../../packages/router/src/route-announce.ts#L34) | 34 | `export type RouteAnnouncerOptions = RouterRouteAnnouncerOptions;` | — | Use `RouterRouteAnnouncerOptions` (#50: one unique public type name per package; the `RouteAnnouncerOptions` name stays canonical in `@zenith/a11y`). |
| [router-navigate.ts](../../packages/router/src/router-navigate.ts#L50) | 50 | `(` | — | #55 — positional form; use `scrollBehavior(to, { from, savedPosition })`. * |

## `packages/runtime` (6)

| File | Line | Declaration | Catalog code | Deprecation note |
|---|---:|---|---|---|
| [custom-directives.ts](../../packages/runtime/src/custom-directives.ts#L48) | 48 | `export function registerCustomDirective(` | ZEN-DEPR-086 | Use registerCustomDirective(tagName, { handler, attributeName }) (ZEN-DEPR-086). * |
| [lazy.ts](../../packages/runtime/src/directives/lazy.ts#L273) | 273 | `export function processLazyDirective(` | — | #55 — positional form; use `processLazyDirective(name, { el, disposes, invoke })`.  * |
| [native-method.ts](../../packages/runtime/src/directives/native-method.ts#L6) | 6 | `export function callModelMethod(target: unknown, methodName: string, args: unknown[]): unknown;` | — | Use callModelMethod(target, { methodName, args }) (removal in 2.0).  * |
| [track.ts](../../packages/runtime/src/directives/track.ts#L57) | 57 | `export function processTrack(` | — | Use bindTrack or analyticsPlugin; retained as the same engine adapter.  * |
| [parity-check.ts](../../packages/runtime/src/parity-check.ts#L52) | 52 | `export function reportParityDivergence(directive: string, description: string, hint?: string): void;` | ZEN-DEPR-087 | Use reportParityDivergence(directive, { description, hint }) (ZEN-DEPR-087). * |
| [parity-check.ts](../../packages/runtime/src/parity-check.ts#L118) | 118 | `export function assertParity(` | ZEN-DEPR-088 | Use assertParity(directive, { runtimeValue, expectedCompilerValue, description }) (ZEN-DEPR-088). * |

## `packages/runtime-core` (4)

| File | Line | Declaration | Catalog code | Deprecation note |
|---|---:|---|---|---|
| [shared.ts](../../packages/runtime-core/src/directives/shared.ts#L20) | 20 | `export function evalExpr(expr: string, ctx: Record<string, unknown>, app: App): unknown;` | — | #55 — positional form; use `evalExpr(expr, { ctx, app })`. * |
| [shared.ts](../../packages/runtime-core/src/directives/shared.ts#L44) | 44 | `export function resolveRawTarget(` | — | #55 — positional form; use `resolveRawTarget(expr, { state, locals })`. * |
| [shared.ts](../../packages/runtime-core/src/directives/shared.ts#L71) | 71 | `export function applyAttributeBinding(el: HTMLElement, attr: string, val: unknown): void;` | — | #55 — positional form; use `applyAttributeBinding(el, { attr, val })`. * |
| [identity.ts](../../packages/runtime-core/src/identity.ts#L17) | 17 | `export type IdScope = AppIdScope;` | — | Use `AppIdScope` (#50: one unique public type name per package; the `IdScope` name stays canonical in `@zenith/a11y`). |

## `packages/scheduler` (1)

| File | Line | Declaration | Catalog code | Deprecation note |
|---|---:|---|---|---|
| [scheduler-adapter.ts](../../packages/scheduler/src/scheduler-adapter.ts#L31) | 31 | `(effect: () => void, priority: Priority, durationMs: number): void;` | — | #55 — positional form; use `(effect, { priority, durationMs })`. * |

## `packages/schema` (1)

| File | Line | Declaration | Catalog code | Deprecation note |
|---|---:|---|---|---|
| [attr.ts](../../packages/schema/src/attr.ts#L55) | 55 | `export function parseJsonAttr<T>(el: Element, attr: string, options: ParseJsonAttrOptions<T>): T;` | — | Use parseJsonAttr(el, { attr, ...options }) (removal in 2.0). |

## `packages/security` (3)

| File | Line | Declaration | Catalog code | Deprecation note |
|---|---:|---|---|---|
| [html-attributes.ts](../../packages/security/src/html-attributes.ts#L20) | 20 | `export function isAttributeDangerous(attrName: string, attrValue: string, el?: Element): boolean;` | — | #55 — positional form; use `isAttributeDangerous(attrName, { value, el })`.  * |
| [html.ts](../../packages/security/src/html.ts#L132) | 132 | `function sanitizeHtmlWithLegacyRegex(html: string): string {` | — | Unsafe legacy non-DOM regex fallback. Not DOM-equivalent; fail-open by design. Internal only and opt-in via `SanitizeOptions.unsafeRegexFallback` (D-08). |
| [trusted-types.ts](../../packages/security/src/trusted-types.ts#L99) | 99 | `export function setSafeInnerHTML(el: Element, html: string, trusted?: boolean): void;` | ZEN-DEPR-092 | Use setSafeInnerHTML(el, { html, trusted }) (ZEN-DEPR-092; removal in 2.0). * |

## `packages/service-worker` (7)

| File | Line | Declaration | Catalog code | Deprecation note |
|---|---:|---|---|---|
| [strategy-apply.ts](../../packages/service-worker/src/strategy-apply.ts#L38) | 38 | `export function applyStrategy(` | — | Use applyStrategy(strategyName, request, { cacheName, timeout }). * |
| [strategy-cache-first.ts](../../packages/service-worker/src/strategy-cache-first.ts#L30) | 30 | `export function cacheFirst(request: Request, cacheName: string): Promise<Response>;` | — | Use cacheFirst(request, { cacheName }). * |
| [strategy-cache-then-network.ts](../../packages/service-worker/src/strategy-cache-then-network.ts#L41) | 41 | `export function cacheThenNetwork(` | — | Use cacheThenNetwork(request, { cacheName, onUpdate }). * |
| [strategy-network-first.ts](../../packages/service-worker/src/strategy-network-first.ts#L30) | 30 | `export function networkFirst(` | — | Use networkFirst(request, { cacheName, timeout }). * |
| [strategy-simple.ts](../../packages/service-worker/src/strategy-simple.ts#L43) | 43 | `export function cacheOnly(request: Request, cacheName: string): Promise<Response>;` | — | Use cacheOnly(request, { cacheName }). * |
| [strategy-stale.ts](../../packages/service-worker/src/strategy-stale.ts#L34) | 34 | `export function staleWhileRevalidate(request: Request, cacheName: string): Promise<Response>;` | — | Use staleWhileRevalidate(request, { cacheName }). * |
| [sw-retry.ts](../../packages/service-worker/src/sw-retry.ts#L49) | 49 | `export async function retryWithBackoff(` | ZEN-DEPR-067 | #55 — امضای positional؛ از `retryWithBackoff(mutation, { maxRetries })` استفاده کنید (ZEN-DEPR-067، حذف در ۲.۰). * |

## `packages/shared` (1)

| File | Line | Declaration | Catalog code | Deprecation note |
|---|---:|---|---|---|
| [assert.ts](../../packages/shared/src/assert.ts#L30) | 30 | `export function invariant(` | — | #55 — positional form; use `invariant(cond, { message, details?, cause? })`.  * |

## `packages/ssr` (11)

| File | Line | Declaration | Catalog code | Deprecation note |
|---|---:|---|---|---|
| [dom-stream.ts](../../packages/ssr/src/dom-stream.ts#L145) | 145 | `export function serializeDOMChunks(` | — | Use serializeDOMChunks(root, { size, check }) (removal in 2.0). * |
| [hydrate.ts](../../packages/ssr/src/hydrate.ts#L24) | 24 | `export interface HydrationResult {` | — | #56 — canonical type is `HydrationResult` from `@zenith/runtime-core` (removal in 2.0). * |
| [hydrate.ts](../../packages/ssr/src/hydrate.ts#L128) | 128 | `export async function hydrate(` | ZEN-DEPR-108 | #56 — از `hydrate` بستهٔ `@zenith/runtime-core` استفاده کنید (ZEN-DEPR-108، حذف در ۲.۰). @param root عنصر root. @param initFn تابع init برای ثبت actions. |
| [hydrate.ts](../../packages/ssr/src/hydrate.ts#L211) | 211 | `export async function startFromSSR(` | ZEN-DEPR-108 | #56 — از `hydrate(root, init?)` بستهٔ `@zenith/runtime-core` استفاده کنید (ZEN-DEPR-108، حذف در ۲.۰). |
| [render-await.ts](../../packages/ssr/src/render-await.ts#L38) | 38 | `export async function raceWithTimeout<T>(promise: Promise<T>, timeoutMs?: number): Promise<T>;` | ZEN-DEPR-068 | #55 — امضای positional؛ از `raceWithTimeout(promise, { timeoutMs })` استفاده کنید (ZEN-DEPR-068، حذف در ۲.۰). * |
| [render-head.ts](../../packages/ssr/src/render-head.ts#L26) | 26 | `export function renderSSRHead(` | ZEN-DEPR-107 | #55 — امضای positional؛ از `renderSSRHead(head, { i18n, fallbackLocale })` استفاده کنید (ZEN-DEPR-107، حذف در ۲.۰). * |
| [render-readable.ts](../../packages/ssr/src/render-readable.ts#L17) | 17 | `export function renderToReadableStream(` | — | Use `renderToReadableStream({ html, state }, options)`.  * |
| [render-ssr.ts](../../packages/ssr/src/render-ssr.ts#L55) | 55 | `export function renderToString(` | — | #55 — positional form; use `renderToString(html, { state, ...options })`.  * |
| [render-ssr.ts](../../packages/ssr/src/render-ssr.ts#L86) | 86 | `export async function renderWithRoot<T>(` | — | #55 — positional form; use `renderWithRoot(html, { state, ...options, consume })`. * |
| [render-stream.ts](../../packages/ssr/src/render-stream.ts#L68) | 68 | `export function renderToStream(` | — | Use renderToStream(html, { state, ...options }) (removal in 2.0).  * |
| [server-component-registry.ts](../../packages/ssr/src/server-component-registry.ts#L96) | 96 | `export function clearServerComponents(): void {` | ZEN-DEPR-060 | Use resetForTesting() (@zenith/testing). ZEN-DEPR-060; removed in 2.0. |

## `packages/state` (5)

| File | Line | Declaration | Catalog code | Deprecation note |
|---|---:|---|---|---|
| [batch.ts](../../packages/state/src/batch.ts#L29) | 29 | `import { logger } from '@zenith/logger';` | — | از فاز ۷ به بعد، این تابع یک no-op است. Scheduler به‌طور خودکار batching را از طریق Microtask انجام می‌دهد. استفاده از `batch()` دیگر لازم نیست و می‌توانید آن را حذف کنید. برای backward compatibility نگه‌داشته شده است. کدهای قدیمی که از `batch()` استفاده می‌کن |
| [batch.ts](../../packages/state/src/batch.ts#L45) | 45 | `export function batch(fn: () => void): void {` | — | Scheduler batching is automatic; this compatibility helper only invokes fn. * |
| [effect.ts](../../packages/state/src/effect.ts#L321) | 321 | `export function triggerEffects(effects: Set<EffectSubscriber>): void {` | — | این تابع فقط برای backward compatibility نگه داشته شده. در فاز ۷، signal.set() از scheduleEffect استفاده می‌کند. |
| [error.ts](../../packages/state/src/error.ts#L56) | 56 | `export type ZenithError = ZenithErrorClass;` | — | #115: interface محلی state حذف شد؛ مدل واحد، کلاس `ZenithError` از `@zenith/errors` است. این alias فقط برای سازگاری نام type باقی مانده و در ۲.۰ حذف می‌شود (DEC-026). |
| [error.ts](../../packages/state/src/error.ts#L95) | 95 | `export function errorBoundary<T extends (...args: never[]) => unknown>(` | — | #115: نام helper قدیمی state؛ semantic معادل `try/catch` + `emitError` است و بعداً به `@zenith/errors` منتقل می‌شود (یا در #134 error-boundary retry بازنویسی می‌شود). موقتاً رفتار قبلی حفظ شده. |

## `packages/storage` (3)

| File | Line | Declaration | Catalog code | Deprecation note |
|---|---:|---|---|---|
| [drivers.ts](../../packages/storage/src/drivers.ts#L287) | 287 | `export function driverByName(` | ZEN-DEPR-106 | #55 — امضای positional؛ از `driverByName(name, { cookie, indexedDB })` استفاده کنید (ZEN-DEPR-106، حذف در ۲.۰). * |
| [signal-core.ts](../../packages/storage/src/signal-core.ts#L28) | 28 | `export function createStorageSignal<T>(` | — | Use `createStorageSignal(storage, { key, initial, ...options })` instead.  * |
| [types.ts](../../packages/storage/src/types.ts#L148) | 148 | `set<T = unknown>(key: string, value: T, opts?: SetOptions): void;` | — | #55 — positional form; use `set(key, { value, opts })`. * |

## `packages/suspense` (1)

| File | Line | Declaration | Catalog code | Deprecation note |
|---|---:|---|---|---|
| [context.ts](../../packages/suspense/src/context.ts#L8) | 8 | `export function createSuspenseContext(` | ZEN-DEPR-065 | Use createSuspenseContext({ timeoutMs, onSettle }) (ZEN-DEPR-065). * |

## `packages/templates` (3)

| File | Line | Declaration | Catalog code | Deprecation note |
|---|---:|---|---|---|
| [engine.ts](../../packages/templates/src/engine.ts#L63) | 63 | `writeFileSync(path: string, content: string, flag: 'w' \| 'wx'): void;` | — | Use `writeFileSync(path, { content, flag })`. * |
| [engine.ts](../../packages/templates/src/engine.ts#L100) | 100 | `constructor(code: ScaffoldError['code'], message: string, exitCode: ScaffoldError['exitCode']);` | — | Use `new ScaffoldError({ code, message, exitCode })`. * |
| [engine.ts](../../packages/templates/src/engine.ts#L210) | 210 | `export function renderTemplateFile(` | — | Use `renderTemplateFile(kind, { relative, vars })`.  * |

## `packages/testing` (4)

| File | Line | Declaration | Catalog code | Deprecation note |
|---|---:|---|---|---|
| [directive.ts](../../packages/testing/src/directive.ts#L43) | 43 | `export function testDirective<S extends Record<string, unknown> = Record<string, unknown>>(` | ZEN-DEPR-094 | Use testDirective(directive, { html, state }) (ZEN-DEPR-094; removal in 2.0). * |
| [fetch.ts](../../packages/testing/src/fetch.ts#L82) | 82 | `export function mockHttp(handler: Parameters<typeof mockFetch>[0]): MockHttpController {` | ZEN-DEPR-051 | #119 — نام `mockHttp` با `@zenith/http.mockHttp` (mock خط لولهٔ http) هم‌نام و مبهم بود؛ این تابع `globalThis.fetch` را در تست‌ها patch می‌کند. از `mockFetch` استفاده کنید (ZEN-DEPR-051؛ حذف در ۲.۰). |
| [render.ts](../../packages/testing/src/render.ts#L41) | 41 | `export type RenderOptions = TestRenderOptions;` | — | Use `TestRenderOptions` (#50: one unique public type name per package; the `RenderOptions` name stays canonical in `@zenith/ssr`). |
| [render.ts](../../packages/testing/src/render.ts#L49) | 49 | `export function render(` | ZEN-DEPR-093 | Use render({ template, state, attachToBody }) (ZEN-DEPR-093; removal in 2.0). * |

## `packages/testing-e2e` (1)

| File | Line | Declaration | Catalog code | Deprecation note |
|---|---:|---|---|---|
| [index.ts](../../packages/testing-e2e/src/index.ts#L139) | 139 | `export async function setSignal(page: Page, name: string, value: unknown): Promise<void>;` | — | #55 — positional form; use `setSignal(page, { name, value })`.  * |

## `packages/transition` (2)

| File | Line | Declaration | Catalog code | Deprecation note |
|---|---:|---|---|---|
| [animate.ts](../../packages/transition/src/animate.ts#L131) | 131 | `export function zenAnimate(` | — | Use zenAnimate(el, { keyframes, ...options }). * |
| [transition-animate.ts](../../packages/transition/src/transition-animate.ts#L99) | 99 | `export async function runRouteTransition(` | — | Use `runRouteTransition({ outEl, inEl }, options)`.  * |

## `packages/ui` (19)

| File | Line | Declaration | Catalog code | Deprecation note |
|---|---:|---|---|---|
| [attributes.ts](../../packages/ui/src/attributes.ts#L14) | 14 | `export function uiAttribute<T>(el: HTMLElement, name: string, schema: Schema<T>, fallback: T): T;` | — | Use `uiAttribute(el, { name, schema, fallback })`. * |
| [attributes.ts](../../packages/ui/src/attributes.ts#L35) | 35 | `export function uiBoolean(el: HTMLElement, name: string, fallback: boolean): boolean;` | — | Use `uiBoolean(el, { name, fallback })`. * |
| [attributes.ts](../../packages/ui/src/attributes.ts#L52) | 52 | `export function uiDuration(el: HTMLElement, name: string, fallback: number): number;` | — | Use `uiDuration(el, { name, fallback })`. * |
| [attributes.ts](../../packages/ui/src/attributes.ts#L74) | 74 | `export function uiConfigured<T>(` | — | Use `uiConfigured(el, { name, schema, fallback, context })`. * |
| [attributes.ts](../../packages/ui/src/attributes.ts#L115) | 115 | `export function uiConfiguredBoolean(` | — | Use `uiConfiguredBoolean(el, { name, fallback, context })`. * |
| [attributes.ts](../../packages/ui/src/attributes.ts#L143) | 143 | `export function uiConfiguredDuration(` | — | Use `uiConfiguredDuration(el, { name, fallback, context })`. * |
| [binding.ts](../../packages/ui/src/binding.ts#L55) | 55 | `export function bindUIValue(` | — | #55 — positional form; use `bindUIValue(el, { binding, controller, apply, events })`. * |
| [date-calendar.ts](../../packages/ui/src/date-calendar.ts#L16) | 16 | `export function utcDate(y: number, m: number, d: number): Date;` | — | Use `utcDate({ y, m, d })`. * |
| [date-calendar.ts](../../packages/ui/src/date-calendar.ts#L58) | 58 | `export function calendarDays(calendar: Calendar, y: number, m: number): number;` | — | Use `calendarDays(calendar, { y, m })`. * |
| [date-calendar.ts](../../packages/ui/src/date-calendar.ts#L97) | 97 | `export function parseCalendarDate(` | — | Use `parseCalendarDate(value, { calendar, format, locale })`. * |
| [date-calendar.ts](../../packages/ui/src/date-calendar.ts#L141) | 141 | `export function formatCalendarDate(value: CalendarDate, format: string, locale: string): string;` | — | Use `formatCalendarDate(value, { format, locale })`. * |
| [internal.ts](../../packages/ui/src/internal.ts#L135) | 135 | `export function event(el: HTMLElement, name: string, detail?: unknown): void;` | — | Use `event(el, { name, detail })`. * |
| [internal.ts](../../packages/ui/src/internal.ts#L359) | 359 | `export function attributeToken(el: HTMLElement, name: string, value: string): Cleanup;` | — | Use `attributeToken(el, { name, value })`. * |
| [motion.ts](../../packages/ui/src/motion.ts#L18) | 18 | `export function createUIMotion(` | — | Use `createUIMotion(el, { owner, config })`. * |
| [options.ts](../../packages/ui/src/options.ts#L61) | 61 | `export function watchUIOptions<T extends object>(` | — | Use `watchUIOptions(source, { resolve, initial, apply })` instead. * |
| [portal.ts](../../packages/ui/src/portal.ts#L274) | 274 | `export function processPortal(` | — | Use createPortal(el, {target}).  * |
| [position.ts](../../packages/ui/src/position.ts#L44) | 44 | `export function computePosition(` | — | Use `computePosition(reference, { floating, ...options })` instead.  * |
| [position.ts](../../packages/ui/src/position.ts#L118) | 118 | `export function autoUpdate(` | — | Use `autoUpdate(reference, { floating, update })` instead.  * |
| [tooltip-content.ts](../../packages/ui/src/tooltip-content.ts#L19) | 19 | `export function bindTooltipContent(` | — | #55 — positional form; use `bindTooltipContent(el, { read, readArrow, readTrigger, closed })`. * |

## `packages/unplugin-zenith` (4)

| File | Line | Declaration | Catalog code | Deprecation note |
|---|---:|---|---|---|
| [compile-scan.ts](../../packages/unplugin-zenith/src/compile-scan.ts#L36) | 36 | `export function replaceAll(input: string, search: string, replacement: string): string;` | — | Use `replaceAll(input, { search, replacement })`. * |
| [compile-scan.ts](../../packages/unplugin-zenith/src/compile-scan.ts#L78) | 78 | `export function setLruEntry<K, V>(map: Map<K, V>, key: K, value: V, maxSize?: number): void;` | — | Use `setLruEntry(map, { key, value, maxSize })`. * |
| [compile-transform.ts](../../packages/unplugin-zenith/src/compile-transform.ts#L107) | 107 | `export async function transformHtml(` | — | Use `transformHtml(html, { htmlPath, ...options })` instead.  * |
| [compile-types.ts](../../packages/unplugin-zenith/src/compile-types.ts#L51) | 51 | `export type CompileOptions = VitePluginCompileOptions;` | — | از `VitePluginCompileOptions` استفاده کنید (#50: رفع ابهام با `CompilerOptions`). |

## `packages/virtual-list` (5)

| File | Line | Declaration | Catalog code | Deprecation note |
|---|---:|---|---|---|
| [controller.ts](../../packages/virtual-list/src/controller.ts#L45) | 45 | `(node: HTMLElement, item: T, index: number): void;` | — | #55 — positional form; use `(node, { item, index })`. * |
| [controller.ts](../../packages/virtual-list/src/controller.ts#L53) | 53 | `onItemUpdated?: (node: HTMLElement, item: T, index: number) => void;` | — | #55 — positional `(node, item, index)` form. A `(node, { item, index })` overload cannot be added here yet: the in-repo implementation in virtual-list.ts passes three positional arguments, and a 3-parameter implementation is not assignable to an overloaded sig |
| [virtual-list.ts](../../packages/virtual-list/src/virtual-list.ts#L11) | 11 | `export interface VirtualListConfig {` | — | از `VirtualListOptions<T>` API مبنا استفاده کنید (#47). یکی‌سازی #47: این تایپ دیگر ساختار مستقلی نیست — صرفاً نمای قدیمی (`itemHeight`/`buffer`) از فیلدهای مشترک `VirtualListOptions` است و type-check تضمین می‌کند هر وقت دو طرف واگرا شوند اینجا می‌شکند. ترجمهٔ |
| [virtual-list.ts](../../packages/virtual-list/src/virtual-list.ts#L19) | 19 | `export interface VirtualListConfig {` | — | از `VirtualListOptions<T>` API مبنا استفاده کنید (#47). یکی‌سازی #47: این تایپ دیگر ساختار مستقلی نیست — صرفاً نمای قدیمی (`itemHeight`/`buffer`) از فیلدهای مشترک `VirtualListOptions` است و type-check تضمین می‌کند هر وقت دو طرف واگرا شوند اینجا می‌شکند. ترجمهٔ |
| [virtual-list.ts](../../packages/virtual-list/src/virtual-list.ts#L35) | 35 | `export function virtualListConfigToOptions<` | — | ترجیحاً `createVirtualList(VirtualListOptions<T>)` مستقیم؛ این helper همان پل config→options است که داخل wrapper دایرکتیو هم استفاده می‌شود تا فقط یک مسیر ترجمه وجود داشته باشد (#47 — «یکی کردن VirtualListConfig و VirtualListOptions<T>»). فیلدهای فقط-wrapper ( |

