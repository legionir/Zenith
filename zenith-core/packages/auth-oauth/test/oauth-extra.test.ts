// packages/auth-oauth/test/oauth-extra.test.ts
// @vitest-environment node
import { describe, it, expect, vi } from 'vitest';
import {
  createOAuthClient,
  discover,
  parseJwt,
  validateClaims,
  verifyIdToken,
  base64url,
} from '../src/index';

const ISSUER = 'https://idp.example.com';

const DOC = {
  authorization_endpoint: `${ISSUER}/auth`,
  token_endpoint: `${ISSUER}/token`,
  jwks_uri: `${ISSUER}/jwks`,
};

function makeJwt(header: Record<string, unknown>, payload: Record<string, unknown>): string {
  const b64 = (o: unknown): string => base64url(new TextEncoder().encode(JSON.stringify(o)));
  return `${b64(header)}.${b64(payload)}.${base64url(new TextEncoder().encode('sig'))}`;
}

describe('@zenith/auth-oauth invalid inputs and failures', () => {
  it('discover rejects incomplete discovery docs and malformed JSON with ZEN-2103', async () => {
    const incomplete = vi.fn(
      async () => new Response(JSON.stringify({ authorization_endpoint: `${ISSUER}/auth` })),
    );
    await expect(discover(ISSUER, incomplete as unknown as typeof fetch)).rejects.toMatchObject({
      code: 'ZEN-2103',
    });

    const malformed = vi.fn(async () => new Response('not-json'));
    await expect(discover(ISSUER, malformed as unknown as typeof fetch)).rejects.toMatchObject({
      code: 'ZEN-2103',
    });

    const failing = vi.fn(async () => {
      throw new Error('network');
    });
    await expect(discover(ISSUER, failing as unknown as typeof fetch)).rejects.toMatchObject({
      code: 'ZEN-2103',
    });
  });

  it('parseJwt and validateClaims reject malformed, expired and mismatched tokens', () => {
    expect(() => parseJwt('not-a-jwt')).toThrow();
    expect(() => parseJwt('a.b')).toThrow();

    const now = 1_700_000_000;
    const validClaims = {
      iss: ISSUER,
      aud: ['other', 'zen-app'],
      exp: now + 300,
      nbf: now - 10,
      nonce: 'n1',
      sub: 'user-1',
    };
    expect(() =>
      validateClaims(validClaims, {
        issuer: ISSUER,
        audience: 'zen-app',
        expectedNonce: 'n1',
        now: now * 1000,
      }),
    ).not.toThrow();

    expect(() =>
      validateClaims(
        { ...validClaims, iss: 'https://evil.example' },
        {
          issuer: ISSUER,
          audience: 'zen-app',
          now: now * 1000,
        },
      ),
    ).toThrow();
    expect(() =>
      validateClaims(
        { ...validClaims, aud: 'someone-else' },
        {
          audience: 'zen-app',
          now: now * 1000,
        },
      ),
    ).toThrow();
    expect(() =>
      validateClaims(
        { ...validClaims, exp: now - 3600 },
        {
          audience: 'zen-app',
          now: now * 1000,
        },
      ),
    ).toThrow();
    expect(() =>
      validateClaims(
        { ...validClaims, nbf: now + 3600 },
        {
          audience: 'zen-app',
          now: now * 1000,
        },
      ),
    ).toThrow();
    expect(() =>
      validateClaims(
        { ...validClaims, nonce: 'other' },
        {
          audience: 'zen-app',
          expectedNonce: 'n1',
          now: now * 1000,
        },
      ),
    ).toThrow();
  });

  it('client rejects missing endpoints/disposed state and callback errors', async () => {
    const noIssuer = createOAuthClient({
      clientId: 'zen-app',
      redirectUri: 'http://localhost/cb',
      fetchImpl: (async () => new Response(JSON.stringify(DOC))) as unknown as typeof fetch,
    });
    await expect(noIssuer.login()).rejects.toMatchObject({ code: 'ZEN-2103' });
    noIssuer.dispose();

    const client = createOAuthClient({
      issuer: ISSUER,
      clientId: 'zen-app',
      redirectUri: 'http://localhost/cb',
      fetchImpl: (async () => new Response(JSON.stringify(DOC))) as unknown as typeof fetch,
    });
    await expect(
      client.handleCallback('http://localhost/cb?state=s&error=access_denied'),
    ).rejects.toMatchObject({ code: 'ZEN-2105' });
    await expect(client.handleCallback('http://localhost/cb?code=abc')).rejects.toMatchObject({
      code: 'ZEN-2101',
    });
    client.dispose();
    await expect(client.login()).rejects.toMatchObject({ code: 'ZEN-2102' });
    client.dispose(); // idempotent

    const brokenToken = makeJwt({ alg: 'none' }, { sub: 'u' });
    await expect(
      verifyIdToken(brokenToken, { audience: 'zen-app', now: 1_700_000_000_000 }),
    ).rejects.toMatchObject({ code: 'ZEN-2102' });
  });
});
