// Static server for the built framework demos.
// Usage: node scripts/serve.mjs [--port 4330] [--only react]
import { createServer } from 'node:http';
import { existsSync, readFileSync, statSync, readdirSync } from 'node:fs';
import { join, resolve, extname, sep, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const demosRoot = resolve(here, '..');
const args = process.argv.slice(2);
const portIdx = args.indexOf('--port');
const port = Number(portIdx >= 0 ? args[portIdx + 1] : process.env.PORT || 4330);
const onlyIdx = args.indexOf('--only');
const only = onlyIdx >= 0 ? args[onlyIdx + 1] : '';

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.ico': 'image/x-icon',
  '.map': 'application/json',
  '.woff2': 'font/woff2',
};

const NAMES = ['angular', 'react', 'vue', 'lit', 'web-components', 'svelte', 'solid'];

function angularRoot() {
  for (const candidate of [
    join(demosRoot, 'angular', 'dist', 'angular', 'browser'),
    join(demosRoot, 'angular', 'dist', 'browser'),
    join(demosRoot, 'angular', 'dist'),
  ]) {
    if (existsSync(join(candidate, 'index.html'))) return candidate;
  }
  return null;
}

function demoAvailable(name) {
  if (name === 'angular') return Boolean(angularRoot());
  return existsSync(join(demosRoot, name, 'index.html')) && existsSync(join(demosRoot, name, 'dist', 'app.js'));
}

function resolveDemoRoot(name) {
  if (name === 'angular') return angularRoot();
  return join(demosRoot, name);
}

function listDemos() {
  return NAMES.filter((name) => (only ? name === only : true)).filter(demoAvailable);
}

function renderIndex() {
  const links = listDemos()
    .map((name) => {
      const root = resolveDemoRoot(name);
      const html = root ? readFileSync(join(root, 'index.html'), 'utf8') : '';
      const title = /<title>([^<]+)<\/title>/.exec(html)?.[1] ?? name;
      return `<li><a href="/${name}/">${title} <span dir="ltr">(${name})</span></a></li>`;
    })
    .join('\n');
  return `<!doctype html>
<html lang="fa" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>دموهای فریم‌ورکی Zenith</title>
<style>
  body { font-family: Vazirmatn, Tahoma, sans-serif; background: #09090b; color: #e4e4e7; margin: 0; padding: 3rem 1.25rem; }
  main { max-width: 760px; margin: 0 auto; }
  h1 { font-size: 1.35rem; margin-bottom: 0.4rem; }
  p { color: #a1a1aa; font-size: 0.85rem; line-height: 1.8; }
  ul { list-style: none; padding: 0; margin-top: 1.5rem; display: grid; gap: 0.75rem; }
  a { display: block; background: #121214; border: 1px solid #27272a; color: #c7d2fe; text-decoration: none; border-radius: 0.75rem; padding: 1rem 1.1rem; font-size: 0.9rem; }
  a:hover { border-color: #6366f1; }
  li.ssr { background: #121214; border: 1px solid #27272a; border-radius: 0.75rem; padding: 0.85rem 1.1rem; font-size: 0.85rem; line-height: 1.9; }
  code { background: #18181b; border-radius: 0.35rem; padding: 0.1rem 0.35rem; font-size: 0.78rem; }
  span { color: #71717a; font-size: 0.75rem; }
  .ssr-title { margin-top: 2rem; font-size: 1rem; }
</style>
</head>
<body>
<main>
  <h1>دموهای فریم‌ورکی Zenith</h1>
  <p>میز پشتیبانی یکسان با API شبیه‌سازی‌شدهٔ <span dir="ltr">@zenith/mock</span> در فریم‌ورک‌های مختلف. برای ساخت مجدد: <span dir="ltr">npm run frameworks:build</span></p>
  <ul>${links}</ul>
  <h2 class="ssr-title">دموهای SSR (سرور اختصاصی)</h2>
  <p>این سه دمو سرور Node خودشان را دارند و در این سرور استاتیک سرو نمی‌شوند؛ با اسکریپت‌های پوشهٔ خودشان یا <span dir="ltr">smoke.mjs</span> اجرا می‌شوند:</p>
  <ul>
    <li class="ssr"><span dir="ltr">ssr</span> — React 19 SSR — <code>cd ssr &amp;&amp; npm run build &amp;&amp; npm run serve</code> → <span dir="ltr">http://127.0.0.1:4340/</span> — تست: <code>node e2e/smoke.mjs ssr</code></li>
    <li class="ssr"><span dir="ltr">next</span> — Next.js App Router — <code>cd next &amp;&amp; npm run build &amp;&amp; npm run serve</code> → <span dir="ltr">http://127.0.0.1:4340/</span> — تست: <code>node e2e/smoke.mjs next</code></li>
    <li class="ssr"><span dir="ltr">nuxt</span> — Nuxt 4 — <code>cd nuxt &amp;&amp; npm run build &amp;&amp; npm run serve</code> → <span dir="ltr">http://127.0.0.1:4340/</span> — تست: <code>node e2e/smoke.mjs nuxt</code></li>
  </ul>
</main>
</body>
</html>`;
}

const server = createServer((req, res) => {
  try {
    const url = new URL(req.url ?? '/', `http://localhost:${port}`);
    const pathname = decodeURIComponent(url.pathname);

    if (pathname === '/' || pathname === '/index.html') {
      res.writeHead(200, { 'content-type': MIME['.html'] });
      res.end(renderIndex());
      return;
    }

    if (pathname.includes('..') || pathname.includes('\0')) {
      res.writeHead(400, { 'content-type': 'text/plain; charset=utf-8' });
      res.end('Bad request');
      return;
    }

    const segments = pathname.split('/').filter(Boolean);
    const name = segments[0];
    if (!NAMES.includes(name)) {
      res.writeHead(404, { 'content-type': 'text/plain; charset=utf-8' });
      res.end('Not found');
      return;
    }
    const demoRoot = resolveDemoRoot(name);
    if (!demoRoot) {
      res.writeHead(404, { 'content-type': 'text/plain; charset=utf-8' });
      res.end(`Demo ${name} is not built yet`);
      return;
    }
    let rel = segments.slice(1).join('/');
    if (pathname.endsWith('/') || rel === '') {
      if (!pathname.endsWith('/')) {
        res.writeHead(302, { location: pathname + '/' });
        res.end();
        return;
      }
      rel = 'index.html';
    }
    let filePath = resolve(demoRoot, rel);
    if (filePath !== demoRoot && !filePath.startsWith(demoRoot + sep)) {
      res.writeHead(403, { 'content-type': 'text/plain; charset=utf-8' });
      res.end('Forbidden');
      return;
    }
    if (existsSync(filePath) && statSync(filePath).isDirectory()) {
      filePath = join(filePath, 'index.html');
    }
    if (!existsSync(filePath) || !statSync(filePath).isFile()) {
      res.writeHead(404, { 'content-type': 'text/plain; charset=utf-8' });
      res.end('Not found');
      return;
    }
    const type = MIME[extname(filePath).toLowerCase()] ?? 'application/octet-stream';
    res.writeHead(200, { 'content-type': type, 'cache-control': 'no-store' });
    res.end(readFileSync(filePath));
  } catch (err) {
    res.writeHead(500, { 'content-type': 'text/plain; charset=utf-8' });
    res.end(String(err?.message ?? err));
  }
});

server.listen(port, () => {
  console.log(`[demos] serving framework demos on http://localhost:${port}`);
  for (const name of listDemos()) console.log(`  http://localhost:${port}/${name}/`);
});
