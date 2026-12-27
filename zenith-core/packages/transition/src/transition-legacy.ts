// packages/transition/src/transition-legacy.ts
//
// Transition state helpers — extracted mechanically from transition.ts (#40).

import {
  ENTER_FROM,
  ENTER_TO,
  ENTER_ACTIVE,
  LEAVE_FROM,
  LEAVE_TO,
  LEAVE_ACTIVE,
} from './transition-classes';

/**
 * بررسی اینکه آیا عنصر در حال حاضر در حال transition است.
 */
/** @public */
export function isTransitioning(el: HTMLElement): boolean {
  return el.classList.contains(ENTER_ACTIVE) || el.classList.contains(LEAVE_ACTIVE);
}

/**
 * لغو هر transition فعال روی عنصر و پاکسازی کلاس‌ها.
 */
/** @public */
export function cancelTransition(el: HTMLElement): void {
  el.classList.remove(ENTER_FROM, ENTER_TO, ENTER_ACTIVE);
  el.classList.remove(LEAVE_FROM, LEAVE_TO, LEAVE_ACTIVE);
}
