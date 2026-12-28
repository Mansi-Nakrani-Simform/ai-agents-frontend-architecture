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
| Lines added | 146 (142–156) [156, 146, 142] | 147 (144–151) [147, 144, 151] | 157 (145–157) [157, 145, 157] |
| Agent turns | 13 (13–29) [13, 29, 13] | 14 (13–26) [13, 26, 14] | 13 (12–13) [13, 13, 12] |

Duplicated UI primitives found:

None

Legacy imports found:

None
