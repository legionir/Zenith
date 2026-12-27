# Coverage Baseline (Z-18)

Baseline statement coverage is measured with the full package test suite under Vitest v8 coverage. Values below are the pre-Z-18 baseline measured at commit `debfe5c` on 2026-12-27 (before the Z-18 extra tests and threshold updates).

Thresholds enforced in `vitest.config.ts` from Z-18:
- Global statements: **70%**
- Sensitive packages at **80% statements**: `security`, `auth`, `auth-oauth`, `ssr`, `runtime`, `http`, `storage`, `schema`, `state`, `scheduler`, `expressions`, `compiler`.

| package | statements | branches | functions | lines | date | commit |
| --- | ---: | ---: | ---: | ---: | --- | --- |
| `a11y` | 87.28% | 76.33% | 85.51% | 91.83% | 2026-12-27 | `debfe5c` |
| `actions` | 74.28% | 64.15% | 77.41% | 75.24% | 2026-12-27 | `debfe5c` |
| `adapter-edge` | 88.59% | 84% | 83.87% | 89.78% | 2026-12-27 | `debfe5c` |
| `adapter-node` | 85.71% | 77.58% | 88% | 90.12% | 2026-12-27 | `debfe5c` |
| `analytics` | 82.79% | 79.01% | 80.7% | 89.57% | 2026-12-27 | `debfe5c` |
| `auth-oauth` | 43.08% | 34.33% | 37.2% | 44.76% | 2026-12-27 | `debfe5c` |
| `auth` | 83.75% | 76.47% | 83.05% | 87.08% | 2026-12-27 | `debfe5c` |
| `cache` | 91.98% | 85.71% | 92.72% | 94.7% | 2026-12-27 | `debfe5c` |
| `charts` | 93.75% | 74.65% | 94.59% | 97.07% | 2026-12-27 | `debfe5c` |
| `cli` | 19.82% | 11.83% | 36.36% | 19.4% | 2026-12-27 | `debfe5c` |
| `codemod` | 81.27% | 66.48% | 94.11% | 86.24% | 2026-12-27 | `debfe5c` |
| `compiler` | 89.21% | 74.75% | 96.49% | 92.08% | 2026-12-27 | `debfe5c` |
| `components` | 58.6% | 44.94% | 58.18% | 59.75% | 2026-12-27 | `debfe5c` |
| `create-zenith` | 81.28% | 74.52% | 71.42% | 83.54% | 2026-12-27 | `debfe5c` |
| `crud` | 56.33% | 38.85% | 70.16% | 58.36% | 2026-12-27 | `debfe5c` |
| `data-table` | 78.13% | 71.08% | 72.04% | 81.15% | 2026-12-27 | `debfe5c` |
| `data` | 41.27% | 39.25% | 45.16% | 42.41% | 2026-12-27 | `debfe5c` |
| `devtools-core` | 89.72% | 83.2% | 98.14% | 93.92% | 2026-12-27 | `debfe5c` |
| `devtools` | 85.92% | 69.78% | 85.56% | 91.27% | 2026-12-27 | `debfe5c` |
| `errors` | 82.39% | 61.69% | 79.31% | 83.26% | 2026-12-27 | `debfe5c` |
| `eslint-plugin` | 87.11% | 83.95% | 91.17% | 89.59% | 2026-12-27 | `debfe5c` |
| `events` | 81.84% | 76.89% | 84.44% | 82.56% | 2026-12-27 | `debfe5c` |
| `expressions` | 89.88% | 87.2% | 96.05% | 89.68% | 2026-12-27 | `debfe5c` |
| `feature-flags` | 85.88% | 66.66% | 78.78% | 90.54% | 2026-12-27 | `debfe5c` |
| `form` | 69.64% | 52.25% | 76.01% | 74.61% | 2026-12-27 | `debfe5c` |
| `head` | 87.55% | 80% | 91.76% | 92.62% | 2026-12-27 | `debfe5c` |
| `http` | 61.71% | 62.45% | 42.1% | 62.8% | 2026-12-27 | `debfe5c` |
| `i18n` | 79.4% | 64.8% | 79.04% | 83.53% | 2026-12-27 | `debfe5c` |
| `icons` | 98.71% | 89.06% | 100% | 98.61% | 2026-12-27 | `debfe5c` |
| `jalali` | 87.34% | 80.34% | 92% | 89.81% | 2026-12-27 | `debfe5c` |
| `logger` | 93.75% | 88.23% | 93.61% | 95.23% | 2026-12-27 | `debfe5c` |
| `mock` | 75.93% | 65.21% | 77.95% | 80.23% | 2026-12-27 | `debfe5c` |
| `notifications` | 83.75% | 81.53% | 71.87% | 85.14% | 2026-12-27 | `debfe5c` |
| `permission` | 63.04% | 55.22% | 62.5% | 67.66% | 2026-12-27 | `debfe5c` |
| `realtime` | 85.6% | 75.7% | 82.82% | 91.55% | 2026-12-27 | `debfe5c` |
| `resource` | 64.7% | 53.9% | 64.34% | 65.28% | 2026-12-27 | `debfe5c` |
| `router` | 54.4% | 48.16% | 64.47% | 56.22% | 2026-12-27 | `debfe5c` |
| `runtime-core` | 89.72% | 70.7% | 89.88% | 91.46% | 2026-12-27 | `debfe5c` |
| `runtime` | 76.41% | 62.76% | 74.65% | 77.45% | 2026-12-27 | `debfe5c` |
| `scheduler` | 80.71% | 66.66% | 75% | 80.76% | 2026-12-27 | `debfe5c` |
| `schema` | 91.64% | 86.14% | 92.3% | 94.52% | 2026-12-27 | `debfe5c` |
| `security` | 82.35% | 79.88% | 84% | 85.63% | 2026-12-27 | `debfe5c` |
| `shared` | 96.41% | 91.48% | 96.29% | 97.86% | 2026-12-27 | `debfe5c` |
| `ssg` | 95.23% | 93.33% | 100% | 98.07% | 2026-12-27 | `debfe5c` |
| `ssr` | 79.45% | 66.8% | 83.22% | 82.6% | 2026-12-27 | `debfe5c` |
| `state` | 86.04% | 76.93% | 85.16% | 89.84% | 2026-12-27 | `debfe5c` |
| `stateful` | 8.16% | 1.54% | 11.9% | 8.09% | 2026-12-27 | `debfe5c` |
| `storage` | 78.97% | 79.41% | 71.29% | 82.43% | 2026-12-27 | `debfe5c` |
| `store` | 79.69% | 61.74% | 78.46% | 83.91% | 2026-12-27 | `debfe5c` |
| `suspense` | 72.53% | 66.96% | 76.47% | 74.11% | 2026-12-27 | `debfe5c` |
| `templates` | 89% | 80.76% | 87.5% | 91.27% | 2026-12-27 | `debfe5c` |
| `testing-e2e` | 61.53% | 59.22% | 55.55% | 63.57% | 2026-12-27 | `debfe5c` |
| `testing` | 86.96% | 67.75% | 76.56% | 89.8% | 2026-12-27 | `debfe5c` |
| `theme` | 66.25% | 51.79% | 56.09% | 70.21% | 2026-12-27 | `debfe5c` |
| `transition` | 53.95% | 38.58% | 50.79% | 53.46% | 2026-12-27 | `debfe5c` |
| `ui` | 86.59% | 80.05% | 91.69% | 90.28% | 2026-12-27 | `debfe5c` |
| `virtual-list` | 85.81% | 76.27% | 71.42% | 88.75% | 2026-12-27 | `debfe5c` |
| `zenith` | 94.44% | 79.48% | 90.9% | 96.07% | 2026-12-27 | `debfe5c` |

> Z-18 targeted verification after additional tests: `http` 98.9%, `auth-oauth` 94.9%, `runtime` 83.1% statements.
