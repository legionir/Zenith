// @vitest-environment node
import { describe, expect, it, vi } from 'vitest';
import { signal } from '@zenith/state';
import { logger } from '@zenith/logger';
import {
  createHead,
  renderSSRHead,
  generateHydrationScript,
  generateFullPage,
  renderToReadableStream,
  useHead,
  inlineServerComponents,
  registerServerComponent,
  unregisterServerComponent,
  hasServerComponent,
  listServerComponents,
  clearServerComponents,
  renderServerComponent,
  defineServerComponent,
} from '../src';
import { useHead as useHeadDirect } from '../src/render-head';
import { createAbortError, raceWithAbort } from '../src/render-abort';
import {
  recordTemplateParse,
  clearSSRTemplateCache,
  getSSRTemplateCacheStats,
  _jsdomPool,
} from '../src/render-pool';
import { raceWithTimeout } from '../src/render-await';
import { findServerComponentTags, parseServerComponentAttrs } from '../src/server-component-parser';

describe('render-head and render-page branches', () => {
  it('falls back to empty head tags and attributes when locale/head are absent', () => {
    expect(renderSSRHead()).toEqual({ headTags: '', htmlAttrs: '', bodyAttrs: '' });
    expect(renderSSRHead(undefined, { fallbackLocale: 'ar' }).htmlAttrs).toContain('dir="rtl"');
    expect(renderSSRHead('', {}).headTags).toBe('');
  });

  it('merges plain head input objects with explicit htmlAttrs', () => {
    const result = renderSSRHead(
      { title: 'Plain', htmlAttrs: { class: 'root' } },
      { i18n: { locale: 'en' } },
    );
    expect(result.headTags).toContain('Plain');
    expect(result.htmlAttrs).toContain('lang="en"');
    expect(result.htmlAttrs).toContain('class="root"');
  });

  it('renders a HeadManager through resolve()', () => {
    const manager = createHead();
    manager.push({ title: 'Managed', meta: [], htmlAttrs: { lang: 'de' } });
    try {
      const result = renderSSRHead(manager);
      expect(result.headTags).toContain('Managed');
      expect(result.htmlAttrs).toContain('lang="de"');
    } finally {
      manager.dispose();
    }
  });

  it('rejects unsafe routes and emits i18n script data', () => {
    const error = vi.spyOn(logger, 'error').mockImplementation(() => {});
    const unsafe = generateHydrationScript({
      html: '',
      state: '{}',
      route: '/bad</script>',
    } as never);
    expect(unsafe).not.toContain('__ZENITH_ROUTE__');
    expect(error).toHaveBeenCalled();

    const full = generateFullPage({
      html: '<main></main>',
      state: '{}',
      i18n: '{"locale":"fa"}',
    } as never);
    expect(full).toContain('__ZENITH_I18N__');
    expect(full).not.toContain('class="');
    error.mockRestore();
  });

  it('useHead facade works standalone and directly', () => {
    expect(() => useHead({ title: 'x' })).toThrow();
    expect(() => useHeadDirect({ title: 'x' })).toThrow();
  });
});

