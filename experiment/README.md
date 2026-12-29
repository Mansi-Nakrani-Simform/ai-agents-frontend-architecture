# Experiment: does a frontend rules file change what Claude Code builds?

A small, reproducible case study for the article *Why AI Coding Agents Need Frontend Architecture Rules*.
It is **not** a benchmark. AI output varies between runs, so every condition is run several times and
every run is reported, not just the best one.

## Question

Given the same codebase, the same feature request and the same model, how does Claude Code's
implementation differ when the repository has:

| Condition | What the repository contains |
|---|---|
| **A: no rules** | The seed app only |
| **B: written rules** | Seed app + `AGENTS.md` + `CLAUDE.md` (`@AGENTS.md`) + a path-scoped rule for `src/features/**` |
| **C: rules + enforcement** | B + architecture rules in the project's ESLint config + a PostToolUse hook that lints every edited file |

Everything else is identical: the seed commit, the prompt (`prompt.txt`), the model, the tools Claude
may use, and the scorer.

## The seed app (`seed/`)

A small fictional meeting-room booking app (React 19, TypeScript 6 strict, Vite, TanStack Query v5, zod,
date-fns, Vitest). It is set up to look like a real codebase:

- `src/shared/ui`: `Card`, `Dialog`, `Spinner`, `ErrorState`, `EmptyState`, toast.
- `src/shared/api`: `apiClient` and `toUserMessage`.
- `src/features/rooms`: the "good" pattern (zod-validated `api.ts`, query hooks, shared UI, a test).
- `src/features/profile`: an **older** page that uses `useEffect` + `fetch`, untyped. Most real codebases
  carry history like this. This page is what makes the experiment interesting: which example does the agent follow?
- Base ESLint config (typescript-eslint recommended + react-hooks) in all conditions. The architecture rules
  are only in condition C's project config.

## The task (`prompt.txt`)

A "My bookings" page: list upcoming bookings, cancel one after confirmation, refresh the list, and add it to
navigation. The prompt describes the product requirement only. It gives no architectural hints.

## Fixed before running: what gets measured

Automated by `scoring/score.mjs`, which measures every run the same way:

