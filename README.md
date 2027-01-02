# Jubilee Valley

A gentle family game set in a valley of small towns, mine shifts, lake fishing and
evening hymns. It is a Bible-believing Protestant retelling of the open-source
**Smoove Hollow** world by bonejohnson8, used under the MIT licence. The game
code is MIT; the art, music, story, names and icons are all rights reserved
(`LICENSE-ASSETS.md`).

Open `Jubilee-Valley.html` in a modern browser with graphics acceleration
(Chrome or Edge). One file. It runs offline and needs no install. On localhost
or https it can also be installed as an offline app from **Settings → Install
app**; the build writes `manifest.webmanifest`, `sw.js` and three icons beside
the HTML file.

**Status:** the single-player game is built. The optional 1–4 player **Co-op
Valley** (4-letter room code, no typing chat, no accounts, no ads) runs online
on Cloudflare Workers with Durable Objects. The home page is live at
https://jubilee-valley.pages.dev (Cloudflare Pages, free plan): a one-page
landing site with **Play free**, pictures and a parent section. The game is
`/Jubilee-Valley`, and the offline app (service worker, manifest, icons) works
there too. The family pack, Spanish and the Boy and Girl playtests are done
(21 December 2026). The source and built game are public at
https://github.com/dexiadigi-cloud/jubilee-valley. Next comes a mobile app. See
`DESIGN.md` sections 10 and 22 and `cloudflare/README.md`.

**Credit:** Jubilee Valley™ © 2026 Jeremiah Lee — Dexia Digi. Game code MIT;
art, music, story text, names and icons: all rights reserved
(`LICENSE-ASSETS.md`). Built on **Smoove Hollow** © 2026 bonejohnson8 (MIT),
https://github.com/bonejohnson8/smoove-hollow.

**Parents:** `PRIVACY.md` holds a short privacy note and a content list for
parents, carers and teachers. The title screen has a **For parents** button
(wide and phone) that opens a short card with the main promises, plus
**Share** and **Send feedback** buttons. **Send feedback** opens a card with
dexiadigi@gmail.com, a **Copy email address** button and an **Open email app**
button; nothing is sent unless someone sends it. The footer credit
(**Jubilee Valley™ © 2026 Jeremiah Lee — Dexia Digi**) opens **Credits**,
which leads with the owner's copyright, the code MIT note and the asset
licence, then the Smoove Hollow (MIT) note.
Drafts for inviting families and collecting parent feedback are in
`outreach/`.

## What is in the valley

* Twelve Bible stories on the **Valley Tour** (press **T** on the title screen,
  or open it from the journal or the map).
* **Today in your valley:** the journal has a fourth tab, **Today**, and the
  phone **More** tab has the same page. It shows three simple steps for the day:
  the next goal (with plain directions), one step of faith and one joy. On
  Day 1 a small card on the HUD lists four first steps: walk, jump, say hello
  to a neighbour, and hear a story at the Story Hall. Each step ticks itself
  when done, and the card goes away when all four are done.
* The **Story Hall**: thirty picture-Bible stories, drawn in the game (the last
  five are the parables of the lost coin, the two builders, the servant who
  would not forgive, the workers in the vineyard and the mustard seed), with
  checkmarks, a talent reward at 3, 6, 9, 12, 15, 18, 21, 23, 25, 28 and 30
  stories, a story shelf, and study notes for every story: a short context
  line, three “Talk together” questions, the passage and a short prayer (press
  **N** in a film; **R** reads the story aloud, with on-screen captions). The
  lobby is a 6 by 5 grid and shows how many stories you have seen, the next
  reward and how many hidden critters you have found. **T** opens a short verse
  review for verses due today (spaced: 1, 3, then 7 days). **P** prints a
  one-page story sheet with the verse, questions and prayer. Verses use the
  Berean Standard Bible (BSB) by default, with the King James Version (KJV)
  and the Spanish Reina-Valera 1909 (RV1909) as options.
* **Family keepsake album:** every photo you take becomes a postcard in the
  **Family album** (phone: **More → Family album**; wide: **Keepsakes → Family
  album**). **A / D** flips pages. Print the whole album (**P**), a line-art
  coloring page for any story (**C**), or a one-page “week in the valley”
  sheet (**W**). The album also shows answered prayers, feast cards, pets and
  verses learned.
