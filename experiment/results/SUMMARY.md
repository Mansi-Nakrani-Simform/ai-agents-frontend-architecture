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
| Lines added | 121 (120–125) [121, 125, 120] | 136 (127–139) [127, 139, 136] | 136 (128–137) [128, 137, 136] |
| Agent turns | 12 (12–13) [12, 12, 13] | 11 (11–12) [11, 12, 11] | 12 (11–12) [11, 12, 12] |

Duplicated UI primitives found:

None

Legacy imports found:

None
