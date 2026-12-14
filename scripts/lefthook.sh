#!/bin/sh
set -eu

# Let git-format-staged handle partial files without Lefthook moving unstaged hunks.
if [ "$2" = "pre-commit" ]; then
  set -- "$@" --no-stage-fixed
fi
exec web/node_modules/.bin/lefthook "$@"