* **Settings and family profiles:** open Settings in the journal or phone
  **More** tab for text size (Normal / Large), an easy-read font (Atkinson
  Hyperlegible), less motion, read-aloud, install app, save code, load from code,
  family profiles and **Language** (English / Español). The title screen also
  has a small **English / Español** pill. **Install app** opens an **Add to Home
  Screen** card with iPhone, Android and computer steps when the browser has no
  install prompt. Four profiles (A–D) each keep their own save. The game also
  keeps a backup of your last good save: if the current save cannot load, the
  title offers **Restore last save**. The easy-read font and large text apply
  to every screen. In Spanish the whole game, the printed sheets and the Bible
  text use Spanish; the Bible switches to RV1909 and back to BSB when you
  return to English.
* **Things to do:** a short guide to eight ways to play (Valley Tour, games
  and races, digging and building, stories and church, animals and water, town
  jobs, the Wardrobe and co-op). Open it from **Today**, the journal, or the
  phone journal **More** list. Each row opens the map at the right stop, the
  Wardrobe or the tour; the welcome chat also points to it.
* **Your character:** pick Boy, Girl, Man or Woman on the title screen. Each
  look has its own face, hair and build cues (Man: taller and broader with a
  square jaw; Woman: softer face, waist and side fringe; Girl: smaller with
  braids and pink bows; Boy: freckles and a cowlick). The title figure, valley
  player and photos all follow your choice. Open the **Wardrobe** in the
  journal or pocket to change look, hair (5 styles), outfit (7), color (5) and
  hat (16 total, with 8 new pretty hats bought at Market Row).
* **Pets:** adopt up to four rescue animals at Lantern Rescue. Give snacks,
  play fetch (a three-throw timing game), brush fur, teach a trick at 3
  hearts, buy a bow for 40 talents, and give each pet its own name (press
  **N** in Lantern Rescue). Your active pet follows you, sits in your cabin
  (with a pet bed from **Redecorate**), rides the train in the carriage
  window, rides the Salt Mine lift, sits on the Welcome Table counter, and
  shows its name on the title screen and on your pet card in the journal
  Keepsakes tab. The cabin has six decor rows: wallpaper, quilt, rug,
  sideboard, cozy (string lights and plants) and pet bed.
* **Jubilee Express:** the platform post at the rail depot starts a short
  train ride. Choose Jubilee Valley, Cedar Falls, Milltown or Beacon Ridge, then
  hop off. The first ride gives a small gift and a postcard. Your look and
  active pet ride in the window. **T** (or the button) drives the county line
  along one of two calm routes: the **Valley line** or the longer **Creekside
  line** with a creek and a trestle bridge. Pick the route with **R** or a tap.
* **Valley Kitchen:** a picnic table near the cabin path opens Apple pie, Tea
  party, Lantern walk, Picnic lunch or Star walk. Alone, pick a recipe with A/D
  and start it with Space (or a click); five one-button steps finish it. The
  first finished dish each day pays 20 talents, and each dish adds a postcard
  once a day. In Co-op Valley any player can start one for everyone to step
  through together.
* **Gifts and the golden beacon:** one wrapped gift box waits near the cabin
  path each game day. A pulsing gold ring marks the “Up next” place in the
  world. Light snow, petals, fireflies or leaves drift by the real calendar
  month (Less motion turns them off).
* The **Meeting House**: a short Lord’s Day worship service with eight lessons,
  a prayer journal you can write in, giving to five valley needs at a real cost
  and no payback (neighbours remember your gift and thank you later), forty
  memory verses with first-letter practice, eight hymns with stories and
  sing-along tunes, five church-year feasts, the Nicene Creed in plain words,
  a **Fruit of the Spirit** page (nine traits that grow from Seed to Fruit as
  you serve), and a **Grown-ups** page with a progress sheet and a printable
  12-week lesson pack. The full pack is also in `CURRICULUM.md`.
* **Family night:** open it from the Meeting House banner or the phone
  **More** tab. It walks a household through six short steps — Welcome,
  Story, Verse, Talk together, Pray and Good night — using any of the 30 Story
  Hall stories, with a print button for the night’s page. The weekly count is
  saved per profile and feeds the Today joy step.
* Six short grace-story scenes that open gently as you walk and serve. Old saves
  keep a quiet journal and never get a forced pop-up.
* The Lord’s Day is every seventh day. The bell rings, shops rest, and the day is
  a gift, never a penalty.
* Eight public-domain hymn arrangements, played on the valley radio and at the
  Hymn Drop.
* Valley Freight has 15 rail yards. The Salt Mine shows your pick tier, adds a
  small mole helper from Gallery 2 and hides a moonstone geode in some crystal
  seams.
* Thirty-nine places to visit, ten neighbours, town projects and daily favours.
* Calm words: help, rest, give, forgive, welcome the stranger.

## Controls

The game works with a controller or with keyboard and mouse, and you can mix
them at the same time. Press **H** in the valley to see the Controls card.

