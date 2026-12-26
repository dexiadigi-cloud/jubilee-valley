#!/bin/sh
# Run a QA script against Jubilee-Valley.html in headless Chrome.
# The page is served on 127.0.0.1:8891. If no server answers, this script
# starts a temporary Python server and stops it when done.
#
#   tools/qa/run.sh eval smoke2.js      one whole JS file; prints its return value
#   tools/qa/run.sh lines storyshots.js line commands (SHOT, CLICK, SLEEP, JS)
#   tools/qa/run.sh mobile mobile2.js   phone viewport, 390 x 844
#   tools/qa/run.sh pwa                service worker, cache and offline reload
#   tools/qa/run.sh coop                two browser windows for Co-op Valley
#                                        (start the co-op server first, see README.md)
#
# Output screenshots go to $JVQA_OUT (default: $TMPDIR/jubilee-qa).
set -eu
here="$(cd "$(dirname "$0")" && pwd)"
root="$(cd "$here/../.." && pwd)"
port="${JV_PORT:-8891}"
out="${JVQA_OUT:-${TMPDIR:-/tmp}/jubilee-qa}"
mkdir -p "$out"
script="${2:-}"
case "$script" in
  ""|/*) ;;
  *) if [ -f "$PWD/$script" ]; then script="$PWD/$script"; elif [ -f "$here/$script" ]; then script="$here/$script"; else script="$PWD/$script"; fi ;;
esac
started=""
cleanup() {
  if [ -n "$started" ]; then kill "$started" 2>/dev/null || true; fi
}
trap cleanup EXIT
if ! curl -fsS -o /dev/null "http://127.0.0.1:$port/Jubilee-Valley.html" 2>/dev/null; then
  (cd "$root" && exec python3 -m http.server "$port" --bind 127.0.0.1 >/dev/null 2>&1) &
  started=$!
  i=0
  while [ "$i" -lt 20 ]; do
    curl -fsS -o /dev/null "http://127.0.0.1:$port/Jubilee-Valley.html" 2>/dev/null && break
    sleep 0.25
    i=$((i + 1))
  done
fi
url="http://127.0.0.1:$port/Jubilee-Valley.html#qa"
case "$1" in
  eval) node "$here/cdp3.mjs" "$url" "$out/run" "FILE:$script" ;;
  lines) node "$here/cdp2.mjs" "$url" "$out/run" "$script" ;;
  mobile) node "$here/mobiledp.mjs" "$url" "$out/run" "$script" ;;
  pwa) node "$here/pwa.mjs" "$url" "$out/run" ;;
  coop) JV_URL="http://127.0.0.1:$port/Jubilee-Valley.html" JVQA_OUT="$out/coop" node "$here/coop4.mjs" ;;
  coop6) JV_URL="http://127.0.0.1:$port/Jubilee-Valley.html" JVQA_OUT="$out/coop" node "$here/coop6.mjs" ;;
  *) echo "Usage: $0 eval|lines|mobile <script.js> | $0 pwa | $0 coop" >&2; exit 2 ;;
esac