describe('render-abort and render-readable branches', () => {
  it('creates a fallback abort error when DOMException is unavailable', () => {
    vi.stubGlobal('DOMException', undefined);
    try {
      const error = createAbortError();
      expect(error.name).toBe('AbortError');
    } finally {
      vi.unstubAllGlobals();
    }
  });

  it('handles no signal and already-aborted signals in raceWithAbort', async () => {
    await expect(raceWithAbort(Promise.resolve(5))).resolves.toBe(5);
    const controller = new AbortController();
    controller.abort();
    const rejected = Promise.reject(new Error('late'));
    await expect(raceWithAbort(rejected, controller.signal)).rejects.toMatchObject({
      name: 'AbortError',
    });
    await new Promise((resolve) => setTimeout(resolve, 0));
  });

  it('supports legacy and object renderToReadableStream signatures plus aborted signals', async () => {
    const legacy = renderToReadableStream('<main><p>legacy</p></main>', {});
    const legacyText = await new Response(legacy).text();
    expect(legacyText).toContain('legacy');

    const withOptions = renderToReadableStream('<main><p>legacy-options</p></main>', {}, {});
    expect(await new Response(withOptions).text()).toContain('legacy-options');

    const objectForm = renderToReadableStream({ html: '<main><p>object</p></main>', state: {} });
    expect(await new Response(objectForm).text()).toContain('object');

    const controller = new AbortController();
    controller.abort();
    const aborted = renderToReadableStream(
      { html: '<main><p>aborted</p></main>', state: {} },
      { signal: controller.signal },
    );
    await expect(new Response(aborted).text()).rejects.toBeTruthy();

    const cancelController = new AbortController();
    const cancelable = renderToReadableStream(
      { html: '<main><p>cancel</p></main>', state: {} },
      { signal: cancelController.signal },
    );
    const reader = cancelable.getReader();
    await reader.cancel();
    cancelController.abort();
  });
});

describe('render-pool cache eviction branches', () => {
  it('evicts the oldest parse count entry past the cache limit', () => {
    clearSSRTemplateCache();
    for (let i = 0; i < 132; i++) recordTemplateParse(`html-${i}`);
    const stats = getSSRTemplateCacheStats();
    expect(stats.cachedTemplates).toBe(128);
    expect(stats.parseCountFor('html-0')).toBe(0);
    expect(stats.parseCountFor('html-131')).toBe(1);
    _jsdomPool.push({ window: {} as never, templates: new Map() });
    clearSSRTemplateCache();
    expect(getSSRTemplateCacheStats().pooledDOMInstances).toBe(0);
  });
});

describe('render-await timeout overload branches', () => {
  it('supports positional timeout numbers, disabled timeouts and expiry', async () => {
    await expect(raceWithTimeout(Promise.resolve('ok'), 50)).resolves.toBe('ok');
    await expect(raceWithTimeout(Promise.resolve('ok'), 0)).resolves.toBe('ok');
    await expect(raceWithTimeout(Promise.resolve('ok'), { timeoutMs: Number.NaN })).resolves.toBe(
      'ok',
    );
    await expect(raceWithTimeout(new Promise(() => {}), { timeoutMs: 5 })).rejects.toMatchObject({
      code: 'ZEN-1801',
    });
  });
});

describe('server component parser branches', () => {
  it('finds self-closing, paired and unclosed tags with empty attrs', () => {
    const html = [
      '<zen-server-component name="a" />',
      '<zen-server-component name="b" prop:x="1">inner</zen-server-component>',
      '<zen-server-component name="c">',
      '<zen-server-component>',
    ].join('');
    const tags = findServerComponentTags(html);
    expect(tags).toHaveLength(4);
    expect(tags[0]!.inner).toBeUndefined();
    expect(tags[1]!.inner).toBe('inner');
    expect(tags[2]!.inner).toBeUndefined();
    expect(tags[3]!.attrs).toBe('');
  });

  it('parses every attribute value form and ignores unrelated attributes', () => {
    const parsed = parseServerComponentAttrs(
      [
        ' name="Card"',
        " prop:single='one'",
        ' prop:unquoted=bare',
        ' prop:flag',
        ' class="ignored"',
        ' prop:=""',
        ' prop:empty=""',
        ' prop:lit="hello"',
      ].join(''),
      {},
    );
    expect(parsed.name).toBe('Card');
    expect(parsed.props.single).toBe('one');
    expect(parsed.props.unquoted).toBe('bare');
    expect(parsed.props.flag).toBe('');
    expect(parsed.props.empty).toBe('');
    expect(parsed.props.lit).toBe('hello');
    expect('' in parsed.props).toBe(false);
  });

  it('resolves state expressions through signals and nested paths', () => {
    const nested = signal({ body: 'deep' });
    const obj = { user: { name: 'Raw' }, nested, nil: null, fn: () => 1 };
    const state = {
      user: signal(obj),
      plain: 'value',
      withGetter: { get: 'not-a-function' },
    };
    const parsed = parseServerComponentAttrs(
      [
        ' name="Expr"',
        ' prop:user="$user.user.name"',
        ' prop:deep="$user.nested.body"',
        ' prop:fn="$user.fn"',
        ' prop:nil="$user.nil.x"',
        ' prop:missing="$missing.path"',
        ' prop:root="$"',
        ' prop:plain="$plain"',
        ' prop:badGetter="$withGetter.get"',
      ].join(''),
      state,
    );
    expect(parsed.props.user).toBe('Raw');
    expect(parsed.props.deep).toBe('deep');
    expect(typeof parsed.props.fn).toBe('function');
    expect(parsed.props.nil).toBeUndefined();
    expect(parsed.props.missing).toBeUndefined();
    expect(parsed.props.root).toBeUndefined();
    expect(parsed.props.plain).toBe('value');
    expect(parsed.props.badGetter).toBe('not-a-function');
  });

  it('logs malformed JSON prop values without throwing', () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
    const parsed = parseServerComponentAttrs(' name="Bad" prop:oops="{not-json"', {});
    expect(parsed.name).toBe('Bad');
    warn.mockRestore();
  });
});

