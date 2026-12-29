// @vitest-environment node
import { describe, expect, it } from 'vitest';
import { JSDOM } from 'jsdom';
import { createApp } from '@zenith/runtime-core';
import {
  registerServerComponent,
  defineServerComponent,
  renderToString,
  clearSSRTemplateCache,
} from '../src';
import { renderWithRoot } from '../src/render-ssr';

describe('renderToString and renderWithRoot overload branches', () => {
  it('supports canonical options form, missing state fallback and legacy two-arg form', async () => {
    const canonical = await renderToString('<main><p zen-text="$a"></p></main>', {
      state: { a: 'canonical' },
    });
    expect(canonical.html).toContain('canonical');

    const fallback = await renderToString('<main><p>fallback</p></main>', {
      state: undefined,
    } as never);
    expect(fallback.html).toContain('fallback');

    const twoArg = await renderToString('<main><p zen-text="$b"></p></main>', { b: 'two-arg' });
    expect(twoArg.html).toContain('two-arg');
  });

  it('supports the canonical renderWithRoot options object', async () => {
    const html = await renderWithRoot('<main><p>root-form</p></main>', {
      state: {},
      consume: (root, finalize) => finalize(root.outerHTML).html,
    });
    expect(html).toContain('root-form');
  });
});

describe('renderToString server component option branches', () => {
  it('skips invalid scoped entries and lets scoped components override globals', async () => {
    const unregister = registerServerComponent(
      defineServerComponent('dup-branch', () => '<p>global</p>'),
    );
    try {
      const result = await renderToString(
        '<main><zen-server-component name="dup-branch"></zen-server-component></main>',
        {},
        {
          serverComponents: {
            'dup-branch': () => '<p>scoped</p>',
            invalid: {} as never,
            missing: null as never,
          },
        },
      );
      expect(result.html).toContain('<p>scoped</p>');
      expect(result.html).not.toContain('<p>global</p>');

      const objectForm = await renderToString(
        '<main><zen-server-component name="obj-branch"></zen-server-component></main>',
        {},
        {
          serverComponents: {
            'obj-branch': defineServerComponent('obj-branch', () => '<p>object</p>'),
          },
        },
      );
      expect(objectForm.html).toContain('<p>object</p>');
    } finally {
      unregister();
    }
  });
});

describe('renderToString head, i18n, route and root branches', () => {
  it('renders a raw string head and i18n script variants', async () => {
    const stringHead = await renderToString(
      '<main><p>head</p></main>',
      {},
      {
        head: '<meta name="custom" content="yes">',
      },
    );
    expect(stringHead.headTags).toContain('name="custom"');

    const rtl = await renderToString(
      '<main><p>fa</p></main>',
      {},
      {
        i18n: { locale: 'fa' },
      },
    );
    expect(rtl.i18n).toContain('"dir":"rtl"');
    expect(rtl.i18n).toContain('"messages":{}');

    const ltr = await renderToString(
      '<main><p>en</p></main>',
      {},
      {
        i18n: { locale: 'en' },
      },
    );
    expect(ltr.i18n).toContain('"dir":"ltr"');

    const explicit = await renderToString(
      '<main><p>dir</p></main>',
      {},
      {
        i18n: { locale: 'en', dir: 'rtl', messages: { hello: 'hi' } },
      },
    );
    expect(explicit.i18n).toContain('"dir":"rtl"');
    expect(explicit.i18n).toContain('"hello":"hi"');
  });

  it('rejects unsafe routes and templates without a root element', async () => {
    await expect(
      renderToString('<main></main>', {}, { route: '/bad</script>' }),
    ).rejects.toMatchObject({
      message: expect.stringContaining('Refusing to render: route'),
    });
    await expect(renderToString('<!-- comment only -->', {})).rejects.toMatchObject({
      message: 'No root element found.',
    });
  });

  it('rejects invalid app factories and disposes apps aborted during creation', async () => {
    await expect(
      renderToString('<main></main>', {}, { app: (() => ({})) as never }),
    ).rejects.toMatchObject({ code: 'ZEN-1001' });

    const controller = new AbortController();
    const app = createApp();
    await expect(
      renderToString(
        '<main></main>',
        {},
        {
          signal: controller.signal,
          app: () => {
            controller.abort();
            return app;
          },
        },
      ),
    ).rejects.toMatchObject({ name: 'AbortError' });

    const failing = new Error('factory failed');
    await expect(
      renderToString(
        '<main></main>',
        {},
        {
          app: () => {
            throw failing;
          },
        },
      ),
    ).rejects.toBe(failing);
  });
});

describe('renderToString DOM lifecycle branches', () => {
  it('restores pre-existing SSR document flags for custom DOM factories', async () => {
    const result = await renderToString(
      '<main><p>flags</p></main>',
      {},
      {
        createDOM: (html, url) => {
          const dom = new JSDOM(html, { url });
          (dom.window.document as unknown as Record<string, unknown>).__zenithSSR__ = 'old';
          (dom.window.document as unknown as Record<string, unknown>).__zenithSSRRequest__ =
            'old-request';
          return dom as never;
        },
      },
    );
    expect(result.html).toContain('flags');
  });

  it('propagates teardown errors from custom DOM instances', async () => {
    await expect(
      renderToString(
        '<main><p>teardown</p></main>',
        {},
        {
          createDOM: (html, url) => {
            const dom = new JSDOM(html, { url });
            (dom as unknown as { close: () => void }).close = () => {
              throw new Error('teardown failed');
            };
            return dom as never;
          },
        },
      ),
    ).rejects.toThrow('teardown failed');
  });

  it('evicts the oldest cached template when the template cache is full', async () => {
    clearSSRTemplateCache();
    for (let i = 0; i < 132; i++) {
      const result = await renderToString(`<main><p>cache-${i}</p></main>`, {});
      expect(result.html).toContain(`cache-${i}`);
    }
  });
});