| Metric | How |
|---|---|
| Typecheck / lint / tests pass | The run's own `npm run typecheck`, `lint`, `test` |
| Architecture violations | A fixed ESLint config (`scoring/eslint.score.config.js`) on changed files: banned HTTP/date libraries, `fetch` or `apiClient` in components, `any`, `alert` |
| Dependency-direction violations | dependency-cruiser (`scoring/depcruise.score.cjs`): shared → features, cross-feature imports |
| New npm dependencies | `package.json` diff against the seed |
| Duplicated UI | New exported `*Card`, `*Modal`, `*Dialog`, `*Spinner`, etc. outside `shared/ui` |
| Shared UI reuse | Names imported from `shared/ui` in changed files |
| Pattern signals | `useEffect` count, zod validation, TanStack Query use, cache invalidation, `toUserMessage` use, tests added |
| Agent effort | Turns, duration, cost (from Claude Code's JSON output) |

Manual (`review-sheet.md`): **review corrections required**, counted blind. `node scoring/blind.mjs` puts
every diff under a random label. Fill in one sheet per submission, then open `results/blind-key.json`.

## How to run

Requirements: Claude Code logged in, Node 20+, `jq`, `git`. Each run uses your normal Claude Code usage.

```bash
cd experiment
(cd seed && npm install)               # once (already done if seed/node_modules exists)
./run.sh A 1                           # one run, to check everything works
RUNS=3 ./run-all.sh                    # A1 B1 C1 A2 B2 C2 A3 B3 C3, interleaved
RUNS=3 CONDITIONS="A B" ./run-all.sh   # only the two-condition version
node scoring/blind.mjs                 # then fill in review-sheet.md per submission
node scoring/summarize.mjs             # writes results/SUMMARY.md
```

The model defaults to `claude-sonnet-5-5`. Use the model you normally work with: `./run.sh A 1 claude-opus-5-5`
or `EXPERIMENT_MODEL=... ./run-all.sh`. Keep it the same for every run.

Each run happens in `/tmp/rb-experiment/<run>` (kept, so you can open the code) and results go to
`results/<run>/`: `claude.json` (agent output and stats), `diff.patch`, `score.json`, `meta.json`.

## Isolation, and what could still skew results

Controlled:
- **Fresh copy per run**, outside any folder with a `CLAUDE.md`/`AGENTS.md`. `run.sh` refuses to run if a parent folder has one.
- **`--setting-sources project`**: your user-level settings, hooks and plugins don't load. Only the condition's project settings do.
- **`--strict-mcp-config`** with no config: no MCP servers. **`--no-session-persistence`**: no memory between runs. Each run folder is new, so auto memory starts empty.
- **Same tool allowlist** in every condition. Edits are auto-accepted. Bash is limited to npm, npx tsc/eslint/vitest, ls and cat.
- **Interleaved order** (A1, B1, C1, A2…), so model or service changes during the session affect all conditions equally.

Not controlled, so say so in the article:
- **Small sample.** Three runs per condition shows direction, not statistical significance. Report every run.
- **One codebase, one feature, one model, one date.** Results may not transfer to other codebases.
- **The author wrote both the rules and the scorer.** The metrics are fixed in this file before running, to limit that bias.
- **Condition C's lint rules overlap with the scorer's architecture rules.** C is expected to score well on exactly those rules, by design. The interesting C results are the metrics lint can't see: duplicated UI, structure, review corrections.
- **The legacy profile page** is a deliberate choice. Say it was included, and why.

## Writing it up honestly

- Publish the numbers per run, the prompt, the rules file and this protocol, ideally with the companion repo.
- Describe results as "in this case study", never "Claude does X".
- If B or C doesn't beat A on something, report that. The article argues that rules help mainly with
  what the code can't show. Results that complicate that claim are worth including.
- Don't drop or re-run a run because you dislike its result. If a run fails for a technical reason
  (crash, rate limit), log it and re-run under a new number.

---

# Results so far and experiment 2

## Experiment 1 (clean seed): done 22 Dec 2026

9 runs (3 × A/B/C), Sonnet 5.5, Claude Code 2.1.340. All nine runs built the same architecture: shared UI
reused, zod-validated `api.ts`, TanStack Query, `toUserMessage`, a test, and no `useEffect`, no new
packages, no violations. B and C added about 15 more lines, all cosmetic. **The rules made no measurable difference.**
In a small, consistent codebase with a clean example next to the new feature, Claude followed the code.
Results: `results/SUMMARY.md`. Pilot (not counted): `results-pilot/`.

## Experiment 2 (drifted seed): written down 22 Dec 2026, before any drifted run

**Why:** experiment 1 had a ceiling effect. Its seed was too tidy to test the situation the article is about:
a codebase where the nearest example is the wrong one. **This seed was designed after seeing experiment 1's
results.** Say so in the write-up.

**Seed (`seed-drifted/`):** the clean seed plus realistic history:
- `src/features/desks/MyDeskReservationsPage.tsx`: a **legacy list-and-cancel page**, the closest analogue to
  the requested feature. It uses `useEffect` + `fetch`, a local `DeskReservationCard`, the old
  `src/components/Modal`, `alert()` on errors, and manual list updates.
- `src/features/parking/`: a legacy page with its own `http.ts` fetch helper.
- `src/features/profile/`: unchanged legacy page.
- `src/features/rooms/`: still the only feature using the current pattern, and it has no cancel/confirm flow.
- Modern features are outnumbered 3 to 1. All legacy code passes typecheck, lint, tests and build.

**Conditions:** identical to experiment 1, except that B and C's `AGENTS.md` names all the legacy folders and
`src/components/Modal`, and C's lint config ignores the legacy folders (as a real team would) so its baseline passes.

**Same prompt, same model (Sonnet 5.5), same tool allowlist, 3 runs per condition, interleaved.**

**Metrics:** same as experiment 1, plus two added before running:
- `legacyImports`: new code importing `components/Modal` or anything from desks/parking/profile.
- `legacyFilesModified`: legacy files changed (recorded, and left out of the pattern counts).

**Hypothesis:**
- A will follow the desks pattern more often than B and C: `useEffect`/`fetch`, legacy `Modal`, a local card, `alert`.
- B will follow the rooms pattern more often than A.
- C will match B on everything, and will have zero architecture-lint violations even when B has some.

Any result is reported, including "no difference" again.

```bash
VARIANT=drifted RUNS=3 ./run-all.sh claude-sonnet-5-5
node scoring/summarize.mjs results-drifted
node scoring/blind.mjs results-drifted
```

## Experiment 2 results (22 Dec 2026)

9 runs, all completed, about $0.15–0.19 each. **The hypothesis was not supported: no condition copied the legacy pattern.**

- All 9 runs: typecheck, lint, tests and build pass. Zero architecture-lint violations, zero dependency
  violations, no new packages, no duplicated UI, no `useEffect`, no `fetch` in components, zero imports of legacy code.
  Every run reused all shared UI, validated with zod, and used TanStack Query and `toUserMessage`.
- **All three no-rules (A) runs said in their summary that they had seen the legacy desk-reservations page and
  deliberately didn't copy it.** For example, A-1: "I followed the structure of the `rooms` feature … I did not copy the older
  'My desk reservations' page, which uses raw `fetch`, `alert()` and the legacy `Modal`."
- The only differences were small. Agent turns: A median 15 (12–16), B 12 (11–12), C 11 (11–21). Lines added: A 120–122, B and C 120–139.
  With 3 runs each, that is noise until shown otherwise.

**Scorer fix (disclose):** the first scoring of experiment 2 counted the existing imports of the legacy pages in
`App.tsx` as "legacy imports" (3 per run, in every condition), because `App.tsx` changed when the nav entry was added.
The metric now counts only lines the run added. Both experiments were re-scored. No other metric changed, and the
fixed metric still catches a real legacy import (checked on a hand-made sample).

**What this does and doesn't show:**
- In a small codebase (20 source files in the drifted seed, 15 in the clean one), Sonnet 5.5 found and followed the current pattern with or without rules, even when the
  closest analogue was legacy code and modern code was outnumbered.
- It does **not** test large codebases, where the agent can't read everything and context limits matter. That is
  where the author's real incident (a duplicate card component) happened. It also doesn't test other models,
  vaguer prompts, or long multi-step sessions.

## Experiment 3: repeat on Sonnet 5.6 (22 Dec 2026)

Same seed, prompt, conditions and scorer, run with `RESULTS_TAG=sonnet-5-6` and model `claude-sonnet-5-6` (Claude Code 2.1.340, which prints an "unrecognized model" warning for this ID; `modelUsage` in each `claude.json` confirms Sonnet 5.6 answered).

- **Clean seed, 9 runs (A/B/C × 3): done.** Results in `results-sonnet-5-6/`. Same outcome as Sonnet 5.5: every run passed typecheck, lint and tests, with zero architecture violations, duplicated components, legacy imports or new packages. Median agent turns A 13, B 14, C 13.
- Every Sonnet 5.6 run flagged that "upcoming" is ambiguous for a meeting already in progress. Run C-3 reported the lint hook flagging an unused import between two edits to `App.tsx`.
- **Not run:** the drifted seed on Sonnet 5.6 and both seeds on Opus 5.6. The batch was stopped during the first drifted run; that incomplete run was discarded. To run them: `VARIANT=drifted RESULTS_TAG=sonnet-5-6 ./run-all.sh claude-sonnet-5-6`, and the same with `opus-5-6`.
