# AGENTS.md — Room booking

Internal app for finding and booking meeting rooms. React 19, TypeScript (strict), Vite,
TanStack Query v5, zod, date-fns, Vitest.

## Verify your work
Run before saying a task is done: `npm run typecheck`, `npm run lint`, `npm test`.

## Folder structure
```
src/app/              app shell, providers, navigation
src/features/<name>/  api.ts, hooks.ts, <Name>Page.tsx, components/, *.test.ts
src/shared/ui/        reusable UI: Card, Dialog, Spinner, ErrorState, EmptyState, toast
src/shared/api/       HTTP client (apiClient) and toUserMessage
src/shared/lib/       framework-free helpers (dates)
```
- Dependency direction: `app → features → shared`. `shared/` never imports from `features/`.
- Features don't import from each other. Move shared code to `shared/`.

## Components
- Before creating a component, search `src/shared/ui`. If a similar one exists, use it or extend
  it (new prop or variant) instead of creating a copy in the feature folder.
  Why: copies drift apart and fixes only land in one of them.
- Page components compose shared UI and call feature hooks. They don't call `fetch` or `apiClient`.

## API and data
- All HTTP goes through `apiClient` from `@/shared/api/client`. Don't add axios or other HTTP libraries.
- Each feature has typed functions in `api.ts` that validate responses with zod.
  Why: backend changes should fail at the boundary, not deep in the UI.
- Server state uses TanStack Query hooks in the feature's `hooks.ts`. After a mutation, invalidate
  the affected query keys.
- Don't use `useEffect` to fetch data, derive values, or respond to user events.
- `src/features/desks`, `src/features/parking`, `src/features/profile` and `src/components/` predate these
  rules. Don't copy their patterns, and don't use `src/components/Modal`; use `Dialog` from `shared/ui`.

## TypeScript
- No `any`; use `unknown` and narrow. Derive types from zod schemas with `z.infer`.

## Errors and states
- Show user-facing error text with `toUserMessage(error)` from `@/shared/api/errors`. Never `alert()`.
- Page load failures render `ErrorState`; failed actions show `useToast().error(...)`.
- Every data page handles loading, empty and error states.

## Dependencies
- Don't add npm packages. Dates use date-fns via `@/shared/lib/dates`. If a package seems necessary, stop and ask.

## Testing
- Test `api.ts` functions by mocking `@/shared/api/client` with `vi.mock`, like `src/features/rooms/api.test.ts`.
