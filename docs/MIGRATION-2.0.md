# Zenith Core 2.0 Migration Guide

Status: final for **2.0.0** (2026-12-30). This guide covers upgrading a consumer from Zenith Core 1.5.x / 2.0 pre-releases to 2.0.0. The 2.0.0 release is a GitHub-only release (no npm publish is performed by the `v2.0.0` tag).

## 1. Breaking changes at a glance

1. **Pure ESM packages** — every package under `zenith-core/packages`, plus `zenith` and `@zenith/unplugin-zenith`, ships ESM only (`.js` + `.d.ts`, no `.cjs` / `.d.cts`, no `require` condition). See [Pure ESM Migration Plan](./ESM-MIGRATION.md) for the complete export-map, build-pipeline, consumer and rollback details.
2. **Removed deprecated APIs (`ZEN-DEPR-001..041`)** — all 41 APIs that were announced for removal in 2.0.0 are gone. Their codes remain reserved in `@zenith/errors` and are never reused.
3. **Remaining `@deprecated` markers** — markers with codes above 041 are legacy 2.0 markers: they keep working without a runtime warning in 2.x and will not be removed before 3.0.0. See [`docs/deprecations/legacy-2.0.md`](./deprecations/legacy-2.0.md) and [`DEPRECATION-POLICY.md`](./DEPRECATION-POLICY.md).
4. **Node.js** — packages require Node `>= 22.0.0`. The CJS `require(esm)` bridge requires Node `>= 22.12` (DEC-034); on Node 22.0–22.11, use ESM `import`.

## 2. Removed APIs (`ZEN-DEPR-001..041`)

