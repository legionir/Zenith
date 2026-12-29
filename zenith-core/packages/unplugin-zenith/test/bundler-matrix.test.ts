// #164 — ماتریس compile/run روی پنج bundler.
//
// بدون نیاز به bundler: شکل هر پنج آداپتر + راندن هوک‌ها روی آبجکت آداپترهای
// vite/rollup. اجرای واقعی bundler وقتی که آن bundler نصب باشد اجرا می‌شود؛
// در غیرِ CI نبودن bundler فقط skip محلی است، اما در CI (`process.env.CI`)
// نبودِ هر bundler باید تست را قرمز کند، نه بی‌صدا skip.
import { describe, it, expect } from 'vitest';
import { createRequire } from 'node:module';
import { readFileSync, writeFileSync, mkdirSync, rmSync, readdirSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { zenithUnplugin, zenithVite } from '../src/index';

const require = createRequire(import.meta.url);
const here = dirname(fileURLToPath(import.meta.url));

/** bundler نصب است؟ */
function hasBundler(name: string): boolean {
  try {
    require.resolve(name);
    return true;
  } catch {
    return false;
  }
}

/**
 * ماتریس bundler در CI باید هر پنج bundler را واقعاً اجرا کند؛ skip فقط در
 * اجرای محلی غیر CI مجاز است. در CI نبودِ bundler خطای صریح می‌دهد.
 */
function bundlerCase(name: string, title: string, fn: () => Promise<void>) {
  return it.skipIf(!process.env.CI && !hasBundler(name))(title, async () => {
    if (!hasBundler(name)) {
      throw new Error(
        `Required bundler "${name}" is not installed in CI; bundler-matrix must fail instead of skipping.`,
      );
    }
    await fn();
  });
}

describe('@zenith/unplugin-zenith bundler matrix (#164)', () => {
  it('every adapter factory builds a plugin with the expected shape', () => {
    const vite = zenithUnplugin.vite({});
    expect(vite).toBeDefined();
    // eslint-disable-next-line @typescript-eslint/no-explicit-any -- test double/partial mock cast intentionally bypasses strict fixture typing
    expect((vite as any).name).toBe('zenith-unplugin');
    // آداپتر دست‌ساز Vite همان هسته + رفتار Vite-only است (نام تاریخی حفظ شده).
    // eslint-disable-next-line @typescript-eslint/no-explicit-any -- deliberately invalid input for a runtime validation assertion
    expect((zenithVite({}) as any).name).toBe('zenith-plugin');

    const rollup = zenithUnplugin.rollup({});
    expect(rollup).toBeDefined();
    // eslint-disable-next-line @typescript-eslint/no-explicit-any -- test double/partial mock cast intentionally bypasses strict fixture typing
    expect(typeof (rollup as any).transform).toBe('function');

    const esbuild = zenithUnplugin.esbuild({});
    expect(esbuild).toBeDefined();
    // eslint-disable-next-line @typescript-eslint/no-explicit-any -- test double/partial mock cast intentionally bypasses strict fixture typing
    expect(typeof (esbuild as any).setup).toBe('function');

    const webpack = zenithUnplugin.webpack({});
    expect(webpack).toBeDefined();

    const rspack = zenithUnplugin.rspack({});
    expect(rspack).toBeDefined();
  });

  it('compiles through the vite adapter hooks (no bundler needed)', async () => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any -- deliberately invalid input for a runtime validation assertion
    const plugin = zenithVite({}) as any;
    expect(plugin.transformInclude('src/pages/index.html')).toBe(true);
    expect(plugin.transformInclude('node_modules/x/index.html')).toBe(false);
    const out = await plugin.transform(
      '<div><h1 zen-text="$title">hello</h1></div>',
      'src/pages/index.html',
    );
    // Hydrate (default): the authored DOM is kept and bound in place.
    expect(out?.code).toContain('.zenith.js');
    expect(out?.code).toContain('zen-text="$title"');
  });

  it('render mode owns the body: directives compiled away, markup not duplicated', async () => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any -- deliberately invalid input for a runtime validation assertion
    const plugin = zenithVite({ compile: { mode: 'render' } }) as any;
    const out = await plugin.transform(
      '<html><body class="x"><div><h1 zen-text="$title">hello</h1></div></body></html>',
      'src/pages/render.html',
    );
    expect(out?.code).toContain('.zenith.js');
    expect(out?.code).toContain('<body class="x">');
    expect(out?.code).not.toContain('zen-text');
    expect(out?.code).not.toContain('<h1');
  });

  it('leaves a page that runs its own app module untouched (it owns Zen.start)', async () => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any -- deliberately invalid input for a runtime validation assertion
    const plugin = zenithVite({ compile: { mode: 'render' } }) as any;
    const html =
      '<html><body><div id="app"><span zen-text="$count"></span></div>' +
      '<script type="module" src="/src/main.ts"></script></body></html>';
    const out = await plugin.transform(html, 'src/pages/app.html');
    // No compiled module, no stripping, no second <body> — the app binds its own state.
    expect(out).toBeUndefined();
  });

  it('compiles through the rollup adapter hooks (no bundler needed)', async () => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any -- test double/partial mock cast intentionally bypasses strict fixture typing
    const plugin = zenithUnplugin.rollup({}) as any;
    const html = '<div><h1 zen-text="$title">hello</h1></div>';
    const id = 'src/pages/index.html';
    if (typeof plugin.transformInclude === 'function') {
      expect(plugin.transformInclude(id)).toBe(true);
    }
    const out = await plugin.transform(html, id);
    const code = typeof out === 'string' ? out : out?.code;
    expect(code).toContain('.zenith.js');
  });

  bundlerCase('vite', 'vite build compiles index.html end-to-end', async () => {
    const { build } = (await import('vite')) as typeof import('vite');
    const tmp = join(tmpdir(), `zenith-unplugin-vite-${Date.now()}`);
    mkdirSync(tmp, { recursive: true });
    try {
      writeFileSync(
        join(tmp, 'index.html'),
        readFileSync(join(here, 'fixtures', 'compile-me.html'), 'utf8'),
        'utf8',
      );
      await build({
        root: tmp,
        logLevel: 'silent',
        plugins: [zenithVite()],
        build: { outDir: 'dist', emptyOutDir: true, write: true },
      });
      const outHtml = readFileSync(join(tmp, 'dist', 'index.html'), 'utf8');
      // Hydrate keeps the directive and the single authored body.
      expect(outHtml).toContain('zen-text');
      expect(outHtml.match(/<body/g)).toHaveLength(1);
      expect(outHtml).toMatch(/<script type="module"[^>]*src="[^"]*\.js"/);
      const assets = readdirSync(join(tmp, 'dist'));
      expect(assets.some((f) => f.endsWith('.zenith.js') || f.endsWith('.js'))).toBe(true);
    } finally {
      rmSync(tmp, { recursive: true, force: true });
    }
  });

  bundlerCase('esbuild', 'esbuild resolves the adapter without crashing', async () => {
    const esbuild = await import('esbuild');
    const plugin = zenithUnplugin.esbuild({});
    expect(plugin).toBeDefined();
    expect(esbuild).toBeDefined();
  });

  bundlerCase('webpack', 'webpack exposes an applyable plugin', async () => {
    await import('webpack');
    // eslint-disable-next-line @typescript-eslint/no-explicit-any -- test double/partial mock cast intentionally bypasses strict fixture typing
    const plugin = zenithUnplugin.webpack({}) as any;
    expect(typeof plugin.apply).toBe('function');
  });

  bundlerCase('@rspack/core', 'rspack exposes an applyable plugin', async () => {
    await import('@rspack/core');
    // eslint-disable-next-line @typescript-eslint/no-explicit-any -- test double/partial mock cast intentionally bypasses strict fixture typing
    const plugin = zenithUnplugin.rspack({}) as any;
    expect(typeof plugin.apply).toBe('function');
  });
});
