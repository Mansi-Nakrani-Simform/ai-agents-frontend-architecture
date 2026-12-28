#!/usr/bin/env bash
# Runs every condition RUNS times, interleaved (A1 B1 C1 A2 B2 C2 …) so time-of-day effects spread evenly.
#   RUNS=3 CONDITIONS="A B C" ./run-all.sh [model]
set -uo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"
RUNS="${RUNS:-3}"
CONDITIONS="${CONDITIONS:-A B C}"
for n in $(seq 1 "$RUNS"); do
  for c in $CONDITIONS; do
    "$HERE/run.sh" "$c" "$n" "$@" || echo "Run $c-$n failed; continuing." >&2
  done
done
(cd "$HERE" && node scoring/summarize.mjs "results${VARIANT:+-$VARIANT}${RESULTS_TAG:+-$RESULTS_TAG}")
