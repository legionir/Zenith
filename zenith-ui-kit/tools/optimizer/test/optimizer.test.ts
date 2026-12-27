import { describe, it, expect } from 'vitest';
import {
  ZenTreeShaker,
  ZenCodeSplitter,
  ZenImageOptimizer,
  ZenFontSubset,
  ZenCriticalCSS,
} from '../src/index';

describe('ZenTreeShaker', () => {
  it('collects unique sorted zen tags and builds the matching import statement', () => {
    const res = ZenTreeShaker.scanUsedTags([
      '<zen-button></zen-button><zen-card /><zen-button></zen-button>',
      '<div><zen-date-picker></zen-date-picker></div>',
    ]);
    expect(res.usedTags).toEqual(['zen-button', 'zen-card', 'zen-date-picker']);
    expect(res.importStatement).toBe(
      "import { ZenButton, ZenCard, ZenDatePicker } from '@zenith/components';",
    );
  });

  it('returns an empty result when no zen tags are used', () => {
    expect(ZenTreeShaker.scanUsedTags(['<div>plain</div>'])).toEqual({
      usedTags: [],
      importStatement: '',
    });
  });
});

describe('ZenCodeSplitter', () => {
  it('groups routes by first path segment and falls back to root', () => {
    expect(
      ZenCodeSplitter.planChunks([
        { path: '/dashboard' },
        { path: '/dashboard/stats' },
        { path: '/settings/users' },
        { path: '' },
      ]),
    ).toEqual([
      { chunkName: 'chunk-dashboard', routes: ['/dashboard', '/dashboard/stats'] },
      { chunkName: 'chunk-settings', routes: ['/settings/users'] },
      { chunkName: 'chunk-root', routes: [''] },
    ]);
  });
});

describe('ZenImageOptimizer', () => {
  it('builds responsive srcset URLs with the right query separator and format', () => {
    expect(ZenImageOptimizer.buildResponsiveSrcSet('a.png')).toBe(
      'a.png?w=320&fm=webp 320w, a.png?w=640&fm=webp 640w, a.png?w=1024&fm=webp 1024w',
    );
    expect(ZenImageOptimizer.buildResponsiveSrcSet('a.png?v=1', [640], 'avif')).toBe(
      'a.png?v=1&w=640&fm=avif 640w',
    );
  });

  it('returns null when the runtime lacks image APIs', async () => {
    const blob = new Blob(['x'], { type: 'image/png' });
    await expect(ZenImageOptimizer.optimizeImageBlob(blob)).resolves.toBeNull();
  });
});

describe('ZenFontSubset', () => {
  it('extracts unique sorted glyphs and always includes Farsi digits', () => {
    const glyphs = Array.from(ZenFontSubset.extractUsedGlyphs('سلام 12'));
    expect(new Set(glyphs).size).toBe(glyphs.length);
    expect(glyphs).toEqual([...glyphs].sort());
    expect(glyphs).toContain('س');
    expect(glyphs).toContain('۱');
    expect(glyphs).toContain('۹');
  });

  it('merges contiguous code points into unicode-range and emits @font-face CSS', () => {
    expect(ZenFontSubset.toUnicodeRange('ABC')).toBe('U+41-43, U+6F0-6F9');
    const css = ZenFontSubset.buildFontFaceCss('Vazirmatn', '/f.woff2', 'A');
    expect(css).toContain("font-family: 'Vazirmatn'");
    expect(css).toContain("url('/f.woff2') format('woff2')");
    expect(css).toContain('font-display: swap');
    expect(css).toContain('unicode-range: U+41, U+6F0-6F9;');
  });
});

describe('ZenCriticalCSS', () => {
  it('keeps base selectors and only the rules matching the given HTML', () => {
    const css = [
      ':root{--zen:1}',
      '.used{color:red}',
      '#hero{display:block}',
      'zen-card{margin:0}',
      '.unused{color:blue}',
      'button{color:green}',
    ].join('\n');
    const html = '<div id="hero" class="used"><zen-card></zen-card></div>';
    const critical = ZenCriticalCSS.extractCriticalCss(css, html);
    expect(critical).toContain(':root{--zen:1}');
    expect(critical).toContain('.used{color:red}');
    expect(critical).toContain('#hero{display:block}');
    expect(critical).toContain('zen-card{margin:0}');
    expect(critical).not.toContain('.unused');
    expect(critical).not.toContain('button{');
  });
});
