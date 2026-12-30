#!/bin/sh
# Build the itch.io upload zip and the cover image for Jubilee Valley.
# Usage: itch/build-itch.sh
# Output: itch/dist/Jubilee-Valley-itch.zip (index.html at the zip root)
#         itch/cover.png (630 x 500)
set -eu
here="$(cd "$(dirname "$0")" && pwd)"
root="$(cd "$here/.." && pwd)"
stage="$(mktemp -d "${TMPDIR:-/tmp}/jubilee-itch.XXXXXX")"
trap 'rm -rf "$stage"' EXIT

# Fresh build of the game page, art, music and icons.
(cd "$root/hollow10" && python3 build.py)

# itch.io needs index.html at the root of the zip. The page uses relative
# paths (art/, music/), so the same build works under the new name.
cp "$root/Jubilee-Valley.html" "$stage/index.html"
cp -R "$root/art" "$stage/art"
cp -R "$root/music" "$stage/music"
for f in icon-180.png icon-192.png icon-512.png; do cp "$root/$f" "$stage/$f"; done
# Point the installable-app files at index.html inside the itch zip too.
sed 's/Jubilee-Valley\.html/index.html/g' "$root/manifest.webmanifest" > "$stage/manifest.webmanifest"
sed 's/Jubilee-Valley\.html/index.html/g' "$root/sw.js" > "$stage/sw.js"
for f in LICENSE LICENSE-ASSETS.md CREDITS.md PRIVACY.md; do cp "$root/$f" "$stage/$f"; done

mkdir -p "$here/dist"
out="$here/dist/Jubilee-Valley-itch.zip"
rm -f "$out"
(cd "$stage" && zip -rq -X "$out" index.html art music manifest.webmanifest sw.js icon-180.png icon-192.png icon-512.png LICENSE LICENSE-ASSETS.md CREDITS.md PRIVACY.md)

# Cover image: 630 x 500 (rendered at 2x, then scaled down).
chrome="${CHROME_BIN:-/Applications/Google Chrome.app/Contents/MacOS/Google Chrome}"
if [ -x "$chrome" ] && [ -f "$here/screenshots/01-title.jpg" ]; then
  raw="$stage/cover@2x.png"
  "$chrome" --headless=new --disable-gpu --hide-scrollbars --allow-file-access-from-files \
    --force-device-scale-factor=2 --window-size=630,500 \
    --screenshot="$raw" "file://$here/cover.html" >/dev/null 2>&1 || true
  if [ -f "$raw" ]; then
    sips -z 500 630 "$raw" --out "$here/cover.png" >/dev/null
  fi
fi

echo "Built $out"
ls -lh "$out" | awk '{print "  size:", $5}'
echo "  files: $(unzip -l "$out" | awk 'END{print $2}')"
echo "  top: $(unzip -l "$out" | awk 'NR==4{print $4}')"
[ -f "$here/cover.png" ] && echo "Cover: $here/cover.png ($(sips -g pixelWidth -g pixelHeight "$here/cover.png" | awk '/pixel/{printf "%s ", $2}'))"
