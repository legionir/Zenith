# Zenith Core — Pure ESM Migration Plan

Status: final (Phase 2, implemented 2026-12-29). This document describes the migration of all of `zenith-core` from dual ESM/CJS packages to Pure ESM, with a stricter size budget. It completes DEC-027 (ESM-first) and the ROADMAP item "مهاجرت کامل به خروجی Pure ESM با بودجهٔ حجم سخت‌گیرانه‌تر".

## 1. Goal and non-goals

Goal: every package under `zenith-core/packages` ships exactly one JavaScript format (ESM) and one TypeScript declaration format (`.d.ts`), with an `exports` map that contains no `require` condition and a package root that contains no `.cjs` / `.d.cts` artifacts.

Non-goals: no version bump or npm publish, no new public APIs, no removal of documented APIs, no change to GitHub environment/Trusted Publisher settings, no relaxation of any quality gate.

## 2. Starting state (inventory before migration)

- 64 workspace packages, plus the root `zenith` package and `packages/unplugin-zenith`.
- 22 packages were already ESM-only (DEC-027 / DEC-034).
- 42 packages declared a root `require` condition and `main: ./dist/index.cjs`; `scripts/build-package.mjs` emitted `index.cjs` for each of them (48 `.cjs` files in `dist` after a full build).
- 5 packages declared dual subpaths: `@zenith/cli` (`./program`), `@zenith/errors` (`./internal`), `@zenith/router` (`./node`), `@zenith/service-worker` (`./sw`, `./strategies`), `@zenith/state` (`./internal`). They shipped `<name>.cjs` and `<name>.d.cts`.
- The one source of truth for entry shapes is `scripts/lib/exports-shape.mjs` (`entryFor`, `subpathExports`, `exportsFor`). `isDualEntry` drove the build, `standardize-packages`, `attw-all`, `pack-audit` and `install-import-check`; it has been removed.

## 3. Target output and exports map

For every package and every public subpath:

```json
{
  "types": "./dist/<name>.d.ts",
  "import": "./dist/<name>.js",
  "default": "./dist/<name>.js"
}
```

- No `require` condition and no `.d.cts` file anywhere.
- Root fields: `"type": "module"`, `"main": "./dist/index.js"`, `"module": "./dist/index.js"`, `"types": "./dist/index.d.ts"`.
- `exports`: `"."` plus the subpaths from the single `PUBLIC_SUBPATHS` table plus `"./package.json"`.
- `typesVersions` remains only if needed for legacy node10 type resolution (it points at `.d.ts`); CJS-specific declaration wiring (`.d.cts`) is dropped.
- Keep the `default` condition pointing at the ESM file so Node's `require(esm)` (Node ≥ 22.12) can still load the package from CJS.

## 4. CJS removal in the build pipeline

- `scripts/build-package.mjs`: remove the `format: 'cjs'` root and subpath builds and the `declareCjs` branch; emit only ESM `.js`, `.js.map`, and browser IIFE bundle where declared. Drop the `import.meta: undefined` CJS-specific define.
- `scripts/build-types.mjs` / declaration bundling in `build-package.mjs`: stop copying/emitting `.d.cts`; every entry has one aggregated `.d.ts`.
- `scripts/lib/exports-shape.mjs`: collapse `entryFor` to the ESM-only shape; `subpathExports` stops listing dual packages; `isDualEntry` is removed or always false and its callers updated; remove dual branches from `standardize-packages.mjs` and `new-package.mjs`.
- Package manifests: regenerate all 42 root exports/main and 5 dual subpaths to the ESM-only shape via the standardizer (single source of truth; no hand-written drift).
- Audits and gates updated to the ESM-only contract (not relaxed):
  - `scripts/pack-audit.mjs`: forbid `.cjs`/`.d.cts` in tarballs instead of requiring `.d.cts` for dual entries; every exports target must exist in the tarball.
  - `scripts/attw-all.mjs`: use the ESM-only profile for all packages (drop the dual profile/dual flag); `node10` and `node16-cjs` stay ignored for ESM-only as today.
  - `scripts/install-import-check.mjs`: ESM import check for all targets; CJS `require()` check remains only as `require(esm)` where it already applies to ESM-only packages, no dual `.cjs` expectation. CLI `zenith --version` smoke unchanged.
  - `scripts/check-dts-js-parity.mjs`, `publint-all.mjs`, `standardize-packages.mjs`, `collect-artifacts.mjs`, `api-report.mjs`, `lib/declaration-api.mjs`: remove CJS branches. (`typedoc-reference.mjs` keeps its minimatch dual-build shim: that is third-party TypeDoc tooling, not a workspace package.)
  - Tests under `scripts/test/` that assert dual shape (`exports-shape.test.mjs`, `dual-package-hazard.test.mjs`, `package-publishing.test.mjs`, `consumer-targets.test.mjs`, `dts-js-parity.test.mjs`, `declaration-api.test.mjs`, `state-internal-consumers.test.mjs`, `router-consumers.test.mjs`, etc.) updated to assert Pure ESM instead of dual. No test is skipped or deleted without an equivalent assertion.

