#!/bin/sh
set -eu

case "$1" in
  *.ts|*.tsx)
    temp=$(mktemp -d)
    trap 'rm -rf "$temp"' EXIT
    file="$temp/input.${1##*.}"
    cat > "$file"
    web/node_modules/.bin/oxlint -c web/oxlint.config.ts --fix --deny-warnings "$file" >&2
    web/node_modules/.bin/oxfmt --stdin-filepath "$1" < "$file"
    ;;
  *) web/node_modules/.bin/oxfmt --stdin-filepath "$1" ;;
esac
