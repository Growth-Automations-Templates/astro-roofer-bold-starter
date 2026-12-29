#!/usr/bin/env bash
# Unit checks for src/facts/facts.ts (scripts/test-facts.ts). Run from anywhere.
set -euo pipefail
cd "$(dirname "$0")/.."
out=$(mktemp -d)
trap 'rm -rf "$out"' EXIT
npx esbuild scripts/test-facts.ts --bundle --platform=node --format=esm --log-level=warning \
  --outfile="$out/test-facts.mjs"
node "$out/test-facts.mjs"
