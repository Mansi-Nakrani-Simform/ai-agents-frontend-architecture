# AGENTS.md — Room Booking Web App (sample)

<!--
This is a SAMPLE for a fictional React + TypeScript app. It shows one reasonable setup;
it is not the only correct architecture. Replace the stack, folders and commands with yours.

Legend:  [enforced: …]  = also checked by tooling, so the rule is here as context only.
         No tag         = a judgment call. Only instructions and review can uphold it.

For Claude Code, add a CLAUDE.md next to this file containing:  @AGENTS.md
Keep this file well under Claude Code's recommended 200 lines (this one is ~150). If a rule can be checked by a tool, move it to the tool.
-->

## Project overview
A web app where employees find meeting rooms, book them, and manage their bookings.
Single-page app talking to a REST API. Correctness of bookings matters more than visual polish.

## Stack
React 19, TypeScript (strict), Vite, TanStack Query v5, React Hook Form + zod,
date-fns, Tailwind CSS, Vitest + React Testing Library.

## Verify your work
Run these before saying a task is done:
- `npm run typecheck`  (tsc --noEmit)
- `npm run lint`       (eslint, zero warnings)
- `npm run deps`       (dependency-cruiser)
- `npm test`           (vitest run)

## Folder structure
```
src/
  app/              routing, providers, app shell
  features/<name>/  api.ts, hooks.ts, components/, schemas.ts, *.test.ts(x)
  shared/ui/        design-system components (Card, Dialog, Button, Spinner, ErrorState, toast)
  shared/api/       HTTP client and error helpers
  shared/lib/       framework-free utilities (dates, formatting)
```
- Dependency direction: `app → features → shared`. [enforced: dependency-cruiser]
- Features do not import from other features. If two features need something, move it to `shared/`.
  [enforced: dependency-cruiser]

## Naming
- Components are PascalCase files with named exports (`BookingList.tsx`). No default exports.
- Hooks start with `use` and live in the feature's `hooks.ts` until that file gets too large to read.
- Query keys are defined once per feature, next to the hooks that use them.

## Components
- Before creating a component, search `src/shared/ui`. If a similar one exists, extend it
  (new prop or variant) instead of creating a copy in the feature folder.
  Why: copies drift apart and fixes only land in one of them.
- Feature components compose shared UI and call feature hooks. They don't fetch data, and they
  don't contain business rules such as booking conflicts or permissions.
- Put a new component in `shared/ui` only if it has no feature-specific knowledge.

## API layer
- All HTTP goes through `@/shared/api/client`. [enforced: eslint bans axios; fetch and the client banned in .tsx]
- Each feature exposes typed functions in `api.ts`. Validate responses with zod at this boundary.
  Why: backend changes should fail here, loudly, not three components deep.
- Do not add retries, caching or interceptors in feature code. Those belong to the client or to
  TanStack Query config.

## Hooks and data fetching
- Server state: TanStack Query hooks in the feature's `hooks.ts`.
- After a mutation, invalidate the affected query keys. Don't hand-edit the cache unless asked.
- Don't use `useEffect` to fetch data, derive values from props/state, or respond to user events.
  Compute during render or handle in the event handler. See react.dev "You Might Not Need an Effect".
- Plain custom hooks are fine for local UI logic (e.g. `useDisclosure`).

## State management
- Server data → TanStack Query. Form state → React Hook Form. Filters and pagination → URL search params.
  Short-lived UI state → `useState` in the component.
- Do not add a global store. If you think one is needed, stop and ask.

## TypeScript
- `strict` and `noUncheckedIndexedAccess` are on. [enforced: tsconfig]
- No `any`. Use `unknown` and narrow it. [enforced: @typescript-eslint/no-explicit-any]
- Derive types from zod schemas (`z.infer`). Don't redefine the same shape by hand.
- No `as` casts on API data. Parse it instead.

## Error handling
- API errors are `ApiError` from `@/shared/api/client`.
- Show user-facing messages via `toUserMessage(error)` from `@/shared/api/errors`. Never `alert()`.
- Page-level load failures render `<ErrorState />`. Failed actions show a toast.
- Don't swallow errors in empty `catch` blocks.

## Forms
- React Hook Form + zod resolver. Shared field rules live in `features/<name>/schemas.ts`,
  or in `shared/lib/validation.ts` if more than one feature uses them.
- Validation messages are written for users, in sentence case.

## Styling
- Tailwind utility classes with the theme tokens in `tailwind.config.ts`. No hex colours or
  magic pixel values in components.
- Variants go in the shared component, not in one-off class overrides in features.

## Accessibility
- Use `shared/ui` primitives for dialogs, menus and toasts. They handle focus and ARIA.
- Every input has a visible label. Icon-only buttons have `aria-label`.
- Keyboard: everything clickable is reachable and works with Enter/Space. [partly enforced: jsx-a11y]

## Testing
- Unit-test `api.ts` (schema parsing) and hooks. Test components through user behaviour with
  React Testing Library: roles and labels, not class names.
- Mock HTTP at the client boundary (`vi.mock('@/shared/api/client')`), not inside components.
- New features include at least one test for the main path and one for a failure path.

## Dependencies
- Don't add npm packages. If one seems necessary, explain why and ask first.
  Already in use: date-fns (dates), zod (validation), React Hook Form (forms),
  TanStack Query (server state). [enforced: eslint bans axios, dayjs, moment]
- Don't upgrade major versions as a side effect of a feature task.

## Security
- Never put secrets in client code. Anything in `import.meta.env.VITE_*` is public.
- No `dangerouslySetInnerHTML` unless the content is sanitised, and say so in the PR.
- Authentication is handled by `shared/api/client` (cookies). Don't add new token storage.
- Don't log personal data (names, emails) to the console.

## Definition of done
- Typecheck, lint, deps and tests pass (commands above).
- No new duplicates of `shared/ui` components. No new packages without approval.
- Loading, empty and error states are handled.
- The PR description lists any rule in this file you intentionally didn't follow, and why.
