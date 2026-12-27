// End-to-end smoke tests for the framework demos.
// Launches one headless Chrome, serves the built demos with scripts/serve.mjs,
// and walks the same support-desk contract in every framework.
//
// Usage: node e2e/smoke.mjs [demo ...] [--port 4331]
// Env: PLAYWRIGHT_BROWSER_PATH (default /usr/bin/google-chrome)
import { spawn } from 'node:child_process';
import { existsSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';

const here = dirname(fileURLToPath(import.meta.url));
const demosRoot = resolve(here, '..');
const uiKitRoot = resolve(demosRoot, '..');
const require = createRequire(resolve(uiKitRoot, 'package.json'));
const { chromium } = require('playwright');

const args = process.argv.slice(2);
const portIdx = args.indexOf('--port');
const port = Number(portIdx >= 0 ? args[portIdx + 1] : 4331);
const names = args.filter((arg, i) => !arg.startsWith('--') && !(portIdx >= 0 && i === portIdx + 1));
const ALL = ['angular', 'react', 'vue', 'lit', 'svelte', 'solid', 'ssr', 'next', 'nuxt'];
const selected = names.length > 0 ? names : ALL;

// SSR demos run their own Node server instead of the static server.
const SSR_SERVERS = {
  ssr: {
    ready: resolve(demosRoot, 'ssr', 'dist', 'server.mjs'),
    args: () => ['dist/server.mjs'],
    env: (p) => ({ PORT: String(p) }),
  },
  next: {
    ready: resolve(demosRoot, 'next', '.next', 'BUILD_ID'),
    args: (p) => [resolve(uiKitRoot, 'node_modules', 'next', 'dist', 'bin', 'next'), 'start', '-p', String(p), '-H', '127.0.0.1'],
    env: (p) => ({ PORT: String(p) }),
  },
  nuxt: {
    ready: resolve(demosRoot, 'nuxt', '.output', 'server', 'index.mjs'),
    args: () => ['.output/server/index.mjs'],
    env: (p) => ({ PORT: String(p), HOST: '127.0.0.1', NITRO_PORT: String(p), NITRO_HOST: '127.0.0.1' }),
  },
};
const extraServers = [];
const demoUrls = {};

async function startSsrServers() {
  let offset = 10;
  for (const name of selected) {
    const cfg = SSR_SERVERS[name];
    if (!cfg) continue;
    const p = port + offset;
    offset += 1;
    if (!existsSync(cfg.ready)) {
      console.log(`- ${name}: not built, skipped`);
      continue;
    }
    const child = spawn(process.execPath, cfg.args(p), {
      cwd: resolve(demosRoot, name),
      env: { ...process.env, ...cfg.env(p) },
      stdio: ['ignore', 'pipe', 'pipe'],
    });
    let log = '';
    child.stdout.on('data', (chunk) => (log += chunk));
    child.stderr.on('data', (chunk) => (log += chunk));
    extraServers.push(child);
    const url = `http://127.0.0.1:${p}/`;
    const deadline = Date.now() + 20000;
    let ok = false;
    while (Date.now() < deadline) {
      try {
        const res = await fetch(url);
        if (res.ok) { ok = true; break; }
      } catch {}
      await new Promise((r) => setTimeout(r, 150));
    }
    if (!ok) throw new Error(`SSR server ${name} did not start on ${p}: ${log}`);
    demoUrls[name] = url;
  }
}

const server = spawn(process.execPath, [resolve(demosRoot, 'scripts', 'serve.mjs'), '--port', String(port)], {
  stdio: ['ignore', 'pipe', 'pipe'],
});
let serverLog = '';
server.stdout.on('data', (chunk) => (serverLog += chunk));
server.stderr.on('data', (chunk) => (serverLog += chunk));

async function waitForServer() {
  const deadline = Date.now() + 10000;
  while (Date.now() < deadline) {
    try {
      const res = await fetch(`http://127.0.0.1:${port}/`);
      if (res.ok) return;
    } catch {}
    await new Promise((r) => setTimeout(r, 100));
  }
  throw new Error(`server did not start: ${serverLog}`);
}

async function waitFor(fn, message, timeout = 8000) {
  const deadline = Date.now() + timeout;
  let lastError;
  while (Date.now() < deadline) {
    try {
      const value = await fn();
      if (value) return value;
    } catch (err) {
      lastError = err;
    }
    await new Promise((r) => setTimeout(r, 60));
  }
  throw new Error(`Timeout: ${message}${lastError ? ` (${lastError.message})` : ''}`);
}

async function text(page, selector) {
  return (await page.locator(selector).first().textContent())?.trim() ?? '';
}

async function runScenario(page, url, name) {
  const errors = [];
  page.on('pageerror', (err) => errors.push(`pageerror: ${err.message}`));
  page.on('console', (msg) => {
    if (msg.type() === 'error') errors.push(`console: ${msg.text()}`);
  });

  const step = async (label, fn) => {
    try {
      await fn();
      console.log(`  ✓ ${label}`);
    } catch (err) {
      console.log(`  ✗ ${label}`);
      throw err;
    }
  };

  await page.goto(url, { waitUntil: 'domcontentloaded' });

  await step('page renders 4 stat cards from the mock API', async () => {
    await waitFor(async () => (await page.locator('#stats .demo-stat').count()) === 4, 'stats cards');
    const openCard = page.locator('#stats .demo-stat').first();
    assert.match(await openCard.textContent(), /تیکت‌های باز/);
    assert.match(await openCard.textContent(), /۳/);
  });

  await step('initial table is paginated (9 tickets, 8 rows, 2 pages)', async () => {
    await waitFor(async () => (await text(page, '#result-count')).includes('۹ تیکت'), 'result count 9');
    assert.equal(await page.locator('#tickets-table tbody tr[data-ticket-id]').count(), 8);
    assert.match(await text(page, '#page-info'), /۱ از ۲/);
    await page.locator('#next-page').click();
    await waitFor(async () => (await page.locator('#tickets-table tbody tr[data-ticket-id]').count()) === 1, 'page 2');
    assert.match(await text(page, '#page-info'), /۲ از ۲/);
    await page.locator('#prev-page').click();
    await waitFor(async () => (await page.locator('#tickets-table tbody tr[data-ticket-id]').count()) === 8, 'page 1');
  });

  await step('status and priority filters hit the mock API', async () => {
    await page.locator('[data-ticket-status="open"]').click();
    await waitFor(async () => (await text(page, '#result-count')).includes('۳ تیکت'), 'open filter');
    assert.equal(await page.locator('#tickets-table tbody tr[data-ticket-id]').count(), 3);
    assert.equal(await page.locator('[data-ticket-status="open"]').getAttribute('aria-pressed'), 'true');
    await page.locator('#priority-filter').selectOption('urgent');
    await waitFor(async () => (await text(page, '#result-count')).includes('۱ تیکت'), 'urgent filter');
    assert.match(await text(page, '#tickets-table tbody'), /پرداخت دوبار کسر شده/);
  });

  await step('client-side search narrows the table', async () => {
    await page.locator('[data-ticket-status="all"]').click();
    await page.locator('#priority-filter').selectOption('');
    await waitFor(async () => (await text(page, '#result-count')).includes('۹ تیکت'), 'reset filters');
    await page.locator('#search').fill('فاکتور');
    await waitFor(async () => (await text(page, '#result-count')).includes('۲ تیکت'), 'search filter');
    assert.match(await text(page, '#tickets-table tbody'), /TK-1002/);
    assert.match(await text(page, '#tickets-table tbody'), /TK-1005/);
    await page.locator('#search').fill('');
    await waitFor(async () => (await text(page, '#result-count')).includes('۹ تیکت'), 'clear search');
  });

  await step('closed tickets are the only ones with a delete action', async () => {
    await page.locator('#search').fill('TK-1007');
    await waitFor(async () => (await text(page, '#result-count')).includes('۱ تیکت'), 'closed ticket search');
    assert.equal(await page.locator('#tickets-table tbody tr[data-ticket-id="1007"] [data-action="delete"]').count(), 1);
    await page.locator('#search').fill('TK-1001');
    await waitFor(async () => (await page.locator('#tickets-table tbody tr[data-ticket-id="1001"]').count()) === 1, 'open ticket search');
    assert.equal(await page.locator('#tickets-table tbody tr[data-ticket-id="1001"] [data-action="delete"]').count(), 0);
    await page.locator('#search').fill('');
    await waitFor(async () => (await text(page, '#result-count')).includes('۹ تیکت'), 'clear search');
  });

  await step('new ticket dialog validates and creates a ticket', async () => {
    await page.locator('#new-ticket').click();
    await page.locator('#new-ticket-dialog[open]').waitFor();
    await page.locator('#submit-new-ticket').click();
    await page.locator('#new-ticket-error').waitFor({ state: 'visible' });
    assert.match(await text(page, '#new-ticket-error'), /خطاهای مشخص‌شده/);

    await page.locator('#n-title').fill('تست ایجاد تیکت از طریق دمو');
    await page.locator('#n-customer').fill('کاربر آزمایشی');
    await page.locator('#n-phone').fill('09121234567');
    await page.locator('#n-category').selectOption('technical');
    await page.locator('#n-priority').selectOption('high');
    await page.locator('#n-desc').fill('شرح کامل مشکل آزمایشی برای تست e2e دموی فریم‌ورکی.');
    await page.locator('#submit-new-ticket').click();
    await page.locator('#new-ticket-dialog').waitFor({ state: 'hidden' });
    await waitFor(async () => (await text(page, '#result-count')).includes('۱۰ تیکت'), '10 tickets after create');
    await waitFor(async () => (await text(page, '#toasts')).includes('تیکت جدید ثبت شد.'), 'create toast');
    assert.match(await text(page, '#tickets-table tbody tr'), /تست ایجاد تیکت از طریق دمو/);
  });

  await step('detail dialog updates status, assigns agent and respects workflow rules', async () => {
    await page.locator('#tickets-table tbody tr').first().locator('[data-action="view"]').click();
    await page.locator('#ticket-dialog[open]').waitFor();
    await waitFor(async () => (await text(page, '#ticket-detail')).includes('تست ایجاد تیکت از طریق دمو'), 'detail loaded');

    await page.locator('#t-status').selectOption('in_progress');
    await page.locator('#save-ticket').click();
    await page.locator('#ticket-error').waitFor({ state: 'visible' });
    assert.match(await text(page, '#ticket-error'), /کارشناس مسئول/);

    await page.locator('#t-assignee').selectOption('1');
    await page.locator('#save-ticket').click();
    await waitFor(async () => (await text(page, '#toasts')).includes('تیکت به‌روزرسانی شد.'), 'update toast');
    await waitFor(async () => (await text(page, '#ticket-detail')).includes('نگار کریمی'), 'assignee shown');
  });

  await step('agent reply is appended to the timeline', async () => {
    await page.locator('#r-author').selectOption('');
    await page.locator('#r-body').fill('پاسخ آزمایشی کارشناس');
    await page.locator('#send-reply').click();
    await page.locator('#r-error').waitFor({ state: 'visible' });
    assert.match(await text(page, '#r-error'), /کارشناس پاسخ‌دهنده/);

    await page.locator('#r-author').selectOption('1');
    await page.locator('#send-reply').click();
    await waitFor(async () => (await text(page, '#toasts')).includes('پاسخ ارسال شد.'), 'reply toast');
    await waitFor(async () => (await text(page, '#ticket-detail')).includes('پاسخ آزمایشی کارشناس'), 'reply in timeline');
  });

  await step('closed ticket becomes read-only and can be deleted with confirmation', async () => {
    await page.locator('#t-status').selectOption('closed');
    await page.locator('#save-ticket').click();
    await waitFor(async () => (await page.locator('#ticket-detail .demo-notice').count()) === 1, 'closed notice');
    assert.equal(await page.locator('#save-ticket').isDisabled(), true);
    assert.equal(await page.locator('#send-reply').isDisabled(), true);
    await page.locator('#close-ticket-dialog').click();
    await page.locator('#ticket-dialog').waitFor({ state: 'hidden' });

    await page.locator('#tickets-table tbody tr').first().locator('[data-action="delete"]').click();
    await page.locator('#confirm-dialog[open]').waitFor();
    await page.locator('#confirm-ok').click();
    await waitFor(async () => (await text(page, '#result-count')).includes('۹ تیکت'), '9 tickets after delete');
    await waitFor(async () => (await text(page, '#toasts')).includes('تیکت حذف شد.'), 'delete toast');
  });

  await step('no console or page errors', async () => {
    assert.deepEqual(errors, []);
  });
}

async function main() {
  await waitForServer();
  await startSsrServers();
  const executablePath = process.env.PLAYWRIGHT_BROWSER_PATH || '/usr/bin/google-chrome';
  const browser = await chromium.launch({ executablePath, args: ['--no-sandbox'] });
  let failed = 0;
  const results = [];
  try {
    for (const name of selected) {
      let targetUrl = demoUrls[name];
      if (!targetUrl) {
        if (SSR_SERVERS[name]) continue;
        const probe = await fetch(`http://127.0.0.1:${port}/${name}/`);
        if (!probe.ok) {
          console.log(`- ${name}: not built, skipped`);
          continue;
        }
        targetUrl = `http://127.0.0.1:${port}/${name}/`;
      }
      console.log(`\n▶ ${name}`);
      const context = await browser.newContext({ viewport: { width: 1280, height: 900 }, locale: 'fa-IR' });
      const page = await context.newPage();
      try {
        await runScenario(page, targetUrl, name);
        results.push({ name, ok: true });
        console.log(`✅ ${name} passed`);
      } catch (err) {
        failed += 1;
        results.push({ name, ok: false, error: err.message });
        console.log(`❌ ${name} failed: ${err.message}`);
        await page.screenshot({ path: resolve(here, `failure-${name}.png`), fullPage: true }).catch(() => {});
      } finally {
        await context.close();
      }
    }
  } finally {
    await browser.close();
    server.kill('SIGTERM');
    for (const child of extraServers) child.kill('SIGTERM');
  }
  console.log('\nSummary:');
  for (const r of results) console.log(`  ${r.ok ? 'PASS' : 'FAIL'} ${r.name}${r.error ? ` — ${r.error}` : ''}`);
  if (failed > 0) process.exitCode = 1;
}

main().catch((err) => {
  console.error(err);
  server.kill('SIGTERM');
  process.exitCode = 1;
});
