---
name: new-feature
description: Use when adding a new feature folder or page under src/features. Scaffolds api.ts, hooks.ts, the page component and a test the way this codebase does it.
---

# Adding a feature

1. Read src/features/rooms first. It is the reference feature.
2. Search src/shared/ui before creating any component. Reuse or extend
   what is there. Why: copies drift apart and fixes land in only one.
3. Create, in src/features/<name>/:
   - api.ts: typed functions that call the shared client and validate
     the response with a zod schema.
   - hooks.ts: TanStack Query hooks. Invalidate the list query after
     a mutation.
   - <Name>Page.tsx: uses the hooks and shared UI, and shows the
     loading, empty and error states. Errors go through toUserMessage.
   - A test next to the code, like rooms/api.test.ts. Cover the
     schema and at least one mutation.
4. Add the page to the navigation in src/app/App.tsx.
5. Run npm run typecheck, npm run lint and npm test before finishing.
