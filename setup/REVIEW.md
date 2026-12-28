# Review instructions

## Do not report
- Anything CI already enforces: lint, formatting, type errors.

## Always check
- A new component that looks like one in src/shared/ui. Ask whether
  the shared one could be extended instead.
- Server data fetched outside a feature's api.ts and hooks.ts.
- useEffect used for derived data or event handling.
- Imports between features, or from features into shared.
