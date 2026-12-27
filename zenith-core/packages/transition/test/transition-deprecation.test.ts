// @vitest-environment jsdom
//
// Z-21 — legacy enterTransition/leaveTransition/animateGroup wrappers were
// removed in 2.0; the options-object animate helpers remain canonical.
import { describe, it, expect, vi, afterEach } from 'vitest';
import { animate, animateEnter, animateLeave } from '../src/transition';

function makeEl(): HTMLElement {
  const el = document.createElement('div');
  document.body.innerHTML = '';
  document.body.appendChild(el);
  return el;
}

async function rafTwice(): Promise<void> {
  await new Promise((r) => requestAnimationFrame(() => r(null)));
  await new Promise((r) => requestAnimationFrame(() => r(null)));
}

afterEach(() => {
  vi.restoreAllMocks();
});

describe('options-object transition helpers', () => {
  it('animateEnter drives enter classes and calls onFinish', async () => {
    const el = makeEl();
    let finished = false;
    const run = animateEnter(el, {
      name: 'fade',
      duration: 1000,
      onFinish: () => (finished = true),
    });
    expect(el.classList.contains('fade')).toBe(true);
    expect(el.classList.contains('zen-enter-from')).toBe(true);
    expect(el.classList.contains('zen-enter-active')).toBe(true);
    await rafTwice();
    expect(el.classList.contains('zen-enter-from')).toBe(false);
    expect(el.classList.contains('zen-enter-to')).toBe(true);
    el.dispatchEvent(new Event('transitionend'));
    await run.finished;
    expect(finished).toBe(true);
    expect(el.className).toBe('');
  });

  it('animateLeave drives leave classes and calls onFinish', async () => {
    const el = makeEl();
    let finished = false;
    const run = animateLeave(el, {
      name: 'fade',
      duration: 1000,
      onFinish: () => (finished = true),
    });
    expect(el.classList.contains('zen-leave-from')).toBe(true);
    expect(el.classList.contains('zen-leave-active')).toBe(true);
    await rafTwice();
    expect(el.classList.contains('zen-leave-from')).toBe(false);
    expect(el.classList.contains('zen-leave-to')).toBe(true);
    el.dispatchEvent(new Event('transitionend'));
    await run.finished;
    expect(finished).toBe(true);
    expect(el.className).toBe('');
  });

  it('animate resolves through WAAPI and calls onFinish', async () => {
    const el = makeEl();
    let finished = false;
    const anim = {
      onfinish: null as null | (() => void),
      oncancel: null as null | (() => void),
      commitStyles: vi.fn(),
      cancel: vi.fn(),
    };
    el.animate = vi.fn().mockReturnValue(anim) as never;
    const done = animate(el, {
      keyframes: [{ opacity: 0 }, { opacity: 1 }],
      duration: 120,
      onFinish: () => (finished = true),
    });
    anim.onfinish?.();
    await done;
    expect(el.animate).toHaveBeenCalledOnce();
    expect(finished).toBe(true);
  });
});
