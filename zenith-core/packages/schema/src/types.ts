// #142 — انواع @zenith/schema (SPEC §۲.۲).

/**
 * گره‌های schema — union تمیزشده؛ هر سازندهٔ `s.*` یکی می‌سازد.
 *
 * @public
 */
export type SchemaNode =
  | {
      /** The `kind` property. */
      kind: 'string'; /** The `min` property. */
      min?: number; /** The `max` property. */
      max?: number; /** The `pattern` property. */
      pattern?: string;
    }
  | {
      /** The `kind` property. */
      kind: 'number'; /** The `min` property. */
      min?: number; /** The `max` property. */
      max?: number; /** The `int` property. */
      int?: boolean;
    }
  | {
      /** The `kind` property. */
      kind: 'boolean';
    }
  | {
      /** The `kind` property. */
      kind: 'enum'; /** The `values` property. */
      values: readonly unknown[];
    }
  | {
      /** The `kind` property. */
      kind: 'duration'; /** The `min` property. */
      min?: number; /** The `max` property. */
      max?: number;
    }
  | {
      /** The `kind` property. */
      kind: 'fn';
    }
  | {
      /** The `kind` property. */
      kind: 'signal';
    }
  | {
      /** The `kind` property. */
      kind: 'element';
    }
  | {
      /** The `kind` property. */
      kind: 'array'; /** The `item` property. */
      item: SchemaNode;
    }
  | {
      /** The `kind` property. */
      kind: 'record'; /** The `value` property. */
      value: SchemaNode;
    }
  | {
      /** The `kind` property. */
      kind: 'object'; /** The `shape` property. */
      shape: Record<string, SchemaNode>;
    }
  | {
      /** The `kind` property. */
      kind: 'union'; /** The `options` property. */
      options: readonly SchemaNode[];
    }
  | {
      /** The `kind` property. */
      kind: 'optional'; /** The `inner` property. */
      inner: SchemaNode;
    }
  | {
      /** The `kind` property. */
      kind: 'default'; /** The `inner` property. */
      inner: SchemaNode; /** The `value` property. */
      value: unknown;
    }
  | {
      /** The `kind` property. */
      kind: 'custom'; /** The `check` property. */
      check: (v: unknown) => boolean; /** The `expected` property. */
      expected: string;
    };

/**
 * Represents the `SchemaKind` API type.
 *
 * @public
 */
export type SchemaKind = SchemaNode['kind'];

/**
 * Represents the `IssueCode` API type.
 *
 * @public
 */
export type IssueCode = 'ZEN-1001' | 'ZEN-1002' | 'ZEN-1004';

/**
 * یک ناکامی اعتبارسنجی با مسیر دقیق (معیار پذیرش: مسیر + انتظار + مقدار).
 *
 * @public
 */
export interface Issue {
  /** The `path` property. */
  readonly path: readonly (string | number)[];
  /** The `code` property. */
  readonly code: IssueCode;
  /** The `expected` property. */
  readonly expected: string;
  /** The `received` property. */
  readonly received: string;
  /** The `message` property. */
  readonly message: string;
}

/**
 * Represents the `ValidateMode` API type.
 *
 * @public
 */
export type ValidateMode = 'throw' | 'warn' | 'result';

/**
 * Represents the `ValidateOptions` API type.
 *
 * @public
 */
export interface ValidateOptions {
  /** dev: throw، prod: warn — با `__ZENITH_DEV__` (DEC-020 قرارداد). */
  mode?: ValidateMode;
  /** کلید ناشناخته خطا بدهد (پیش‌فرض true — SPEC §۲.۲ «dev: true»). */
  strict?: boolean;
  /** `"5"` → 5، `"true"` → true (پیش‌فرض false؛ attribute مسیرها true می‌دهند). */
  coerce?: boolean;
  /** فقط اولین issue (پیش‌فرض false). */
  abortEarly?: boolean;
  /** نام API برای پیام خطا (مثلاً `zen-chart`). */
  name?: string;
}

/**
 * Represents the `ResolvedValidateOptions` API type.
 *
 * @public
 */
export type ResolvedValidateOptions = Required<Omit<ValidateOptions, 'name'>> & {
  /** The `name` property. */
  name?: string;
};

/**
 * متادیتای یک directive برای `zenith.meta.json` / `html.customData.json`.
 *
 * @public
 */
export interface DirectiveMeta {
  /** The `name` property. */
  readonly name: string; // مثل 'zen-if'
  /** The `description` property. */
  readonly description: string;
  /** امضای مختصر برای مستندات/ویرایشگر. */
  readonly syntax?: string;
  /** مقدارهای مجاز ساده (تکراری‌ها مثل enum). */
  readonly values?: readonly string[];
  /** زیر-attributeهای اختیاری (مثل zen-if-then). */
  readonly attributes?: readonly string[];
  /** لینک مستندات. */
  readonly docs?: string;
}

/**
 * خروجی JSON Schema (Draft 2020-12) — ساختار باز؛ گیت با meta-schema تست می‌شود.
 *
 * @public
 */
export type JsonSchema = Record<string, unknown>;

/**
 * Represents the `SafeResult` API type.
 *
 * @public
 */
export type SafeResult<T> =
  | {
      /** The `ok` property. */
      ok: true; /** The `value` property. */
      value: T;
    }
  | {
      /** The `ok` property. */
      ok: false; /** The `issues` property. */
      issues: readonly Issue[];
    };
