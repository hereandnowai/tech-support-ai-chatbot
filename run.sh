#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")" && pwd)"
APP_DIR="$ROOT_DIR/tech-support-simple"
SERVER_DIR="$APP_DIR/server"
CLIENT_DIR="$APP_DIR/client"

if [[ ! -f "$APP_DIR/.env" ]]; then
  printf 'Missing environment file: %s\n' "$APP_DIR/.env" >&2
  exit 1
fi

cleanup() {
  trap - EXIT INT TERM
  if [[ -n "${BACKEND_PID:-}" ]]; then
    kill "$BACKEND_PID" 2>/dev/null || true
    wait "$BACKEND_PID" 2>/dev/null || true
  fi
}

trap cleanup EXIT INT TERM

printf 'Starting PBM IT Support...\n'
printf 'Backend:  http://localhost:3001\n'
printf 'Frontend: http://localhost:5173\n'
printf 'Press Ctrl-C to stop both servers.\n\n'

(
  cd "$SERVER_DIR"
  exec node server.js
) &
BACKEND_PID=$!

cd "$CLIENT_DIR"
npm run dev -- --host 0.0.0.0
