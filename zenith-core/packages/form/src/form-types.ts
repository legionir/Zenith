import type { Signal, ReadonlySignal } from '@zenith/state';
import type { FieldValidation } from './validator';
/**
 * Represents the `ValidationRule` API type.
 *
 * @public
 */
export interface ValidationRule<T = unknown> {
  /** The `validate` property. */
  validate: (value: T) => boolean | string | Promise<boolean | string>;
  /** The `message` property. */
  message?: string;
}

/**
 * Re-exported from the facade `form.ts`, where the single canonical
 * definition lives (#50 / #128; GH#56: a second copy here produced
 * `FormOptions$1` / `AdvancedFormOptions$1` duplicates). Implementation
 * modules keep importing them from here to avoid a facade cycle (#79).
 * @public
 */
export type { FormOptions, AdvancedFormOptions } from './form';

/**
 * Represents the `FormFieldState` API type.
 *
 * @public
 */
export interface FormFieldState {
  /** The `value` property. */
  value: unknown;
  /** The `touched` property. */
  touched: boolean;
  /** The `dirty` property. */
  dirty: boolean;
  /** The `validation` property. */
  validation: FieldValidation;
  /** آیا در حال async validation است؟ */
  validating: boolean;
}

/**
 * Represents the `FormStoreState` API type.
 *
 * @public
 */
export interface FormStoreState {
  /** The `fields` property. */
  fields: Record<string, FormFieldState>;
  /** The `submitting` property. */
  submitting: boolean;
  /** The `submitted` property. */
  submitted: boolean;
  /** The `valid` property. */
  valid: boolean;
  /** The `dirty` property. */
  dirty: boolean;
  /** خطای سطح فرم (نه فیلد). */
  formError: string | null;
  /** آیا در حال async validation کل فرم است؟ */
  validating: boolean;
}

/**
 * Represents the `ValidationResult` API type.
 *
 * @public
 */
export type ValidationResult = boolean | string | Promise<boolean | string>;
/**
 * Represents the `Validator` API type.
 *
 * @public
 */
export type Validator<T = unknown, Values = Record<string, unknown>> = (
  value: T,
  formValues: Values,
) => ValidationResult;

/**
 * Represents the `FieldState` API type.
 *
 * @public
 */
export interface FieldState<T = unknown> {
  /** The `value` property. */
  value: ReadonlySignal<T>;
  /** The `error` property. */
  error: ReadonlySignal<string | null>;
  /** The `touched` property. */
  touched: ReadonlySignal<boolean>;
  /** The `dirty` property. */
  dirty: ReadonlySignal<boolean>;
  /** The `validating` property. */
  validating: Signal<boolean>;
}

/**
 * Represents the `FormState` API type.
 *
 * @public
 */
export interface FormState<T> {
  /** The `values` property. */
  values: Signal<T>;
  /** The `errors` property. */
  errors: Signal<Record<string, string | null>>;
  /** The `formError` property. */
  formError: Signal<string | null>;
  /** The `submitting` property. */
  submitting: Signal<boolean>;
  /** The `validating` property. */
  validating: Signal<boolean>;
  /** The `touched` property. */
  touched: ReadonlySignal<boolean>;
  /** The `dirty` property. */
  dirty: ReadonlySignal<boolean>;
  /** The `valid` property. */
  valid: ReadonlySignal<boolean>;
}

/**
 * Represents the `AdvancedFormApi` API type.
 *
 * @public
 */
export interface AdvancedFormApi<T extends Record<string, unknown>> extends FormState<T> {
  /** The `field` property. */
  field: <K extends keyof T>(name: K) => FieldState<T[K]>;
  /** The `nested` property. */
  nested: <K = unknown>(path: string) => FieldState<K>;
  /** The `array` property. */
  array: <K = unknown>(path: string) => FieldArrayApi<K>;
  /** Known string fields retain their own value type; this is not payload decoding. */
  setFieldValue: <K extends Extract<keyof T, string>>(name: K, value: T[K]) => void;
  /** The `setFieldError` property. */
  setFieldError: (name: string, error: string | null) => void;
  /** The `setFieldTouched` property. */
  setFieldTouched: (name: string, touched?: boolean) => void;
  /** The `validate` property. */
  validate: () => Promise<boolean>;
  /** The `validateField` property. */
  validateField: (name: string) => Promise<string | null>;
  /** The `reset` property. */
  reset: (values?: T) => void;
  /** The `submit` property. */
  submit: () => Promise<void>;
  /** The `startSubmit` property. */
  startSubmit: () => void;
  /** The `endSubmit` property. */
  endSubmit: () => void;
  /** Idempotently stop owned views, validators' state writes and pending autosave timers. */
  dispose: () => void;
}

/**
 * Represents the `FieldArrayApi` API type.
 *
 * @public
 */
export interface FieldArrayApi<T> {
  /** The `items` property. */
  items: ReadonlySignal<T[]>;
  /** The `push` property. */
  push: (item: T) => void;
  /** The `insert` property. */
  insert: (index: number, item: T) => void;
  /** The `remove` property. */
  remove: (index: number) => void;
  /** The `move` property. */
  move: (from: number, to: number) => void;
  /** The `swap` property. */
  swap: (indexA: number, indexB: number) => void;
  /** The `clear` property. */
  clear: () => void;
  /** The `length` property. */
  length: ReadonlySignal<number>;
}

/**
 * Create a fully-featured reactive form with nested fields, arrays,
 * schema validation, async validators, auto-save, and dirty/touched tracking.
 *
 * @public
 */
export interface WizardStep {
  /** The `id` property. */
  id: string;
  /** The `title` property. */
  title: string;
  /** The `fields` property. */
  fields: string[];
  /** The `validate` property. */
  validate?: () => Promise<boolean>;
}

/**
 * Represents the `WizardFormApi` API type.
 *
 * @public
 */
export interface WizardFormApi<T extends Record<string, unknown>> extends AdvancedFormApi<T> {
  /** The `currentStep` property. */
  currentStep: Signal<number>;
  /** The `steps` property. */
  steps: Signal<WizardStep[]>;
  /** The `canGoNext` property. */
  canGoNext: Signal<boolean>;
  /** The `canGoBack` property. */
  canGoBack: ReadonlySignal<boolean>;
  /** The `next` property. */
  next: () => Promise<void>;
  /** The `previous` property. */
  previous: () => void;
  /** The `goToStep` property. */
  goToStep: (index: number) => void;
  /** The `isStepComplete` property. */
  isStepComplete: (index: number) => boolean;
}

/**
 * Create a multi-step wizard form.
 * Native dynamic field definition used by the Store factory/constructor. @public
 */
export interface FormFieldDefinition {
  /** The `initial` property. */
  initial: unknown;
  /** The `rules` property. */
  rules?: string;
}
/** Dynamic names do not prove which legacy factory dispatch path will be used. @public */
export type FormFieldDefinitions = Record<string, FormFieldDefinition>;
/** Small reactive form; other FormOptions features belong to the advanced API. @public */
export interface ReactiveFormApi<T extends Record<string, unknown>> {
  /** The `values` property. */
  values: Signal<T>;
  /** The `errors` property. */
  errors: Signal<Record<string, string>>;
  /** The `submitting` property. */
  submitting: Signal<boolean>;
  /** Handles the `startSubmit` operation. */
  startSubmit(): Promise<void>;
  /** Handles the `endSubmit` operation. */
  endSubmit(): Promise<void>;
  /** Handles the `dispose` operation. */
  dispose(): void;
}
