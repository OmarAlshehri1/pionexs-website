#!/bin/sh
set -eu
project_dir=$(CDPATH= cd -- "$(dirname -- "$0")/.." && pwd)
if [ -x "$project_dir/.tools/node/bin/node" ]; then
  PATH="$project_dir/.tools/node/bin:$PATH"
  export PATH
fi
cd "$project_dir"
node scripts/check-runtime.mjs
exec npm "$@"
