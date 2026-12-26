# QA scripts for Jubilee Valley

These scripts test the built game in headless Chrome. They are the checks
used for the recent playtests. All of them read the built
`Jubilee-Valley.html` from the `#qa` URL.

## Which checks to run

- After a small fix or change, run only the check that covers it, plus a
  little nearby check if useful. For example: `packqa.js` for the family pack,
  `coop6` or `playcoop.mjs` for co-op, `pwa` for the service worker.
- Do **not** run `playboy.js` or `playgirl.js` (the full playtests) after
  every change. Run them only when the owner asks for a full playtest.
- A full playtest must write full notes in `PLAYTEST.md`: every issue found,
  a list of improvements the tester wants, what worked, and an overall fun
  rating (for example “Fun: 7/10”). See the 16 December and 19 December kid
  playtest sections for the format.

## Run one check

From the repo root, in `hollow_game/`:

```sh
tools/qa/run.sh eval smoke2.js       # open every stage and every site
tools/qa/run.sh lines storyshots.js  # screenshots of the Story Hall
tools/qa/run.sh eval dinerqa.js      # diner rules, timing and prizes
tools/qa/run.sh eval storyqa.js      # Story Hall cards, notes, rewards
tools/qa/run.sh eval fresh.js        # settings, save codes, profiles, review, print, diner practice, journal keys
tools/qa/run.sh lines freshreload.js  # easy-read font and profile switching across reloads
tools/qa/run.sh mobile freshmobile.js # phone: journal, settings, profiles, review, print, caption, diner practice
tools/qa/run.sh eval pass6.js       # sixth pass: gift, beacon spots, stories, train, kitchen, fetch, mine, freight
tools/qa/run.sh lines pass6shots.js # pictures of the Story Hall, train, kitchen and fetch
tools/qa/run.sh eval packqa.js      # family pack: today, fruit, grown-ups, family night, album prints, boat
tools/qa/run.sh eval esqa.js        # Spanish walkthrough and missing-string report
tools/qa/run.sh eval playkid.js     # scripted 1-player kid playtest of the family pack
tools/qa/run.sh eval playboy.js     # scripted full playtest of the game as the Boy look
tools/qa/run.sh eval playgirl.js    # scripted full playtest of the game as the Girl look
tools/qa/run.sh lines lookshots.js  # pictures of the Boy and Girl looks (title, valley, cabin, wardrobe, photo, journal)
tools/qa/run.sh lines packshots.js  # pictures of the family pack on a wide screen (English and Spanish)
tools/qa/run.sh mobile packshots-mobile.js # phone pictures of the family pack
tools/qa/run.sh pwa                 # service worker, cache, manifest, offline reload
```

`run.sh` serves `hollow_game/` on `127.0.0.1:8891` if nothing is running there.
Pictures go to `$JVQA_OUT` (default `$TMPDIR/jubilee-qa`), named `run-<SHOT>.png`.

To use another Chrome, set `CHROME_BIN`. On macOS the default is
`/Applications/Google Chrome.app/Contents/MacOS/Google Chrome`.

## Checks