| Code | Removed API (1.x) | Replacement in 2.0 |
|---|---|---|
| `ZEN-DEPR-001` | `processVirtualList(el, listExpr, context, processChildren, disposes)` in `@zenith/virtual-list` | `createVirtualList({ items, itemSize, container, renderItem, overscan })`; the `zen-virtual-list` directive wrapper is removed |
| `ZEN-DEPR-002` | `enterTransition(el, options)` in `@zenith/transition` | `createTransition(name, { duration }).enter(el)` |
| `ZEN-DEPR-003` | `leaveTransition(el, options)` in `@zenith/transition` | `createTransition(name, { duration }).leave(el)` |
| `ZEN-DEPR-004` | `animateGroup(elements, options)` in `@zenith/transition` | A shared `createTransition(name, ...)` controller per element (or `animate` with staggered delays) |
| `ZEN-DEPR-005` | `clearCache()` in `@zenith/http` | `clearHttpCache()` |
| `ZEN-DEPR-006` | `toJalali(date)` in `@zenith/i18n` | `formatJalali(date, 'YYYY/MM/DD', { digits: 'persian', timeZone: 'local' })` or `toJalaliParts(date)` from `@zenith/jalali` |
| `ZEN-DEPR-007` | `fromJalali(y, m, d)` in `@zenith/i18n` | `fromJalaliParts(y, m, d)` from `@zenith/jalali` (throws on invalid input instead of returning `Invalid Date`) |
| `ZEN-DEPR-008` | `parseJalaliParts(str)` in `@zenith/i18n` | `toJalaliParts(date)` from `@zenith/jalali` (returns `{ y, m, d }` and throws out of range; no `null` tuple) |
| `ZEN-DEPR-009` | `formatJalali(parts, fmt?)` in `@zenith/i18n` | `formatJalali(dateOrParts, fmt, options?)` from `@zenith/jalali` |
| `ZEN-DEPR-010` | `jalaliNow()` in `@zenith/i18n` | `jalaliNow(options?)` from `@zenith/jalali` |
| `ZEN-DEPR-011` | `jalaliMonthDays(y, m)` in `@zenith/i18n` | `monthDays(y, m)` from `@zenith/jalali` (throws on invalid input instead of returning `0`) |
| `ZEN-DEPR-012` | `jalaliMonthName(m)` in `@zenith/i18n` | `monthName(m, style?)` from `@zenith/jalali` |
| `ZEN-DEPR-013` | `isJalaliLeap(y)` in `@zenith/i18n` | `isLeap(y)` from `@zenith/jalali` |
| `ZEN-DEPR-014` | `compareJalali(a, b)` in `@zenith/i18n` | `compareJalali(a, b)` from `@zenith/jalali` (operates on `JalaliParts`) |
| `ZEN-DEPR-015` | `addDaysJalali(date, days)` in `@zenith/i18n` | `addDays(date, days)` from `@zenith/jalali` (throws on invalid input instead of returning `null`) |
| `ZEN-DEPR-016` | `fromZod(zodSchema, fieldConfig?)` in `@zenith/form` | `fromZod` from `@zenith/schema/zod` + `createForm` |
| `ZEN-DEPR-017` | `validateWithZod(form, zodSchema)` in `@zenith/form` | `validateWithZod` from `@zenith/schema/zod` (or `safeParse` + `form.setFormError`) |
| `ZEN-DEPR-018` | `fromJsonSchema(jsonSchema, initialValues?)` in `@zenith/form` | `fromJsonSchema` from `@zenith/schema/json-schema` + `createForm` |
| `ZEN-DEPR-019` | `ActionRegistry.destroy()` | `ActionRegistry.dispose()` |
| `ZEN-DEPR-020` | `Auth.destroy()` | `Auth.dispose()` |
| `ZEN-DEPR-021` | `CrudEngine.destroy()` | `CrudEngine.dispose()` |
| `ZEN-DEPR-022` | `FormStore.destroy()` | `FormStore.dispose()` |
| `ZEN-DEPR-023` | `Resource.destroy()` | `Resource.dispose()` |
| `ZEN-DEPR-024` | `SWController.destroy()` | `SWController.dispose()` |
| `ZEN-DEPR-025` | `schedule(fn, priority?, disposed?)` in `@zenith/scheduler` | `scheduleEffect(fn, priority?, disposed?)` |
| `ZEN-DEPR-026` | `installStatefulComponents()` in `@zenith/stateful` | `Zen.use(ZenithStatefulPlugin)` |
| `ZEN-DEPR-027` | `registerSignal()` in `@zenith/state` | `registerSignal` / `installDevtoolsCore` from `@zenith/devtools-core` |
| `ZEN-DEPR-028` | `recordStateChange()` in `@zenith/state` | `recordStateChange` / `installDevtoolsCore` from `@zenith/devtools-core` |
| `ZEN-DEPR-029` | `getAllSignals()` in `@zenith/state` | `getAllSignals` from `@zenith/devtools-core` |
| `ZEN-DEPR-030` | `getSignalInfo()` in `@zenith/state` | `getSignalInfo` from `@zenith/devtools-core` |
| `ZEN-DEPR-031` | `getStateTimeline()` in `@zenith/state` | `getTimeline` from `@zenith/devtools-core` |
| `ZEN-DEPR-032` | `onStateChange()` in `@zenith/state` | `onStateChange` from `@zenith/devtools-core` |
| `ZEN-DEPR-033` | `nameSignal()` in `@zenith/state` | `nameSignal` from `@zenith/devtools-core` |
| `ZEN-DEPR-034` | `clearRegistry()` in `@zenith/state` | `clearRegistry` from `@zenith/devtools-core` |
| `ZEN-DEPR-035` | `createMutation(fn, options?)` positional form in `@zenith/data` | `createMutation({ fn, ...options })` |
| `ZEN-DEPR-036` | `createInfiniteQuery(key, fn, options?)` positional form in `@zenith/data` | `createInfiniteQuery({ key, fn, initialPageParam, getNextPageParam })` |
| `ZEN-DEPR-037` | `trackPromise(promise, suspense, key, timeout)` positional form in `@zenith/suspense` | `trackPromise(promise, { suspense, key, timeout })` |
| `ZEN-DEPR-038` | `withTimeout(promise, ms, message)` positional form in `@zenith/suspense` | `withTimeout(promise, { ms, message })` |
| `ZEN-DEPR-039` | `animate(el, keyframes, duration, easing, delay, fill, onFinish)` positional form in `@zenith/transition` | `animate(el, { keyframes, duration, easing, delay, fill, onFinish })` |
| `ZEN-DEPR-040` | `animateEnter(el, name, duration, easing, onFinish)` positional form in `@zenith/transition` | `animateEnter(el, { name, duration, easing, onFinish })` |
| `ZEN-DEPR-041` | `animateLeave(el, name, duration, easing, onFinish)` positional form in `@zenith/transition` | `animateLeave(el, { name, duration, easing, onFinish })` |