| Action | Keyboard / mouse | Controller |
| --- | --- | --- |
| Move | W A S D | Left stick |
| Run | Shift | RB |
| Jump, or use what is near | Space (or click in the world) | A |
| Talk or use | E | A |
| Swing net | B | X |
| Field guide | G | LB |
| Map | M | Y |
| Journal | I | View |
| Friends | Q | L3 |
| Camera | P | LT |
| Radio | R | Menu |
| Stories | C | Y (Map) → pick Story Hall → A → A |
| Flight | L | LB (Field guide) → Y |
| Shadow Vale | V | R3 (Controls) → A |
| Controls | H | R3 |
| Close / Back | Esc | B |
| Buttons and prompts | Click | D-pad / A |
| Zoom the view | Wheel | RS |
| Journal rows | W S, then Space or A | D-pad, then A |
| Story review | T open, Space show, D remembered, A again | Tap the buttons |
| Print story sheet | P | Tap Print |
| Diner practice | P | Tap Practice shift |
| Train ride | A D choose a stop, Space hop off | D-pad choose, A hop off |
| Valley Kitchen | Space one step at a time | A one step at a time |

In the open, Space is a small jump. Near a person, door or activity, Space uses
it. Button prompts show controller names while a controller is in use. On a
controller, the map lets you pick any of the 39 places and A travels there.
The Diner starts easy on purpose: the first orders have more patience and more
allowed mistakes than the later ones (16.5 s and 4 mistakes on order 1, down to
9.4 s and 2 mistakes on order 6). In the Diner, **P** starts a practice shift:
no talents, no stats, 24 s per order, unlimited mistakes, and shape cues on
trays, tickets and buttons (circle patty, square cheese, triangle tomato,
diamond lettuce).

In the journal, **W/S** moves the gold focus ring through **Up next**, **Meeting
House**, **Valley Tour**, **Save file**, **Load file**, **Wardrobe**, **Profile** and
**New game**; **Space** or **A** chooses. In a review, **Space** shows the verse,
**D** means “I remembered it” and **A** means “Again tomorrow”. In a story,
**P** prints the sheet and **H** hides the controls.

## Bible text

The game uses three public-domain translations:

* **Berean Standard Bible (BSB)** is the default for every verse in English.
* **King James Version (KJV)** is the English player option. Switch between BSB
  and KJV with the **Bible: BSB / KJV** button in the Meeting House header.
* **Reina-Valera 1909 (RV1909)** is the Spanish text. When you choose Español
  in **Settings → Language**, the Bible switches to RV1909 and the header
  shows **Biblia: RV1909**; returning to English switches it back to BSB.

Every quotation shows its reference, and the Meeting House and Story Hall name
the active translation beside the text. The game does not ship NIV or ESV text.
The verse files are `hollow10/src/bsb.mjs`, `hollow10/src/kjv.mjs` and
`hollow10/src/rv.mjs`, checked against the master BSB, KJV and RV1909 verse
files. The Spanish UI dictionary is `hollow10/src/es.json` (about 3,700
entries); any string not yet in it stays in English and is logged for QA on the
`#qa` page.

## What we removed

The arcade cabinet, the film and its player, the old record charts, the tavern,
and the romantic lines. `CREDITS.md` lists every removal.

## Build

From a fresh clone, install the build packages first:

```sh
cd hollow10
npm install      # first time only
python3 build.py
```

That writes `../Jubilee-Valley.html` (about 2.9 MB) and copies
`manifest.webmanifest`, `sw.js`, `icon-180.png`, `icon-192.png`,
`icon-512.png`, the ten music files to `music/` and the 41 pictures to `art/`
beside it for the installable offline app. The build needs Python 3, Node.js
and the `esbuild` package from `hollow10/package.json`. The fonts are embedded
in the HTML file; the offline cache stores the music and picture files.
The public repo stores the 41 pictures in `art/`, the ten music files in
`music/` and the built page, so a clone can serve the game without a build.

## Test it

```sh
cd hollow10
node -e "require('esbuild').buildSync({entryPoints:['src/main.js'],bundle:true,write:false,format:'iife'});console.log('BUNDLE OK')"
```

Then serve the file and open it:

```sh
cd ..
python3 -m http.server 8891 --bind 127.0.0.1
# http://127.0.0.1:8891/Jubilee-Valley.html
```

