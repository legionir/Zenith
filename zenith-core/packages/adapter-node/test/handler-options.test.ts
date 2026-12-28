// @vitest-environment node
import { createServer, type Server } from 'node:http';
import { afterEach, expect, it, vi } from 'vitest';
import { createApp } from '@zenith/runtime-core';
import { logger } from '@zenith/logger';
import { resetDeprecationWarnings } from '@zenith/errors';
import { createNodeHandler } from '../src';
const servers: Server[] = [];
afterEach(async () => {
  vi.restoreAllMocks();
  resetDeprecationWarnings();
  await Promise.all(
    servers
      .splice(0)
      .map(
        (server) =>
          new Promise<void>((resolve, reject) =>
            server.close((error) => (error ? reject(error) : resolve())),
          ),
      ),
  );
});
function diagnostics(): string[] {
  const messages: string[] = [];
  vi.spyOn(logger, 'warn').mockImplementation((...args: unknown[]) => {
    messages.push(String(args[0]));
  });
  return messages;
}
function listen(handler: Parameters<typeof createServer>[0]): Promise<string> {
  const server = createServer(handler);
  servers.push(server);
  return new Promise((resolve, reject) => {
    server.once('error', reject);
    server.listen(0, '127.0.0.1', () => {
      const address = server.address();
      if (!address || typeof address === 'string')
        return reject(new Error('expected a TCP address'));
      resolve(`http://127.0.0.1:${address.port}`);
    });
  });
}
it('accepts { res } handler options without warning and warns once for legacy (req, res) calls', async () => {
  const messages = diagnostics();
  const handler = createNodeHandler({
    template: '<main><!--zen-outlet--><h1 zen-text="title"></h1></main>',
    app: () => createApp(),
    state: { title: 'Options' },
  });
  const base = await listen((req, res) => {
    if (req.url === '/legacy') void handler(req, res);
    else void handler(req, { res });
  });
  const canonical = await fetch(`${base}/canonical`);
  expect(canonical.status).toBe(200);
  expect(await canonical.text()).toContain('Options');
  expect(messages.some((message) => message.includes('ZEN-DEPR-110'))).toBe(false);
  for (let index = 0; index < 2; index++) {
    const legacy = await fetch(`${base}/legacy`);
    expect(legacy.status).toBe(200);
    expect(await legacy.text()).toContain('Options');
  }
  expect(messages.filter((message) => message.includes('ZEN-DEPR-110'))).toHaveLength(1);
});
