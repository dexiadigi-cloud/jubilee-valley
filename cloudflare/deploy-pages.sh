#!/bin/sh
# Build Jubilee Valley and deploy the web page to Cloudflare Pages.
# Usage: cloudflare/deploy-pages.sh
# Set PAGES_PROJECT to use another Pages project name (default: jubilee-valley).
set -eu
here="$(cd "$(dirname "$0")" && pwd)"
root="$(cd "$here/.." && pwd)"
project="${PAGES_PROJECT:-jubilee-valley}"
stage="$(mktemp -d "${TMPDIR:-/tmp}/jubilee-pages.XXXXXX")"
trap 'rm -rf "$stage"' EXIT
(cd "$root/hollow10" && python3 build.py)
for f in Jubilee-Valley.html manifest.webmanifest sw.js icon-180.png icon-192.png icon-512.png; do
  cp "$root/$f" "$stage/$f"
done
cp "$here/pages/_headers" "$here/pages/"*.html "$stage/"
# The licence and privacy files sit beside the game on the live site.
for f in LICENSE LICENSE-ASSETS.md CREDITS.md PRIVACY.md; do
  cp "$root/$f" "$stage/$f"
done
mkdir -p "$stage/shots"
cp "$here/pages/shots/"*.jpg "$stage/shots/"
mkdir -p "$stage/music"
cp "$root/music/"*.mp3 "$stage/music/"
mkdir -p "$stage/art"
cp "$root/art/"*.jpg "$stage/art/"
if ! npx --yes wrangler@latest pages project list 2>/dev/null | grep -q "$project"; then
  npx --yes wrangler@latest pages project create "$project" --production-branch main
fi
npx --yes wrangler@latest pages deploy "$stage" --project-name "$project" --branch main --commit-dirty=true
