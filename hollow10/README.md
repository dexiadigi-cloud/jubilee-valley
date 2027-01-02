# Jubilee Valley — game folder

This folder holds the source of `../Jubilee-Valley.html`.

```sh
npm install               # first time only
python3 build.py          # bundle and write ../Jubilee-Valley.html
```

The build runs `esbuild` on `src/main.js`, inlines the fonts from `assets/`,
and pastes everything into `template.html`. It uses only Python's standard
library plus the packages in `package.json` (`esbuild` and `three`).

## Controls

| Do this | Keyboard |
| --- | --- |
| Walk, run | W A S D, or arrows, plus Shift |
| Use, talk, enter | E |
| Swing the net | B |
| Field guide, map, journal | G, M, I |
| Friends, camera | Q, P |
| Meeting House | Use the door in Cedar Falls, or Journal → Meeting House |
| Read aloud (Meeting House, Tour, Story Hall) | R |
| Study notes (Story Hall film) | N |
| Story Hall | C |
| Cloudline flight | L |
| Shadow Vale | V |
| Fullscreen | F |
| Controls and shortcuts | H, or the ? button |
| Close a menu or leave a film | Esc |
| Credits (title screen) | Click Credits or the footer credit |
| Valley Tour (title screen) | T |
| Valley Radio (title screen) | R |
| Hymn story (Valley Radio) | S |

A standard gamepad works on every screen. The on-screen prompts change to match.
Phones get a touch layout in portrait and landscape.

## The title screen

**Continue** or **Move in** starts the day. **Valley Tour** (T) opens twelve
picture cards. Each one plays a single stop with a temporary journal, so a real
save is never touched. **Radio** (R) plays the hymns. **Load save file** reads a
saved journal. **Credits** opens the credits and licence notes. The title
screen footer shows the owner's credit (**Jubilee Valley™ © 2026 Jeremiah Lee —
Dexia Digi**); click it or **Credits** to see the code MIT note, the asset
licence (all rights reserved) and the Smoove Hollow (MIT) foundation note. **How to play** opens the controls for this device (a button
switches between computer and phone help). **Character: Boy ›** opens the
Wardrobe to set a name and pick look, hair, outfit, color and hat. **Send
feedback** opens a card with the email address and copy/open buttons.

## The world

* **Milltown** below the Salt Mine: Lamplight Lanes, Lantern Rescue, Glow Putt,
  Lantern Ball, Valley Freight, Moonstone Forge, Lamplight Hall, No. 4 Lift.
* **Jubilee** above it: The Mercantile, Stillwater Lake, Harvest Hill, the
  Aquarium, the rail depot, Gullwing Pier, Stillwater Cave, Bear's cabin, Open
  Fields.
* **Cedar Falls** east: the Welcome Table, Rail Run, Heritage Hall, Market Row,
  Hot Springs, Cedar Falls, Jubilee Pier.
* **Beacon Ridge**: Beacon Tower, Hymn Drop, Cloudline Depot, Kite Bluff,
  Stargazer Ridge.
* **Shadow Vale** and the crown of light at the end of the story.

Neighbours give one small request each day. A wrapped daily gift and the Valley
Kitchen picnic table sit near the cabin path, and the Jubilee Express platform
post stands by the rail depot. Valley Freight has 15 yards. The county map, the
field guide, the journal and the pocket phone all read the same journal.

## Saves

The journal lives in `localStorage` under the keys `jubilee.valley.*`. The title
screen can load a journal file instead. Old Smoove Hollow saves are not read.

## Music

The game plays music two ways.

