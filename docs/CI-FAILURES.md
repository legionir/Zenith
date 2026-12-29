# CI Failure Report — strict gates

- **Commit:** `1299f9a` (`ci(workflows): run deno and leak jobs and expose full failures`) plus the three preceding strict-CI commits on `main`.
- **Date:** 2026-12-29
- **Zenith Core CI run:** [52480106228](https://github.com/legionir/Zenith/actions/runs/52480106228) — attempt 1 — **failure**
- **Other workflows on the same commit:** UI Kit CI (`52480106271`), Demo CI (`52480106339`), and Deploy Pages (`52480106263`) all **succeeded**.
- **Policy:** failures below are recorded as-is; no threshold, gate, allowlist, lint rule, or workflow was loosened to make this run green.

## Summary

| Workflow / job | Conclusion | Failed step | Failing test / check |
| --- | --- | --- | --- |
| Core CI / `Unit tests (windows-latest)` (`162352286000`) | failure | `Run npx vitest run scripts/test/ packages/cli/test/lifecycle.test.ts packages/cli/test/scaffold-manifest.test.ts` | `scripts/test/branch-protection.test.mjs`; `scripts/test/eslint-adoption.test.mjs` |
| Core CI / `Unit tests (macos-15-intel)` (`162352286055`) | failure | same step | same two tests |
| Core CI / `Unit tests + coverage` (`162352286109`) | failure | `Unit tests + coverage` | the two tests above plus `packages/templates/test/templates.test.ts` |
| Core CI / `Template fixtures + e2e (#33)` (`162353390142`) | failure | `Lint every template fixture` | `e2e/template-apps/pwa/src/main.ts` lint warning (`zenith/no-module-state`) |

All other Core CI jobs succeeded: Performance benchmark, Dependency audit & Secret Scan, Type-check, Build and package editor/browser tools, Deno edge runtime, Memory leak harness, Build (Node 22/24), Vite 6/7 integration, Format (Prettier), Declaration API contracts, Secret scan (Gitleaks), Lint (ESLint), Dependency graph, Browser e2e (Chromium, Firefox, WebKit), Peer single instance, Demo site build + smoke, Size budget, Package lint (publint). `Attach bundles to release` was **skipped** (not a failure).

## Failure 1 — branch-protection required list is out of date

- **Jobs:** `Unit tests (windows-latest)`, `Unit tests (macos-15-intel)`, `Unit tests + coverage`
- **Test:** `scripts/test/branch-protection.test.mjs > branch protection automation (#80) > derives the full required list from all three product workflows`
- **Location:** `scripts/test/branch-protection.test.mjs:73:22`
- **Error:**

```
AssertionError: expected [ 'Lint (ESLint)', …(25) ] to deeply equal [ 'Lint (ESLint)', …(23) ]
@@ -1,10 +1,12 @@
  [
    "Lint (ESLint)",
    "Format (Prettier)",
    "Type-check",
    "Unit tests + coverage",
+   "Memory leak harness",
+   "Deno edge runtime",
    "Unit tests (windows-latest)",
    "Unit tests (macos-15-intel)",
    "Vite 6 integration",
    "Vite 7 integration",
    "Performance benchmark (#84)",
```

**Cause:** the workflow now runs the required `Memory leak harness` and `Deno edge runtime` jobs, while this test still expects the previous 24-job list.

## Failure 2 — eslint-adoption expects the old template lint script

- **Jobs:** `Unit tests (windows-latest)`, `Unit tests (macos-15-intel)`, `Unit tests + coverage`
- **Test:** `scripts/test/eslint-adoption.test.mjs > eslint-plugin adoption contract (#159) > consumes the plugin in every scaffolded template (config + pinned dep + script)`
- **Location:** `scripts/test/eslint-adoption.test.mjs:106:36`
- **Error:**

```
AssertionError: expected 'eslint . --max-warnings=0' to be 'eslint .' // Object.is equality
Expected: "eslint ."
Received: "eslint . --max-warnings=0"
```

**Cause:** the shared template `lint` script was tightened to `eslint . --max-warnings=0` as requested; this contract test still asserts the old `eslint .` value.

## Failure 3 — templates test expects the old template lint script

- **Job:** `Unit tests + coverage`
- **Test:** `packages/templates/test/templates.test.ts > @zenith/templates > adopts the eslint-plugin in every kind with no leftover tokens (#159)`
- **Location:** `packages/templates/test/templates.test.ts:174:32`
- **Error:**

```
AssertionError: expected 'eslint . --max-warnings=0' to be 'eslint .' // Object.is equality
Expected: "eslint ."
Received: "eslint . --max-warnings=0"
```

**Cause:** same tightening of the scaffolded template lint script; the per-kind template assertion has not been updated.

## Failure 4 — PWA template fixture now fails strict lint

- **Job:** `Template fixtures + e2e (#33)`
- **Step:** `Lint every template fixture` (`for kind in spa ssr pwa dashboard minimal; do (cd "e2e/template-apps/$kind" && npm run lint); done`)
- **File:** `e2e/template-apps/pwa/src/main.ts`
- **Error:**

```
33:1  warning  Mutable module state must be App/request-owned or explicitly documented  zenith/no-module-state
ESLint found too many warnings (maximum: 0).
✖ 1 problem (0 errors, 1 warning)
Process completed with exit code 1.
```

**Cause:** generated template fixtures now run `eslint . --max-warnings=0` from the strict template script. The PWA fixture has one `zenith/no-module-state` warning at line 33, so ESLint exits 1. The job stops at the lint step; Playwright was not reached, so no `playwright-report/` artifact was produced.

## Unit coverage note

`Unit tests + coverage` exited on the three failing tests above before reporting a coverage table, so the new coverage thresholds were not evaluated in this run. Per-package branch thresholds that remain below the 80% target (auth, ssr, runtime, state, scheduler, compiler) still need to be verified once these test failures are addressed; they were intentionally not lowered.
