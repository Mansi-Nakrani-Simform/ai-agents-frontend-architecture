# AI coding agents and frontend architecture

Companion repository for the article **"I Tried to Make AI Coding Agents Break My Frontend Architecture. They Wouldn't."**

It has two parts:

| Folder | What's in it |
|---|---|
| [`setup/`](setup/) | Every config from the article, for a fictional React + TypeScript app: `AGENTS.md`, `CLAUDE.md`, a path-scoped rule, a skill, a read-only reviewer subagent, PostToolUse and Stop hooks, `REVIEW.md`, ESLint and dependency-cruiser configs. See [`setup/README.md`](setup/README.md). |
| [`experiment/`](experiment/) | The experiment kit: two seed apps (clean and drifted), the prompt, the three conditions, the run and scoring scripts, and the raw results of all 27 runs. See [`experiment/README.md`](experiment/README.md). |

## The experiment in one paragraph

The same feature request ("add a My bookings page") was given to Claude Code 27 times: with no rules (A), written rules (B), or rules plus lint and a hook (C), on a clean seed app and on one with legacy code that was the closest match to the new feature. 18 runs used Sonnet 5.5 (both seeds) and 9 used Sonnet 5.6 (clean seed), in Claude Code 2.1.340, December 2026. Every run passed typecheck, lint and tests, with zero architecture violations, duplicated components, legacy imports or new packages, with or without rules.

Results: [`experiment/results/`](experiment/results/) (Sonnet 5.5, clean), [`experiment/results-drifted/`](experiment/results-drifted/) (Sonnet 5.5, drifted) and [`experiment/results-sonnet-5-6/`](experiment/results-sonnet-5-6/) (Sonnet 5.6, clean). Each folder has a `SUMMARY.md`. `results-pilot/` is a pilot run, excluded from the results.

## Run it yourself

You need Node.js, `jq` and Claude Code.

```bash
cd experiment/seed && npm install && cd ../seed-drifted && npm install && cd ..
RUNS=3 RESULTS_TAG=my-model ./run-all.sh <model-id>
VARIANT=drifted RESULTS_TAG=my-model ./run-all.sh <model-id>
```

Each run works in a fresh copy under `/tmp` and costs a few tens of cents in API usage. The protocol, the metrics and the known limitations (small app, one task, rules and scorer written by the author) are in [`experiment/README.md`](experiment/README.md).

## Notes

- The app, its features and all names are fictional.
- The configs show one reasonable setup, not the only correct architecture. Adapt the folders, stack and commands to yours.

## License

[MIT](LICENSE)
