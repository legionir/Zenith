/**
 * Represents the `FieldValidation` API type.
 *
 * @public
 */
export interface FieldValidation {
  /** The `valid` property. */
  valid: boolean;
  /** The `error` property. */
  error: string | null;
  /** The `rule` property. */
  rule?: string;
}

/**
 * Represents the `FormValidation` API type.
 *
 * @public
 */
export interface FormValidation {
  /** The `valid` property. */
  valid: boolean;
  /** The `fields` property. */
  fields: Record<string, FieldValidation>;
}

/**
 * Represents the `FieldValidationRule` API type.
 *
 * @public
 */
export type FieldValidationRule = (
  value: unknown,
  allValues: Record<string, unknown>,
  param?: string,
) => FieldValidation;
/**
 * Represents the `AsyncFieldValidationRule` API type.
 *
 * @public
 */
export type AsyncFieldValidationRule = (
  value: unknown,
  allValues: Record<string, unknown>,
  param?: string,
  signal?: AbortSignal,
) => Promise<FieldValidation>;

/**
 * Represents the `FormValidationLifecycle` API type.
 *
 * @public
 */
export interface FormValidationLifecycle {
  /** قبل از validation صدا زده می‌شود. اگر false برگرداند، validation skip می‌شود. */
  onBeforeValidate?: (values: Record<string, unknown>) => boolean | Promise<boolean>;
  /** بعد از validation صدا زده می‌شود. */
  onAfterValidate?: (result: FormValidation, values: Record<string, unknown>) => void;
  /** وقتی یک فیلد تغییر می‌کند. */
  onFieldChange?: (name: string, value: unknown, allValues: Record<string, unknown>) => void;
  /** وقتی یک فیلد invalid می‌شود. */
  onFieldError?: (name: string, error: string, allValues: Record<string, unknown>) => void;
  /** وقتی کل فرم valid می‌شود. */
  onFormValid?: (values: Record<string, unknown>) => void;
  /** وقتی کل فرم invalid می‌شود. */
  onFormInvalid?: (result: FormValidation, values: Record<string, unknown>) => void;
}

/** Rules plus caller-owned cross-field values; payload fields remain unknown. @public */
export interface FieldValidationOptions {
  /** The `rules` property. */
  rules: string;
  /** The `allValues` property. */
  allValues?: Record<string, unknown>;
}
/**
 * Represents the `AsyncFieldValidationOptions` API type.
 *
 * @public
 */
export interface AsyncFieldValidationOptions extends FieldValidationOptions {
  /** The `signal` property. */
  signal?: AbortSignal;
}
/** Single canonical bag avoids confusing field names with option names. @public */
export interface AsyncFormValidationOptions {
  /** The `values` property. */
  values: Record<string, unknown>;
  /** The `rules` property. */
  rules: Record<string, string>;
  /** The `signal` property. */
  signal?: AbortSignal;
}
/**
 * Represents the `LifecycleValidationOptions` API type.
 *
 * @public
 */
export interface LifecycleValidationOptions {
  /** The `rules` property. */
  rules: Record<string, string>;
  /** The `lifecycle` property. */
  lifecycle: FormValidationLifecycle;
  /** The `async` property. */
  async?: boolean;
}
/**
 * Represents the `MoveFormItemOptions` API type.
 *
 * @public
 */
export interface MoveFormItemOptions {
  /** The `from` property. */
  from: number;
  /** The `to` property. */
  to: number;
}
/** The initial value is not decoded by the configuration schema. @public */
export interface AddFormFieldOptions {
  /** The `name` property. */
  name: string;
  /** The `initial` property. */
  initial: unknown;
  /** The `rules` property. */
  rules?: string;
}