## 5. Consumer impact

- ESM consumers: no change (`import ... from '@zenith/x'` resolves the same ESM bundles; subpaths unchanged).
- CJS consumers: `require('@zenith/x')` previously loaded `dist/index.cjs`. After migration the `default` condition resolves to ESM, so `require()` works only through Node's `require(esm)` support (Node ≥ 22.12) — same requirement already documented for existing ESM-only packages (DEC-034). On Node 22.0–22.11, CJS consumers get Node's `ERR_REQUIRE_ESM` and should either use ESM or upgrade Node.
- Deep imports into `dist/*.cjs` (not part of the exports map) disappear; they were never supported public entry points.
- Bundlers/tools that read `main`: all toolchain packages (`@zenith/cli`, `@zenith/create-zenith`, `@zenith/vite-plugin`, `@zenith/unplugin-zenith`, `zenith`) are ESM-first; their `bin` entries already point at ESM `.js` files with `#!/usr/bin/env node` shebangs (verified during implementation). Node ≥ 22.0.0 remains the package `engines` floor; the CJS-`require` path additionally requires ≥ 22.12 per DEC-034.
- Documentation/README/CHANGELOG mentions of CJS and `require` usage are updated; the CHANGELOG records the breaking change under `Unreleased`.

## 6. Stricter size budget

- Baseline: run `npm run build` then `npm run size` before migration to record the current gzipped sizes per entry.
- `.size-limit.json`: after removing CJS/dual declaration generation (no change to ESM output size itself), tighten each entry's limit from the current budget to a stricter value derived from the measured size (rounded up with minimal headroom) — every new limit must be lower than, or at minimum no larger than, the current limit, and the CI `size` job must pass with the new numbers. The runtime browser bundle budget is also tightened to its measured value.
- No package may have its budget raised to accommodate the migration.

## 7. Rollback

- The migration lands as one cohesive commit (or a short ordered series) on `main` with CI green. Rollback is `git revert` of that commit: it restores the dual `.cjs`/`.d.cts` emission, the `require` conditions in `exports`, and the prior audit rules in one step.
- No registry publish, version bump, tag, or environment change is part of this migration, so rollback needs no npm-side action.
- Because ESM outputs and public export names do not change for ESM consumers, rollback is safe for all consumers that do not rely on `require()` of the affected packages.

## 8. Validation checklist

1. `npm run build` (libraries + tools) succeeds; no `.cjs`/`.d.cts` in any `packages/*/dist`.
2. `npm run lint`, `npm run format:check`, `npm run typecheck` pass.
3. `npm run test` and `npm run test:coverage` pass with unchanged thresholds.
4. `npm run size` passes with the tighter budgets; `npm run deps` passes.
5. Package gates (`publint`, `attw`, `pack-audit`, install/import smoke) pass under the Pure ESM contract.
6. Core CI, UI Kit CI, Demo CI, and Pages workflows are green on `main`.
7. Docs updated: `zenith-core/docs/CHANGELOG.md` (Unreleased), `zenith-core/ROADMAP.md` checkbox, DEC-027/DEC-034 notes, relevant READMEs.
