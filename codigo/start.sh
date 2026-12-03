#!/usr/bin/env bash
set -e

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
export PATH="$HOME/.local/node/bin:$PATH"

echo "Iniciando API Flask de DistribuLab en http://127.0.0.1:5000 ..."
"$ROOT_DIR/.venv/bin/python" "$ROOT_DIR/backend/app.py" &
FLASK_PID=$!

trap "kill $FLASK_PID 2>/dev/null || true" EXIT INT TERM

echo "Iniciando interfaz React (Vite) en http://localhost:5173 ..."
cd "$ROOT_DIR/frontend"
npm run dev
