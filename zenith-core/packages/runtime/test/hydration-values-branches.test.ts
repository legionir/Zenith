// @vitest-environment jsdom
import { afterEach, describe, expect, it } from 'vitest';
import { signal } from '@zenith/state';
import { flushSync } from '@zenith/scheduler';
import { buildContext } from '../src/hydration-context';
import {
  hydrateBind,
  hydrateBindExpr,
  hydrateHtml,
  hydrateHtmlExpr,
  hydrateHtmlTrusted,
  hydrateIf,
  hydrateModel,
  hydrateShow,
  hydrateShowExpr,
  hydrateText,
} from '../src/hydration-values';
import { countHydrationMarkers, createHydrator, hasHydrationMarkers } from '../src/hydration-root';

const releases: Array<() => void> = [];
afterEach(() => {
  for (const release of releases.splice(0).reverse()) release();
  document.body.innerHTML = '';
});

describe('hydration value bindings', () => {
  it('hydrates text with null, undefined and concrete values', () => {
    const el = document.createElement('span');
    el.textContent = '';
    const value = signal<unknown>(null);
    releases.push(hydrateText(el, '$value', buildContext({ value })));
    expect(el.textContent).toBe('');
    value.set(undefined);
    flushSync();
    expect(el.textContent).toBe('');
    value.set('hello');
    flushSync();
    expect(el.textContent).toBe('hello');
    value.set('hello');
    flushSync();
    expect(el.textContent).toBe('hello');
  });

  it('hydrates html and trusted html across null, undefined and markup', () => {
    const html = document.createElement('div');
    const trusted = document.createElement('div');
    const value = signal<unknown>(null);
    const context = buildContext({ value });
    releases.push(hydrateHtml(html, '$value', context));
    releases.push(hydrateHtmlTrusted(trusted, '$value', context));
    expect(html.innerHTML).toBe('');
    expect(trusted.innerHTML).toBe('');
    value.set(undefined);
    flushSync();
    expect(html.innerHTML).toBe('');
    expect(trusted.innerHTML).toBe('');
    value.set('<b>bold</b>');
    flushSync();
    expect(html.innerHTML).toContain('<b>bold</b>');
    expect(trusted.innerHTML).toContain('<b>bold</b>');
    value.set(null);
    flushSync();
    expect(html.innerHTML).toBe('');
    expect(trusted.innerHTML).toBe('');
  });

  it('toggles display for show and if bindings', () => {
    const show = document.createElement('div');
    const conditional = document.createElement('div');
    const value = signal(false);
    const context = buildContext({ value });
    releases.push(hydrateShow(show, '$value', context));
    releases.push(hydrateIf(conditional, '$value', context));
    expect(show.style.display).toBe('none');
    expect(conditional.style.display).toBe('none');
    value.set(true);
    flushSync();
    expect(show.style.display).toBe('');
    expect(conditional.style.display).toBe('');
  });

  it('removes, skips and updates bound attributes', () => {
    const el = document.createElement('div');
    const value = signal<unknown>(false);
    releases.push(hydrateBind(el, 'data-state', '$value', buildContext({ value })));
    expect(el.hasAttribute('data-state')).toBe(false);

    value.set(false);
    flushSync();
    expect(el.hasAttribute('data-state')).toBe(false);

    value.set('on');
    flushSync();
    expect(el.getAttribute('data-state')).toBe('on');

    value.set(undefined);
    flushSync();
    expect(el.hasAttribute('data-state')).toBe(false);

    value.set(null);
    flushSync();
    expect(el.hasAttribute('data-state')).toBe(false);

    value.set('first');
    flushSync();
    expect(el.getAttribute('data-state')).toBe('first');

    el.setAttribute('data-state', 'second');
    value.set('second');
    flushSync();
    expect(el.getAttribute('data-state')).toBe('second');
  });

  it('keeps html/show/bind expression failures from overwriting content', () => {
    const el = document.createElement('div');
    el.innerHTML = '<i>server</i>';
    el.style.display = 'block';
    el.setAttribute('data-x', 'server');
    const fail = () => {
      throw new Error('bad expression');
    };
    releases.push(hydrateHtmlExpr(el, fail, {}));
    releases.push(hydrateShowExpr(el, fail, {}));
    releases.push(hydrateBindExpr(el, 'data-x', fail, {}));
    expect(el.innerHTML).toBe('<i>server</i>');
    expect(el.style.display).toBe('block');
    expect(el.getAttribute('data-x')).toBe('server');
  });

  it('resolves model bindings with and without a dollar prefix', () => {
    const input = document.createElement('input');
    input.value = 'initial';
    const value = signal('initial');
    const stop = hydrateModel(input, 'value', {}, { value });
    releases.push(stop);
    expect(input.value).toBe('initial');

    input.value = 'next';
    input.dispatchEvent(new Event('input'));
    expect(value.get()).toBe('next');

    value.set('remote');
    flushSync();
    expect(input.value).toBe('remote');

    const dollarInput = document.createElement('input');
    const dollarStop = hydrateModel(dollarInput, '$value', {}, { value });
    releases.push(dollarStop);
    expect(dollarInput.value).toBe('remote');
    dollarStop();
  });

  it('ignores model bindings whose target is missing or not a signal', () => {
    const input = document.createElement('input');
    for (const state of [
      {},
      { value: null },
      { value: {} },
      { value: { get: () => 1 } },
      { value: { get: () => 1, set: 2 } },
    ]) {
      const stop = hydrateModel(input, 'value', {}, state as Record<string, unknown>);
      expect(stop).toBeTypeOf('function');
      stop();
    }
  });
});

