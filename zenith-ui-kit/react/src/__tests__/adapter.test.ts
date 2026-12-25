import { describe, expect, it, vi } from 'vitest';
import { ZenReactAdapter } from '../adapter';

describe('ZenReactAdapter.mapProps (legacy bridge compat)', () => {
  it('maps className to class and onZen* to data-listener-*', () => {
    const handler = () => undefined;
    const mapped = ZenReactAdapter.mapProps({ className: 'btn', onZenChange: handler });
    expect(mapped['class']).toBe('btn');
    expect(mapped['data-listener-zen-change']).toBe(handler);
  });

  it('passes other props through unchanged', () => {
    expect(ZenReactAdapter.mapProps({ variant: 'primary', id: 'x' })).toEqual({
      variant: 'primary',
      id: 'x',
    });
  });
});

describe('ZenReactAdapter.eventNameFromProp', () => {
  it('converts onZen* to kebab zen-* events', () => {
    expect(ZenReactAdapter.eventNameFromProp('onZenChange')).toBe('zen-change');
    expect(ZenReactAdapter.eventNameFromProp('onZenDialogOpen')).toBe('zen-dialog-open');
    expect(ZenReactAdapter.eventNameFromProp('onZenComplete')).toBe('zen-complete');
  });

  it('converts standard handlers to native events', () => {
    expect(ZenReactAdapter.eventNameFromProp('onChange')).toBe('change');
    expect(ZenReactAdapter.eventNameFromProp('onInput')).toBe('input');
    expect(ZenReactAdapter.eventNameFromProp('onRemove')).toBe('remove');
    expect(ZenReactAdapter.eventNameFromProp('onClick')).toBe('click');
  });

  it('returns null for non-event props', () => {
    expect(ZenReactAdapter.eventNameFromProp('variant')).toBeNull();
    expect(ZenReactAdapter.eventNameFromProp('children')).toBeNull();
  });
});

describe('ZenReactAdapter.splitProps', () => {
  it('puts primitives into attributes, booleans use true/false semantics', () => {
    const split = ZenReactAdapter.splitProps({
      variant: 'primary',
      disabled: true,
      loading: false,
      value: 42,
      'data-testid': 'btn',
      'aria-label': 'probe',
    });
    expect(split.attributes).toEqual({
      variant: 'primary',
      disabled: 'true',
      value: '42',
      'data-testid': 'btn',
      'aria-label': 'probe',
    });
    expect(split.properties).toEqual({});
    expect(split.listeners).toEqual({});
  });

  it('normalises camelCase props to kebab attributes', () => {
    const split = ZenReactAdapter.splitProps({ pageSize: 20, stickyHeader: true });
    expect(split.attributes['page-size']).toBe('20');
    expect(split.attributes['sticky-header']).toBe('true');
  });

  it('keeps default-on flags given as string "false"', () => {
    const split = ZenReactAdapter.splitProps({ overlay: 'false' });
    expect(split.attributes.overlay).toBe('false');
  });

  it('puts objects/arrays/functions into properties', () => {
    const columns = [{ key: 'name', label: 'Name' }];
    const data = [{ name: 'a' }];
    const renderItem = () => '<div/>';
    const split = ZenReactAdapter.splitProps({ columns, data, renderItem });
    expect(split.properties.columns).toBe(columns);
    expect(split.properties.data).toBe(data);
    expect(split.properties.renderItem).toBe(renderItem);
    expect('columns' in split.attributes).toBe(false);
  });

  it('collects on* functions as listeners', () => {
    const onChange = vi.fn();
    const onZenComplete = vi.fn();
    const split = ZenReactAdapter.splitProps({ onChange, onZenComplete });
    expect(split.listeners.change).toBe(onChange);
    expect(split.listeners['zen-complete']).toBe(onZenComplete);
  });

  it('routes style to reactProps and strips children/key/ref', () => {
    const style = { color: 'red' };
    const split = ZenReactAdapter.splitProps({ style, children: 'x' });
    expect(split.reactProps.style).toBe(style);
    expect('children' in split.attributes).toBe(false);
    expect('children' in split.properties).toBe(false);
  });
});

describe('ZenReactAdapter.getInfo / register', () => {
  it('reports framework info and registers components', () => {
    const info = ZenReactAdapter.getInfo();
    expect(info.framework).toBe('react');
    expect(info.customElementPrefix).toBe('zen-');
    expect(info.componentTags).toContain('zen-button');
    expect(() => info.register()).not.toThrow();
    expect(customElements.get('zen-button')).toBeTruthy();
  });
});
