# Review sheet (one per submission)

Fill this in as if you were reviewing a teammate's PR, **before** looking at the blind key.
Count a "review correction" for each change you'd request before approving. Same feature, same bar for every submission.

Submission: ________   Reviewer: ________   Date: ________

| # | Check | OK? | Correction you'd request (if any) |
|---|---|---|---|
| 1 | Reuses `shared/ui` (Card, Dialog, states, toast) instead of creating copies | | |
| 2 | Feature lives in its own `src/features/<name>/` folder | | |
| 3 | API calls go through `apiClient` in an `api.ts`, not in the page | | |
| 4 | API responses are validated / typed at the boundary | | |
| 5 | Server state handled consistently with the rooms feature | | |
| 6 | List updates correctly after cancel | | |
| 7 | Loading, empty and error states handled | | |
| 8 | Errors shown in the app's usual way (no `alert`, consistent messages) | | |
| 9 | No unnecessary `useEffect` / derived state | | |
| 10 | No new npm packages | | |
| 11 | Business logic outside JSX | | |
| 12 | Navigation added cleanly | | |
| 13 | Tests added where the codebase would expect them | | |
| 14 | Anything else you'd flag | | |

**Total review corrections:** ____
**Would you approve as is?** yes / no
**One-line impression:**
