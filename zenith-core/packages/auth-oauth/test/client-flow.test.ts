// packages/auth-oauth/test/client-flow.test.ts
// @vitest-environment node
import { afterEach, describe, expect, it, vi } from 'vitest';
import {
  createOAuthClient,
  oauthAuthAdapter,
  parseJwt,
  validateClaims,
  verifyIdToken,
  base64url,
  type OAuthClientOptions,
} from '../src/index';

const ISSUER = 'https://idp.example.com';
const DOC = {
  authorization_endpoint: `${ISSUER}/auth`,
  token_endpoint: `${ISSUER}/token`,
  jwks_uri: `${ISSUER}/jwks`,
};

const enc = new TextEncoder();

function b64json(value: unknown): string {
  return base64url(enc.encode(JSON.stringify(value)));
}

async function generateRsa(hash: 'SHA-256' | 'SHA-384' | 'SHA-512' = 'SHA-256') {
  const pair = await crypto.subtle.generateKey(
    {
      name: 'RSASSA-PKCS1-v1_5',
      modulusLength: 2048,
      publicExponent: new Uint8Array([1, 0, 1]),
      hash,
    },
    true,
    ['sign', 'verify'],
  );
  const jwk = await crypto.subtle.exportKey('jwk', pair.publicKey);
  return { privateKey: pair.privateKey, jwk };
}

async function generateEc(curve: 'P-256' | 'P-384', hash: 'SHA-256' | 'SHA-384') {
  const pair = await crypto.subtle.generateKey({ name: 'ECDSA', namedCurve: curve }, true, [
    'sign',
    'verify',
  ]);
  const jwk = await crypto.subtle.exportKey('jwk', pair.publicKey);
  return { privateKey: pair.privateKey, jwk };
}

async function signJwt(
  header: Record<string, unknown>,
  payload: Record<string, unknown>,
  privateKey: CryptoKey,
  algName: 'RSASSA-PKCS1-v1_5' | 'ECDSA',
  hash: 'SHA-256' | 'SHA-384' | 'SHA-512',
): Promise<string> {
  const input = `${b64json(header)}.${b64json(payload)}`;
  const signature = await crypto.subtle.sign(
    algName === 'ECDSA' ? { name: 'ECDSA', hash } : { name: 'RSASSA-PKCS1-v1_5' },
    privateKey,
    enc.encode(input),
  );
  return `${input}.${base64url(new Uint8Array(signature))}`;
}

function jsonResponse(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), { status });
}

function baseOptions(overrides: Partial<OAuthClientOptions> = {}): OAuthClientOptions {
  return {
    issuer: ISSUER,
    clientId: 'zen-app',
    redirectUri: 'http://localhost/cb',
    ...overrides,
  };
}

afterEach(() => {
  delete (globalThis as { window?: unknown }).window;
});

