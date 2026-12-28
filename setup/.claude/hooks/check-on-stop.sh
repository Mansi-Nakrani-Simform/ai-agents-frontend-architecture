#!/usr/bin/env bash
# Stop hook: runs the slower checks once, when Claude tries to finish.
# Exit 2 sends the errors back to Claude and keeps it working.
input=$(cat)
# If Claude is already continuing because of this hook, let it stop.
[ "$(jq -r '.stop_hook_active' <<<"$input")" = "true" ] && exit 0
cd "$CLAUDE_PROJECT_DIR" || exit 0
if ! out=$( { npm run -s typecheck && npm test -s; } 2>&1 ); then
  echo "Typecheck or tests failed. Fix them before finishing:" >&2
  echo "$out" | tail -n 40 >&2
  exit 2
fi
exit 0