* **Rendered tracks.** Ten original instrumental MP3s sit in `assets/music/`:
  `title.mp3` (Jubilee Valley, title and main theme), `porch.mp3` (The Last
  Train Home, Porch Sing), `town.mp3` (Valley Road, walking in town), `hall.mp3`
  (Market Row, shops and town buildings), `night.mp3` (Firefly Nights),
  `lake.mp3` (Stillwater Lake), `coast.mp3` (Gullwing Coast), `race.mp3`
  (Harvest Hill race), `mine.mp3` (Salt Mine) and `stage.mp3` (Beacons &
  Lamplight, the live show at the story end). `src/music.js` maps each music
  slot to its file.
  Porch Sing plays `porch.mp3` while the band waits; the clap-along set keeps
  the synth clock so the beats stay in time. `build.py` copies the MP3s to
  `../music/` beside the built page, and the offline cache stores them. If a
  file is missing or cannot play, the game uses the synth arrangement for that
  slot instead. The full-length masters are kept out of Git in
  `assets/music/originals/`.
* **Synth music.** The game makes its other music in the browser with Web Audio:
  the 17 slot instrumentals, the Porch Sing band, the race, pinball and karaoke
  beats, and the hymn records below.

`src/records.json` holds eight public-domain hymn arrangements. They are
generated from `tools/hymns.mjs`, which writes plain note rows. To change a tune,
edit that file and run:

```sh
node tools/hymns.mjs
```

## Pictures

The Story Hall cards are pictures, not video. Picture files live in
`assets/art/`: `story-<key>.jpg` for the band above the text panel,
`fest-<id>.jpg` for the church-year scenes and `scene-<id>.jpg` for the
grace-story banners. `build.py` copies them to `../art/` beside the built page
and lists their names in the page; `src/artImg.js` loads them from there and
fits each one to its frame. The offline cache stores them like the music. A missing or still-loading picture falls back to the code drawings:
`src/storyArt.js` for the Story Hall cards and `src/faithArt.js` for the
church-year scenes, keepsake badges and grace-story banners. `src/tourArt.json`
holds the twelve tour thumbnails.

## Meeting House and the faith journal

`src/faithData.mjs` holds all teaching content, save helpers and the Bible
reference list. `src/bsb.mjs` holds the exact Berean Standard Bible verses.
`src/voice.js` wraps the browser read-aloud voice and fails softly when a
browser has no voice. `src/faithUI.js` draws the Meeting House for the wide
screen and portrait phone: worship, prayer journal (a DOM text editor), giving,
verse memory, hymns with sing-along tunes, church year, creed and grace story.
The state lives in `s.faith`. Old saves keep their data. New optional fields
(`serve`, `postcards` and `answered` on a prayer) are added as you use them.
A grace story can open by itself when it is ready, and it closes itself at the
end. Keepsakes (answered prayers, feast cards and postcards) show in the journal
and in the phone pocket. Worship, giving and serving count once per day.

## Licences

Split in two. **The game code is under the MIT licence** (`../LICENSE`):
`src/*.js` except the art and music files named below, `build.py` and `tools/`.
**The art, music, story and lesson text, names, logo and icons are all rights
reserved** (`../LICENSE-ASSETS.md`): that covers `assets/art/`, `assets/music/`,
`src/tourArt.json`, the scenes drawn in `src/storyArt.js`, the synth
arrangements in `src/music.js`, the story and lesson text, and the Spanish text
in `src/es.json`. `../CREDITS.md` names the original author, the removed
pieces, the Bible translation, the music notes and the font and Three.js
licences. `assets/` holds the font licence files and the Three.js licence.
`tools/stamp_assets.py` writes the copyright notice into every shipped
picture (XMP) and track (ID3); `build.py` fails if a notice is missing from
the page or from any shipped file. `../MUSIC-PROVENANCE.md` records how the
ten tracks were made (locally on a Mac with ACE Music V1 Flash, no account or
plan).

## Notes on the older tests

The `qa/` and `checks/` folders from the earlier Smoove Hollow builds are not
part of the public repo. Several of them test the arcade cabinet, the film
player and the old record charts, which are no longer in the game. The current
test scripts are in `../tools/qa/` (see `../tools/qa/README.md`).
