// packages/transition/src/transition-animate.ts
//
// animate و helperهای جهت — استخراج مکانیکی از transition.ts،
// بدون تغییر رفتار (#40).

import { createTransition } from './transition-core';
import { validateEasing } from './transition-group';
import type { TransitionRun } from './transition-types';

// ── #55: Options-object signatures for animate / animateEnter / animateLeave ──

/**
 * Represents the `AnimateCallOptions` API type.
 *
 * @public
 */
export interface AnimateCallOptions {
  /** The `keyframes` property. */
  keyframes: Keyframe[];
  /** The `duration` property. */
  duration?: number;
  /** The `easing` property. */
  easing?: string;
  /** The `delay` property. */
  delay?: number;
  /** The `fill` property. */
  fill?: FillMode;
  /** The `onFinish` property. */
  onFinish?: () => void;
}

/**
 * Represents the `AnimateDirectionOptions` API type.
 *
 * @public
 */
export interface AnimateDirectionOptions {
  /** The `name` property. */
  name?: string;
  /** The `duration` property. */
  duration?: number;
  /** The `easing` property. */
  easing?: string;
  /** The `onFinish` property. */
  onFinish?: () => void;
}

/**
 * Run a WAAPI animation on `el` using an options object.
 *
 * @public
 */
export function animate(el: HTMLElement, options: AnimateCallOptions): Promise<void> {
  if (typeof el.animate !== 'function') {
    options.onFinish?.();
    return Promise.resolve();
  }

  return new Promise((resolve) => {
    const anim = el.animate(options.keyframes, {
      duration: options.duration ?? 300,
      easing: validateEasing(options.easing ?? 'ease'),
      delay: options.delay ?? 0,
      fill: options.fill ?? 'forwards',
    });
    anim.onfinish = () => {
      try {
        anim.commitStyles();
      } catch {
        /* ignore */
      }
      anim.cancel();
      options.onFinish?.();
      resolve();
    };
    anim.oncancel = () => resolve();
  });
}

/**
 * Run an enter transition on `el` using an options object.
 *
 * @public
 */
export function animateEnter(
  el: HTMLElement,
  options: AnimateDirectionOptions = {},
): TransitionRun {
  const controller = createTransition(options.name ?? 'fade', {
    duration: options.duration ?? 300,
    onAfterEnter: () => options.onFinish?.(),
  });
  return controller.enter(el);
}

/**
 * Run a leave transition on `el` using an options object.
 *
 * @public
 */
export function animateLeave(
  el: HTMLElement,
  options: AnimateDirectionOptions = {},
): TransitionRun {
  const controller = createTransition(options.name ?? 'fade', {
    duration: options.duration ?? 300,
    onAfterLeave: () => options.onFinish?.(),
  });
  return controller.leave(el);
}

/**
 * #133: اجرای انتقال بین دو صفحهٔ مسیریاب (`mode: 'out-in' | 'in-out'`) با رعایت `prefersReducedMotion`.
 *
 * @public
 */
export async function runRouteTransition(
  elements: { outEl: HTMLElement | null; inEl: HTMLElement | null },
  options?: { name?: string; duration?: number; mode?: 'out-in' | 'in-out' },
): Promise<void>;
/**
 * Handles the `runRouteTransition` operation.
 *
 * @deprecated Use `runRouteTransition({ outEl, inEl }, options)`.  @public
 */
export async function runRouteTransition(
  outEl: HTMLElement | null,
  inEl: HTMLElement | null,
  options?: { name?: string; duration?: number; mode?: 'out-in' | 'in-out' },
): Promise<void>;
/** Handles the `runRouteTransition` operation. */
export async function runRouteTransition(
  outElOrElements: HTMLElement | null | { outEl: HTMLElement | null; inEl: HTMLElement | null },
  inElOrOptions?:
    HTMLElement | null | { name?: string; duration?: number; mode?: 'out-in' | 'in-out' },
  legacyOptions?: { name?: string; duration?: number; mode?: 'out-in' | 'in-out' },
): Promise<void> {
  const isOptionsForm =
    outElOrElements !== null &&
    typeof outElOrElements === 'object' &&
    !(outElOrElements instanceof HTMLElement) &&
    'outEl' in outElOrElements &&
    'inEl' in outElOrElements;
  const outEl = isOptionsForm
    ? (outElOrElements as { outEl: HTMLElement | null }).outEl
    : (outElOrElements as HTMLElement | null);
  const inEl = isOptionsForm
    ? (outElOrElements as { inEl: HTMLElement | null }).inEl
    : (inElOrOptions as HTMLElement | null);
  const options = isOptionsForm
    ? ((inElOrOptions as
        { name?: string; duration?: number; mode?: 'out-in' | 'in-out' } | undefined) ?? {})
    : (legacyOptions ?? {});
  const { name = 'fade', duration = 200, mode = 'out-in' } = options;
  const controller = createTransition(name, { duration });
  try {
    if (mode === 'out-in') {
      if (outEl) {
        await controller.leave(outEl).finished;
        outEl.remove();
      }
      if (inEl) {
        await controller.enter(inEl).finished;
      }
    } else {
      const promises: Promise<void>[] = [];
      if (inEl) promises.push(controller.enter(inEl).finished);
      if (outEl) {
        promises.push(
          controller.leave(outEl).finished.then(() => {
            outEl.remove();
          }),
        );
      }
      await Promise.all(promises);
    }
  } finally {
    controller.dispose();
  }
}
