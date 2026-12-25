/**
 * The Angular docs import `ZenCodeBlock`, `ZenDocApiTable` and `ZenDocNotes`
 * from `../shared/zen-doc-helpers` only to list them in their `imports` array.
 * In the React portal these selectors are implemented as light-DOM custom
 * elements in `helpers.ts`; these placeholder classes keep value imports valid
 * if a doc class ever references them directly.
 */
export interface ZenDocApiRow {
  readonly name: string;
  readonly kind: 'Attribute' | 'Property' | 'Event' | 'Method' | 'Slot' | 'CSS Token' | 'API';
  readonly type: string;
  readonly defaultValue: string;
  readonly description: string;
}

export class ZenCodeBlock {}
export class ZenDocApiTable {}
export class ZenDocNotes {}
