#!/usr/bin/env bash
set -euo pipefail

PROJECT_ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
PYTHON_BIN="$PROJECT_ROOT/backend/.venv/bin/python"
SCRIPT="$PROJECT_ROOT/backend/scripts/sync_football_data.py"

if [[ ! -x "$PYTHON_BIN" ]]; then
  echo "Backend virtual environment is missing. Run ./setup-linux.sh or uv sync in backend first." >&2
  exit 1
fi

"$PYTHON_BIN" "$SCRIPT" "$@"
