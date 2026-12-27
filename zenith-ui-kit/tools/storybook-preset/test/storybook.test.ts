import { describe, it, expect } from 'vitest';
import { ZenStorybookPlugin } from '../src/index';

describe('ZenStorybookPlugin', () => {
  it('infers Storybook controls from argument value types', () => {
    expect(
      ZenStorybookPlugin.inferArgTypes({
        open: false,
        count: 3,
        config: { a: 1 },
        label: 'hello',
        empty: null,
      }),
    ).toEqual({
      open: { control: 'boolean' },
      count: { control: 'number' },
      config: { control: 'object' },
      label: { control: 'text' },
      empty: { control: 'text' },
    });
  });

  it('generates a CSF3 story with argTypes and non-object attributes in render', () => {
    const story = ZenStorybookPlugin.generateStory({
      tagName: 'zen-button',
      title: 'Components/Button',
      args: { label: 'Save', disabled: false, size: 2, meta: { x: 1 } },
    });
    expect(story).toContain("title: 'Components/Button'");
    expect(story).toContain('"meta": {');
    expect(story).toContain('"control": "object"');
    expect(story).toContain('export const Default = {');
    expect(story).toContain('<zen-button label="Save" disabled="false" size="2"></zen-button>');
    expect(story).not.toContain('meta="');
  });

  it('generates an attribute-free render when there are no args', () => {
    const story = ZenStorybookPlugin.generateStory({ tagName: 'zen-tag', title: 'Tag' });
    expect(story).toContain("render: () => '<zen-tag></zen-tag>'");
  });

  it('wraps story HTML in themed and directed decorators', () => {
    expect(ZenStorybookPlugin.createDecorator()('<x/>')).toBe(
      '<div dir="rtl" data-theme="light"><x/></div>',
    );
    expect(ZenStorybookPlugin.createDecorator('dark', false)('<x/>')).toBe(
      '<div dir="ltr" data-theme="dark"><x/></div>',
    );
  });
});
