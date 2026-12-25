// Publishes all zenith-core packages (topo order) then the two UI Kit packages
// to npm. Idempotent-ish: already-published versions are reported and skipped.
// Usage (from repo root):
//   node scripts/publish-all.mjs [--dry-run] [--only @zenith/name,...]
// Publishing needs either an interactive OTP prompt (default) or a granular
// access token with 2FA bypass in .npmrc (`_needsAuth`/token line) — never
// pass a token on the command line or in chat.
import { execSync } from 'node:child_process';
import { readFileSync, existsSync, readdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const args = process.argv.slice(2);
const dryRun = args.includes('--dry-run');
const onlyArg = args.find((a) => a.startsWith('--only='));
const only = onlyArg ? onlyArg.slice('--only='.length).split(',').map((s) => s.trim()) : null;
const otpArg = args.find((a) => a.startsWith('--otp='));
const otp = otpArg ? otpArg.slice('--otp='.length) : null;

function npm(cmd, cwd) {
  return execSync(`npm ${cmd}`, { cwd, stdio: 'inherit', shell: true });
}
function npmOut(cmd, cwd) {
  return execSync(`npm ${cmd}`, { cwd, shell: true }).toString().trim();
}
function isPublished(name, version) {
  try {
    const v = npmOut(`view ${name} version`, root);
    return v === version;
  } catch {
    return false;
  }
}

// --- collect core packages -------------------------------------------------
const coreDir = join(root, 'zenith-core', 'packages');
const corePkgs = [];
for (const d of readdirSync(coreDir)) {
  const pj = join(coreDir, d, 'package.json');
  if (!existsSync(pj)) continue;
  const j = JSON.parse(readFileSync(pj, 'utf8'));
  if (j.private) continue;
  corePkgs.push({
    dir: join(coreDir, d),
    name: j.name,
    version: j.version,
    deps: Object.keys(j.dependencies || {}).filter((k) => k.startsWith('@zenith/')),
    prerelease: /-/.test(j.version),
  });
}

// topo sort (Kahn) over @zenith deps present in the set
const byName = new Map(corePkgs.map((p) => [p.name, p]));
const indeg = new Map(corePkgs.map((p) => [p.name, 0]));
const dependents = new Map(corePkgs.map((p) => [p.name, []]));
for (const p of corePkgs) {
  for (const dep of p.deps) {
    if (!byName.has(dep)) continue;
    indeg.set(p.name, indeg.get(p.name) + 1);
    dependents.get(dep).push(p.name);
  }
}
const queue = corePkgs.filter((p) => indeg.get(p.name) === 0).map((p) => p.name).sort();
const ordered = [];
while (queue.length) {
  const n = queue.shift();
  ordered.push(byName.get(n));
  for (const m of dependents.get(n).sort()) {
    indeg.set(m, indeg.get(m) - 1);
    if (indeg.get(m) === 0) queue.push(m);
  }
}
if (ordered.length !== corePkgs.length) {
  console.error('Dependency cycle among core packages; refusing to guess an order.');
  process.exit(1);
}

// --- UI Kit packages (depend on core + each other) -------------------------
const kitPkgs = [
  { dir: join(root, 'zenith-ui-kit', 'shared'), name: '@zenith/ui-elements', version: '0.1.0' },
  { dir: join(root, 'zenith-ui-kit', 'react'), name: '@zenith/ui-react', version: '0.1.0' },
];
const all = [...ordered, ...kitPkgs];
const selected = only ? all.filter((p) => only.includes(p.name)) : all;

console.log(`Publishing ${selected.length} packages (core=${ordered.length}, kits=${kitPkgs.length})${dryRun ? ' [DRY RUN]' : ''}`);
const results = [];
for (const p of selected) {
  if (!only && isPublished(p.name, p.version)) {
    console.log(`SKIP already published: ${p.name}@${p.version}`);
    results.push({ name: p.name, status: 'skipped' });
    continue;
  }
  const tag = p.prerelease ? ' --tag rc' : '';
  const cmd = `publish --access public${tag}${otp ? ` --otp=${otp}` : ''}${dryRun ? ' --dry-run' : ''} --no-provenance`;
  try {
    npm(cmd, p.dir);
    results.push({ name: p.name, status: dryRun ? 'dry-run-ok' : 'published' });
    console.log(`OK ${p.name}@${p.version}`);
  } catch (e) {
    console.error(`FAIL ${p.name}@${p.version} (exit ${e.status})`);
    results.push({ name: p.name, status: 'failed' });
    break; // dependents would fail too; stop at first failure
  }
}
console.log('\nSummary:');
for (const r of results) console.log(`  ${r.status.padEnd(12)} ${r.name}`);
const failed = results.filter((r) => r.status === 'failed');
process.exit(failed.length ? 1 : 0);
