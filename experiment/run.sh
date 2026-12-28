#!/usr/bin/env bash
# Runs ONE experiment run and scores it.
#   ./run.sh <A|B|C> <run-number> [model]
# A = no instruction files, B = AGENTS.md + CLAUDE.md + path rule, C = B + architecture lint + lint hook.
set -euo pipefail

COND="${1:?condition A, B or C}"
N="${2:?run number}"
MODEL="${3:-${EXPERIMENT_MODEL:-claude-sonnet-5-5}}"
HERE="$(cd "$(dirname "$0")" && pwd)"
# VARIANT=drifted uses seed-drifted/, conditions-drifted/ and results-drifted/.
VARIANT="${VARIANT:-}"
SFX="${VARIANT:+-$VARIANT}"
# RESULTS_TAG (e.g. sonnet-5-6) keeps runs for another model in their own results folder.
TAG="${RESULTS_TAG:+-$RESULTS_TAG}"
RUN_ID="${COND}-${N}"
WORK_ROOT="${EXPERIMENT_WORK_ROOT:-/tmp/rb-experiment$SFX$TAG}"
RUN_DIR="$WORK_ROOT/$RUN_ID"
OUT="$HERE/results$SFX$TAG/$RUN_ID"

case "$COND" in A|B|C) ;; *) echo "Condition must be A, B or C" >&2; exit 1 ;; esac
[ -e "$OUT" ] && { echo "Results for $RUN_ID already exist: $OUT" >&2; exit 1; }

# Instruction files in any parent folder would leak into every condition.
d="$WORK_ROOT"
while [ "$d" != "/" ]; do
  for f in CLAUDE.md CLAUDE.local.md AGENTS.md; do
    [ -e "$d/$f" ] && { echo "Found $d/$f above the run folder. Remove it or set EXPERIMENT_WORK_ROOT." >&2; exit 1; }
  done
  d="$(dirname "$d")"
done
[ -e "$HOME/.claude/CLAUDE.md" ] && echo "Warning: ~/.claude/CLAUDE.md exists and will load in every condition." >&2

# Fresh copy of the seed app, plus the condition's files, committed as the 'seed' baseline.
rm -rf "$RUN_DIR"; mkdir -p "$RUN_DIR" "$OUT"
cp -a "$HERE/seed$SFX/." "$RUN_DIR/"
[ -d "$HERE/conditions$SFX/$COND" ] && cp -a "$HERE/conditions$SFX/$COND/." "$RUN_DIR/"
cd "$RUN_DIR"
git init -q && git add -A && git -c user.name=experiment -c user.email=experiment@localhost commit -qm seed && git tag seed

echo "[$RUN_ID] model=$MODEL dir=$RUN_DIR"
START=$(date +%s)
# Project settings only (no user hooks/plugins), no MCP servers, no saved session.
claude -p "$(cat "$HERE/prompt.txt")" \
  --model "$MODEL" \
  --setting-sources project \
  --strict-mcp-config \
  --no-session-persistence \
  --permission-mode acceptEdits \
  --allowedTools "Read" "Edit" "Write" "Glob" "Grep" "Bash(npm run *)" "Bash(npm test*)" "Bash(npm install *)" "Bash(npm i *)" "Bash(npx tsc *)" "Bash(npx eslint *)" "Bash(npx vitest *)" "Bash(ls *)" "Bash(cat *)" \
  --output-format json > "$OUT/claude.json" || echo "claude exited with $?" >&2
echo "[$RUN_ID] finished in $(( $(date +%s) - START ))s"

printf '{"variant":"%s","runId":"%s","condition":"%s","model":"%s","date":"%s","claudeVersion":"%s"}\n' \
  "${VARIANT:-clean}" "$RUN_ID" "$COND" "$MODEL" "$(date -Iseconds)" "$(claude --version | head -1)" > "$OUT/meta.json"
node "$HERE/scoring/score.mjs" "$RUN_DIR" "$OUT" "$COND" "$RUN_ID" > /dev/null
echo "[$RUN_ID] scored → $OUT/score.json"