describe('server component registry, render errors and inline branch', () => {
  it('validates registerServerComponent inputs and warns on overwrite', async () => {
    const warn = vi.spyOn(logger, 'warn').mockImplementation(() => {});
    expect(() => registerServerComponent(null as never)).toThrow();
    expect(() => registerServerComponent({ name: '', render: () => '' })).toThrow();
    expect(() =>
      registerServerComponent({ name: 'bad-render', render: 'nope' as never }),
    ).toThrow();

    const first = registerServerComponent(defineServerComponent('dup-sc', () => '<p>one</p>'));
    const second = registerServerComponent(defineServerComponent('dup-sc', () => '<p>two</p>'));
    expect(hasServerComponent('dup-sc')).toBe(true);
    expect(listServerComponents()).toContain('dup-sc');
    expect(warn).toHaveBeenCalled();
    second();
    first();
    expect(hasServerComponent('dup-sc')).toBe(false);
    warn.mockRestore();
  });

  it('handles non-Error throws, null and non-string render results', async () => {
    const thrown = registerServerComponent({
      name: 'throws-string',
      render: () => {
        throw 'plain-failure';
      },
    });
    expect(await renderServerComponent('throws-string')).toContain('plain-failure');
    thrown();

    const nullable = registerServerComponent({
      name: 'returns-null',
      render: () => null as never,
    });
    expect(await renderServerComponent('returns-null')).toBe(
      '<!--zenith-server-component:returns-null--><!--/zenith-server-component:returns-null-->',
    );
    nullable();

    const numeric = registerServerComponent({
      name: 'returns-number',
      render: () => 42 as never,
    });
    const rendered = await renderServerComponent('returns-number');
    expect(rendered).toContain('42');
    numeric();
  });

  it('renders inner content into props.children and nested tags in multiple passes', async () => {
    const inner = registerServerComponent(
      defineServerComponent('inner-sc', (props) => `<span>${String(props.children)}</span>`),
    );
    const outer = registerServerComponent(
      defineServerComponent(
        'outer-sc',
        () => '<zen-server-component name="inner-sc">nested</zen-server-component>',
      ),
    );
    const html = '<zen-server-component name="outer-sc"></zen-server-component>';
    const output = await inlineServerComponents(html, {});
    expect(output).toContain('<span>nested</span>');
    expect(await inlineServerComponents('<main>none</main>', {})).toBe('<main>none</main>');
    outer();
    inner();
    unregisterServerComponent('never-registered');
    expect(() => clearServerComponents()).not.toThrow();
  });
});