describe('hydration root factory', () => {
  it('hydrates every recognized directive across descendants', () => {
    const root = document.createElement('div');
    root.innerHTML = [
      '<span id="txt" zen-text="$title">server</span>',
      '<span id="trusted" zen-html-trusted="$html"></span>',
      '<span id="raw" zen-html="$html"></span>',
      '<span id="shown" zen-show="$show"></span>',
      '<span id="hidden" zen-if="$show"></span>',
      '<input id="model" zen-model="$title" />',
      '<span id="bound" zen-bind:data-title="$title"></span>',
    ].join('');
    document.body.appendChild(root);
    const state = {
      title: signal('client'),
      html: signal('<em>hi</em>'),
      show: signal(false),
    };
    const hydrator = createHydrator(root, state);
    expect(hydrator.context()).toBeTruthy();
    const stop = hydrator.hydrateAll();
    expect(root.querySelector('#txt')!.textContent).toBe('client');
    expect((root.querySelector('#model') as HTMLInputElement).value).toBe('client');
    expect(root.querySelector('#shown')!.style.display).toBe('none');
    expect(root.querySelector('#bound')!.getAttribute('data-title')).toBe('client');
    expect(root.querySelector('#raw')!.innerHTML).toContain('<em>hi</em>');
    expect(root.querySelector('#trusted')!.innerHTML).toContain('<em>hi</em>');
    stop();
    hydrator.dispose();
  });

  it('handles roots without querySelectorAll and comment marker edge cases', () => {
    const fake = { querySelectorAll: undefined } as unknown as HTMLElement;
    const stop = createHydrator(fake, {}).hydrateAll();
    expect(stop).toBeTypeOf('function');
    stop();
    expect(hasHydrationMarkers(fake)).toBe(false);
    expect(countHydrationMarkers(fake)).toBe(0);

    const empty = document.createElement('div');
    empty.innerHTML = '<!----><span><!--not-a-marker--></span>';
    expect(hasHydrationMarkers(empty)).toBe(false);
    expect(countHydrationMarkers(empty)).toBe(0);

    const marked = document.createElement('div');
    marked.innerHTML = '<!----><!--zenith-ssr:text--><!-- zenith-ssr:end -->';
    expect(hasHydrationMarkers(marked)).toBe(true);
    expect(countHydrationMarkers(marked)).toBe(2);
  });
});
