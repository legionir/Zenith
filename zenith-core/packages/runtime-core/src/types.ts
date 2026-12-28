import type { ZenithError } from '@zenith/errors';
import type { Logger } from '@zenith/logger';
import type { DirectiveMeta, Schema } from '@zenith/schema';
import type { Cleanup, Disposable, Disposer } from '@zenith/shared';
import type { AppRegistries } from './registry';

/**
 * Represents the `SsrContext` API type.
 *
 * @public
 */
export interface SsrContext {
  /** The `app` property. */
  app: App;
  /** The `state` property. */
  state: Record<string, unknown>;
  /** The `context` property. */
  context: Record<string, unknown>;
  /** Handles the `nextHydrationId` operation. */
  nextHydrationId(): string;
}

/**
 * Represents the `BindContext` API type.
 *
 * @public
 */
export interface BindContext {
  /** عبارت خام attribute */
  expr: string;
  /** نام کامل attribute (مثلاً `zen-bind:title` یا `zen-action:click.prevent`) */
  attrName: string;
  /** آرگومان پس از `:` (مثلاً `title` یا `click`) */
  arg?: string;
  /** modifierهای پس از `.` (مثلاً `['prevent', 'stop']`) */
  modifiers: string[];
  /** کانتکست واکنش‌گرا (شامل state و متغیرهای محلی مثل `$item`/`$index`) */
  context: Record<string, unknown>;
  /** نمونهٔ App مالک */
  app: App;
  /** پیمایش فرزندان با کانتکست اختیاری */
  processChildren(node: HTMLElement, extraCtx?: Record<string, unknown>): Cleanup;
  /** Skip the automatic child walk for owned content, without skipping sibling directives. */
  skipChildren?(): void;
  /** ظرف پاک‌سازی چرخهٔ عمر این المان */
  disposes: Disposer;
  /** آبجکت خام state برنامه */
  state: Record<string, unknown>;
  /** خواندن attribute کمکی `zen-<directive>-<option>` */
  option(name: string): string | null;
  /** خواندن و اعتبارسنجی JSON از `zen-<directive>-options` با `@zenith/schema` */
  config<T>(schema: Schema<T>): T;
  /** ثبت callback که پس از هر به‌روزرسانی واکنش‌گرای این دایرکتیو فراخوانی می‌شود */
  notifyUpdate(): void;
}

/**
 * Represents the `DirectiveDefinition` API type.
 *
 * @public
 */
export interface DirectiveDefinition {
  /** The `name` property. */
  name: string;
  /** Optional exact element localName, e.g. zen-date-picker. Explicit attributes bind only once. */
  tag?: string;
  /** The `meta` property. */
  meta?: DirectiveMeta;
  /** اولویت اجرا (بالاتر زودتر اجرا می‌شود؛ پیش‌فرض 500) */
  priority?: number;
  /** آیا دایرکتیو ساختاری است (مثل zen-for / zen-if)؟ */
  structural?: boolean;
  /** zen-state names directive output rather than declaring a JSON local scope. */
  stateOutput?: boolean;
  /** آیا پیشوند attribute با `:` یا `-` را هم تطبیق می‌دهد؟ */
  prefixMatch?: boolean;
  /** Handles the `bind` operation. */
  bind(el: HTMLElement, ctx: BindContext): Cleanup | void;
  /** Handles the `hydrate` operation. */
  hydrate?(el: HTMLElement, ctx: BindContext): Cleanup | void;
  /** Handles the `ssr` operation. */
  ssr?(el: Element, ctx: SsrContext): void;
}

/**
 * Represents the `Plugin` API type.
 *
 * @public
 */
export interface Plugin<O = unknown> {
  /** The `name` property. */
  name: string;
  /** The `version` property. */
  version?: string;
  /** Handles the `install` operation. */
  install(app: App, options?: O): void | Cleanup;
}

/**
 * Represents the `PluginEntry` API type.
 *
 * @public
 */
export type PluginEntry<O = unknown> = Plugin<O> | [Plugin<O>, O];

/**
 * Represents the `AppSsrOptions` API type.
 *
 * @public
 */
export interface AppSsrOptions {
  /** The `preloadState` property. */
  preloadState?: boolean;
  /** The `validateHydration` property. */
  validateHydration?: boolean;
}

/**
 * Represents the `AppOptions` API type.
 *
 * @public
 */
