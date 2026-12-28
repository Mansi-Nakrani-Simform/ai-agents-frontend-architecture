---
paths:
  - "src/features/**/*.{ts,tsx}"
---
# Feature folders
- Before creating a component, search src/shared/ui. If a similar one exists, use or extend it.
- Pages get server data from this feature's hooks.ts, never by calling fetch or apiClient directly.
- Business rules live in api.ts or hooks.ts, not in JSX.
