// Server-side initial data: runs the shared @zenith/mock REST handlers in Nitro.
import { createTicketsBackend } from '../../../shared/mock-api.bundle.mjs';

let backend: ReturnType<typeof createTicketsBackend> | undefined;

function getBackend() {
  if (!backend) backend = createTicketsBackend({ latency: 0 });
  return backend;
}

async function mockJson(path: string) {
  const response = await getBackend().server.dispatch(new Request(`http://localhost${path}`));
  if (!response.ok) throw new Error(`Mock API ${path} failed with ${response.status}`);
  return response.json();
}

export default defineEventHandler(async () => {
  const b = getBackend();
  b.reset();
  const [meta, tickets, stats] = await Promise.all([
    mockJson('/api/meta'),
    mockJson('/api/tickets'),
    mockJson('/api/stats'),
  ]);
  return { meta, tickets: tickets.items, stats };
});
