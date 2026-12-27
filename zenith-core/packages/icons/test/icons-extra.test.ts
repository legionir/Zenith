// packages/icons/test/icons-extra.test.ts
// @vitest-environment jsdom
/* global document */
import { describe, it, expect } from 'vitest';
import {
  registerIcons,
  getIcon,
  hasIcon,
  listIcons,
  unregisterIcon,
  renderIcon,
  sanitizeIconBody,
  processIcon,
} from '../src/index';

describe('@zenith/icons invalid inputs and escaping', () => {
  it('returns empty output for missing icons and ignores repeated cleanup', () => {
    expect(hasIcon('definitely-missing')).toBe(false);
    expect(getIcon('definitely-missing')).toBeNull();
    expect(renderIcon('definitely-missing')).toBe('');
    expect(unregisterIcon('definitely-missing')).toBe(false);

    const undo = registerIcons({ temp: { body: '<path d="M0 0"/>' } });
    expect(listIcons()).toContain('temp');
    undo();
    undo();
    expect(hasIcon('temp')).toBe(false);
  });

  it('escapes labels in attributes/title and strips event handlers', () => {
    registerIcons({
      '<bad>': { body: '<path d="M0 0" onclick="alert(1)" ONLOAD="x()"/>' },
    });
    const body = sanitizeIconBody(getIcon('<bad>')!.body);
    expect(body).not.toMatch(/onclick|ONLOAD/i);

    const html = renderIcon('<bad>', {
      label: 'A & <B> "quoted"',
      title: 'x',
    });
    expect(html).toContain('aria-label="A &amp; &lt;B> &quot;quoted&quot;"');
    expect(html).toContain('<title>A &amp; &lt;B&gt; "quoted"</title>');
    expect(html).not.toContain('onclick');
    unregisterIcon('<bad>');
  });

  it('processIcon is a no-op for empty names and survives unknown icons', () => {
    const el = document.createElement('span');
    el.setAttribute('zen-icon', 'unknown-icon');
    document.body.appendChild(el);
    const disposeEmpty = processIcon(el, '   ');
    expect(el.innerHTML).toBe('');
    disposeEmpty();

    const dispose = processIcon(el, 'unknown-icon');
    expect(el.innerHTML).toBe('');
    expect(el.hasAttribute('zen-icon')).toBe(false);
    dispose();
    expect(el.innerHTML).toBe('');
  });
});
