// packages/codemod/src/transform.ts — قرارداد یک transform (#167)
import type ts from 'typescript';
import type { ManualItem, TransformId } from './types';
import type { TextEdit } from './edits';

/**
 * Represents the `TransformContext` API type.
 *
 * @public ورودی اجرای یک transform روی یک فایل.
 */
export interface TransformContext {
  /** مسیر فایل (نسبی به root اجرا؛ برای manualها). */
  readonly file: string;
  /** متن اصلی فایل. */
  readonly text: string;
  /** AST ریشه. */
  readonly source: ts.SourceFile;
  /** checker محلی (binding-aware؛ بدون resolve). */
  readonly checker: ts.TypeChecker;
}

/**
 * Represents the `TransformOutput` API type.
 *
 * @public خروجی اجرای یک transform روی یک فایل.
 */
export interface TransformOutput {
  /** ویرایش‌های متنی (نباید هم‌پوشان باشند). */
  readonly edits: readonly TextEdit[];
  /** موارد بازبینی دستی. */
  readonly manual: readonly ManualItem[];
  /** توصیف‌های تغییری که اعمال شد (برای گزارش فایل). */
  readonly changes: readonly string[];
}

/**
 * Represents the `Transform` API type.
 *
 * @public یک transform جداگانه‌اجراشونده (SPEC §۴.۷).
 */
export interface Transform {
  /** The `id` property. */
  readonly id: TransformId;
  /** The `description` property. */
  readonly description: string;
  /** Handles the `run` operation. */
  run(ctx: TransformContext): TransformOutput;
}
