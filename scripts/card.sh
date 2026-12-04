#!/usr/bin/env bash
# Build the dashboard card in Docker (no local Node needed).
#
#   scripts/card.sh            # type-check + build -> custom_components/plantsistant/www/
#   scripts/card.sh typecheck  # type-check only
#
# node_modules lives in a Docker volume, so repeat builds are quick.
set -euo pipefail

task="${1:-build}"
root="$(cd "$(dirname "$0")/.." && pwd)"
if command -v cygpath >/dev/null 2>&1; then  # Git Bash on Windows
  root="$(cygpath -w "$root")"
  export MSYS_NO_PATHCONV=1
fi

docker run --rm -t \
  -v "$root:/work" \
  -v "plantsistant-node-modules:/work/frontend/node_modules" \
  -w /work/frontend \
  node:22-alpine sh -c "
    set -e
    if [ -f package-lock.json ]; then npm ci --no-audit --no-fund --loglevel=error; else npm install --no-audit --no-fund --loglevel=error; fi
    npm run --silent $task
  "
