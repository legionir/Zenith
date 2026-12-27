import { describe, expect, it } from 'vitest';
import {
  defineServerComponent,
  makeCloseMarker,
  makeOpenMarker,
  registerServerComponent,
  renderServerComponent,
  unregisterServerComponent,
} from '../src';

describe('renderServerComponent comment escaping', () => {
  it('escapes ampersands, tag delimiters, and comment terminators in render errors', async () => {
    const name = 'escape-error';
    const unregister = registerServerComponent(
      defineServerComponent(name, () => {
        throw new Error('--> <img src=x onerror=alert(1)> & more');
      }),
    );
    try {
      const result = await renderServerComponent(name);
      const expectedMessage = '- -&gt; &lt;img src=x onerror=alert(1)&gt; &amp; more';
      expect(result).toBe(
        `${makeOpenMarker(name)}<!-- server-component-error: ${expectedMessage} -->${makeCloseMarker(name)}`,
      );
      const prefix = '<!-- server-component-error: ';
      const start = result.indexOf(prefix) + prefix.length;
      const comment = result.slice(start, result.indexOf(' -->', start));
      expect(comment).toBe(expectedMessage);
      expect(comment).not.toContain('<');
      expect(comment).not.toContain('>');
      expect(comment).not.toContain('--');
    } finally {
      unregister();
      unregisterServerComponent(name);
    }
  });

  it('escapes HTML-sensitive characters in unregistered component names', async () => {
    const name = 'missing<name>&x';
    const result = await renderServerComponent(name);
    const safeName = 'missing&lt;name&gt;&amp;x';
    expect(result).toContain(`<!-- ERROR: server component "${safeName}" not registered -->`);
    expect(result).not.toContain(`"${name}"`);
  });

  it('keeps normal server component markers unchanged', async () => {
    const name = 'plain-card';
    const unregister = registerServerComponent(defineServerComponent(name, () => '<p>ok</p>'));
    try {
      await expect(renderServerComponent(name)).resolves.toBe(
        `${makeOpenMarker(name)}<p>ok</p>${makeCloseMarker(name)}`,
      );
    } finally {
      unregister();
      unregisterServerComponent(name);
    }
  });
});
