// Server-side data source: runs the shared @zenith/mock REST handlers directly in Node.
import { createTicketsBackend } from '../../shared/mock-api.bundle.mjs';

// Next.js dev server reloads modules; keep one backend per Node process.
const globalStore = globalThis;
const backend = (globalStore.__zenithTicketsBackend ??= createTicketsBackend({ latency: 0 }));

async function mockJson(path) {
  const response = await backend.server.dispatch(new Request(`http://localhost${path}`));
  if (!response.ok) throw new Error(`Mock API ${path} failed with ${response.status}`);
  return response.json();
}

export async function getInitialData() {
  backend.reset();
  const [meta, tickets, stats] = await Promise.all([
    mockJson('/api/meta'),
    mockJson('/api/tickets'),
    mockJson('/api/stats'),
  ]);
  return { meta, tickets: tickets.items, stats };
}
