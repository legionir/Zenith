// @vitest-environment node
import { afterEach, expect, it, vi } from 'vitest';
import { logger } from '@zenith/logger';
import { resetDeprecationWarnings } from '@zenith/errors';
import { createFetchHandler } from '../src';
afterEach(() => {
  vi.restoreAllMocks();
  resetDeprecationWarnings();
});
function diagnostics(): string[] {
  const messages: string[] = [];
  vi.spyOn(logger, 'warn').mockImplementation((...args: unknown[]) => {
    messages.push(String(args[0]));
  });
  return messages;
}
const request = (path = '/') => new Request(`https://edge.example${path}`);
it('accepts handler options without warning and warns once for legacy env/context calls', async () => {
  const messages = diagnostics();
  const handler = createFetchHandler({ template: '<main></main>', state: { name: 'x' } });
  const waited: Promise<unknown>[] = [];
  const canonical = await handler(request('/canonical'), {
    env: { token: 'canonical' },
    executionContext: { waitUntil: (task) => void waited.push(task) },
  });
  expect(canonical.status).toBe(200);
  expect(await canonical.text()).toContain('x');
  expect(messages.some((message) => message.includes('ZEN-DEPR-109'))).toBe(false);
  const legacy = await handler(request('/legacy'), { token: 'legacy' });
  expect(legacy.status).toBe(200);
  expect(await legacy.text()).toContain('x');
  const legacyContext = await handler(request('/legacy-context'), undefined, {
    waitUntil: (task) => void waited.push(task),
  });
  expect(legacyContext.status).toBe(200);
  expect(await legacyContext.text()).toContain('x');
  await Promise.all(waited);
  expect(messages.filter((message) => message.includes('ZEN-DEPR-109'))).toHaveLength(1);
});
