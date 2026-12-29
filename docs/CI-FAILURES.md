# CI Failure Report — strict gates

- **Commit:** `1299f9a` (`ci(workflows): run deno and leak jobs and expose full failures`) plus the three preceding strict-CI commits on `main`.
- **Date:** 2026-12-29
- **Zenith Core CI run:** [52480106228](https://github.com/legionir/Zenith/actions/runs/52480106228) — attempt 1 — **failure**
- **Other workflows on the same commit:** UI Kit CI (`52480106271`), Demo CI (`52480106339`), and Deploy Pages (`52480106263`) all **succeeded**.
- **Policy:** failures below are recorded as-is; no threshold, gate, allowlist, lint rule, or workflow was loosened to make this run green.
- **Final status (2026-12-29):** **fixed** on `main` at `7679a82`. All workflows on that HEAD succeeded: Core CI (`52514389491`), UI Kit CI (`52514389615`), Demo CI (`52514389535`), and Deploy Pages (`52514389571`).

## Summary

| Workflow / job | Conclusion | Failed step | Failing test / check | Resolution |
| --- | --- | --- | --- | --- |
| Core CI / `Unit tests (windows-latest)` (`162352286000`) | failure | `Run npx vitest run scripts/test/ packages/cli/test/lifecycle.test.ts packages/cli/test/scaffold-manifest.test.ts` | `scripts/test/branch-protection.test.mjs`; `scripts/test/eslint-adoption.test.mjs` | fixed in `a5230ba` |
| Core CI / `Unit tests (macos-15-intel)` (`162352286055`) | failure | same step | same two tests | fixed in `a5230ba` |
| Core CI / `Unit tests + coverage` (`162352286109`) | failure | `Unit tests + coverage` | the two tests above plus `packages/templates/test/templates.test.ts` | fixed in `a5230ba` (follow-up coverage failure fixed in `7679a82`) |
| Core CI / `Template fixtures + e2e (#33)` (`162353390142`) | failure | `Lint every template fixture` | `e2e/template-apps/pwa/src/main.ts` lint warning (`zenith/no-module-state`) | fixed in `1880b89` |

All other Core CI jobs succeeded: Performance benchmark, Dependency audit & Secret Scan, Type-check, Build and package editor/browser tools, Deno edge runtime, Memory leak harness, Build (Node 22/24), Vite 6/7 integration, Format (Prettier), Declaration API contracts, Secret scan (Gitleaks), Lint (ESLint), Dependency graph, Browser e2e (Chromium, Firefox, WebKit), Peer single instance, Demo site build + smoke, Size budget, Package lint (publint). `Attach bundles to release` was **skipped** (not a failure).

## Failure 1 — branch-protection required list is out of date — fixed in `a5230ba`

- **Resolution:** `scripts/test/branch-protection.test.mjs` now expects the exact 26-job required list derived from the workflows, including `Memory leak harness` and `Deno edge runtime`. The branch-protection automation script already produced the same list; GitHub repository settings were **not** modified.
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

## Failure 2 — eslint-adoption expects the old template lint script — fixed in `a5230ba`

- **Resolution:** updated the expectation in `scripts/test/eslint-adoption.test.mjs` to `eslint . --max-warnings=0`.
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

## Failure 3 — templates test expects the old template lint script — fixed in `a5230ba`

- **Resolution:** updated `packages/templates/test/templates.test.ts` to expect `eslint . --max-warnings=0` in every template kind.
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

## Failure 4 — PWA template fixture now fails strict lint — fixed in `1880b89`

- **Resolution:** moved `deferredPrompt` into the `registerInstallPrompt()` closure in the PWA template source and regenerated the fixture; the `zenith/no-module-state` warning is gone with a real scoping fix, not an eslint-disable.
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

## Follow-up failure on `1880b89` — branch coverage thresholds — fixed in `7679a82`

After the four failures above were fixed, Core CI run [52493034151](https://github.com/legionir/Zenith/actions/runs/52493034151) on `1880b89` failed only in `Unit tests + coverage` (job `162395711361`). All 450 test files / 3641 tests passed, but six per-package branch coverage gates were below the unchanged 80% threshold:

```
ERROR: Coverage for branches (76.96%) does not meet "packages/auth/src/**" threshold (80%)
ERROR: Coverage for branches (74.31%) does not meet "packages/ssr/src/**" threshold (80%)
ERROR: Coverage for branches (71.33%) does not meet "packages/runtime/src/**" threshold (80%)
ERROR: Coverage for branches (78.32%) does not meet "packages/state/src/**" threshold (80%)
ERROR: Coverage for branches (73.52%) does not meet "packages/scheduler/src/**" threshold (80%)
ERROR: Coverage for branches (74.75%) does not meet "packages/compiler/src/**" threshold (80%)
```

**Resolution:** commit `7679a82` (`test(ci): cover branch thresholds for strict gates`) adds real tests for previously uncovered branches in those six packages across 12 new test files (97 tests), covering auth compatibility branches, SSR adapters/helpers/hydration/server-components/core branches, runtime startup/lifecycle/hydration/dev-mode branches, state async/context/effect branches, scheduler reentrancy/error branches, and compiler typecheck/for-emission branches. No threshold, config, allowlist, or lint rule was changed.

## Dependabot PR #23 review

PR #23 (`dependabot/github_actions/github-actions-e6e3274537`, head `53ac5ca`) was inspected and **not merged**. Its CI reproduced the same four initial failures listed above (`Unit tests + coverage`, `Unit tests (windows-latest)`, `Unit tests (macos-15-intel)`, `Template fixtures + e2e (#33)`); the Deno edge runtime and Memory leak harness jobs were green. The PR branch does not include the fixes from `a5230ba`/`1880b89` and must be updated/rebased before it can pass the strict gates. No GitHub settings or PR state were changed.

## Final verification on `7679a82`

- Core CI [52514389491](https://github.com/legionir/Zenith/actions/runs/52514389491): **success** (including `Unit tests + coverage`, Windows/macOS unit tests, Template fixtures + e2e, Deno edge runtime, Memory leak harness, Browser e2e).
- UI Kit CI [52514389615](https://github.com/legionir/Zenith/actions/runs/52514389615): **success**.
- Demo CI [52514389535](https://github.com/legionir/Zenith/actions/runs/52514389535): **success**.
- Deploy Zenith Core site to Pages [52514389571](https://github.com/legionir/Zenith/actions/runs/52514389571): **success**.
