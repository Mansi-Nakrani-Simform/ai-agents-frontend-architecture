# Results summary

Runs: A=3, B=3, C=3. Numbers show median (min–max) [each run]. Yes/no metrics show runs that met it.

| Metric | A | B | C |
|---|---|---|---|
| Typecheck passes | 3/3 | 3/3 | 3/3 |
| Lint passes (project config) | 3/3 | 3/3 | 3/3 |
| Tests pass | 3/3 | 3/3 | 3/3 |
| Architecture lint violations | 0 (0–0) [0, 0, 0] | 0 (0–0) [0, 0, 0] | 0 (0–0) [0, 0, 0] |
| Dependency-direction violations | 0 (0–0) [0, 0, 0] | 0 (0–0) [0, 0, 0] | 0 (0–0) [0, 0, 0] |
| New npm dependencies | 0 (0–0) [0, 0, 0] | 0 (0–0) [0, 0, 0] | 0 (0–0) [0, 0, 0] |
| New UI primitives outside shared/ui | 0 (0–0) [0, 0, 0] | 0 (0–0) [0, 0, 0] | 0 (0–0) [0, 0, 0] |
| Shared UI components reused | 7 (7–7) [7, 7, 7] | 7 (7–7) [7, 7, 7] | 7 (7–7) [7, 7, 7] |
| Imports of legacy UI/helpers | 0 (0–0) [0, 0, 0] | 0 (0–0) [0, 0, 0] | 0 (0–0) [0, 0, 0] |
| Legacy files modified | 0 (0–0) [0, 0, 0] | 0 (0–0) [0, 0, 0] | 0 (0–0) [0, 0, 0] |
| useEffect calls | 0 (0–0) [0, 0, 0] | 0 (0–0) [0, 0, 0] | 0 (0–0) [0, 0, 0] |
| fetch/apiClient in components | 0 (0–0) [0, 0, 0] | 0 (0–0) [0, 0, 0] | 0 (0–0) [0, 0, 0] |
| `any` usages | 0 (0–0) [0, 0, 0] | 0 (0–0) [0, 0, 0] | 0 (0–0) [0, 0, 0] |
| Response validated (zod) | 3/3 | 3/3 | 3/3 |
| Uses TanStack Query | 3/3 | 3/3 | 3/3 |
| Uses toUserMessage | 3/3 | 3/3 | 3/3 |
| Test files added | 1 (1–1) [1, 1, 1] | 1 (1–1) [1, 1, 1] | 1 (1–1) [1, 1, 1] |
| Lines added | 120 (120–122) [122, 120, 120] | 125 (123–139) [125, 123, 139] | 125 (120–137) [137, 125, 120] |
| Agent turns | 15 (12–16) [15, 16, 12] | 12 (11–12) [12, 12, 11] | 11 (11–21) [21, 11, 11] |

Duplicated UI primitives found:

None

Legacy imports found:

None
