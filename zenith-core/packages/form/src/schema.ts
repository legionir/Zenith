// packages/form/src/schema.ts
//
// Schema System — Zod and JSON Schema adapters live in @zenith/schema; the
// legacy form aliases were removed in 2.0.

import { type FormSchema, schemaToFormConfig } from './validator';
import { FormStore } from './form-store';

/**
 * ساخت فرم از Schema (FormSchema interface).
 * @public
 */
export function createFormFromSchema(schema: FormSchema): FormStore {
  return new FormStore(schemaToFormConfig(schema));
}

export { type FormSchema, type SchemaField, schemaToFormConfig, schemaToHtml } from './validator';
