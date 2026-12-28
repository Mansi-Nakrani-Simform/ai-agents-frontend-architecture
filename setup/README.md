# Frontend architecture rules for AI coding agents — sample files

Companion to the article "I Tried to Make AI Coding Agents Break My Frontend Architecture. They Wouldn't."
These files describe a fictional React + TypeScript meeting-room booking app. They show one
reasonable setup, not the only correct architecture. Adapt the folders, stack and commands to yours.

| File | Purpose |
|---|---|
| `AGENTS.md` | Shared rules for any agent. `[enforced: …]` marks rules that tooling also checks. |
| `CLAUDE.md` | Imports `AGENTS.md` for Claude Code, plus Claude-specific notes. |
| `.claude/rules/features.md` | Path-scoped rules, loaded only for `src/features/**`. |
| `.claude/skills/new-feature/SKILL.md` | How to add a feature the way this codebase does it. Loads only when used, or run it as `/new-feature`. |
| `.claude/agents/architecture-reviewer.md` | A read-only reviewer subagent for the judgment calls tooling can't check. |
| `.claude/settings.json` | Hooks: ESLint after each edit (PostToolUse), typecheck and tests when Claude tries to finish (Stop). Needs `jq`. |
| `.claude/hooks/check-on-stop.sh` | The Stop hook script. Lets Claude stop on the second attempt, so it can't loop. |
| `REVIEW.md` | Review-only instructions for Claude Code's Code Review on PRs. |
| `eslint.config.js` | Banned packages, no `fetch` or API client in components, no `any`. |
| `.dependency-cruiser.cjs` | Dependency direction and no cross-feature imports, checked in CI. |

Rule of thumb: if a tool enforces a rule, keep at most one line about it in the instruction file.
