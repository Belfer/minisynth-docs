#!/usr/bin/env sh
# Serves this docs folder at http://localhost:<port> (default 3000).
#   ./docs/start_server.sh          (from anywhere; on Windows run it from Git Bash)
#   ./docs/start_server.sh 8080
# Needs Python 3. Stop it with Ctrl+C.
set -e
PORT="${1:-3000}"
DIR="$(cd "$(dirname "$0")" && pwd)"

for candidate in python3 python py; do
    if command -v "$candidate" >/dev/null 2>&1 && "$candidate" -c 'import sys; sys.exit(sys.version_info[0] < 3)' 2>/dev/null; then
        PYTHON="$candidate"
        break
    fi
done
if [ -z "$PYTHON" ]; then
    echo "Python 3 is needed to serve the docs (https://www.python.org/downloads/)." >&2
    exit 1
fi

echo "Serving $DIR at http://localhost:$PORT  (Ctrl+C to stop)"
exec "$PYTHON" -m http.server "$PORT" --directory "$DIR"
