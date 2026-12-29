import { existsSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { entryFor, exportsFor } from './lib/exports-shape.mjs';

// #172 — Standardize workspace package.json manifests while respecting:
// - DEC-026/DEC-044: one lockstep version for the whole workspace (no per-package carve-out)
// - DEC-027: Pure ESM exports for every package (no require condition, no .cjs/.d.cts)
// - #68: LICENSE included in files[]
// - #70: repository, homepage, bugs, publishConfig, sideEffects, engines >=22.0.0
/** نسخهٔ lockstep ورک‌اسپیس، خوانده‌شده از `package.json` ریشه (DEC-044). */
export function lockstepRootVersion(packagesDir = './packages') {
  try {
    return JSON.parse(readFileSync(join(packagesDir, '..', 'package.json'), 'utf8')).version;
  } catch {
    return '0.0.0';
  }
}

export function standardizePackages(
  packagesDir = './packages',
  rootVersion = lockstepRootVersion(packagesDir),
) {
  const pkgDirs = readdirSync(packagesDir, { withFileTypes: true })
    .filter((d) => d.isDirectory())
    .map((d) => d.name);

  const versionByPkg = new Map();
  for (const dir of pkgDirs) {
    const pkgPath = join(packagesDir, dir, 'package.json');
    if (!existsSync(pkgPath)) continue;
    const p = JSON.parse(readFileSync(pkgPath, 'utf8'));
    if (p.name) versionByPkg.set(p.name, p.version || rootVersion);
  }

  const updated = [];

  for (const dir of pkgDirs) {
    const pkgPath = join(packagesDir, dir, 'package.json');
    if (!existsSync(pkgPath)) continue;
    const pkg = JSON.parse(readFileSync(pkgPath, 'utf8'));

    // DEC-044: carve-out «متولدهای 1.5.0» (DEC-026) با انتشار 2.0.0 حذف شد.
    pkg.version = rootVersion;
    pkg.type = 'module';
    pkg.license = pkg.license || 'MIT';
    pkg.engines = { node: '>=22.0.0' };

    if (pkg.name !== 'zenith-vscode') {
      const rootExp = pkg.exports?.['.'];
      pkg.main = './dist/index.js';
      pkg.module = './dist/index.js';
      pkg.types = './dist/index.d.ts';

      // #74: shape defined once in scripts/lib/exports-shape.mjs
      const base = entryFor('index');
      const development =
        rootExp && typeof rootExp === 'object' && rootExp.development
          ? { development: rootExp.development }
          : {};
      const nextDot = {
        types: base.types,
        ...development,
        import: base.import,
        default: base.default,
      };
      // Pure ESM: CJS side-effect globs no longer exist.
      if (Array.isArray(pkg.sideEffects)) {
        pkg.sideEffects = pkg.sideEffects.filter((glob) => !glob.endsWith('.cjs'));
      }

      // #142/#120: زیرمسیرها هم از scripts/lib/exports-shape.mjs می‌آیند
      // (جدول PUBLIC_SUBPATHS) — دیگر هیچ زیرمسیری دست‌نویس نیست.
      pkg.exports = exportsFor(pkg.name, nextDot);

      const files = new Set(Array.isArray(pkg.files) ? pkg.files : ['dist', 'README.md']);
      files.add('dist');
      files.add('README.md');
      files.add('LICENSE');
      pkg.files = [...files];

      // Preserve package-specific build/typecheck scripts (e.g. the bundled build-package
      // pipeline); only fill defaults for manifests that do not define them.
      pkg.scripts = {
        ...pkg.scripts,
        build: pkg.scripts?.build ?? 'tsc -p tsconfig.json',
        typecheck: pkg.scripts?.typecheck ?? 'tsc --noEmit',
      };
    }

    const fixDeps = (deps) => {
      if (!deps) return;
      for (const key of Object.keys(deps)) {
        if (versionByPkg.has(key)) {
          deps[key] = versionByPkg.get(key);
        }
      }
    };

    const fixPeers = (peers) => {
      if (!peers) return;
      for (const key of Object.keys(peers)) {
        if (versionByPkg.has(key)) {
          peers[key] = `^${rootVersion}`;
        }
      }
    };

    fixDeps(pkg.dependencies);
    fixDeps(pkg.devDependencies);
    fixPeers(pkg.peerDependencies);

    writeFileSync(pkgPath, JSON.stringify(pkg, null, 2) + '\n');
    updated.push(pkg.name);
  }

  return updated;
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const updated = standardizePackages('./packages');
  console.log(`Standardized ${updated.length} packages.`);
}
