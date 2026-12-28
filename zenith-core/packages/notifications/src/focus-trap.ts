// Legacy dialog names are facades over the same shared focus engine.
import { createFocusTrap, type FocusTrap, type FocusTrapOptions } from '@zenith/a11y';
/**
 * Represents the `DialogFocusTrap` API type.
 *
 * @public
 */
export type DialogFocusTrap = FocusTrap;
/**
 * Represents the `DialogFocusTrapOptions` API type.
 *
 * @public
 */
export type DialogFocusTrapOptions = FocusTrapOptions;
/**
 * Handles the `createDialogFocusTrap` operation.
 *
 * @public
 */
export function createDialogFocusTrap(
  container: HTMLElement,
  options: DialogFocusTrapOptions = {},
): DialogFocusTrap {
  return createFocusTrap(container, { ...options, escapeDeactivates: false });
}
