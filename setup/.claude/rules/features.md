---
paths:
  - "src/features/**/*.{ts,tsx}"
---
# Feature folders
- Before creating a component, search src/shared/ui. If a similar one exists,
  extend it. Why: copies drift apart and fixes land in only one of them.
- Components get server data from this feature's hooks.ts, never by calling
  fetch or the API client directly.
- Business rules (conflicts, permissions) live in api.ts or hooks.ts, not JSX.
