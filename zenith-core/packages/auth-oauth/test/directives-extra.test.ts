// packages/auth-oauth/test/directives-extra.test.ts
// @vitest-environment node
import { afterEach, describe, expect, it, vi } from 'vitest';
import {
  getActiveOAuthClient,
  processOAuthCallback,
  processOAuthLogin,
  processOAuthLogout,
  setActiveOAuthClient,
} from '../src/index';
import type { OAuthClient } from '../src/index';

function fakeElement(attrs: Record<string, string> = {}) {
  const listeners = new Map<string, (ev: Event) => void>();
  const map = new Map(Object.entries(attrs));
  return {
    getAttribute: (name: string) => map.get(name) ?? null,
    setAttribute: (name: string, value: string) => map.set(name, value),
    removeAttribute: (name: string) => map.delete(name),
    hasAttribute: (name: string) => map.has(name),
    addEventListener: (type: string, fn: (ev: Event) => void) => listeners.set(type, fn),
    removeEventListener: (type: string) => listeners.delete(type),
    click: () => listeners.get('click')?.({ preventDefault: vi.fn() } as unknown as Event),
    map,
  };
}

afterEach(() => {
  setActiveOAuthClient(null);
});

describe('@zenith/auth-oauth directives', () => {
  it('returns no-op cleanups when no active client is configured', () => {
    const el = fakeElement();
    expect(getActiveOAuthClient()).toBeNull();
    const cleanups = [
      processOAuthLogin(el as unknown as HTMLElement, ''),
      processOAuthLogout(el as unknown as HTMLElement, ''),
      processOAuthCallback(el as unknown as HTMLElement, ''),
    ];
    for (const cleanup of cleanups) {
      expect(typeof cleanup).toBe('function');
      cleanup();
    }
  });

  it('drives login/logout/callback through the active client', async () => {
    const login = vi.fn(async () => 'https://idp.example/auth?state=1');
    const logout = vi.fn();
    const handleCallback = vi.fn(async () => {
      throw new Error('ignored');
    });
    const client = { login, logout, handleCallback } as unknown as OAuthClient;
    setActiveOAuthClient(client);
    expect(getActiveOAuthClient()).toBe(client);

    const loginEl = fakeElement({
      'zen-oauth-scope': 'openid  profile',
      'zen-oauth-prompt': 'consent',
    });
    const disposeLogin = processOAuthLogin(loginEl as unknown as HTMLElement, '');
    loginEl.click();
    await vi.waitFor(() =>
      expect(loginEl.getAttribute('data-oauth-url')).toBe('https://idp.example/auth?state=1'),
    );
    expect(login).toHaveBeenCalledWith({ scopes: ['openid', 'profile'], prompt: 'consent' });
    expect(loginEl.hasAttribute('aria-busy')).toBe(false);
    disposeLogin();

    const logoutEl = fakeElement({ 'zen-oauth-federated': 'true' });
    const disposeLogout = processOAuthLogout(logoutEl as unknown as HTMLElement, '');
    logoutEl.click();
    expect(logout).toHaveBeenCalledWith({ federated: true });
    disposeLogout();

    const cbEl = fakeElement();
    const disposeCallback = processOAuthCallback(cbEl as unknown as HTMLElement, '');
    expect(handleCallback).toHaveBeenCalledTimes(1);
    await Promise.resolve();
    disposeCallback();
  });
});
