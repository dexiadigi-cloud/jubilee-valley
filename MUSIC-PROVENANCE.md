# Music provenance

Jubilee Valley ships ten rendered instrumental tracks in `music/` (source
files: `hollow10/assets/music/`). This file records how they were made and
what proof exists.

## The facts

- The ten tracks were made **locally on a Mac** with the **ACE Music V1 Flash**
  model, in December 2026. The model release date noted in `CREDITS.md` is
  11 December 2026.
- There is **no acemusic.ai account, login or paid plan**. No track was made
  on the acemusic.ai web site. The Free-plan rule for songs made on that web
  site (personal, non-commercial use only) therefore does not apply.
- Track names (file in `hollow10/assets/music/`):

  | File | Title | Where it plays |
  | --- | --- | --- |
  | `title.mp3` | Jubilee Valley | Title and main theme |
  | — | — | File names follow the 24 December 2026 trim table: prompt 4 (Market Row) → `hall.mp3`, prompt 10 (Beacons & Lamplight) → `stage.mp3`. |
  | `porch.mp3` | The Last Train Home | Porch Sing |
  | `town.mp3` | Valley Road | Town walking |
  | `hall.mp3` | Market Row | Market Row, shops and town buildings |
  | `night.mp3` | Firefly Nights | Night |
  | `lake.mp3` | Stillwater Lake | Stillwater Lake |
  | `coast.mp3` | Gullwing Coast | Gullwing Coast |
  | `race.mp3` | Harvest Hill | Harvest Hill race |
  | `mine.mp3` | Salt Mine | Salt Mine |
  | `stage.mp3` | Beacons & Lamplight | The story end and the On Air show (live-show swing, 125 bpm) |

## The model licence (as recorded in CREDITS.md)

- The model's community licence allows commercial use and claims no rights in
  the output songs.
- Two conditions apply to the model: once annual revenue passes USD 500,000
  the owner must tell TimeDomain within 30 days and get a separate licence
  after 90 days; and offering the model itself as a music-making service needs
  a separate licence (music made inside a game is exempt).
- Labeling the tracks as AI-generated is encouraged but not required.

## What each file carries

`hollow10/tools/stamp_assets.py` writes the notice into every shipped track
(ID3 title, artist, album, copyright, comment) and every picture (XMP
creator, rights, credit). `hollow10/build.py` fails if a shipped track or
picture has no stamp, or if the built page has lost its licence comment.

## What to keep

- A copy of the model licence text, and the local model version you ran, if
  you still have them on the Mac.
- The date each track was rendered, when you know it.
- Keep the full-length masters in `hollow10/assets/music/originals/` (out of
  Git) with the same notice where you can.

This note is a record, not legal advice. See `CREDITS.md` and
`LICENSE-ASSETS.md`.
