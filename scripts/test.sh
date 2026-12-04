#!/usr/bin/env bash
# Run lint and tests in Docker, the same way CI does. No local Python needed.
#
#   scripts/test.sh            # stable HA (Python 3.14): ruff + mypy + pytest
#   scripts/test.sh min        # minimum HA 2025.8 (Python 3.13): pytest
#   scripts/test.sh stable -k websocket   # extra args go to pytest
#   CMD="ruff format ." scripts/test.sh   # run any command in the stable env instead
#
# Each target keeps its virtualenv in a Docker volume and only reinstalls when its
# requirements file changes, so repeat runs take seconds.
set -euo pipefail

target="${1:-stable}"
[[ $# -gt 0 ]] && shift
case "$target" in
  min)    py=3.13; req=requirements/min.txt; checks="" ;;
  stable) py=3.14; req=requirements_test.txt;     checks="ruff check . && ruff format --check . && mypy &&" ;;
  *) echo "unknown target: $target (use min or stable)" >&2; exit 2 ;;
esac

root="$(cd "$(dirname "$0")/.." && pwd)"
if command -v cygpath >/dev/null 2>&1; then  # Git Bash on Windows
  root="$(cygpath -w "$root")"
  export MSYS_NO_PATHCONV=1
fi

docker run --rm -t \
  -v "$root:/work" \
  -v "plantsistant-venv-$target:/venv" \
  -v "plantsistant-pip-cache:/root/.cache/pip" \
  -w /work \
  "python:$py" bash -c "
    set -e
    if ! cmp -s $req /venv/.req 2>/dev/null; then
      echo '>> installing $req (first run takes a few minutes)'
      python -m venv --clear /venv
      /venv/bin/pip install -q --upgrade pip
      /venv/bin/pip install -q -r $req ruff
      cp $req /venv/.req
    fi
    export PATH=/venv/bin:\$PATH
    ${CMD:-$checks pytest -p no:cacheprovider $*}
  "