The headless Chrome QA scripts live in `tools/qa/` (see `tools/qa/README.md`):
`tools/qa/run.sh eval fresh.js`, `tools/qa/run.sh lines freshreload.js`,
`tools/qa/run.sh mobile freshmobile.js`, `tools/qa/run.sh pwa`, and the
regression checks (`smoke2.js`, `storyqa.js`, `dinerqa.js`, `paths2.js`,
`walk.js`, `padnav.js`, `padcinema.js`, `clicks.js`, `cycle.js`, `q5.js`,
`deepqa.js`, `pass6.js`, `coop6.mjs`). For the family pack, Spanish and the
new co-op rooms use `packqa.js`, `esqa.js`, `playkid.js`, `playcoop.mjs`,
`packshots.js` and `packshots-mobile.js`. For the full Boy and Girl playtests,
run `tools/qa/run.sh eval playboy.js`, `tools/qa/run.sh eval playgirl.js` and
`tools/qa/run.sh lines lookshots.js` (the two personas take about 10–13 minutes
each under software rendering; the pictures take about a minute).

## Co-op Valley (online and on this Mac)

The optional online room is for 1–4 players. No accounts, no ads, no tracking.
No typing chat: only preset kind phrases and cheers. Offline play is unchanged
and makes no network call until the player opens Co-op Valley.

- **Online:** open https://jubilee-valley.pages.dev in a browser. Creating or
  joining a room uses the Cloudflare room server
  `wss://jubilee-valley-coop.dexiadigi.workers.dev` automatically. The invite
  link (`Copy invite link`) carries the room code; the friend opens it, picks a
  name and clicks **Join room**.
- **On this Mac:** pages on `localhost` or `127.0.0.1` still use the local
  room server on port 8787. Add `?coop=ws://127.0.0.1:8788` to the page URL to
  use another address.
- **Hosting files:** `cloudflare/` holds the Worker room server, the Pages
  headers/index and `deploy-pages.sh`; see `cloudflare/README.md`.

The local room server is a small Node proof (free tools only: Node.js and the
`ws` library):

1. Start the local room server and keep it running:

```sh
cd coop-server
npm install      # first time only
npm start        # server.mjs, listens on ws://127.0.0.1:8787
```

2. Open a second terminal and serve the game:

```sh
python3 -m http.server 8891 --bind 127.0.0.1
```

3. Open two windows at `http://127.0.0.1:8891/Jubilee-Valley.html`. Use one
   normal window and one private window (or two browsers), so each player has
   their own save.
4. In window 1, click **Move in**, close the welcome card (Space or E), click
   **Co-op Valley** (right side), pick a name under **Your name** (or leave
   **Pick for me** for a preset name like Pip or Lark), then **Create a room**.
   Note the 4-letter code. The host can also click **Copy invite link** and send
   that link; it opens the panel with the code filled in.
5. In window 2, click **Move in**, close the welcome card, click **Co-op Valley**,
   pick a name (or leave **Pick for me**), type the code, click **Join room**.
   Window 2 waits for the host. In window 1 the Co-op panel shows
   **“<Name> asks to join”** with **Allow** and **Not now**. Click **Allow** to
   let the friend in. **Not now** keeps them out.
6. Walk with WASD in both windows. Each player sees the other's character, look,
   hair, outfit, color and hat, with a colored name tag above it.
7. Click a kind phrase (Thank you!, Let's go!, Peace be with you!, Hooray!,
   Nice one!, Again!, Yay!, Photo time!). Both windows see it as a tag bubble
   and in the Co-op log.
8. Group photo: stand near each other, press **P** in both windows, press **Q**
   to pick a pose (poses sync to friends), then press **Space** to save a
   postcard with everyone in the picture.
9. Co-op games: the host picks **Team score** or **Head-to-head**, then
   **Lantern Ball**, **Mower race** or **Fishing**. In Team score, every player
   adds to one shared total: Lantern Ball sends your best score, Mower race
   sends points for place and time, and Fishing adds the value of each catch.
   In Head-to-head, each player plays their own run. The panel shows every
   player’s score live and keeps the winner (or a tie) result line in the game
   box when all players finish.
   Lantern Ball and Fishing send live score updates; press **Finish my run** in
   the panel when done. The panel also shows how many players have finished.
10. Shared feast: pick a feast in the Co-op panel and click **Start a feast**.
    Both windows open the same feast. Press Space (or click the button) for each
    step; on the last step both saves keep the feast.
11. Together time: any player picks Apple pie, Tea party, Lantern walk,
    Picnic lunch or Star walk and clicks **Start together**. Every window opens
    the same Valley Kitchen activity; each Space press moves the step for
    everyone until the last step, when all saves keep the postcard.
11b. Postcards and prayers: in the Co-op panel, type a friend's 4-letter room
    code, pick Postcard or Prayer, choose one preset message and click **Send
    note**. Notes appear for the players in that room (or wait up to 7 days if
    the room is closed). Preset messages only: no typing chat.