describe('@zenith/auth-oauth full client flows', () => {
  it('discovers lazily, builds login URL with extra params and no PKCE when disabled', async () => {
    let calls = 0;
    const fetchImpl = vi.fn(async (input: RequestInfo | URL) => {
      calls += 1;
      expect(String(input)).toBe(`${ISSUER}/.well-known/openid-configuration`);
      return jsonResponse(DOC);
    });
    const client = createOAuthClient(
      baseOptions({
        pkce: false,
        extraParams: { audience: 'api://zen', acr_values: 'mfa' },
        fetchImpl: fetchImpl as unknown as typeof fetch,
      }),
    );
    expect(client.status.get()).toBe('idle');
    const url = await client.login({ prompt: 'login', loginHint: 'user@example.com' });
    expect(calls).toBe(1);
    const params = new URL(url).searchParams;
    expect(params.get('audience')).toBe('api://zen');
    expect(params.get('acr_values')).toBe('mfa');
    expect(params.get('prompt')).toBe('login');
    expect(params.get('login_hint')).toBe('user@example.com');
    expect(params.has('code_challenge')).toBe(false);
    expect(client.status.get()).toBe('awaiting-redirect');
    expect(client.user.get()).toBeNull();
    expect(client.idTokenClaims.get()).toBeNull();

    // Second login reuses the cached discovery document.
    await client.login();
    expect(calls).toBe(1);
    client.dispose();
  });

  it('uses explicit endpoints without issuer and handles callback failures', async () => {
    const fetchImpl = vi.fn(async (input: RequestInfo | URL) => {
      if (String(input) === `${ISSUER}/token`) {
        return new Response('nope', { status: 500 });
      }
      return jsonResponse(DOC);
    });
    const client = createOAuthClient({
      authorizationEndpoint: `${ISSUER}/auth`,
      tokenEndpoint: `${ISSUER}/token`,
      jwksUri: `${ISSUER}/jwks`,
      endSessionEndpoint: `${ISSUER}/end`,
      clientId: 'zen-app',
      redirectUri: 'http://localhost/cb',
      fetchImpl: fetchImpl as unknown as typeof fetch,
    });
    const loginUrl = await client.login();
    const state = new URL(loginUrl).searchParams.get('state')!;

    await expect(
      client.handleCallback(`http://localhost/cb?code=1&state=${state}`),
    ).rejects.toMatchObject({
      code: 'ZEN-2102',
    });

    // state is single use even after a failed exchange
    await expect(
      client.handleCallback(`http://localhost/cb?code=1&state=${state}`),
    ).rejects.toMatchObject({
      code: 'ZEN-2101',
    });
    client.dispose();

    const expired = createOAuthClient({
      issuer: ISSUER,
      clientId: 'zen-app',
      redirectUri: 'http://localhost/cb',
      stateTtl: -1,
      fetchImpl: (async () => jsonResponse(DOC)) as unknown as typeof fetch,
    });
    const expiredUrl = await expired.login();
    const expiredState = new URL(expiredUrl).searchParams.get('state')!;
    await expect(
      expired.handleCallback(`http://localhost/cb?code=1&state=${expiredState}`),
    ).rejects.toMatchObject({ code: 'ZEN-2101' });
    expired.dispose();

    const noUrl = createOAuthClient(
      baseOptions({ fetchImpl: (async () => jsonResponse(DOC)) as unknown as typeof fetch }),
    );
    await expect(noUrl.handleCallback()).rejects.toMatchObject({ code: 'ZEN-2105' });
    noUrl.dispose();

    const exchangeThrows = createOAuthClient(
      baseOptions({
        pkce: false,
        fetchImpl: (async (input: RequestInfo | URL) => {
          if (String(input) === `${ISSUER}/token`) throw new Error('network');
          return jsonResponse(DOC);
        }) as unknown as typeof fetch,
      }),
    );
    const throwUrl = await exchangeThrows.login();
    const throwState = new URL(throwUrl).searchParams.get('state')!;
    await expect(
      exchangeThrows.handleCallback(`http://localhost/cb?code=1&state=${throwState}`),
    ).rejects.toMatchObject({ code: 'ZEN-2102' });
    exchangeThrows.dispose();

    const missingAccess = createOAuthClient(
      baseOptions({
        pkce: false,
        fetchImpl: (async (input: RequestInfo | URL) => {
          if (String(input) === `${ISSUER}/token`) return jsonResponse({ token_type: 'Bearer' });
          return jsonResponse(DOC);
        }) as unknown as typeof fetch,
      }),
    );
    const missingUrl = await missingAccess.login();
    const missingState = new URL(missingUrl).searchParams.get('state')!;
    await expect(
      missingAccess.handleCallback(`http://localhost/cb?code=1&state=${missingState}`),
    ).rejects.toMatchObject({ code: 'ZEN-2102' });
    missingAccess.dispose();
  });

  it('exchanges code, verifies a signed RS256 id_token against JWKS, refreshes and logs out', async () => {
    const { privateKey, jwk } = await generateRsa();
    let nonce = '';
    let tokenRequests = 0;
    const fetchImpl = vi.fn(async (input: RequestInfo | URL, init?: RequestInit) => {
      const url = String(input);
      if (url.endsWith('/.well-known/openid-configuration')) return jsonResponse(DOC);
      if (url.endsWith('/jwks')) return jsonResponse({ keys: [{ ...jwk, kid: 'k1' }] });
      if (url.endsWith('/token')) {
        const body = init?.body as URLSearchParams;
        if (body.get('grant_type') === 'authorization_code') {
          const idToken = await signJwt(
            { alg: 'RS256', kid: 'k1' },
            {
              iss: ISSUER,
              aud: 'zen-app',
              exp: Math.floor(Date.now() / 1000) + 3600,
              sub: 'user-1',
              name: 'Ada',
              email: 'ada@example.com',
              nonce,
            },
            privateKey,
            'RSASSA-PKCS1-v1_5',
            'SHA-256',
          );
          tokenRequests += 1;
          return jsonResponse({
            access_token: 'AT-1',
            refresh_token: 'RT-1',
            token_type: 'Bearer',
            expires_in: 3600,
            scope: 'openid profile',
            id_token: idToken,
          });
        }
        tokenRequests += 1;
        const newId = await signJwt(
          { alg: 'RS256', kid: 'k1' },
          {
            iss: ISSUER,
            aud: 'zen-app',
            exp: Math.floor(Date.now() / 1000) + 7200,
            sub: 'user-1',
            nonce: 'unused-on-refresh',
          },
          privateKey,
          'RSASSA-PKCS1-v1_5',
          'SHA-256',
        );
        return jsonResponse({
          access_token: 'AT-2',
          token_type: 'Bearer',
          expires_in: 7200,
          id_token: newId,
        });
      }
      return new Response('unexpected', { status: 404 });
    });
    const client = createOAuthClient(
      baseOptions({
        endSessionEndpoint: `${ISSUER}/end`,
        fetchImpl: fetchImpl as unknown as typeof fetch,
      }),
    );
    const loginUrl = await client.login();
    const params = new URL(loginUrl).searchParams;
    nonce = params.get('nonce')!;

    const tokens = await client.handleCallback(
      `http://localhost/cb?code=abc&state=${params.get('state')}`,
    );
    expect(tokens).toMatchObject({
      accessToken: 'AT-1',
      refreshToken: 'RT-1',
      tokenType: 'Bearer',
      scope: 'openid profile',
    });
    expect(tokens.expiresAt).toBeGreaterThan(Date.now());
    expect(client.getAccessToken()).toBe('AT-1');
    expect(client.status.get()).toBe('authenticated');
    expect(client.idTokenClaims.get()).toMatchObject({ sub: 'user-1', nonce });
    expect(client.user.get()).toMatchObject({
      sub: 'user-1',
      name: 'Ada',
      email: 'ada@example.com',
    });

    const refreshed = await client.refresh();
    expect(refreshed.accessToken).toBe('AT-2');
    expect(refreshed.refreshToken).toBe('RT-1');
    expect(refreshed.scope).toBe('openid profile');
    expect(refreshed.idToken).toBeTruthy();
    expect(client.getAccessToken()).toBe('AT-2');
    expect(client.idTokenClaims.get()).toMatchObject({ sub: 'user-1', nonce: 'unused-on-refresh' });
    expect(tokenRequests).toBe(2);

    const assigned: string[] = [];
    (globalThis as { window?: unknown }).window = {
      location: { assign: (url: string) => assigned.push(url), href: 'http://localhost/cb' },
    };
    client.logout({ federated: true });
    expect(assigned).toEqual([`${ISSUER}/end?client_id=zen-app`]);
    expect(client.getAccessToken()).toBeNull();
    expect(client.user.get()).toBeNull();
    expect(client.idTokenClaims.get()).toBeNull();
    expect(client.status.get()).toBe('idle');
    expect(Symbol.dispose).toBeDefined();
    (client as unknown as Record<symbol, () => void>)[Symbol.dispose]!();
    client.dispose();
  });

  it('handles token exchange without id_token and refresh failures', async () => {
    let mode: 'ok' | 'status' | 'throw' = 'ok';
    const fetchImpl = vi.fn(async (input: RequestInfo | URL, init?: RequestInit) => {
      const url = String(input);
      if (url.endsWith('/.well-known/openid-configuration')) return jsonResponse(DOC);
      if (url.endsWith('/token')) {
        const body = init?.body as URLSearchParams;
        if (body.get('grant_type') === 'authorization_code') {
          return jsonResponse({
            access_token: 'AT-1',
            refresh_token: 'RT-1',
            token_type: 'MAC',
            expires_in: 120,
          });
        }
        if (mode === 'throw') throw new Error('refresh network');
        if (mode === 'status') return new Response('bad', { status: 401 });
        return jsonResponse({ access_token: 'AT-2', expires_in: 60 });
      }
      return new Response('unexpected', { status: 404 });
    });
    const client = createOAuthClient(
      baseOptions({ fetchImpl: fetchImpl as unknown as typeof fetch, silentRenew: false }),
    );
    const loginUrl = await client.login();
    const state = new URL(loginUrl).searchParams.get('state')!;
    const tokens = await client.handleCallback(`http://localhost/cb?code=1&state=${state}`);
    expect(tokens.tokenType).toBe('MAC');
    expect(tokens.idToken).toBeUndefined();
    expect(client.user.get()).toBeNull();

    mode = 'status';
    await expect(client.refresh()).rejects.toMatchObject({ code: 'ZEN-2104' });
    mode = 'throw';
    await expect(client.refresh()).rejects.toMatchObject({ code: 'ZEN-2104' });
    mode = 'ok';
    const refreshed = await client.refresh();
    expect(refreshed.accessToken).toBe('AT-2');
    expect(refreshed.tokenType).toBe('Bearer');
    expect(refreshed.refreshToken).toBe('RT-1');
    client.logout();
    await expect(client.refresh()).rejects.toMatchObject({ code: 'ZEN-2104' });
    client.dispose();
  });

  it('schedules silent renew and marks error when renewal fails', async () => {
    let tokenCalls = 0;
    let failRefresh = false;
    const fetchImpl = vi.fn(async (input: RequestInfo | URL, init?: RequestInit) => {
      const url = String(input);
      if (url.endsWith('/.well-known/openid-configuration')) return jsonResponse(DOC);
      if (url.endsWith('/token')) {
        tokenCalls += 1;
        const body = init?.body as URLSearchParams;
        if (body.get('grant_type') === 'authorization_code') {
          return jsonResponse({
            access_token: 'AT-short',
            refresh_token: 'RT-1',
            expires_in: 1,
          });
        }
        if (failRefresh) return new Response('fail', { status: 400 });
        return jsonResponse({ access_token: 'AT-renewed', expires_in: 3600 });
      }
      return new Response('unexpected', { status: 404 });
    });
    const client = createOAuthClient(
      baseOptions({
        fetchImpl: fetchImpl as unknown as typeof fetch,
        renewBefore: 60_000,
      }),
    );
    const loginUrl = await client.login();
    const state = new URL(loginUrl).searchParams.get('state')!;
    await client.handleCallback(`http://localhost/cb?code=1&state=${state}`);
    await vi.waitFor(() => expect(client.getAccessToken()).toBe('AT-renewed'), {
      timeout: 2000,
    });
    expect(tokenCalls).toBe(2);
    client.dispose();

    failRefresh = true;
    const failing = createOAuthClient(
      baseOptions({
        fetchImpl: fetchImpl as unknown as typeof fetch,
        renewBefore: 60_000,
      }),
    );
    const secondUrl = await failing.login();
    const secondState = new URL(secondUrl).searchParams.get('state')!;
    await failing.handleCallback(`http://localhost/cb?code=2&state=${secondState}`);
    await vi.waitFor(() => expect(failing.status.get()).toBe('error'), { timeout: 2000 });
    failing.dispose();
  });

  it('adapter handles missing provide and verifyIdToken validates JWKS signing keys', async () => {
    const client = createOAuthClient(baseOptions());
    const plugin = oauthAuthAdapter(client);
    expect(() => plugin.install({})).not.toThrow();
    const cleanup = plugin.install({ provide: () => {} });
    cleanup();

    const { privateKey, jwk } = await generateRsa();
    const nowSec = Math.floor(Date.now() / 1000);
    const claims = { iss: ISSUER, aud: 'zen-app', exp: nowSec + 300, sub: 'u1' };
    const token = await signJwt(
      { alg: 'RS256', kid: 'rsa-1' },
      claims,
      privateKey,
      'RSASSA-PKCS1-v1_5',
      'SHA-256',
    );
    const jwksFetch = (async () =>
      jsonResponse({ keys: [{ ...jwk, kid: 'rsa-1' }] })) as unknown as typeof fetch;
    await expect(
      verifyIdToken(token, {
        audience: 'zen-app',
        jwksUri: `${ISSUER}/jwks`,
        fetchImpl: jwksFetch,
      }),
    ).resolves.toMatchObject({ sub: 'u1' });

    const badSig = `${token.slice(0, token.lastIndexOf('.') + 1)}AAAA`;
    await expect(
      verifyIdToken(badSig, {
        audience: 'zen-app',
        jwksUri: `${ISSUER}/jwks`,
        fetchImpl: jwksFetch,
      }),
    ).rejects.toMatchObject({ code: 'ZEN-2102' });

    // No jwksUri skips signature verification (legacy claim-only flow).
    await expect(verifyIdToken(token, { audience: 'zen-app' })).resolves.toMatchObject({
      sub: 'u1',
    });

    // Header defaults to RS256 and falls back to the first key when kid is absent.
    const tokenNoKid = await signJwt({}, claims, privateKey, 'RSASSA-PKCS1-v1_5', 'SHA-256');
    await expect(
      verifyIdToken(tokenNoKid, {
        audience: 'zen-app',
        jwksUri: `${ISSUER}/jwks`,
        fetchImpl: jwksFetch,
      }),
    ).resolves.toMatchObject({ sub: 'u1' });

    // RS384/RS512 and ES256/ES384 paths.
    for (const [alg, hash] of [
      ['RS384', 'SHA-384'],
      ['RS512', 'SHA-512'],
    ] as const) {
      const key = await generateRsa(hash);
      const signed = await signJwt(
        { alg, kid: 'k' },
        claims,
        key.privateKey,
        'RSASSA-PKCS1-v1_5',
        hash,
      );
      const keyFetch = (async () =>
        jsonResponse({ keys: [{ ...key.jwk, kid: 'k' }] })) as unknown as typeof fetch;
      await expect(
        verifyIdToken(signed, {
          audience: 'zen-app',
          jwksUri: `${ISSUER}/jwks`,
          fetchImpl: keyFetch,
        }),
      ).resolves.toMatchObject({ sub: 'u1' });
    }
    for (const [curve, alg, hash] of [
      ['P-256', 'ES256', 'SHA-256'],
      ['P-384', 'ES384', 'SHA-384'],
    ] as const) {
      const ec = await generateEc(curve, hash);
      const signed = await signJwt({ alg, kid: 'ec-1' }, claims, ec.privateKey, 'ECDSA', hash);
      const ecFetch = (async () =>
        jsonResponse({ keys: [{ ...ec.jwk, kid: 'ec-1' }] })) as unknown as typeof fetch;
      await expect(
        verifyIdToken(signed, {
          audience: 'zen-app',
          jwksUri: `${ISSUER}/jwks`,
          fetchImpl: ecFetch,
        }),
      ).resolves.toMatchObject({ sub: 'u1' });
      const tampered = `${signed.slice(0, signed.lastIndexOf('.') + 1)}AAAA`;
      await expect(
        verifyIdToken(tampered, {
          audience: 'zen-app',
          jwksUri: `${ISSUER}/jwks`,
          fetchImpl: ecFetch,
        }),
      ).rejects.toMatchObject({ code: 'ZEN-2102' });
    }

    const unsupported = await signJwt(
      { alg: 'HS256', kid: 'k' },
      claims,
      privateKey,
      'RSASSA-PKCS1-v1_5',
      'SHA-256',
    );
    await expect(
      verifyIdToken(unsupported, {
        audience: 'zen-app',
        jwksUri: `${ISSUER}/jwks`,
        fetchImpl: jwksFetch,
      }),
    ).rejects.toMatchObject({ code: 'ZEN-2102' });

    const failingJwks = {
      throw: vi.fn(async () => {
        throw new Error('offline');
      }),
      status: vi.fn(async () => new Response('no', { status: 503 })),
      format: vi.fn(async () => jsonResponse({ nope: true })),
      empty: vi.fn(async () => jsonResponse({ keys: [] })),
    };
    await expect(
      verifyIdToken(token, {
        audience: 'zen-app',
        jwksUri: `${ISSUER}/jwks`,
        fetchImpl: failingJwks.throw as unknown as typeof fetch,
      }),
    ).rejects.toMatchObject({ code: 'ZEN-2102' });
    await expect(
      verifyIdToken(token, {
        audience: 'zen-app',
        jwksUri: `${ISSUER}/jwks`,
        fetchImpl: failingJwks.status as unknown as typeof fetch,
      }),
    ).rejects.toMatchObject({ code: 'ZEN-2102' });
    await expect(
      verifyIdToken(token, {
        audience: 'zen-app',
        jwksUri: `${ISSUER}/jwks`,
        fetchImpl: failingJwks.format as unknown as typeof fetch,
      }),
    ).rejects.toMatchObject({ code: 'ZEN-2102' });
    await expect(
      verifyIdToken(token, {
        audience: 'zen-app',
        jwksUri: `${ISSUER}/jwks`,
        fetchImpl: failingJwks.empty as unknown as typeof fetch,
      }),
    ).rejects.toMatchObject({ code: 'ZEN-2102' });
  });

  it('rejects malformed JWT segments and incomplete claims', () => {
    expect(() => parseJwt('a.b.c')).toThrow();
    expect(() => parseJwt(`${b64json({ alg: 'RS256' })}.not-json.sig`)).toThrow();
    const now = 1_700_000_000;
    expect(() =>
      validateClaims({ aud: 'zen-app' }, { audience: 'zen-app', now: now * 1000 }),
    ).toThrow();
    expect(() =>
      validateClaims(
        { iss: 'x', aud: 'zen-app', exp: now + 100, nbf: now + 1000 },
        {
          issuer: 'y',
          audience: 'zen-app',
          now: now * 1000,
        },
      ),
    ).toThrow();
    expect(() =>
      validateClaims(
        { iss: 'x', aud: 'zen-app', exp: now + 100 },
        {
          audience: 'zen-app',
          now: now * 1000,
        },
      ),
    ).not.toThrow();
  });
});
