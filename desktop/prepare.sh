#!/bin/sh
set -eu
cd "$(dirname "$0")"
if [ "${1:-}" != --copy-only ]; then
    (cd ../web && bun run build)
fi
mkdir -p assets
cp ../web/index.html ../web/style.css ../web/dist/app.js ../web/dist/geist.woff2 ../web/dist/Geist-LICENSE assets/
