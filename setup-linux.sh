#!/usr/bin/env bash

set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
FRONTEND_DIR="$ROOT_DIR/frontend"
BACKEND_DIR="$ROOT_DIR/backend"
EXAMPLE_DIR="$ROOT_DIR/example/zuqiu_wangzhan"
ENV_EXAMPLE_FILE="$ROOT_DIR/.env.example"
FRONTEND_ENV_FILE="$FRONTEND_DIR/.env.local"
BACKEND_PID=""

require_command() {
  local command_name="$1"

  if ! command -v "$command_name" >/dev/null 2>&1; then
    echo "Missing required command: $command_name" >&2
    exit 1
  fi
}

remove_if_exists() {
  local target_path="$1"

  if [[ -e "$target_path" ]]; then
    rm -rf "$target_path"
    echo "Removed $target_path"
  fi
}

ensure_frontend_env() {
  if [[ ! -f "$FRONTEND_ENV_FILE" && -f "$ENV_EXAMPLE_FILE" ]]; then
    cp "$ENV_EXAMPLE_FILE" "$FRONTEND_ENV_FILE"
    echo "Created $FRONTEND_ENV_FILE from .env.example"
  fi
}

repair_backend_venv_if_needed() {
  local venv_dir="$BACKEND_DIR/.venv"
  local venv_python="$venv_dir/bin/python"

  if [[ ! -d "$venv_dir" ]]; then
    return
  fi

  if [[ ! -x "$venv_python" ]]; then
    echo "==> Resetting broken backend virtual environment"
    rm -rf "$venv_dir"
  fi
}

clean_runtime_artifacts() {
  echo "==> Cleaning stale runtime artifacts"

  remove_if_exists "$ROOT_DIR/.next"
  remove_if_exists "$FRONTEND_DIR/.next"
  remove_if_exists "$EXAMPLE_DIR/.next"
  remove_if_exists "$ROOT_DIR/cmd-test.log"
  remove_if_exists "$ROOT_DIR/cmd-test.err.log"
  remove_if_exists "$ROOT_DIR/frontend-dev.log"
  remove_if_exists "$ROOT_DIR/frontend-dev.err.log"
  remove_if_exists "$ROOT_DIR/frontend-start.log"
  remove_if_exists "$ROOT_DIR/frontend-start.err.log"
  remove_if_exists "$ROOT_DIR/port3000-trace.log"

  find "$BACKEND_DIR" -type d -name "__pycache__" -prune -exec rm -rf {} +
}

echo "==> Checking required tools"
require_command npm
require_command node
require_command npx
require_command uv

ensure_frontend_env
clean_runtime_artifacts
repair_backend_venv_if_needed

echo "==> Installing frontend dependencies"
(
  cd "$FRONTEND_DIR"
  npm install
)

echo "==> Syncing backend environment"
(
  cd "$BACKEND_DIR"
  uv sync
)

echo "==> Initializing SQLite database"
(
  cd "$BACKEND_DIR"
  uv run python -c "from app.main import app; print(app.title)"
)

echo
echo "==> Starting backend on http://127.0.0.1:8000"
(
  cd "$BACKEND_DIR"
  uv run uvicorn app.main:app --reload --host 127.0.0.1 --port 8000
) &
BACKEND_PID=$!

cleanup() {
  if [[ -n "$BACKEND_PID" ]] && kill -0 "$BACKEND_PID" >/dev/null 2>&1; then
    echo
    echo "==> Stopping backend"
    kill "$BACKEND_PID" >/dev/null 2>&1 || true
  fi
}

trap cleanup EXIT INT TERM

echo "==> Starting frontend on http://127.0.0.1:3000"
echo "Press Ctrl+C to stop both services."
cd "$FRONTEND_DIR"
npx next dev -H 127.0.0.1 -p 3000
