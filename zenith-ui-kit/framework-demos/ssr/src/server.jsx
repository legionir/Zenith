import { createServer } from 'node:http';
import { readFileSync, existsSync } from 'node:fs';
import { dirname, join, extname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { renderToString } from 'react-dom/server';
import { createTicketsBackend } from '../../shared/mock-api.js';
import App from './App.jsx';

const here = dirname(fileURLToPath(import.meta.url));
const distDir = join(here, '..', 'dist');
const port = Number(process.env.PORT || 4340);

const backend = createTicketsBackend({ latency: 0 });

async function mockJson(path, init) {
  const response = await backend.server.dispatch(new Request(`http://localhost${path}`, init));
  if (!response.ok) throw new Error(`Mock API ${path} failed with ${response.status}`);
  return response.json();
}

const MIME = {
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.map': 'application/json',
};

function escapeJson(value) {
  return JSON.stringify(value).replace(/</g, '\\u003c');
}

let htmlTemplate = '';
function loadTemplate() {
  if (!htmlTemplate) htmlTemplate = readFileSync(join(distDir, 'template.html'), 'utf8');
  return htmlTemplate;
}

const server = createServer(async (req, res) => {
  try {
    const url = new URL(req.url ?? '/', `http://localhost:${port}`);

    if (url.pathname.startsWith('/dist/')) {
      const rel = url.pathname.slice('/dist/'.length);
      if (rel.includes('..') || rel.includes('/') || rel.includes('\\')) {
        res.writeHead(400).end('Bad request');
        return;
      }
      const file = join(distDir, rel);
      if (!existsSync(file)) {
        res.writeHead(404).end('Not found');
        return;
      }
      res.writeHead(200, {
        'content-type': MIME[extname(file)] ?? 'application/octet-stream',
        'cache-control': 'no-store',
      });
      res.end(readFileSync(file));
      return;
    }

    if (url.pathname !== '/' && url.pathname !== '/index.html') {
      res.writeHead(404, { 'content-type': 'text/plain; charset=utf-8' });
      res.end('Not found');
      return;
    }

    // Server-side data: run the same @zenith/mock REST handlers in Node.
    backend.reset();
    const [meta, tickets, stats] = await Promise.all([
      mockJson('/api/meta'),
      mockJson('/api/tickets'),
      mockJson('/api/stats'),
    ]);
    const initial = { meta, tickets: tickets.items, stats };

    // Render the exact same React app on the server and hydrate it in the browser.
    const appHtml = renderToString(<App initial={initial} />);
    const html = loadTemplate()
      .replace('<!--ssr-outlet-->', appHtml)
      .replace('<!--ssr-data-->', `<script>window.__INITIAL_DATA__=${escapeJson(initial)}</script>`);
    res.writeHead(200, { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-store' });
    res.end(html);
  } catch (err) {
    res.writeHead(500, { 'content-type': 'text/plain; charset=utf-8' });
    res.end(String(err?.stack ?? err));
  }
});

server.listen(port, '127.0.0.1', () => {
  console.log(`[ssr] React SSR demo on http://127.0.0.1:${port}/`);
});
