import { describe, it, expect } from 'vitest';
import { mkdtempSync, writeFileSync, readFileSync, readdirSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { build } from 'vite';
import zenithPluginDefault, {
  zenithPlugin,
  PLUGIN_VERSION,
  ZENITH_PLUGIN_OPTIONS_DEFAULTS,
  resolveZenithPluginOptions,
} from '../src/index';

describe('@zenith/vite-plugin facade', () => {
  it('exposes a default plugin factory and facade metadata', () => {
    expect(typeof zenithPluginDefault).toBe('function');
    expect(zenithPluginDefault).toBe(zenithPlugin);
    expect(typeof PLUGIN_VERSION).toBe('string');
    expect(PLUGIN_VERSION.length).toBeGreaterThan(0);
    expect(ZENITH_PLUGIN_OPTIONS_DEFAULTS).toBeTruthy();
    expect(resolveZenithPluginOptions()).toEqual(resolveZenithPluginOptions({}));
  });

  it('returns a named plugin with the expected Vite hooks', () => {
    const plugin = zenithPlugin();
    expect(plugin.name).toBe('zenith-plugin');
    expect(plugin.enforce).toBe('pre');
    expect(typeof plugin.transform).toBe('function');
    expect(typeof plugin.transformIndexHtml).toBe('object');
    expect(typeof plugin.configResolved).toBe('function');
    expect(typeof plugin.outputOptions).toBe('function');
  });

  it('builds a small Vite fixture with the plugin', async () => {
    const tmp = mkdtempSync(join(tmpdir(), 'zenith-vite-plugin-'));
    try {
      writeFileSync(
        join(tmp, 'index.html'),
        '<!doctype html><html><body><div><h1 zen-text="$title">hello</h1></div></body></html>',
        'utf8',
      );
      await build({
        root: tmp,
        logLevel: 'silent',
        plugins: [zenithPlugin()],
        build: { outDir: 'dist', emptyOutDir: true, write: true },
      });
      const outHtml = readFileSync(join(tmp, 'dist', 'index.html'), 'utf8');
      expect(outHtml).toContain('zen-text');
      expect(outHtml.match(/<body/g)).toHaveLength(1);
      const assets = readdirSync(join(tmp, 'dist'));
      expect(assets.some((file) => file.endsWith('.js'))).toBe(true);
    } finally {
      rmSync(tmp, { recursive: true, force: true });
    }
  });
});
