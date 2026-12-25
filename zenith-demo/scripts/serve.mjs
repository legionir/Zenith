// scripts/serve.mjs — static server for the Zenith Demo product.
//
// Serves the five applied demos on http://127.0.0.1:8090 and mounts the built
// zenith-core packages at /packages/* (run `npm run build` in ../zenith-core
// first). A small /api/products mock backs the ecommerce demo.
import { createServer } from 'node:http';
import { existsSync, readFileSync, statSync } from 'node:fs';
import { join, resolve, extname, sep, dirname, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';

const DEMO_ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const CORE_PACKAGES = resolve(DEMO_ROOT, '..', 'zenith-core', 'packages');
const args = process.argv.slice(2);
const portArgIdx = args.indexOf('--port');
const PORT = Number(portArgIdx >= 0 ? args[portArgIdx + 1] : process.env.PORT || 8090);

const PRODUCTS = [
  { id: 1, title: 'کتاب TypeScript', price: 250000 },
  { id: 2, title: 'دوره آنلاین', price: 1500000 },
  { id: 3, title: 'ماوس گیمینگ', price: 850000 },
  { id: 7, title: 'کیبورد مکانیکی', price: 1200000 },
];

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.cjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.map': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.ico': 'image/x-icon',
};

function within(base, target) {
  return target === base || target.startsWith(base + sep);
}

function sendJson(res, status, body) {
  res.writeHead(status, { 'content-type': MIME['.json'], 'cache-control': 'no-store' });
  res.end(JSON.stringify(body));
}

function serveFile(res, filePath) {
  if (existsSync(filePath) && statSync(filePath).isDirectory()) {
    const index = join(filePath, 'index.html');
    if (existsSync(index)) return serveFile(res, index);
  }
  if (!existsSync(filePath) || !statSync(filePath).isFile()) {
    res.writeHead(404, { 'content-type': 'text/plain; charset=utf-8' });
    res.end('Not found');
    return;
  }
  const type = MIME[extname(filePath).toLowerCase()] ?? 'application/octet-stream';
  res.writeHead(200, { 'content-type': type, 'cache-control': 'no-store' });
  res.end(readFileSync(filePath));
}

const server = createServer((req, res) => {
  try {
    const url = new URL(req.url ?? '/', 'http://127.0.0.1:' + PORT);
    const requestPath = decodeURIComponent(url.pathname);

    if (requestPath === '/favicon.ico') {
      res.writeHead(204).end();
      return;
    }
    if (requestPath === '/api/products' || requestPath.startsWith('/api/products/')) {
      const id = requestPath === '/api/products' ? null : requestPath.slice('/api/products/'.length);
      const found = id === null ? PRODUCTS : PRODUCTS.find((p) => String(p.id) === id);
      if (found === undefined) return sendJson(res, 404, { message: 'Not found' });
      return sendJson(res, 200, found);
    }
    if (requestPath.includes('..') || requestPath.includes('\0')) {
      res.writeHead(400, { 'content-type': 'text/plain; charset=utf-8' });
      res.end('Bad request');
      return;
    }

    if (requestPath.startsWith('/packages/')) {
      const target = resolve(CORE_PACKAGES, '.' + requestPath.slice('/packages'.length));
      if (!within(CORE_PACKAGES, target)) {
        res.writeHead(403, { 'content-type': 'text/plain; charset=utf-8' });
        res.end('Forbidden');
        return;
      }
      serveFile(res, target);
      return;
    }

    const target = resolve(DEMO_ROOT, '.' + requestPath);
    if (!within(DEMO_ROOT, target)) {
      res.writeHead(403, { 'content-type': 'text/plain; charset=utf-8' });
      res.end('Forbidden');
      return;
    }
    serveFile(res, target);
  } catch (err) {
    res.writeHead(500, { 'content-type': 'text/plain; charset=utf-8' });
    res.end('Server error: ' + (err instanceof Error ? err.message : String(err)));
  }
});

server.listen(PORT, '127.0.0.1', () => {
  console.log('[zenith-demo] serving ' + DEMO_ROOT);
  console.log('[zenith-demo] http://127.0.0.1:' + PORT + '/');
});