12. Fish together: the host clicks **Start boat fishing**. Both windows open
    the Stillwater boat; each Space press (or click) casts and reels one catch
    into the same boat. When the boat is full, both windows see it and keep
    the postcard.
13. Build together: the host picks a town project and clicks **Start
    project**. Every player can click **Give what I can** to add coal and
    talents; when the cost is met, the project is built for both.
14. Watch together: the host picks Story night or Hymn sing and a title, then
    clicks **Start watching**. Both windows open the same story (host turns
    pages, guests follow) or the same hymn page. The host ends it with
    **End watching** or by leaving.
15. Cabin visits: the host’s cabin decor is shared when the room opens and
    whenever the host changes it. A friend who enters their own cabin while
    connected sees the host’s decor (heading **Friend’s decor** and **Visiting
    [name]’s cabin**) and can look, but not change it. Each player's own decor
    is saved for when they are alone; friends in the same cabin still see each
    other's character with a name label above the head.
16. Come with me: the host opens the county map with **M** and picks a place.
    Every friend in the room travels to the same place and sees a short note
    (“Pip is going to the Story Hall.”). Friends can still walk or use the map
    on their own.
17. Couch play: two friends can share one device without a room. Open
    **Co-op Valley** and pick **Lantern Ball** or **Mower race** under
    **Couch play**. Player 1 plays a run, then Player 2 takes a turn on the
    same device. The game shows both results and the winner (or a tie).
18. The host clicks **Close room** (always pinned at the bottom of the panel)
    to end the room for everyone. A friend clicks **Leave room** there. With
    the new sections the panel can scroll; the leave button stays in view.

If port 8787 is busy, run `COOP_PORT=8788 npm start` in `coop-server` and open
`http://127.0.0.1:8891/Jubilee-Valley.html?coop=ws://127.0.0.1:8788` in both
windows.

## Design rules

Read `DESIGN.md` before you add a scene, a word or a mechanic. It lists what the
game never shows and the rules for a new mechanic.

## Docs

* `DESIGN.md` — the rule book: faith, content rules, mechanics, Bible text,
  art and co-op plan.
* `HANDOFF.md` — current state, git and public repo notes, build and QA steps
  for the next chat.
* `PLAYTEST.md` — what testers found and what was fixed, newest at the end.
* `CURRICULUM.md` — the 12-week family, church and class lesson pack.
* `PRIVACY.md` — privacy note and content list for parents and teachers.
* `tools/qa/README.md` — every QA script and how to run it.
* `cloudflare/README.md` — how to deploy the landing page and game (Pages)
  and the room server (Workers + Durable Objects).
* `itch/README.md` — the itch.io page kit: upload zip, cover, screenshots and
  ready-to-paste page copy (`itch/PAGE.md`).
* `outreach/PARENT-LETTER.md` — a one-page parent letter draft and a short
  message version.
* `outreach/FEEDBACK-FORM.md` — the five-question parent feedback form draft
  and form settings.

## Licence

The work is split in two.

- **Game code: MIT (`LICENSE`).** The JavaScript, build scripts, tools and the
  co-op server code. `LICENSE` holds both copyright notices,
  © 2026 Jeremiah Lee — Dexia Digi (Jubilee Valley) and © 2026 bonejohnson8
  (Smoove Hollow, MIT).
- **Art, music, story and lesson text, names, logo and icons: all rights
  reserved (`LICENSE-ASSETS.md`).** You may play the game, share the link or
  an unmodified copy for free, and show it in a home, church or classroom. You
  may not sell it, change the art, music, story or text and share the change,
  or reuse them in another product or to train AI systems.

`CREDITS.md` names the original author, what we removed, the public-domain
Bible text and hymns, the ACE Music licence for the rendered tracks, and the
font and Three.js licences. Copies published before 26 December 2026 were
released under the MIT licence and stay under it.

The live site also serves `LICENSE`, `LICENSE-ASSETS.md`, `CREDITS.md` and
`PRIVACY.md` beside the game, plus a short bilingual guide for parents,
teachers and church leaders: https://jubilee-valley.pages.dev/use.html.
Every picture and music file carries the copyright notice in its file metadata
(XMP for JPG, ID3 for MP3), written by `hollow10/tools/stamp_assets.py`. The
build fails if a shipped picture or track has lost its stamp, or if
`Jubilee-Valley.html` has lost its licence comment. `MUSIC-PROVENANCE.md`
records how the ten tracks were made (locally on a Mac with ACE Music V1
Flash, no account or plan).