The same code list is in [`ERROR-CODES.md`](./ERROR-CODES.md) and each code has a page under [`docs/errors/`](./errors/).

## 3. Pure ESM checklist

- Change CommonJS `require()` calls to ESM `import` (or run on Node `>= 22.12` where `require(esm)` is available; Node 22.0–22.11 cannot load these packages from CJS).
- Remove references to `dist/*.cjs` / `dist/*.d.cts`; deep imports were never public.
- Update bundler/tooling configuration if it relied on the removed `require` export condition or `main` pointing at CJS (it now points at `./dist/index.js`).
- Full details: [`docs/ESM-MIGRATION.md`](./ESM-MIGRATION.md).

## 4. Codemod coverage (`@zenith/codemod` / `zenith upgrade`)

Run from your project root:

```bash
# Preview (default is dry-run; writes nothing)
zenith upgrade --report json

# CI check: non-zero exit if any rewrite is needed
zenith upgrade --check

# Apply rewrites
zenith upgrade --write
```

Codemods are AST-based and only rewrite when the transform can prove safety; anything else is reported as a `ManualItem` with file, line and instructions. For the 2.0 removals the built-in coverage is:

| Removed codes | Transform | Coverage |
|---|---|---|
| `ZEN-DEPR-019`..`024` (`.destroy()` → `.dispose()`) | `destroy-to-dispose` | Automatic for `const x = new Class()` where `Class` is imported from the mapped `@zenith/*` module (`Resource`, `FormStore`, `Auth`, `CrudEngine`, `ActionRegistry`, `SWController`). Other binding shapes (properties, function parameters, reassigned variables) are manual. |
| `ZEN-DEPR-007`..`015` (Jalali helpers in `@zenith/i18n`) | `i18n-jalali` | Automatic move to `@zenith/jalali` with rename: `fromJalali` → `fromJalaliParts`, `parseJalaliParts` → `toJalaliParts`, `formatJalali` → `formatJalali`, `jalaliNow` → `jalaliNow`, `jalaliMonthDays` → `monthDays`, `jalaliMonthName` → `monthName`, `isJalaliLeap` → `isLeap`, `compareJalali` → `compareJalali`, `addDaysJalali` → `addDays`. Behavior changes (throws instead of `null`/`0`/`Invalid Date`, object parts instead of tuple) are emitted as manual notes where relevant. |
| `ZEN-DEPR-006` (`toJalali` in `@zenith/i18n`) | `i18n-jalali` | Manual only: `toJalali` returned a formatted Persian string with no single direct equivalent; migrate to `formatJalali` or `toJalaliParts` from `@zenith/jalali`. |
| `ZEN-DEPR-001`..`005`, `016`..`018`, `025`..`041` | none | No automatic transform. Apply the replacements in the table in section 2 manually (or with your own script). |

Other codemod transforms (`clear-to-reset`, `cache-unify`, `form-unify`, `error-class`, `console-to-logger`, `process-to-bind`, `runtime-imports`) target deprecations outside `ZEN-DEPR-001..041` or broader cleanups; they do not replace the manual 2.0 migrations above. See [`packages/codemod/README.md`](../zenith-core/packages/codemod/README.md) for the full transform list and options.

## 5. Suggested upgrade sequence

1. Upgrade the Node.js runtime to `>= 22.12` (or use ESM imports on Node `>= 22.0.0`).
2. Update imports/types for Pure ESM (section 3).
3. Run `zenith upgrade --write` (or run `@zenith/codemod` directly), then resolve every reported `ManualItem` and apply the table in section 2 for the remaining codes.
4. Search for any leftover `@zenith/i18n` Jalali imports, positional data/suspense/transition calls, `.destroy()` calls on Zenith controllers, and `installStatefulComponents`/`schedule` usages.
5. Rebuild and run your test suite against Zenith Core 2.0.0.
6. Review [`docs/deprecations/legacy-2.0.md`](./deprecations/legacy-2.0.md) to plan ahead for 3.0.0, but no changes are required for those markers in 2.x.
