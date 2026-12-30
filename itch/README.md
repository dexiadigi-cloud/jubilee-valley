# itch.io page kit for Jubilee Valley

Everything needed to put Jubilee Valley on itch.io as a free HTML5 playtest.
The zip holds the whole game, including the optional Co-op Valley. On itch.io
Co-op Valley works through the same room server as the live site: share the
4-letter room code, not the invite link.

| File | What it is |
| --- | --- |
| `dist/Jubilee-Valley-itch.zip` | The upload zip. `index.html` sits at the root, with `art/`, `music/`, icons, licence and privacy files beside it. |
| `cover.png` | Cover image, 630 × 500. Only needed if the title screen or fonts change. |
| `screenshots/` | 10 wide 1280 × 720 screenshots (`.jpg`) plus one phone screenshot. Upload in number order. |
| `PAGE.md` | All page copy and every itch.io field to fill in: title, tagline, description, tags, settings, tester questions, devlog post, publish checklist. |
| `shots.js` | The QA script that took the wide screenshots. |
| `cover.html` | The small page that draws the cover image. |
| `build-itch.sh` | Rebuilds the game, the zip and the cover. |

## Rebuild

```sh
sh itch/build-itch.sh
```

This runs `hollow10/build.py`, stages the built files, renames
`Jubilee-Valley.html` to `index.html` (itch.io needs that name at the zip
root), points `manifest.webmanifest` and `sw.js` at `index.html`, zips the
files and re-renders the cover with headless Chrome.

The zip is about 19 MB and holds 63 files — well inside the itch.io
limits (500 MB and 1000 files).

## Screenshots

To retake them (needs headless Chrome, about 1–2 minutes):

```sh
JVQA_OUT=/tmp/jv-itch-shots tools/qa/run.sh lines itch/shots.js
for f in /tmp/jv-itch-shots/run-*.png; do
  n=$(basename "$f" .png); n=${n#run-}
  sips -s format jpeg -s formatOptions 82 "$f" --out "itch/screenshots/$n.jpg"
done
```

## Test the zip before uploading

```sh
rm -rf /tmp/jv-itch-test && mkdir /tmp/jv-itch-test
unzip -q itch/dist/Jubilee-Valley-itch.zip -d /tmp/jv-itch-test
(cd /tmp/jv-itch-test && python3 -m http.server 8893 --bind 127.0.0.1) &
open http://127.0.0.1:8893/index.html
```

## Checks already done on this kit

- The zip has `index.html` at the root, 63 files, about 19 MB.
- The zip was unzipped and served on localhost and checked in headless Chrome:
  the title screen loads, the game starts, art and music load with no 404s,
  and no console errors appear.
- The cover is 630 × 500 and the wide screenshots are 1280 × 720.

See `PAGE.md` for every field to paste into itch.io.