export interface AppOptions {
  /** The `state` property. */
  state?: Record<string, unknown>;
  /** The `plugins` property. */
  plugins?: PluginEntry[];
  /** The `devtools` property. */
  devtools?: boolean;
  /** The `delegationRoot` property. */
  delegationRoot?: Document | ShadowRoot | HTMLElement;
  /** The `strictParity` property. */
  strictParity?: boolean;
  /** The `logger` property. */
  logger?: Logger;
  /** The `errorHandler` property. */
  errorHandler?: (err: ZenithError) => void;
  /** The `warnHandler` property. */
  warnHandler?: (msg: string, ctx?: Record<string, unknown>) => void;
  /** The `idPrefix` property. */
  idPrefix?: string;
  /** The `ssr` property. */
  ssr?: AppSsrOptions;
}

/**
 * Represents the `ResolvedAppOptions` API type.
 *
 * @public
 */
export interface ResolvedAppOptions {
  /** The `state` property. */
  state: Record<string, unknown>;
  /** The `plugins` property. */
  plugins: PluginEntry[];
  /** The `devtools` property. */
  devtools: boolean;
  /** The `delegationRoot` property. */
  delegationRoot?: Document | ShadowRoot | HTMLElement;
  /** The `strictParity` property. */
  strictParity: boolean;
  /** The `logger` property. */
  logger: Logger;
  /** The `errorHandler` property. */
  errorHandler?: (err: ZenithError) => void;
  /** The `warnHandler` property. */
  warnHandler?: (msg: string, ctx?: Record<string, unknown>) => void;
  /** The `idPrefix` property. */
  idPrefix: string;
  /** The `ssr` property. */
  ssr: Required<AppSsrOptions>;
}

/**
 * Represents the `HydrationMismatch` API type.
 *
 * @public
 */
export interface HydrationMismatch {
  /** The `path` property. */
  path: string;
  /** The `expected` property. */
  expected: unknown;
  /** The `actual` property. */
  actual: unknown;
}

/**
 * Represents the `HydrationResult` API type.
 *
 * @public
 */
export interface HydrationResult {
  /** The `app` property. */
  app: App;
  /** The `cleanup` property. */
  cleanup: Cleanup;
  /** The `hydrated` property. */
  hydrated: boolean;
  /** The `mismatches` property. */
  mismatches: HydrationMismatch[];
}

/**
 * Represents the `App` API type.
 *
 * @public
 */
export interface App extends Disposable {
  /** The `id` property. */
  readonly id: string;
  /** The `config` property. */
  readonly config: ResolvedAppOptions;
  /** Explicit per-App registry ownership; never shared with other Apps. */
  readonly registries: Readonly<AppRegistries>;
  /** Synchronous owner boundary; re-enter explicitly after an await. */
  run<T>(callback: () => T): T;
  /** Handles the `mount` operation. */
  mount(root: HTMLElement, state?: Record<string, unknown>): Cleanup;
  /** Handles the `unmount` operation. */
  unmount(): void;
  /** Handles the `use` operation. */
  use<O = unknown>(plugin: Plugin<O> | [Plugin<O>, O], options?: O): App;
  /** Handles the `directive` operation. */
  directive(nameOrDef: string | DirectiveDefinition, def?: DirectiveDefinition): Cleanup;
  /** Handles the `provide` operation. */
  provide<T>(key: string | symbol, value: T): App;
  /** Handles the `inject` operation. */
  inject<T>(key: string | symbol, defaultValue?: T): T | undefined;
  /**
   * #150-wave2: افزودن به state سراسری اپ پس از ایجاد اپ (globalStateHub).
   *
   * پلاگین‌ها (مثل `@zenith/i18n`) با این API شناسه‌هایی مثل `t`/`locale` را به
   * state تزریق می‌کنند تا در expressionها به‌صورت `$t(...)`/`$locale` در دسترس
   * باشند. مقادیر در `config.state` ابجکت merge می‌شوند و از mount بعدی فعال‌اند
   * (روی mountهای پیش‌نیامده هم اثر دارد).
   *
   * سیاست برخورد: بدون `overwrite` بر کلید موجود بازنویسی انجام نمی‌شود و در حالت
   * dev با `warnHandler`/`logger` هشدار می‌دهد (فیلدهای تزریقی باید اسم‌فضا داشته باشند).
   */
  addState(values: Record<string, unknown>, options?: { overwrite?: boolean }): App;
  /** Handles the `action` operation. */
  action(
    name: string,
    fn: (ctx: {
      state: Record<string, unknown>;
      event?: Event;
      el?: HTMLElement;
      app: App;
      args?: unknown[];
    }) => unknown,
  ): Cleanup;
  /** Handles the `nextId` operation. */
  nextId(): string;
  /** Handles the `dispose` operation. */
  dispose(): void;
}
