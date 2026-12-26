# Credits

## Jubilee Valley

A Christian family game for ages 7 to 12. One valley, four seasons, gentle work
and rest. Protestant, Bible-believing, grace-based.

Jubilee Valley™ © 2026 Jeremiah Lee — Dexia Digi. All new code, art, text,
story, hymn arrangements and design are by Jeremiah Lee — Dexia Digi.

## Licences

The work is split in two.

- **Game code: MIT licence (`LICENSE`).** The JavaScript, build scripts, tools,
  the co-op server code, and the code inside `Jubilee-Valley.html`.
- **Art, music, story and lesson text, names, logo and icons: all rights
  reserved (`LICENSE-ASSETS.md`).** This covers the pictures in `art/` and
  `hollow10/assets/art/`, the story pictures in `hollow10/src/tourArt.json`
  and `hollow10/src/storyArt.js`, the music in `music/` and
  `hollow10/assets/music/` and the synth arrangements in
  `hollow10/src/music.js`, the story and lesson text, the Spanish text in
  `hollow10/src/es.json`, `CURRICULUM.md`, the trademarks "Jubilee Valley™" and
  "Dexia Digi™", the logo and the icons (`icon-*.png`).

You may play the game, share the link or an unmodified copy for free, and show
it in a home, church or classroom. You may not sell it, change the art, music,
story or text and share the change, or reuse them in another game, product or
service, or to train AI systems. Write to dexiadigi@gmail.com for any other
use. A short guide for parents, teachers and church leaders is live at
https://jubilee-valley.pages.dev/use.html.

Every picture and music file also carries the notice in its file metadata
(XMP in the JPG pictures, ID3 tags in the MP3 tracks), written by
`hollow10/tools/stamp_assets.py`.

Copies of Jubilee Valley published before 26 December 2026 were released under
the MIT licence (all files). Those copies stay under the MIT licence.

## Built on an open foundation

**Based on Smoove Hollow by bonejohnson8, used under the MIT licence.**
Source: https://github.com/bonejohnson8/smoove-hollow

The code licence text in `LICENSE` keeps the original Smoove Hollow copyright
notice, © 2026 bonejohnson8, and adds the Jubilee Valley copyright,
© 2026 Jeremiah Lee — Dexia Digi. Both notices stay with every copy of the code
we publish. The code inside `Jubilee-Valley.html` carries both notices and the
asset notice in a comment in its head.

The engine we keep from that project: the walkable county, the stop and travel
system, the save system, the touch and gamepad input, the one-file build, and the
Web Audio synth. Our new art, text, story, hymn arrangements and design are ours.

What we removed from the upstream project:

- the "Bootyhole First" arcade cabinet (name and content)
- the "It's Over" film, its MP3 and its MIDI file
- the live TV player and the tab-capture code
- the seven transcribed third-party songs. All eight records are now public
  domain hymns, arranged by us in the game synth.

## Bible text

The game ships two public-domain translations:

- Berean Standard Bible (BSB) is the default for every verse.
- King James Version (KJV) is the player option, switched with the **Bible:
  BSB / KJV** button in the Meeting House header.

We do not ship NIV or ESV text. Story cards in the Story Hall, the Valley Tour,
the Meeting House lessons, prayers, feasts and hymns use exact text from
`hollow10/src/bsb.mjs` (BSB) and `hollow10/src/kjv.mjs` (KJV). Each card names
its reference, and the active translation is named beside the verse. Check
every quotation against a printed BSB and KJV before a paid release.

## Music

The music (the rendered tracks and the synth arrangements) is under the asset
licence: all rights reserved (`LICENSE-ASSETS.md`).

The game plays music two ways.

- **Rendered tracks.** Ten original instrumentals play the main music spots:
  Jubilee Valley (main theme and title), The Last Train Home (Porch Sing),
  Valley Road (town walking), Market Row (shops and town buildings),
  Firefly Nights (night), Stillwater Lake, Gullwing Coast, Harvest Hill
  (race), Salt Mine, and Beacons & Lamplight (Lamplight Hall). They are
  original instrumental recordings made for Jubilee Valley in 2026, with no
  vocals. The trimmed files live in `hollow10/assets/music/` and are copied
  to `music/` beside the built page. The build copies them and the offline
  cache stores them. If a file is missing or cannot play, the game uses the
  synth arrangement for that slot instead. Porch Sing plays `porch.mp3`
  while the band waits; the clap-along set keeps the synth clock so the
  beats stay in time.
- **Synth music.** The game makes its other music in the browser with Web
  Audio: the 17 slot instrumentals, the Porch Sing band, the race, pinball
  and karaoke beats, and the eight hymn records below. The game synthesises
  every note, so the only audio files it ships are the ten rendered tracks.
  The rendered tracks were made locally on a Mac with the ACE Music V1 Flash
  model (released 11 December 2026) in December 2026. There is no acemusic.ai
  account or plan, and no track was made on the acemusic.ai web site, so the
  Free-plan limit for web-site songs does not apply. The model's community
  licence allows commercial use and claims no rights in the output songs.
  Two conditions apply to the model: once your annual revenue passes USD
  500,000 you must tell TimeDomain within 30 days and get a separate licence
  after 90 days, and offering the model itself as a music-making service
  needs a separate licence (music made inside a game is exempt). Labeling
  the tracks as AI-generated is encouraged but not required. See
  `MUSIC-PROVENANCE.md`. Each MP3 also carries the copyright notice in its
  ID3 tags, and each picture in `art/` carries it in an XMP metadata block.

All eight records are public-domain hymn tunes, arranged for this game:

- Amazing Grace (New Britain)
- Holy, Holy, Holy (Nicaea)
- Come Thou Fount of Every Blessing (Nettleton)
- What a Friend We Have in Jesus (Converse)
- It Is Well With My Soul (Ville du Havre)
- Praise God from Whom All Blessings Flow (Old 100th)
- Jesus Loves Me
- Joy to the World (Antioch)

The tunes and the words are public domain. The arrangements and the synthesizer
settings are ours, under the asset licence.

## Third-party code and fonts

- Three.js, MIT licence. See `hollow10/assets/three-LICENSE.txt`.
- Fredoka, SIL Open Font License. See `hollow10/assets/fredoka-LICENSE.txt`.
- Lilita One, SIL Open Font License. See `hollow10/assets/lilita-one-LICENSE.txt`.
- Luckiest Guy, Apache Licence 2.0. See `hollow10/assets/luckiest-guy-LICENSE.txt`.
- Atkinson Hyperlegible, SIL Open Font License 1.1, for the optional easy-read
  font. See `hollow10/assets/AtkinsonHyperlegible-OFL.txt`. The font file is
  `hollow10/assets/atkinson-hyperlegible.woff2`.

## Tools

Built with esbuild. Tested with the headless Chrome scripts in `tools/qa/`
(see `tools/qa/README.md`). The offline app uses a hand-written service worker
and web app manifest; no framework or paid tool is used.
