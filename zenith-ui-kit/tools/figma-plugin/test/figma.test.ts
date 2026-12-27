import { describe, it, expect, afterEach, vi } from 'vitest';
import { ZenFigmaPlugin } from '../src/index';
import { ZenThemeProvider } from '../../../shared/src/dx/zen-theme-provider';

const sample = {
  color: {
    primary: { $type: 'color', $value: '#0ea5e9' },
    secondary: { $value: '#f43f5e' },
  },
  spacing: { small: { $type: 'number', $value: 4 } },
  font: { family: { $value: 'Vazirmatn' } },
};

const tokens = [
  { name: 'color-primary', type: 'color' as const, value: '#0ea5e9' },
  { name: 'color-secondary', type: 'color' as const, value: '#f43f5e' },
  { name: 'spacing-small', type: 'number' as const, value: 4 },
  { name: 'font-family', type: 'string' as const, value: 'Vazirmatn' },
];

afterEach(() => {
  vi.unstubAllGlobals();
});

describe('ZenFigmaPlugin', () => {
  it('parses nested DT tokens and infers color/number/string types', () => {
    expect(ZenFigmaPlugin.parseFigmaTokens(sample)).toEqual(tokens);
  });

  it('accepts the same payload as a JSON string', () => {
    expect(ZenFigmaPlugin.parseFigmaTokens(JSON.stringify(sample))).toEqual(tokens);
  });

  it('converts tokens to sanitized CSS variables and appends px to numbers', () => {
    const css = ZenFigmaPlugin.toCssVariables([
      ...tokens,
      { name: 'Color.Primary Bold', type: 'color', value: '#fff' },
    ]);
    expect(css).toEqual({
      '--zen-color-primary': '#0ea5e9',
      '--zen-color-secondary': '#f43f5e',
      '--zen-spacing-small': '4px',
      '--zen-font-family': 'Vazirmatn',
      '--zen-color-primary-bold': '#fff',
    });
    expect(ZenFigmaPlugin.toCssVariables(tokens.slice(0, 1), '--x-')).toEqual({
      '--x-color-primary': '#0ea5e9',
    });
  });

  it('syncs primary/secondary colors to the theme and CSS vars onto the document root', () => {
    const setProperty = vi.fn();
    const removeProperty = vi.fn();
    vi.stubGlobal('document', {
      documentElement: { style: { setProperty, removeProperty } },
    });
    const css = ZenFigmaPlugin.syncToTheme(tokens);
    expect(ZenThemeProvider.get()).toMatchObject({ primary: '#0ea5e9', secondary: '#f43f5e' });
    expect(setProperty).toHaveBeenCalledWith('--zen-color-primary', '#0ea5e9');
    expect(setProperty).toHaveBeenCalledWith('--zen-spacing-small', '4px');
    expect(css['--zen-font-family']).toBe('Vazirmatn');
  });

  it('returns CSS variables without touching DOM when document is unavailable', () => {
    const css = ZenFigmaPlugin.syncToTheme(tokens);
    expect(css).toEqual({
      '--zen-color-primary': '#0ea5e9',
      '--zen-color-secondary': '#f43f5e',
      '--zen-spacing-small': '4px',
      '--zen-font-family': 'Vazirmatn',
    });
  });
});
