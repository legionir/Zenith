// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import {
  auth,
  canActivateRoute,
  clearAuthInternal,
  configureAuth,
  createAuth,
  fetchCurrentUser,
  getDefaultAuth,
  login,
  refreshToken,
  register,
  registerAuth,
  type Auth,
} from '../src/auth';

const USER = {
  id: 1,
  name: 'Sparse',
  email: 'sparse@example.test',
};
const config = { loginUrl: '/login', refreshUrl: '/refresh', meUrl: '/me', autoRefresh: false };
const tokens = { accessToken: 'A', refreshToken: 'R', expiresAt: Date.now() + 3_600_000 };
const response = (data: unknown, status = 200): Response =>
  ({ ok: status < 400, status, json: async () => data }) as Response;
const owned: Auth[] = [];
function client(extra: Parameters<typeof createAuth>[0] = config): Auth {
  const instance = createAuth(extra);
  owned.push(instance);
  return instance;
}

beforeEach(() => {
  localStorage.clear();
  clearAuthInternal();
});
afterEach(() => {
  for (const instance of owned.splice(0)) instance.dispose();
  clearAuthInternal();
  vi.unstubAllGlobals();
  localStorage.clear();
});

describe('functional auth compatibility view branches', () => {
  it('fills in missing roles, permissions and optional token fields', () => {
    const instance = client();
    registerAuth('default', instance);

    expect(auth.permissions.get()).toEqual([]);

    auth.user.set(USER as never);
    const user = auth.user.get();
    expect(user?.roles).toEqual([]);
    expect(user?.permissions).toEqual([]);

    auth.tokens.set({ accessToken: 'A' } as never);
    expect(auth.tokens.get()).toEqual({ accessToken: 'A' });

    auth.tokens.set(null);
    expect(auth.tokens.get()).toBeNull();
  });

  it('accepts a null candidate in configureAuth', () => {
    expect(() => configureAuth(null as never)).not.toThrow();
  });

  it('returns null from login when authentication fails or the user is missing', async () => {
    const instance = client();
    registerAuth('default', instance);
    vi.stubGlobal(
      'fetch',
      vi.fn(async () => response({}, 401)),
    );
    expect(await login({ email: USER.email, password: 'bad' })).toBeNull();

    vi.spyOn(instance, 'login').mockResolvedValue(true);
    expect(await login({ email: USER.email, password: 'ok' })).toBeNull();
  });

  it('maps sparse users returned from login', async () => {
    const instance = client();
    registerAuth('default', instance);
    vi.stubGlobal(
      'fetch',
      vi.fn(async () => response({ user: USER, tokens })),
    );
    const user = await login({ email: USER.email, password: 'ok' });
    expect(user).toEqual({ ...USER, roles: [], permissions: [] });
  });

  it('handles register failures, success with sparse users and missing user', async () => {
    const instance = client({ ...config, registerUrl: '/register' });
    registerAuth('default', instance);

    vi.stubGlobal(
      'fetch',
      vi.fn(async () => response({}, 401)),
    );
    expect(await register({ email: USER.email, password: 'bad' })).toBeNull();

    vi.stubGlobal(
      'fetch',
      vi.fn(async () => response({ user: USER, tokens })),
    );
    expect(await register({ email: USER.email, password: 'ok' })).toEqual({
      ...USER,
      roles: [],
      permissions: [],
    });

    clearAuthInternal();
    const next = client({ ...config, registerUrl: '/register' });
    registerAuth('default', next);
    vi.spyOn(next, 'register').mockResolvedValue(true);
    expect(await register({ email: USER.email, password: 'ok' })).toBeNull();
  });

  it('covers refresh token guard, cookie mode, failure and sparse responses', async () => {
    const instance = client();
    registerAuth('default', instance);
    await expect(refreshToken()).rejects.toThrow();

    auth.tokens.set(tokens);
    vi.stubGlobal(
      'fetch',
      vi.fn(async () => response({}, 500)),
    );
    expect(await refreshToken()).toBeNull();

    clearAuthInternal();
    const cookieInstance = client({ ...config, refreshMode: 'cookie' });
    registerAuth('default', cookieInstance);
    vi.spyOn(cookieInstance, 'refresh').mockImplementation(async () => {
      cookieInstance.signal.set({
        user: null,
        loading: false,
        isAuthenticated: false,
        token: 'B',
        refreshToken: null,
        tokenExpiry: null,
        error: null,
      });
      return true;
    });
    expect(await refreshToken()).toEqual({ accessToken: 'B' });

    clearAuthInternal();
    const emptyInstance = client({ ...config, refreshMode: 'cookie' });
    registerAuth('default', emptyInstance);
    vi.spyOn(emptyInstance, 'refresh').mockResolvedValue(true);
    expect(await refreshToken()).toBeNull();
  });

  it('covers fetchCurrentUser failure, sparse user and missing user', async () => {
    const instance = client();
    registerAuth('default', instance);
    expect(await fetchCurrentUser()).toBeNull();

    auth.tokens.set(tokens);
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string) =>
        url === '/me' ? response({ user: USER }) : response({ user: USER, tokens }),
      ),
    );
    expect(await fetchCurrentUser()).toEqual({ ...USER, roles: [], permissions: [] });

    vi.spyOn(instance, 'fetchUser').mockResolvedValue(true);
    instance.signal.set({
      user: null,
      loading: false,
      isAuthenticated: false,
      token: 'B',
      refreshToken: null,
      tokenExpiry: null,
      error: null,
    });
    expect(await fetchCurrentUser()).toBeNull();
  });

  it('evaluates every canActivateRoute guard branch', async () => {
    const instance = client({ ...config, loginPath: '/signin' });
    registerAuth('default', instance);

    expect(await canActivateRoute({ requiresAuth: true })).toEqual({
      allowed: false,
      redirectTo: '/signin',
    });
    expect(await canActivateRoute({ requiresAuth: true, redirectTo: '/x' })).toEqual({
      allowed: false,
      redirectTo: '/x',
    });

    auth.tokens.set(tokens);
    auth.user.set({ ...USER, roles: ['admin'], permissions: ['write'] } as never);

    expect(await canActivateRoute({ requiresAuth: true })).toEqual({ allowed: true });
    expect(await canActivateRoute({ roles: ['other'] })).toEqual({
      allowed: false,
      redirectTo: '/forbidden',
    });
    expect(await canActivateRoute({ roles: ['other'], redirectTo: '/r' })).toEqual({
      allowed: false,
      redirectTo: '/r',
    });
    expect(await canActivateRoute({ roles: ['admin'] })).toEqual({ allowed: true });
    expect(await canActivateRoute({ permissions: ['missing'] })).toEqual({
      allowed: false,
      redirectTo: '/forbidden',
    });
    expect(await canActivateRoute({ permissions: ['missing'], redirectTo: '/p' })).toEqual({
      allowed: false,
      redirectTo: '/p',
    });
    expect(await canActivateRoute({ permissions: ['write'] })).toEqual({ allowed: true });
    expect(await canActivateRoute({ canActivate: async () => false })).toEqual({
      allowed: false,
      redirectTo: undefined,
    });
    expect(await canActivateRoute({ canActivate: async () => true, redirectTo: '/z' })).toEqual({
      allowed: true,
    });
  });

  it('exposes the default instance through getDefaultAuth', () => {
    const instance = client();
    registerAuth('default', instance);
    expect(getDefaultAuth()).toBe(instance);
  });
});