| Script | What it checks |
| --- | --- |
| `smoke2.js` | Enters all 34 activities, visits all 39 sites, looks for errors. |
| `storyqa.js` | All 30 stories have notes, 3 questions, passage and prayer; rewards, shelf, practice, notes timer. |
| `dinerqa.js` | Early and late order timing, mistakes, full shift prize. |
| `paths2.js` | Reachability of all sites on the surface, lower town, town square and ridge. |
| `walk.js` | Walks test routes and checks the Springs front lane. |
| `padnav.js`, `padcinema.js` | Fake standard controller: title, map, Story Hall, hotkeys. |
| `clicks.js` | Mouse clicks in Story Hall and keyboard hotkeys. |
| `cycle.js` | Character looks, hair, outfits, tints, hats and jump. |
| `q5.js`, `deepqa.js` | Regression: cinema critters, pet names, cabin decor, freight, mine gallery, deep fishing. |
| `springsshot.js`, `storyshots.js` | Pictures for visual review. |
| `fresh.js` | New pass: settings, text size, motion, save code, profiles list, diner practice, Story Hall review, print sheet, read-aloud caption, large-text screens, journal keys. |
| `freshreload.js` | Easy-read font loads and turns off after reload; profiles A, B and C keep separate saves across reloads. |
| `freshmobile.js` | Same new screens on a phone viewport, including the phone review screen, print sheet, diner practice and captions. |
| `pwa.mjs` | Service worker installs, cache holds the page and icons, manifest is valid, no installability errors, offline reload works twice. |
| `pass6.js` | Sixth pass: new spot reachability, daily gift, story reward tiers and critter count, train ride and first gift, kitchen recipe picker, daily talent reward, steps and postcard, fetch timing, mine upgrades, freight stage, celebration. |
| `coop6.mjs` | Sixth pass two-window co-op: a player (the host or a friend) starts a together activity, both windows step and finish together with postcards, friends appear as cabin guests, zero console errors. |
| `packqa.js` | Family pack wiring: Today tab and first-day jump, Meeting House fruit/grown-ups/hymn watch, Family night six steps, album/coloring/week prints, shared boat stage. |
| `esqa.js` | Switches to Spanish through Settings, walks every screen, page, stage, story card and print sheet, and lists any string that stayed English (and any screen error). |
| `playkid.js` | Scripted 1-player kid persona for the family pack: walks, jumps, greets a neighbour, plays a parable, prints sheets, gives to a need and hears the neighbour’s thanks, runs Family night, switches to Spanish and back. |
| `playboy.js`, `playgirl.js` | Scripted child personas (Noah as Boy, Ava as Girl) that play a full day from the title: pick the look, close the welcome, walk, jump, greet Bram, use the journal and Today, read and print a Story Hall story, take a photo, print from the album, give a supper, write a prayer, worship, open Fruit and Grown-ups, read Martha’s thanks, run Family night, open the gift, cook, ride the train, adopt and play fetch with a pet, try the wardrobe, sleep to day 2, save and check the stored record, then sweep all 34 stages in a sandbox. |
| `lookshots.js` | Pictures of the Boy and Girl looks: title, welcome, valley, cabin, wardrobe, photo studio and journal Today tab. |
| `packshots.js`, `packshots-mobile.js` | Pictures of the new screens on a wide screen (English and Spanish) and on a phone. |
| `playcoop.mjs` | Two-window co-op persona: host cabin decor seen by the guest, shared boat to full, shared project to built, Story night sync and late join/leave, Hymn sing sync, console errors. |

## Two-window co-op check

Start the local co-op server first (in `hollow_game/coop-server`):

```sh
cd coop-server && npm install && npm start
```

Then, in another terminal:

```sh
tools/qa/run.sh coop
```

The co-op check looks for the page at `http://127.0.0.1:8891/Jubilee-Valley.html`
and the co-op server at `http://127.0.0.1:8787` by default. Override with
`JV_URL` and `COOP_URL`. The sixth-pass two-window check runs with:

```sh
tools/qa/run.sh coop6
```

The family-pack co-op playtest (host decor, boat, project, Story night and
Hymn sing) runs the same way, with no `run.sh` wrapper:

```sh
JV_URL=http://127.0.0.1:8891/Jubilee-Valley.html JVQA_OUT=/tmp/jvqa-play node tools/qa/playcoop.mjs
```
Keep one HTTP server on port 8891 and the co-op server on port 8787 running
while both windows work. If no HTTP server answers, `run.sh` starts a temporary
one only for the length of that command.

## Full campaign route

`campaign.js` plays the main route from a new save to the Story Hall premiere
with keys: read a story, take Caleb’s work order, solve Enoch’s lens and dig
five coal, win the popcorn reel, forge the lantern and open the Story Hall.
It takes about 2–3 minutes in headless Chrome.

```sh
tools/qa/run.sh eval campaign.js
```

## Add a script

* `eval` scripts are one async function that returns a value. The helper gives
  `step(n, dt)` for frames and `game` for the QA hook.
* `lines` scripts run one command per line: JavaScript, `CLICK x y`,
  `SLEEP ms`, or `SHOT name`.
* Use `game.ctx.*` to open menus, and `window.game` for state. The hook only
  exists on URLs ending in `#qa`.
