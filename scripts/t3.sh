#!/bin/sh
set -eu

if command -v t3 >/dev/null 2>&1; then
    cli=t3
elif [ -x "$HOME/.t3/bin/t3" ]; then
    cli="$HOME/.t3/bin/t3"
else
    echo 'Install the T3 Code CLI (t3) before using --provider t3.' >&2
    exit 1
fi

port=$1
shift
T3CODE_HOME=$(mktemp -d "$TMPDIR/t3.XXXXXXXX")
export T3CODE_HOME
"$cli" --no-browser --host 127.0.0.1 --port "$port" --base-dir "$T3CODE_HOME" \
    --auto-bootstrap-project-from-cwd >"$T3CODE_HOME/host.log" 2>&1 &
host=$!
trap 'kill "$host" 2>/dev/null || true' EXIT
trap 'exit 1' HUP INT TERM

# Wait for the disposable checkout to be registered. Never retry the actual turn.
attempt=0
while kill -0 "$host" 2>/dev/null && [ "$attempt" -lt 50 ]; do
    if "$cli" thread list --base-dir "$T3CODE_HOME" --project . --json >/dev/null 2>&1; then
        "$cli" thread start --base-dir "$T3CODE_HOME" --wait --json "$@"
        exit 0
    fi
    attempt=$((attempt + 1))
    sleep 0.1
done
echo 'T3 Code could not register the isolated checkout. Check t3 --version and t3 thread start --help.' >&2
exit 1
