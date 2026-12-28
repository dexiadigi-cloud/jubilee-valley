# Jubilee Valley — playtest notes (16 December 2026)

Two testers played the built page (`Jubilee-Valley.html`) in headless Chrome at
1280×720. One played the **Boy** look and one played the **Girl** look. They
played solo, looked at all 29 clay-toy art files, and wrote their own notes. A
joint two-window test then put both characters in one Co-op Valley room on the
local server (`ws://127.0.0.1:8787`).

Not checked: audio and read-aloud by ear, touch/phone layout, gamepad, real-time
animation feel (frames were stepped by hand), and the full 39-place map.

## What worked

- Title screen, Welcome card, The Letter, walking, HUD and controls all work.
- **Boy tester liked:** Lantern Ball (bright, clear, L-I-T bumpers), the mower
  race and Rail Run (fast and readable), Salt Mine cutaway, Valley Tour grid
  (12 picture cards), Story Hall Creation movie view and notes, David and
  Goliath, the Red Sea, the storm and the great fish art.
- **Girl tester liked:** adopting Velvet the bat at Lantern Rescue (she follows
  you around the valley), the cabin and Redecorate, Hot Springs with the bunny,
  ducks and waterfall, the Jubilee Pier wheel at night, the farm view with
  butterflies, the Market Row hat turntable (bought hat stays on in the world
  and in activities), the Sunday Choir feast with three singing chicks, the
  prayer journal (write, save, “Answered?”), and the `fest-choir`, `story-ark`,
  `scene-thanks`, `story-lamb`, `story-staff`, `fest-easter` and `story-tomb`
  art.
- **Co-op room test (boy host + girl friend):** 4-letter code create and join
  worked; both saw the other's name tag; walking synced both ways (host read
  −1.62 and friend saw −1.62; friend read 4.35 and host saw 4.35); preset
  phrase “Peace be with you!” showed as a bubble and in the log; the friend
  started the Easter feast and both windows opened it, stepped together, and
  both saves kept it; the host closed the room and both windows returned to
  idle with no console errors.

## Issues

### Blocker

1. **Story Hall freezes after reading any story.** Return to the story list
   (Esc or M) and the draw throws `ReferenceError: pine is not defined` at
   `hollow10/src/cinema.js:501` (the “seen” tick uses `pine`, which is not
   imported). In normal play the draw error stops the next animation frame, so
   the game freezes. Reproduced twice by the boy tester and once in the joint
   check. Fix: import or define the colour (or use `teal` / `ink`).

### Major

2. **Both player looks are the same grown man.** “Boy” has a mustache, chin
   stubble, chest hair, a tank top and adult muscles. “Girl” is the same body
   and face with long hair and a slightly narrower body. This breaks the
   charter line “normal, modest proportions” and the owner choice that the
   title character is the player, boy or girl. Both testers named this first:
   the girl said she does not look like a 9-year-old girl at all.
3. **Co-op friend look and hat are not sent.** The room protocol carries only
   position and facing. Each window builds the friend from its own look and
   current hat. In the joint test the boy window showed the girl as a
   short-haired boy, and the girl window showed the boy as a long-haired girl.
   Friends also copy the viewer's hat and do not update when a hat changes.
   Send `look` and `hat` on join and on change, store them on each peer, and
   dress each friend separately (do not use the global `setFemale` state for
   friends).
4. **The “Co-op Valley” pill covers game buttons and can steal clicks.** It is
   a live page button drawn above the canvas. Testers saw it cover parts of:
   Next in The Letter, worship / verses / feast buttons (“Sing the next line”,
   “Start a feast”, “Invite a neighbour”, “Back to the church year”), New game
   in the journal, the Neighbours journal button, the Valley Tour card 12, the
   map banner, the pinball right-flipper hint, the cabin “Esc Leave” legend,
   and the host’s Close room area after a feast. Hide it while a card, menu,
   story, mini-game, tour or radio is open, or move it to a clear corner.
5. **Title “Play as: Girl” only adds long hair.** The big title figure stays the
   same burly man. The label changes, but the choice is not visible on the
   title art (see issue 2).

### Annoying

6. **Too much reading before the first step.** Closing the Welcome card opens
   The Letter (4 pages) at once. Let the player walk first, or add a clear Skip
   and keep it shorter.
7. **Story Hall lobby button is misleading.** The list says “Choose one” but
   the large bottom button says “Visit Caleb’s forge ›” while Space reads the
   selected story. Make the main button “Read a story” and keep the forge as a
   separate button.
8. **Meeting House sign reads “MEETING” only** on the building front, not
   “Meeting House”.
9. **Locked grace-story cards give no clear hint.** Five of six cards say “A
   story yet to come / Keep walking and serving.” Add a simple hint or count
   (for example “1 of 6”, or what opens the next scene).
10. **Mixed spelling:** “Neighbors” / “Find neighbor” / “Neighbors” tab (US)
    next to “Invite five neighbours” / “neighbours” (UK) in the same game.
11. **Hats are all joke hats.** Mullet, miner lamp, burger, rhinestone cowboy,
    cabbage, candle crown, duck float, toy train. No pretty hats, hair styles
    or clothes, and only one Mirror toggle for the whole look.
12. **Co-op players look alike and have generic names.** Labels are only Host /
    Friend 1 / Friend 2 / Friend 3. Two friends standing together are hard to
    tell apart, especially when the look bug (issue 3) makes them copies. Offer
    a colour badge or preset name/symbol pick (no typing chat).
13. **Art details to check:**
    - `scene-letter.jpg`: the wax seal has an embossed mark that reads like a
      letter “W” or a monogram. The charter says no words or letters in a
      picture. Use a plain star, lamp or heart shape instead.
    - `story-tree.jpg`: flat grey studio backdrop; the only picture that looks
      unfinished. Add a garden or valley background and more life.
    - `story-supper.jpg`, `fest-christmas.jpg`, `fest-harvest.jpg`: warm but
      empty. Clay children or animals (as in `fest-choir`) would add feeling.
    - `scene-redline.jpg`: the ledger and red line are hard to decode without
      the story text.
14. **Co-op only shares walking, phrases and feasts.** Fishing, mining, racing
    and other games are not shared. The panel says this, so it is honest; the
    testers still asked for more together activities.
15. **Feast progress dots are pale when finished** (girl tester); the filled
    state is hard to read at a glance.

## Requests to make it better and more fun

### From the boy tester (ranked)

1. Make the player a real kid: boy and girl clearly different, kid
   proportions, no stubble or chest hair. Add unlockable cool outfits and hats
   (train cap, miner helmet with lamp, goggles, overalls). Let friends see my
   look in co-op.
2. Team up in co-op: mower race, rail cart, fishing side by side, team pinball
   score, or a digging race. Add quick phrases like “Again!” and “Nice one!”.
3. More trains and machines: drive the county train between stops, more
   Valley Freight levels, rail cart with coins and branching tracks.
4. Make Salt Mine pay off more: deeper floors, geodes, treasure rooms, a
   helper mole or rat, visible pick upgrades, a clear bag/journey bar.
5. Story Hall: fix the crash, show checkmarks and progress, give a reward at
   3 / 6 / 12 stories. Move the forge quest to its own button.
6. More action in Bible art: Peter on the water, Jericho walls, Elijah’s fire,
   feeding the 5,000, Paul’s shipwreck. Add a hidden critter or funny detail in
   each picture to hunt for.
7. Faster travel: bike, scooter or free train hop; mark visited places on the
   map; show the “Up next” goal in the world.
8. Open Valley Tour from the journal and map too, not only the title screen.
   Add silly poses and co-op group photos to Photo mode.

### From the girl tester (ranked)

1. Make the girl look like a kid: soft kid face, no mustache, no chest hair,
   kid proportions. Give 3–4 hair styles (ponytail, braids, bun, long) and
   change the title character too.
2. Add clothes and pretty accessories: dresses, overalls, cardigan, apron,
   raincoat, boots, capes; flower crown, big bow, sunhat, cat ears, star clips;
   colour choices; preview in the cabin mirror and on the title screen.
3. Do more with pets: feed, brush, name, teach a trick, buy a bed and a bow,
   show the pet in the journal and title. Velvet following around was the
   happiest click of the session; make pets a bigger feature.
4. More cozy cabin decorating: curtains, plant shelf, framed pictures, string
   lights, pet corner, bigger room view. Later, let friends visit my cabin in
   Co-op.
5. More simple shared activities: baking pies or cookies, flower arranging, a
   tea party, a lantern walk, a sing-along with bouncing notes. One-button
   steps like the feast felt right for age 9.
6. Warmer, busier feast and story art: happy clay kids or animals around the
   table, more flowers and animals; fix `story-tree`; make `scene-redline`
   clearer.
7. Sing-along made visual and kid-first: bouncing lyric marker, music notes,
   start with “Jesus Loves Me”.
8. Kid-friendly cleanup: move the Co-op pill, shorten the first-run reading,
   pick one spelling (US or UK), and make progress dots clearly filled.

## Art review (all 29 files seen)

- Style holds together well: matte clay, chunky rounded shapes, warm light and
  soft shadows. No face of Jesus or the Father was seen.
- **Favourites:** `story-stone` (David, sheep and giant shadow), `story-sea`
  (walls of water), `story-storm` (boat and lantern in the dark), `story-fish`
  (goofy giant fish), `story-tomb`, `fest-easter`, `fest-choir` (three singing
  chicks), `story-ark`, `scene-thanks` (child with arms raised over the
  valley), `story-lamb`, `story-staff`.
- **Weakest:** `story-tree` (plain grey backdrop, static composition),
  `story-supper` (empty, muted), `scene-redline` (abstract paperwork).
  `scene-letter` needs the seal mark changed.
- Mild tension only (Goliath silhouette, big fish mouth); nothing gory or
  scary. Musical notes in `fest-choir` are symbols, not words.

## Suggested fix order

1. Story Hall crash (`pine`).
2. Kid boy/girl characters and title figure.
3. Co-op look + hat sync and the Co-op pill overlap.
4. Story Hall lobby button, first-run pacing, spelling, seal mark.
5. Pick the next fun features from the two request lists (co-op activities,
   clothes/hats, pet care, cabin, trains/machines).

## Fix status after this playtest (16 December 2026)

Fixed and checked by scripted browser QA:

- Story Hall freeze; lobby now has **Read a story** and a separate forge or
  shelf button; seen ticks and rewards at 3, 6 and 12 stories (+60, +120,
  +240 talents).
- Four clay looks (Boy, Girl, Man, Woman) from one builder, rig and palette.
  Kids have kid proportions; the title figure follows the player look.
- Wardrobe in the journal and phone: 5 hair styles, 7 outfits, 5 colors and
  16 hats (8 new pretty hats in Market Row). The 2D preview and 3D player
  update at once. Old saves keep working (`m` to Boy, `f` to Girl).
- Co-op: look, hair, outfit, color and hat sync on join and on change. Each
  player has a color badge. Phrase list now has 7 phrases (added Again! and
  Nice one!). The Co-op pill hides under menus, stories, mini-games, tour and
  radio.
- First run: after the welcome card, The Letter opens only after the player
  walks and 4 seconds pass, and it has a Skip button.
- Meeting House sign reads MEETING HOUSE. Locked grace stories show a hint.
  US spelling is used across our text. Feast dots are dark teal with white
  ticks. Sing-along starts with Jesus Loves Me and shows bouncing notes and a
  moving lyric marker.
- Pictures replaced: `scene-letter` (plain star seal), `story-tree` (garden),
  `story-supper` (children and lamb at the table), `fest-christmas` (children
  singing by the stable), `fest-harvest` (children and animals at the table),
  `scene-redline` (large red line across an open ledger).
- Photo mode has 6 poses.

Still open from the request lists (not built in this pass):

- More shared co-op games (race, rail cart, fishing, team pinball, digging)
  and co-op group photos. Feasts, phrases and walking are the shared parts.
- More trains and freight levels, deeper mine floors and rewards, more Bible
  art scenes, Valley Tour from the journal or map.
- Bigger pet care and more cabin decor.

Still for a person to check: audio and read-aloud by ear, real phone touch,
 gamepad, animation feel, and the two-window playtest by hand.

## Second pass (17 December 2026)

Built and checked by scripted browser QA (desktop, phone size and two-window
co-op):

- **Valley Tour from the journal and map.** The journal has a Valley Tour
  button next to Meeting House. The map has a Valley Tour button on desktop
  and a small pill on the phone map. The phone journal More list also has a
  Valley Tour row. A stop played from the journal or map returns to the tour
  list and then to the valley, not to the title screen. The title-screen tour
  still works as before.
- **Story Hall: five new action stories.** Peter walks on water (Matthew
  14:29), The walls of Jericho (Hebrews 11:30), Elijah and the fire (1 Kings
  18:38), Five loaves and two fish (John 6:11) and Paul’s shipwreck (Acts
  27:44). Each has a new clay-toy picture with a small hidden critter (frog,
  cat, lizard, mouse, crab and starfish). The hall now has 23 stories and 35
  memory verses. New rewards at 18 stories (+360) and 23 stories (+500). The
  lobby grid fits all 23 cards.
- **Co-op group photos.** Friends show in Photo mode. Pose changes sync to
  friends, a new phrase says “Photo time!”, and Space saves a postcard with
  everyone in the picture.
- **Co-op team play.** The host picks Lantern Ball, Mower race or Fishing in
  the Co-op panel. Every player adds to one shared team total, and the panel
  shows the total, your part and how many players have finished. Lantern Ball
  sends your best score, Mower race sends points for place and time, and
  Fishing adds the value of each catch.
- **Bigger pet care.** In Lantern Rescue you can brush your pet once a day
  (+1 heart), teach a trick at 3 hearts, and buy a bow for 40 talents. The bow
  shows in Lantern Rescue, the valley, the cabin and the title scene. Your
  active pet now sits in the title scene, and the journal shows your pet’s
  name beside “Pets adopted”.

Still open from the request lists (not built in this pass):

- Live head-to-head co-op games (the team score is shared, but players still
  play their own run).
- More trains and freight levels, deeper mine floors and rewards.
- Pet naming, a pet bed, and more cabin decor.
- A hint line for the hidden critters in the five new pictures.

## Third pass (17 December 2026)

Built and checked by scripted browser QA (desktop, phone size and two-window
co-op):

- **Head-to-head co-op games.** The host picks **Team score** or
  **Head-to-head** in the Co-op panel, then Lantern Ball, Mower race or Fishing.
  Team score keeps the shared total as before. In Head-to-head each player plays
  their own run: the panel shows every player’s score live, adds a tick when a
  player finishes, and names the winner or a tie once all players finish. A
  **Finish my run** button marks a player done. Lantern Ball sends live run
  scores every 0.8 s and sends the run score for the round; Fishing adds each
  catch live; Mower race sends points on finish. Only the host can pick the
  mode or start a game. A two-window test checked live Lantern Ball updates,
  winner text, the finish buttons, a guest start attempt (ignored), and
  switching back to Team score. The tie message uses the same code path but was
  not played in the scripted test.
- **More trains and freight levels.** Valley Freight now has 12 yards (was 8),
  with four new five-train yards: River junction, The gravel run, Orchard
  siding and The Jubilee special. A fifth train color (purple) and shape
  (triangle) join the yard. Each new yard was checked by solver for a valid
  solution (7–8 flips). The level solved in the test shows five trains, takes 7
  flips, pays +70 talents, saves the best, advances to yard 10 of 12, and shows
  “All twelve yards!” at the end.
- **Deeper mine floors and rewards.** The mine adds four deep gallery themes
  from gallery 9 down: Crystal Deep, Fossil Vault, Moonroot Hollow and The Last
  Seam. Depth bonuses pay at galleries 5, 8, 9, 13, 17, 21, 26 and 31
  (+80 to +800 talents and 1–5 moonstones, tracked once per save). The HUD
  shows the next bonus, and the lift pays the bonus with a toast. The test
  banked the gallery 9 bonus (+160 talents, +1 moonstone) on the lift and
  entered Crystal Deep.
- **Pet naming, pet bed and more cabin decor.** In Lantern Rescue, press **N**
  or click **Name** to open a 14-letter name dialog (Enter saves, Escape
  cancels, blank keeps the old name). The new name shows on the pet card, the
  rescue floor, the cabin, the title scene and the journal, and saves in
  `pets.names`. The cabin has two new decor rows, **Cozy** (plain, string
  lights, plant shelf, lights & plants) and **Pet bed** (no bed, wicker,
  flower, royal). The 3D room shows string lights, window plants and the pet
  bed, and the phone layout fits all six tabs. Old saves get the new rows safely.
- **Critter hint line.** The five new Story Hall pictures now show a
  “Critter hunt:” hint line on the movie card and in study notes (Peter, walls
  of Jericho, Elijah and the fire, five loaves and two fish, Paul’s shipwreck).

All open feature requests from the first and second pass lists are built in
this pass. No feature requests remain open.

Still for a person to check: audio and read-aloud by ear, real phone touch,
 gamepad, animation feel, and the two-window playtest by hand.

## Fourth pass (18 December 2026)

Built and checked by scripted browser QA (headless Chrome, desktop size):

- **Characters look more distinct.** Each look keeps the same clay style and
  normal modest proportions, with small shape and face cues. Man: taller, wider
  torso, square jaw, thicker brows, bigger nose, sideburns and a side-part
  quiff. Woman: taller, narrower waist, smaller face, lashes, rose lips, gold
  studs and a side fringe. Girl: shorter and smaller, bigger head and eyes,
  rosier cheeks, pink-tied braids with bows. Boy: shorter, freckles, cowlick
  tufts and curls. The wardrobe paper doll mirrors the same cues. The test
  cycled every look through all 5 hairs, 7 outfits and 5 tints, and opened the
  wardrobe for each, with no errors. Photos of Boy, Girl, Man, Woman and the
  Woman wardrobe were inspected.
- **Jump and controls.** Space jumps in the open and uses the nearby thing when
  one is near. E also talks or uses. A mouse click follows the same rule.
  A gamepad A button maps to Space, and the left stick walks. The test checked
  a jump in place (0.44 up at 5 frames, lands at once), walking with Shift, and
  that Space near the home enters it. A fake standard gamepad checked: A wakes
  the pad, A jumps, the stick moves, D-pad holds, Y opens the map, B opens the
  journal, and the keyboard takes over again. A controller-only path was also
  checked: Y map → Story Hall → A reads a story, LB guide → Y starts Lantern
  Flight, R3 controls → A starts Shadow Vale. The Controls card now lists
  Keyboard & mouse and Controller side by side, and button prompts swap to
  controller names while a pad is in use. HUD hint: “WASD Move Shift Run
  Space Jump / Use”.
- **No blocked paths.** The lamp left of the Springs building moved from
  `[104,-1.26]` to `[102.9,-4.5]`, and the right lamp moved from `[112,-.91]`
  to `[114.6,-4.5]`, so both stand clear of the front lane. A walk test held
  right from x=98.5 on the front lane and passed the whole building to
  x=117.17. A flood-fill check of all four zones found all 39 sites reachable
  at their use spot (surface 23, lower 8, square 3, ridge 5), with no failed
  sites. All 8 hidden boxes, 4 farm plots and 4 orchard spots on the surface
  are reachable too.
- **Diner starts easier.** Patience is `16.5 - 1.42 * order` seconds (16.5 s on
  order 1, 9.4 s on order 6). Allowed mistakes are 4 on orders 1–2, 3 on
  orders 3–4 and 2 on orders 5–6; a miss costs 0.8 s early and 1.4 s late. A
  wrong tray tells you the next food and the seconds lost. The test measured
  16.45 s idle patience and 4 allowed mistakes at order 1, 9.45 s and 2
  mistakes at order 5, and served a full 6-order shift for 84 talents.
- **Story Hall study notes.** All 23 stories now have study notes: a short
  context line, three “Talk together” questions, the passage reference and a
  short prayer. The 12 stories that had no notes got the full set; the other 11
  kept their notes and gained a prayer. Notes pause the read timer, the story
  advances after 15 s, the lobby shows stories seen and the next reward, and
  the main button reads “Read story NN”. The lobby cards and buttons no longer
  touch. The test read all 23 stories with notes open, saw the count reach 23,
  collected all five rewards (+1,280 talents), checked the critter hints on
  the five new pictures, checked notes hold the story for 20 s, checked the
  15 s auto-advance, and opened the story shelf and pages. All 23 references
  were found in both the BSB and KJV files. Mouse clicks on a story card,
  Notes, Next, Stories and the top-bar keys were tested. Notes and lobby
  screenshots were inspected.
- **All-content playtest.** Every activity stage (34 ids) was entered and ran
  with 40 frames of mixed key input without an error: porch, glide, stars,
  vinyl, onAir, vale, guide, flight, cinema, smith, popcorn, golf, pinball,
  freight, rescue, stage, clock, foundry, cart, diner, hall, market, lodge,
  wheel, mine, fish, coast, deep (with its flag set), race, bowl, grove, fair,
  museum and home. All 39 walk-up sites opened the right stage, card, radio or
  warp. Earlier checks still pass: co-op two-window versus/team round (zero
  console errors), pet naming, cabin decor, freight yard 9, mine gallery 9
  bonus. No console errors were logged in any run.

Still for a person to check: audio and read-aloud by ear, real phone touch, real
 gamepad feel, jump and animation feel, the two-window co-op playtest by hand,
 and a second-person read of the story cards (see `DESIGN.md` section 12).

## Fifth pass (18 December 2026)

Changes in this pass:

- **QA scripts in the repo.** `tools/qa/` now holds the headless Chrome
  harnesses and scripts, with `run.sh` (eval, lines, mobile, pwa, coop) and a
  README. New scripts: `fresh.js`, `freshreload.js`, `freshmobile.js`,
  `pwa.mjs`.
- **Installable offline app.** `build.py` writes `manifest.webmanifest`,
  `sw.js` and icons beside `Jubilee-Valley.html`. The service worker is
  network-first with cache fallback. Settings has an Install app row.
- **Save code box.** Settings → Save code / Load from code opens a text box
  with the save JSON, Copy code, Save file, Load game and clear error text for
  bad codes. File export and import still work.
- **Accessibility settings.** Settings has Text size (Normal / Large, 1.15×),
  Easy-read font (Atkinson Hyperlegible, OFL, replaces Fat, Body and Title),
  Less motion (calmer stage sweeps, small jump, no mine camera shake) and Read
  aloud. Story Hall read-aloud shows an on-screen caption band on wide and
  phone screens.
- **Diner practice and shape cues.** P or Practice shift starts a free practice
  shift (24 s per order, unlimited mistakes, no pay or records). Trays, receipt
  rows, touch tickets and touch trays show shapes (circle, square, triangle,
  diamond) as well as color and name.
- **Family profiles.** Four profiles A–D each keep their own save. Old saves
  load as Profile A. Switching saves and reloads.
- **Spaced verse review.** Reading a story adds its verse for tomorrow. Due
  verses open from the Story Hall lobby (T or Remember). Remembered verses move
  to 3 days then 7 days; missed verses return tomorrow. Phone lobby has Print
  and Remember buttons, and a phone review screen.
- **Printable story sheets.** P or Print opens a one-page sheet with the verse,
  three talk questions and the prayer, using the current Bible version and day.
- **Journal keys.** W/S moves the gold focus ring through the eight journal
  rows; Space or A chooses.

QA results (headless Chrome, built file 8,680,949 bytes, cache hash
`a3a85201f9`):

- `fresh.js`: pass. Journal focus 0 → map (site 31), S → row 1 → Meeting House
  hub, wrap 7 → 0; settings large text on/off, less motion saved, six large-text
  screens drawn without error, jump height 0.03 reduced vs 0.387 normal; review
  due 2, kept box 1 due in 3 days, remembered count 1, again box 0 due tomorrow,
  next day due 1; print sheet title, reference, 3 questions, prayer, hidden in
  normal view, `window.print` called once; caption spoke the story text; save
  code box opened with JSON, loaded day +7, refused bad text with a clear
  message, restored the original; profiles A–D listed and keyboard focus moved;
  diner practice started with P, six wrong trays kept the same order and
  ticket, result left money and stats unchanged, Space started a real shift.
- `freshreload.js`: pass. Profile A day 7 / 321 talents kept while B started
  fresh (day 1 / 80), B saved day 2 / 55, A restored; easy-read font loaded
  after reload (Fat, Body and Title all measured 322 px for the test string,
  sans-serif 325) and turned off cleanly after another reload; Profile C used
  slot 3.
- `freshmobile.js`: pass on a 390×844 touch viewport. Phone journal More tab,
  Settings (normal and large), Profiles, Story Hall lobby with Print sheet and
  Remember (2), review hidden/shown with Again tomorrow and I remembered it,
  caption under the stage, 7-button movie bar, diner practice with shape cues.
- `pwa.mjs`: pass. Service worker activated, cache held `Jubilee-Valley.html`,
  `manifest.webmanifest`, `icon-192.png` and `icon-512.png`; manifest valid
  (standalone, 3 icons); no installability errors; offline reload twice loaded
  the game with saved day 4, cached icon and manifest fetch worked.
- Regressions: `smoke2.js` entered all 34 stages and 39 sites with no errors
  (one existing anomaly: the home stage closes early when the test walks out);
  `storyqa.js` all 23 stories complete, rewards +1,280, notes hold, auto-advance,
  shelf and practice verse 30; `dinerqa.js` full shift 84 talents, 4 early
  mistakes at 16.45 s, 2 late mistakes at 9.45 s, no errors; `paths2.js` bad [];
  `walk.js` Springs walk passed and all pickups ok; `deepqa.js` deep stage ok;
  `padnav.js`, `padcinema.js`, `clicks.js`, `cycle.js`, `q5.js` all passed;
  `coop` two-window check passed (room VEFE, head-to-head Lantern Ball and
  Fishing, team Mower race, zero console errors).
- Screenshots inspected: wide Settings, Profiles, journal focus ring, Story Hall
  lobby, review hidden/shown, diner intro and practice with shape cues, large
  text (settings, journal, controls, Meeting House hub and verses, story card,
  notes, shelf, diner), easy-read font (journal, settings, story, notes),
  caption band, and phone screens (journal More, settings normal/large,
  profiles, lobby, review, movie, caption, diner practice).

Still for a person to check: the real browser install prompt and home-screen
icon, a real printer, audio and read-aloud by ear, real phone touch, real
gamepad feel, and the two-window co-op playtest by hand.

## Sixth pass (19 December 2026)

What was built (all stayed inside the DESIGN.md charter):

- **Reward feel.** `ctx.celebrate(text)` shows a short toast with confetti over
  any stage or the world. Story Hall rewards, mine deep bonuses, train arrival
  gifts and shared kitchen finishes use it.
- **Goal beacon.** The current aim site gets a soft gold ring at its feet and a
  thin light beam so new players can find the next stop. The bottom-left aim
  pill names it and the HUD chevron points to it.
- **Daily gift.** A small gift box sits near the square (`[3.6, 1.2]`). E opens
  it once per game day for +15 to +30 talents. The gift saves `giftDay` (old
  saves default to 0). The aim pill says “A gift waits at the Story Hall” until
  it is opened.
- **Seasonal effects.** The world draws month-based particles: snow in winter,
  petals in spring, fireflies in summer and leaves in autumn. They turn off with
  Less motion.
- **Story Hall.** Two new stories join the hall (25 total): “Samuel’s stone of
  help” (1 Samuel 7:12) and “Zacchaeus in the tree” (Luke 19:10). Both verses are
  in `bsb.mjs` and `kjv.mjs`, and both cards have clay-toy pictures
  (`story-samuel.jpg`, `story-zacchaeus.jpg`). Reward tiers now pay at 3, 6, 9,
  12, 15, 18, 21, 23 and 25 stories (total 2,780 talents). The lobby fits all
  25 cards in a 5 × 5 grid on wide screens and shows the critter count (7 of 7).
- **Pets.** The journal keepsake list now shows pet cards (name, hearts, trick,
  best bow). The rescue yard has a fetch game: E or Space throws the ball three
  times, and the pet catches it when the moving mark crosses the middle. Three
  catches give a small bond boost and a cheer. Pets also ride the train with
  the player.
- **Jubilee Express.** The depot platform near the station (`station.x + 4.4`)
  starts a 2D canvas train ride (`train.js`): hop on, watch the valley roll past
  through the orchard, mill and river, and hop off at Cedar Falls for a small
  talent gift and a postcard. Rides are counted in `flags.expressRides`.
- **More freight.** Three new rail yards round out 15 total: “The orchard
  local”, “Milltown mail” and “The last caboose”. Each was checked with the
  route solver: 2 winning lever settings and par 8 at 9 levers.
- **Mine extras.** The pick has tiers (`rig(forged, tier)`), a helper mole digs
  alongside from gallery 1, and some gem tiles hide a geode worth +1 moonstone.
  Deep bonuses use the new cheer.
- **Valley Kitchen (solo and shared).** A picnic table near the square
  (`[-3.6, 1.6]`) opens a five-step recipe stage (`kitchen.js`) with three
  dishes: berry pie, tea, and lantern. Solo play gives talents; co-op can start
  a shared “together” dish from the host panel for tea, pie or lantern. Each
  step syncs over the socket and the finish gives both players a cheer, a flag
  and a postcard.
- **Co-op presence.** Peers send `here` (`home`, `cinema`, or empty) with their
  move messages. Friends in their own cabin now show as guests in your cabin.
  The co-op server (`coop-server/server.mjs`) tracks `here` and the new
  `together` message, and clears both on idle.
- **Docs.** DESIGN.md status line, section 8 (Story Hall, pets, train, kitchen,
  mine, freight, beacon, gift, seasonal effects) and new section 15 (what
  changed, what was not built). README build size updated (about 9.0 MB);
  hollow10/README.md and tools/qa/README.md updated.

QA results (headless Chrome, built file 9,040,936 bytes, cache hash
`c33259da0e`):

- `pass6.js`: all green. Tap spots: gift can/near, depot can/near, kitchen
  near; all reachable (walk distances 0.45, 0.47, 0.72). Gift gained 22, second
  open 0, `giftDay` 1. Story Hall 25 cards, 7 critters, all 25 read, 9 reward
  flags true, total gained 2,780. Train hop landed at Cedar Falls (x 88,
  z -1.8), +20 talents, postcard true, mode exited. Kitchen 5 steps done, flag
  1, postcard true. Fetch 3 throws, played true, bond +1. Mine and freight
  stages open. Celebrate toast true.
- `storyqa.js`: pass. 25 cards, notes/questions/passage/prayer on all 25 (the
  seven critter-hunt cards show critter 1), all 25 read, seen 25, all 9 tier
  flags true, +2,780, notes hold the timer, auto-advance 0 → 1, shelf pages 0 →
  1 → 0, shelf read opens Creation, practice opens memory verse 30.
- `coop6`: pass. Room code PYNE; host panel lists tea, pie and lantern; shared
  Tea party opened on both windows at step 0; after five steps both windows
  showed step 4, done true, flag 1 and postcard true; exit cleared the mode on
  both; each cabin showed 1 guest; closing the room returned status idle and
  together null; zero console logs.
- Regressions: `smoke2.js` entered all 34 stages and 39 sites with no errors
  (one known home-stage close anomaly); `fresh.js` pass, errors []; `paths2.js`
  bad []; `walk.js` passed; `q5.js` freight yard 9 solved with a reward and
  gallery 9 deep bonus banked (money 260, moonstone 1); `deepqa.js` deep stage
  ok; `padnav.js`, `padcinema.js`, `cycle.js` passed; `clicks.js` passed after
  moving its first story-card click to the new 5 × 5 grid (opens “The fall”,
  notes true, next to “Noah and the ark”, back to lobby); `coop` two-window
  check still passed (room KZNX, head-to-head Lantern Ball and Fishing, team
  Mower race, zero console logs).
- Data checks: 1 Samuel 7:12 and Luke 19:10 exist in both BSB and KJV files;
  the three new freight yards each have 2 solutions and par 8.
- Screenshots inspected: the 25-card Story Hall lobby (after moving the grid up
  so row 5 clears the buttons), both new story cards (“Samuel’s stone of help”
  with the frog by the stone, “Zacchaeus in the tree” with the cat on the
  branch), Jubilee Express ride, Valley Kitchen, fetch panel, confetti and
  beacon over the Story Hall entrance, the gift box and goal ring near the
  player, and the depot platform beside the Rail station.

Still for a person to check: the new stages by hand (train ride pacing, kitchen
step timing, fetch catch window, shared “together” dish with two people), the
gift box and kitchen table 3D props up close, seasonal particles by eye, audio
and read-aloud by ear, and co-op cabin guests on two real machines. Not built
(see DESIGN.md section 15): visiting a friend’s cabin with their own decor,
live side-by-side mini-games inside a shared stage, and branching freight
tracks.

Next: getting humans to play it.

## Kid playtest of the sixth-pass build (19 December 2026)

Two persona testers played the built `Jubilee-Valley.html` (9,040,936 bytes,
cache `c33259da0e`) in headless Chrome at 1280×720. One played the **Boy**
look and one played the **Girl** look. Each started a new save (day 1, 80
talents). They played solo first, then played together in one Co-op Valley
room on the local room server (`ws://127.0.0.1:8787`). These are scripted kid
personas, not real children. Audio was muted. Phone, touch and gamepad were
not tested.

### How the runs went

**Boy solo.** Title → clicked Play as through Boy → Girl → Man → Woman → Boy
→ Move in → Welcome card → walked with W/A/S/D → The Letter opened by itself
(4 pages, Space ×4) → journal "Up next" → County rail → The Story Hall →
clicked "The fall", opened notes (N), "Noah and the ark" (D), back to lobby
(M), then "Paul's shipwreck" (card 23) → "3 stories read! +60 talents" →
Esc twice to the world → map to Home → walked to the gift box → opened it
(+22 talents, confetti) → walked to the picnic table → Valley Kitchen apple
pie (5 presses, postcard) → map to Rail depot → walked to the depot platform
→ Jubilee Express to Cedar Falls (+20 talents, postcard) → map to Lantern
Ball → scored 125 (best 125, "Ball saved!").

**Girl solo.** Title → Play as Girl → Move in → Welcome → walked → The Letter
(4 pages) → journal → Wardrobe: Ponytail, Sunday dress, Sunflower → map to
Lantern Rescue → browsed to Velvet the bat → adopted → snack → Play fetch
(3 of 3 catches, "Three catches! Velvet is delighted.") → brush → trick
(spin) → bought the bow (40 talents) → named her "Luna" → back to the world
(Luna follows with the bow) → map to Home → Valley Kitchen apple pie →
map to The Story Hall → "The lost sheep" (card 10) + notes → map to Rail
depot → Jubilee Express to Cedar Falls with Luna in the window (+20 talents,
postcard).

Note: in the first girl run, Space near the cabin opened the cabin instead of
jumping. The run went on from there. The Letter and Wardrobe steps were
checked in a short second run.

**Co-op (boy host, girl friend).** Boy: Blue overalls + Berry. Girl:
Ponytail + Sunday dress + Sunflower. Boy opened the Co-op pill → Create a
room (code HDEH). Girl opened the pill → typed HDEH → Join. Both walked, saw
each other's look and tag, and positions matched on both windows. Girl sent
"Peace be with you!" from Kind words; it showed in the boy's log and as a
bubble on her tag. Boy started Do together → Apple pie. Both windows opened
Valley Kitchen ("Together with friends", "2 players at the table"). They took
turns pressing Space; every press moved the step for both. Both finished with
the postcard and flag. Boy started Head-to-head → Lantern Ball. Both played a
run (boy 250, girl 200); scores updated live; both pressed Finish my run; the
boy saw "You win! 250" and the girl saw "Host wins! 250". Both entered their
cabin and saw 1 guest. Girl left the room; boy saw "Friend 1 left the room.";
boy closed the room. Zero console errors in all runs.

### What worked well

- Title look switch works and the title figure changes (boy: curls, freckles,
  teal tee; girl: braids, lashes). Move in → Welcome card → Space closes.
- The Letter opens on its own after the first walk, has 4 pages and a Skip
  button. Journal "Up next" → map → Space travels to the goal site.
- Story Hall: 25 cards in a 5×5 grid, 7 critters, read/notes/next/lobby/exit
  keys all work. Card and notes screens are clean. The 3-story reward toast
  and confetti landed well.
- Daily gift: prompt "Open today's gift", +22 talents, confetti, box
  disappears. Both testers found it without help.
- Valley Kitchen: 5 one-button steps, done card, postcard, flag. Shared pie in
  co-op is the same five steps on both windows, and either player can press.
- Jubilee Express: prompt at the depot, A/D stop pick, Space hops off, +20
  talents and postcard on the first ride. The rider matches the look; the
  girl's pet and bow rode in the window.
- Lantern Rescue: adopt, snack, fetch (green zone), brush, trick, bow, name
  dialog (N, Enter/Save) all work. Luna follows in the world and on the train.
- Wardrobe: click from the journal works; W/S rows, A/D change; hair, outfit
  and color update the paper doll and the 3D player at once.
- Co-op: room create/join with a 4-letter code, look sync both ways (host saw
  `girl/2/2/2/0`, guest saw `boy/0/1/1/0`), tags "Host" and "Friend 1",
  phrases, shared kitchen, head-to-head scores, finish buttons, result
  toasts, cabin guest count, leave and close all work.

### Issues found

1. **Cabin guests show the wrong look (bug, co-op).** In `home.js`
   `syncGuests()` reads `p.look`, `p.hair`, `p.outfit`, `p.tint`, `p.hat`
   from `ctx.coop.peers`, but the peer style lives in `p.style` (measured:
   `{label:'Friend 1', style:{look:'girl',hair:2,outfit:2,tint:2,hat:0}}`,
   no top-level fields). Every guest in a cabin shows as the default boy. In
   the test the girl (ponytail, yellow dress) showed as a boy in the boy's
   cabin. Fix: read from `p.style` (like `world.js` `syncFriends` does).
   Guests also have no name label in the cabin.
2. **Leave room / Close room is below the scroll fold (co-op, 1280×720).**
   Measured: panel client height 566, content 626; the leave button sits at
   y 597–628, below the panel bottom (584). It is only reachable by scrolling
   inside the panel. The log is below the fold too. Pin the leave button
   (sticky footer) or make the panel shorter.
3. **Story Hall card numbers overlap long titles (visual).** In the 5×5 grid
   the number (12, 13, 16, 17, 21, 22, 23, 24 and others) is drawn on top of
   the first letters of single-line titles. Give the title a left inset or
   put the number on its own line.
4. **"Up next" does not change after the first stories.** After 3 stories the
   journal still says "A gift waits at the Story Hall" and the beacon still
   points there. The next step is the "Caleb's forge ›" button inside the
   Story Hall lobby, which the journal never names. Both testers asked what
   to do next. Also "A gift waits at the Story Hall" is easy to confuse with
   the real gift box near the start (both opened the box first).
5. **Head-to-head winner does not stay in the panel.** The winner shows in
   the toast (fades) and in the log (below the fold). The panel rows only add
   ticks: "You 250 ✓ Friend 1 200 ✓". Add the result line to `teamText()`.
6. **Guest log repeats "Together time: Apple pie" on every step.** The
   recent-lines log fills with duplicate lines during a shared kitchen.
   Log once when it opens and once when it finishes.
7. **Small visual overlaps.** Confetti is drawn over the toast text ("A
   neighbour left a gift! +22 talents" is partly covered for about a second).
   The celebrate toast at y=128 covers the pet name in Lantern Rescue ("Three
   catches! Velvet is delighted." hid "Velvet"). Solo Valley Kitchen shows
   "Valley Kitchen" twice (title and subtitle); co-op uses "Together with
   friends" there.
8. **Wardrobe hat row gives no clue.** With only "Valley curls" owned, A/D
   does nothing visible except the toast "Hat: Valley curls". The only hint
   that hats are sold at Market Row is the small footer line, and the toast
   covers the footer while it shows. The girl wanted the flower crown and did
   not notice the hint.
9. **Space uses nearby things instead of jumping.** The girl pressed Space to
   jump at the start and opened the gift box; before that she pressed Space
   near the cabin and went inside. The HUD pill does say "E Open today's
   gift" / "E Go home", so it is explained, but kids press Space for jump.
10. **Small wording.** The co-op panel says "You are the host · Host" (label
    repeats the role). The friend is still "Friend 1" (no preset name or
    symbol pick).
11. **Valley Kitchen solo pays no talents.** The boy noticed the pie gives a
    postcard and no talents (money 162 → 162), while stories (+60) and the
    train (+20) pay. This matches DESIGN.md (postcard only), but he expected
    a reward after five presses.

### Their thoughts

**Boy (ranked).** "The train was the best part — the confetti when I got off
at Cedar Falls and the +20. Lantern Ball is still my favourite; I got 125 and
'Best 125'. The gift box was fun. The pie was just five presses and no
talents; I wanted to pick tea or the lantern walk by myself. After three
stories I did not know what to do next — the journal still said a gift waits
at the Story Hall. The numbers on the story cards sit on the words. In co-op
I want the winner to stay on the panel, and my friend to look like my friend
in my cabin."

**Girl (ranked).** "Luna is the best. I adopted Velvet, taught her to spin,
bought her a bow and named her, and she came on the train with me. Fetch was
fun — three catches and confetti. I liked my ponytail, Sunday dress and
Sunflower color, and the shared pie said '2 players at the table'. I wanted
the flower crown but the hat row only had my curls; I will go to Market Row
next time. The toast covered Luna's name. In the cabin my friend looked like
a boy, and I could not find the button to leave the room without scrolling.
I was just 'Friend 1'."

### Limits

- Persona testers driven by scripted keys and clicks, not real children.
- Headless Chrome at 1280×720 on one Mac; audio muted; no phone, touch,
  gamepad, or two-machine network test.
- The girl's solo run was split in two (first run from the cabin onward,
  second run for the Letter and Wardrobe) because Space near the cabin opened
  the cabin.

### Fix status (20 December 2026)

All eleven issues above are fixed in the build after this playtest
(`Jubilee-Valley.html`, 9,043,828 bytes, cache `d3188ad52c`). The fix list is
also in `DESIGN.md` section 16.

1. Cabin guests read `peer.style` and show a name label. Checked in a live
   two-window co-op probe: the girl guest (ponytail, yellow dress, berry
   color) showed in the boy's cabin with "Fern" over her head, and the boy
   host (blue overalls, berry) showed in her cabin as "Pip".
2. The co-op panel is taller on 1280×720 and Leave room / Close room is sticky
   at the bottom. Measured: host panel 664 px of content in 664 px, guest 573
   in 573, the button in view for both; no inner scrolling needed.
3. Story Hall lobby card numbers moved to the bottom line with the reference
   ("01 · Genesis 1:1"). Checked in a screenshot: titles are clear of numbers.
4. `goal(s)` now says "Visit the Story Hall" first, then uses `showGoal(s)`.
   After one story the journal and HUD read "Meet Caleb the blacksmith" and the
   footer reads "Meet Caleb at the forge by the Story Hall." The word "gift"
   is gone from this goal. Checked by script.
5. The head-to-head result line is inside the game box, in view for host and
   friend ("You win! 250", "Pip wins! 250"). Checked by script and screenshot.
6. The log now says "Together time: Apple pie" once and "Finished together:
   Apple pie" once. Checked in the two-window probe on both windows.
7. Confetti draws under toasts; the Lantern Rescue toast moves left of the pet
   card; Valley Kitchen shows the dish name with "Valley Kitchen" below it.
   Checked in screenshots (kitchen done, picker, co-op panels).
8. The wardrobe note is now bold and says "New hats and outfits are for sale
   at Market Row."; changing the hat with only one owned shows that hint as a
   toast instead of "Hat: Valley curls". Checked in a screenshot.
9. Space jumps while the player is moving and uses the nearby prompt only when
   standing still. Checked by script: holding A and pressing Space at the cabin
   jumped; standing still and pressing Space went inside. E is unchanged.
10. Names: each player can pick a preset name (Pip, Lark, Fern, Ollie, Sage,
    Bea, Kit, Wren) or "Pick for me"; the server gives the first free one. The
    panel shows "You are the host · Pip" and "You joined as a friend · Fern".
    Presets only, still no typing chat.
11. Valley Kitchen alone now shows three recipe cards (A/D to choose, Space or
    click to start), and the first finished dish each game day pays 20 talents
    (saved in `flags.kitchenDay`). Checked by script: 80 → 100 talents on the
    first dish of day 1; pass6 also passes (reward 20, postcard, flag).

Checks run on the final build: `pass6.js` (all pass, no errors), `coop6`
(two windows, guests 1 and 1, zero console errors), `clicks.js` (pass),
`smoke2.js`, and a temporary two-window co-op probe plus a screenshot script
(both deleted after use, with the screenshots). Not tested: real children,
phone, touch, gamepad, audio, and two-machine network play.

## Family pack, Spanish and co-op playtest (21 December 2026)

This pass tests items 4–10: the Today list and first-day steps, the new co-op
promises (boat, shared project, watch together, visiting the host’s decor),
the keepsake album and print pack, Fruit of the Spirit and neighbours who
remember gifts, the grown-ups page with `CURRICULUM.md`, Family night and the
five parables (30 stories), and the Spanish version.

**Who played, and what this is not.** Two scripted personas ran in headless
Chrome on one Mac (1280×720 wide, 390×844 phone, software rendering):

- **Mia, age 8, first time in the valley, alone.** Script `tools/qa/playkid.js`
  plus the wide pictures (`packshots.js`).
- **Pip (host) and Fern (friend), two windows, same Mac.** Script
  `tools/qa/playcoop.mjs` plus co-op pictures.

They are not real children. No touch screen, gamepad, sound, real printer or
second computer was used. A real child and a native Spanish reader should still
play it before release.

### Mia’s walk (1 player, English, then Spanish)

1. **First steps.** The Day 1 card was on the HUD. Walking, jumping and
   greeting Bram (the chat opened with Space) each ticked a step. Walking
   forward from the start went straight into the cabin door, so the script had
   to leave the cabin before opening the Story Hall; a child will simply come
   back out. The Today page opened from the journal Today tab and from the
   Today call.
2. **Story Hall.** The lobby showed all 30 cards in a 6 by 5 grid, all titles
   readable (long titles wrap to two lines). The five new parables listed
   correctly, each has a context line, three questions, a passage and a prayer.
   Mia played **The lost coin** (Luke 15:10), opened the study notes, printed
   the story sheet, and the card was marked seen.
3. **Co-op panel offline.** The panel lists Kind words, Keep a feast together,
   Do together, Fish together, Build together, Watch together and Co-op games.
   Nothing tried to connect while offline.
4. **Photo and keepsake album.** Pressing P opened the postcard studio; Space
   saved one postcard. The album showed it, and P / W / C produced the album
   sheet (47 KB of HTML), the week sheet and a coloring page with a real image.
5. **Meeting House.** The hub showed 10 cards and the Family night banner.
   Fruit of the Spirit showed nine traits from Seed (no overlap). The
   Grown-ups page printed the progress sheet with P, printed Week 1 with W,
   moved to Week 2 with D, and toggled the how-to guide with H. These keys are
   new: the page used to work only with a mouse click or touch.
6. **A gift is remembered.** Recording the gift of Suppers for Milltown for
   Martha, then greeting Martha in the world, showed her thank-you line (the
   script checked the `needThanks_supper` flag). The Neighbours panel marked
   her row with the memory line (picture `pack-13-neighbors-memory.png`).
7. **Family night.** Opened from Meeting House; all six steps moved with
   Space, printed the night’s page with P, saved 1 night for the day, and
   closed on the last step.
8. **Spanish.** Settings → Language switched the page language to `es`, the
   Bible to RV1909, and back to English/BSB on a second press. On the Spanish
   screens no English stayed except key names and already-Spanish line pieces.
9. **Phone.** The Today page threw `min is not defined` before the fix; after
   it the page draws three cards and Back. The album, hub, fruit, grown-ups,
   Family night and phone More pictures were checked. Family night’s **Begin**
   button was off the right edge on a phone (a wrong x for step 0) and is now
   full width at the bottom.

### Pip and Fern (2 players, co-op on one Mac)

Room `PKYT`, host Pip, friend Fern, both connected, zero console errors:

1. **Visiting the host’s cabin.** The host set decor `[3,2,1,2,1,0]` and
   entered the cabin. Fern entered her own cabin and saw Pip’s decor
   (heading **Friend’s decor**, button **Visiting Pip’s cabin**), while her own
   saved decor stayed `[0,0,0,0,0,0]`. This was broken before the playtest:
   `shareHome` existed but nothing called it. Now the host shares on room
   join, on entering the cabin and on each decor change. The small note under
   the button overlapped the controls box by a few pixels; it moved up 10 px.
2. **Fish together.** Host clicked Start boat fishing; both windows opened the
   Stillwater boat stage. Two catches each filled the boat 4 of 4 on both
   sides (`done: true`), with reward and postcard. The fish counter no longer
   hides under the sound button.
3. **Build together.** Host started South bridge (4 coal, 40 talents). Fern
   clicked **Give what I can**; the project completed for both (Fern paid 4
   coal and 40 talents, Pip paid nothing and still saw it built).
4. **Story night.** Host started **The lost coin**; both windows opened the
   cinema on that story. The host moved to **The two builders** and Fern’s
   window followed. When the host left the Story Hall both windows returned to
   the valley and the watch cleared.
5. **Hymn sing.** Host started hymn 3; both windows opened Meeting House →
   Hymns with `watch` and the same selection. Escape on the host closed it for
   both and cleared the watch.
6. **Panel height.** With three new sections the panel now scrolls on
   1280×720; Close room stays pinned at the bottom of the panel and both
   players could still leave.

### Spanish walkthrough (`esqa.js`)

The script switched to Spanish through Settings row 8, then visited the HUD,
all four journal tabs, map, neighbours, projects, shop, controls, credits,
keepsakes, wardrobe, profiles, Today, album, all 12 Meeting House pages, hymn
and verse detail, all six Family night steps, all neighbour pages, the boat
stage, 18 stages/activities, the Story Hall lobby and a story, and read every
string of all 30 story cards. No screen error occurred. Gaps found and fixed
in this pass:

- Settings row 8 label and hint stayed English (`Language`, hint now both in
  `es.json`).
- The Story Hall lobby split titles before translating (so “Abraham and the
  stars” broke into English lines); titles now translate first.
- Study-note questions were sent as `•  question` and missed the dictionary;
  the question is translated before the bullet is added.
- Counts and buttons were composed at run time (`0 of 5`, `Week 1 of 12`,
  `Step 1 of 5. Light a lantern.`, `Passage: Genesis 1:1–31`, `Space   Read
  story 01`, tune labels, `Hunted`/`Rod`). Regex patterns in `i18n.js` now
  handle these, plus a general “key + label” split and “·” / “•” segment split.
- Printed HTML sheets (story, album, coloring, week, Family night, grown-up
  progress and lesson) were English; `trHtml` now translates their text nodes.
- Co-op panel labels and status lines, the prayer editor’s DOM labels, and
  `Self-control` were English; all wrapped and added.
- Already-Spanish strings passed through the translator a second time were
  logged as missing; the translator now returns Spanish-looking text and known
  Spanish values unchanged. The remaining report entries are line fragments of
  correct Spanish (from wrapped text) and key names.

### Pictures seen

Wide (English): HUD Day 1 card, Today, journal Today tab, album, Meeting House
hub (10 cards + banner), Fruit of the Spirit, Grown-ups, Family night Welcome
and Story, 30-card Story Hall lobby, a parable story and its notes, Neighbours
with memory, Stillwater boat, Settings (9 rows). Wide (Spanish): Settings,
hub, Fruit, Today. Phone: HUD, Today, journal Today tab, album, hub, Fruit,
Grown-ups, Family night, phone More. Co-op: visiting Pip’s cabin, boat host and
full-boat screen, project panel with “Built together: South bridge!”, Story
night on the guest after the host turned the page, Hymn sing on the host.

### Fixes made after these findings

- `today.js` phone: `min` → `Math.min`; cards capped at 140 px so they do not
  stretch with empty space.
- Fruit page: shorter Self-control “next” line and moved the Next row down so
  two-line descriptions never overlap.
- Family night: Welcome text centred inside its column; Story step picture is
  half width on wide screens so story text sits beside it, not on top; phone
  step 0 Begin button placed inside the screen.
- Boat HUD: score pill moved left, clear of the sound button.
- Album: “1 of 1 postcard” (singular).
- Settings Spanish: Language label and hint translated.
- Grown-ups: keyboard shortcuts A/D week, P progress, W week page, H guide.
- Co-op host decor actually shared (`coop.js`, `home.js`); visiting note moved
  up 10 px.

### Checks on the final build

`packqa.js` passed with no errors (today/first-day, fruit/grown-ups/hymn watch,
Family night, album/week/coloring prints, boat stage). `playkid.js` passed all
checks with no errors (7 prints). `playcoop.mjs` passed every check with zero
console errors. `esqa.js` passed with no screen errors; its 96 report entries
are all line pieces of correct Spanish or key names (`/ D`, `1 de 4`, Bible
verse fragments), not English left on screen. `fresh.js` passed (`pass: true`,
errors `[]`). `clicks.js` (run as `lines`) clicked the lobby and read/notes
buttons correctly. `pass6.js` finished with no errors (`storyCards: 30`).
`freshmobile.js` finished with exit 0 and no errors in its log. `pwa` passed
(`pass: true`, cache `jubilee-valley-aa28b8e2fb`, offline reload twice).
`coop6` passed (`LOGS []`, tea party and cabin guests still work).
`storyqa.js` passed earlier with 30 cards, +4,280 talents and practice verse 30
(not re-run after the last visual fixes because it takes about 10 minutes under
software rendering).

Not tested: real children, touch, gamepad, sound, a real printer, a second
computer, and a native Spanish reader’s review of the wording.

## Boy and Girl full playtest (21 December 2026)

Two scripted child personas played the built game from a fresh save. They are
not real children: each is a script in headless Chrome (`tools/qa/playboy.js`,
`tools/qa/playgirl.js`) that sends real key presses and menu clicks and records
what the game does. Both used a 1280 × 720 window and had no console errors, no
exceptions, and every player check passed (see step 11 for the sandbox sweep).

* **Noah, age 7, plays as Boy.** Starts on the title with “Play as: Boy”. The
  title button was clicked four times and went Boy → Girl → Man → Woman → Boy.
  Boy has short hair (hair 0), freckles and a cowlick.
* **Ava, age 7, plays as Girl.** Starts on the title as Boy and clicks the title
  button once to reach “Play as: Girl”. Girl starts with braids (hair 3) and
  pink bows, and her Valley tee is a long dress-style top.

### How the day went (both personas, same results unless noted)

1. **Start.** One press of Space closed the Welcome card. The saved look was
   `boy` for Noah and `girl` for Ava. Closing the card did not make the child
   jump: `flags.jumped` stayed false after the close, and `lookshots.js`
   reported the same.
2. **First day.** Noah/Ava walked forward from (1.1, 1.5) to (1.1, −1.01) and
   the walk step ticked. Space jumped with nothing near. They said hello to
   Bram; his line took 2 Space presses and added him as a friend. After the
   Story Hall visit all four first-day flags were true (moved, jumped, one
   friend, stories seen), so the card has no steps left to show.
3. **Journal and Today.** **I** opens the journal on the County tab. **D** moves
   County → Night shift → Keepsakes → Today. Closing and opening the journal
   again starts on County, not on the last tab used. Today lists “Visit the
   Story Hall”, “Say a prayer today” and “Hear a Bible story”, each with plain
   directions.
4. **Story Hall.** **C** from the valley opens the 30-card lobby. **Space** read
   story 01 *Creation* (Genesis 1:1) as a film; **N** turned the study notes on
   and off; **P** printed a story sheet (window.print was stubbed; the sheet
   held the full story); **Space** moved on to *The fall* (Romans 6:23); **M**
   went back to the lobby and **Escape** returned to the valley. Seen count: 2.
5. **Photo and album.** **P** opened the photo studio, turning with **D** and
   **Space** to save added one postcard (Market Square, Day 1). The studio
   stays open after saving; **Escape** closes it. In the Family album, **P**
   printed the album, **W** the week sheet, **C** then **Space** printed a
   coloring page (47,267 characters of sheet). The next day the saved record
   held 3 postcards (photo, Kitchen pie, Jubilee Express).
6. **Meeting House.** Walking to the door showed “Visit Meeting House”; Space
   opened the hub. On Giving, the Give button for suppers took 25 talents
   (80 → 55) and marked the need met. On Prayer, “Write a prayer” opened the
   page editor; the text “Thank you for my family and the warm sun.” saved and
   the editor closed (1 prayer). On Worship, four Next clicks and Finish
   worship recorded worship on Day 1. Fruit and Grown-ups opened; **P** printed
   the progress sheet, **W** printed Week 1, **D** went to week 2, **H** opened
   the grown-up guide. Hymns and Verse memory opened. After the Grace story
   below closed, greeting Martha gave “The lower town ate well last night.
   Somebody paid for forty suppers. I have my guesses.” (2 Space presses) and
   set the thanks flag.
7. **Family night.** Opened from the hub; six steps 0 → 5, each with Space. **P**
   on the Story step printed the Family night sheet. One night recorded for the
   day, and the panel closed.
8. **Gifts and activities.** The gift box gave +22 talents on Day 1 and +29 on
   Day 2. Valley Kitchen started Apple pie with Space, finished in five presses,
   paid +20, added a postcard and set the daily flag. The Jubilee Express
   switched from Jubilee Valley to Cedar Falls with **D**, hopped off with
   Space (ride 1, +20 talents, postcard). At Lantern Rescue, Space adopted the
   first pet; **S S Space** started fetch; three Space presses timed at the
   middle of the meter caught all three throws; the pet was marked played for
   the day and bond rose to 2.
9. **Wardrobe.** On rows Hair, Outfit and Color, **D** changed each value; on
   Hat, with only Valley curls owned, the hat value did not change (the code
   shows a toast that new hats are for sale at Market Row). The persona changed
   them back to the starting look.
10. **Home and Day 2.** Walking home showed “Go home”; Space entered the cabin.
    **S** six times moved to the Sleep row and Space started bed; after the
    sleep animation the day was 2, the clock was 8:02, and the child was back
    in the valley. The stored save (`jubilee.valley.5`) had day 2, the right
    look (`boy`/`girl`), hair 0/3, outfit 0, 3 postcards, 2 stories, 1 prayer
    and 2 friends.
11. **Sandbox sweep.** With projects and money unlocked, all 34 stages were
    entered and played with a short burst of keys. No exception occurred in
    either run. Two notes: `deep` showed its blocking chat (ride the lift
    first), which is its normal first-visit message; and the key burst in
    Caleb’s forge completed his first request and moved on to the next task,
    so the forge closed early in the sweep. That is the normal task chain,
    not an error.

### Boy and Girl compared

Everything above passed the same way for both looks. The only differences
found were the intended ones: the default look and hair (Boy: Short, hair 0;
Girl: Braids, hair 3), the saved look (`boy`/`girl`), and the way the Valley
tee and the Sunday best are named and drawn. The title, valley, cabin,
wardrobe preview, photo studio and journal all showed the correct child.

### Friction worth knowing (not bugs)

* **Grace story opens right after leaving the Meeting House.** As soon as the
  persona closed the Meeting House and stepped back outside, the unlocked Grace
  story scene (“letter”) opened on its own. The child had to press Space 7
  times to read through it and close it before walking to Martha. This is the
  designed `nextStory` invite (it waits until the child has walked and met a
  neighbour), and it will happen once for each grace story; on Day 1 it can
  interrupt the next plan right at the Meeting House door.
* **Journal starts on County every time.** A child who uses Today often needs
  three **D** presses each time; the tab is not remembered between openings.
* **Photo studio stays open after Space saves.** This is fine if more photos
  are wanted, but the child must press Escape (or click Esc Close) to leave.
* **First-day card steps are done by doing.** Walking, jumping, greeting a
  neighbour and reading a story each tick on their own; the persona saw the
  last tick only after a Story Hall film finished.

### Pictures seen

For Boy (Noah) and Girl (Ava): title with “Play as: Boy”/“Play as: Girl”,
Welcome card, valley with the first-day card and HUD, cabin interior, wardrobe
preview and row values, photo studio, and the journal Today tab. In the valley
and cabin the right child was shown, and the toast “Now playing as a girl.”
appeared after switching in the wardrobe.

### Checks run for this playtest

* `tools/qa/run.sh eval playboy.js` — all checks passed, 0 errors, 7 prints.
* `tools/qa/run.sh eval playgirl.js` — all checks passed, 0 errors, 7 prints.
* `tools/qa/run.sh lines lookshots.js` — 13 pictures, look cycle
  Boy → Girl → Man → Woman → Boy and Boy → Girl confirmed by state.
* `tools/qa/run.sh lines clicks.js` — mouse clicks in the 30-card Story Hall
  lobby still open a story, toggle notes, go to the next story, return to the
  lobby and exit; hotkeys M, I, H, P, C and R work.

Limits: these are scripted personas, not real children. Only Day 1 and the
start of Day 2 were played (not the whole campaign to the premiere), English
only, single player only, no touch, gamepad, sound or real printer. The persona
used keys in the Story Hall; mouse clicks there were covered by `clicks.js`.

## Friction fixes (21 December 2026)

Follow-up to the Boy/Girl and family-pack playtests. No bugs were reported, only
four small frictions. All four are fixed and checked in the built file:

1. **Grace story no longer opens at the Meeting House door.** `tickFaith` now
   waits 3 seconds and a short walk (0.6 units) after any menu, chat or stage
   closes before a grace story opens on its own. The first “letter” scene still
   waits 4 seconds after the player first walks. In both full playtests,
   leaving the Meeting House left no modal open; after walking 1.5 units the
   letter scene opened on its own, and Martha’s thanks line still followed.
2. **Journal remembers its tab.** The desktop journal reopens on the last tab
   used in the session. Both personas left it on Today and `I` reopened on tab 3
   (Today). A fresh session still starts on County.
3. **Photo studio closes after saving.** Space saves the postcard, shows
   “Postcard saved to your Family album.” and closes the studio; P opens it
   again. Both personas saw the studio closed after the save and the album
   still held the postcard.
4. **Free starter hat.** New saves own the Train cap (hat 8) beside Valley
   curls, so the Wardrobe hat row has two choices from the start. Both personas
   changed the hat with D and restored their look. Old saves keep `hats:[0]` and
   the Market Row hint. The new toast and hat toasts translate to Spanish.

### Checks run

* `tools/qa/run.sh eval playboy.js` — all checks passed, 0 errors, 7 prints
  (`graceAuto scene letter`, `studioClosed true`, `reopenTab 3`, `hatChanged true`).
* `tools/qa/run.sh eval playgirl.js` — same results for the Girl look, 0 errors.
* `tools/qa/run.sh eval packqa.js` — passed, `errors: []`, `reopenTab: 3`.
* `tools/qa/run.sh lines clicks.js` — passed.
* Build: `Jubilee-Valley.html` 10,443,662 bytes, cache `jubilee-valley-6b1f4d3d90`.

### Follow-up ideas (from the two recent playtests, not built)

* **Release steps already on the list:** owner’s two-window co-op playtest and
  host choice (Cloudflare Workers + Durable Objects or Render free); publish the
  web page; mobile app (Capacitor), privacy note and parent gate; real phone,
  sound and read-aloud by ear; human playthrough in a normal browser; native
  Spanish reader review; KJV edition check.
* **Testing:** a scripted full-campaign route from Day 1 to the premiere (the
  personas stop at Day 2); a real child playtest; a phone touch pass on the new
  family-pack screens.
* **Grace stories:** for scenes after the letter, show a small “A story is
  ready” hint on the HUD instead of opening on their own.
* **Pacing:** start the first walk facing the cabin path, not the door; add a
  small tick sound or sparkle when a Today item completes.
* **Memory:** remember the last Meeting House page and album position, like the
  journal tab.
* **Co-op:** a shared Valley Kitchen or lantern walk; a “your turn to turn the
  page” marker in Story night; a second host option after the owner’s playtest.
* **Parents:** more printable pages (prayer list, Fruit chart) and a Spanish
  version of the progress sheet.

## Follow-up pass (21 December 2026)

Follow-up to the friction fixes, from the brainstorm list. Four items built
and checked in the built file:

1. **Grace stories show a HUD hint instead of popping up.** Only the first
   “letter” scene opens on its own (after the walk and 4 seconds). Later grace
   scenes stay closed. When one is ready, a small clickable HUD card sits
   between the day card and Radio: “A story is ready / At the Meeting House”.
   It opens the Meeting House Grace story page. Old saves with `storyQuiet`
   stay quiet. Checked in both full playtests: after the letter closed, a
   5-second walk left no modal open and `storyHint()` returned `loaf`. The
   screenshot `run-hint-hud.png` showed the card beside the day card.
2. **First walk on the cabin path and Today feedback.** `START` moved to
   `(0.45, 7.5)` on the cabin path. Both personas walked from `(0.45, 7.5)`
   to `(0.45, 4.99)` along the path, not into the cabin door. When a Today
   faith or joy step changes from open to done, the game plays a soft two-note
   chime, draws a gold sparkle around the day card and shows “Today step done!
   <step>” (queued until the player is back in the valley if it happens in a
   story or menu). `packqa.js` reported `sparkle: true`. This is not the full
   celebration layer.
3. **Meeting House page and album position are remembered.** The Meeting
   House reopens on the last main page used in the session (explicit links
   like hymn sing, verse practice and the thanks prayer page still open their
   own page). `packqa.js` opened `needs`, closed and reopened via `open('faith')`
   and landed on `needs`. The Family album reopens on the last postcard and
   coloring story: `packqa.js` moved to postcard 2, closed, reopened and was
   still on index 1 (`savedIndex: 1`, `reopenIndex: 1`).
4. **Co-op Story night marker and shared kitchen.** While a Story night runs,
   the host sees a gold pill “Your turn to turn the page” and guests see
   “Pip is turning the pages” (screenshots `playcoop-05-watch-story-host.png`
   and `playcoop-06-watch-story-next-guest.png`; `playcoop.mjs` returned both
   markers). The host still turns the pages. The shared Valley Kitchen and
   lantern walk were already built as “Do together”; `coop6` re-checked the
   shared Tea party (both windows opened the kitchen, five alternating presses
   finished it, both got the postcard, 0 console errors). Multi-player kitchens
   now show the players’ names at the table.

### Checks run

* `tools/qa/run.sh eval playboy.js` — all checks passed, 0 errors, 7 prints
  (`walk from [0.45,7.5] to [0.45,4.99]`, `laterAuto null`, `storyHint loaf`).
* `tools/qa/run.sh eval playgirl.js` — same results for the Girl look, 0 errors.
* `tools/qa/run.sh eval packqa.js` — passed, `errors: []`, `sparkle: true`,
  `resumePage: needs`, `reopenIndex: 1`.
* `tools/qa/run.sh coop6` — passed, shared Tea party and cabin guests, `LOGS []`.
* `playcoop.mjs` — passed, host marker `Your turn to turn the page`, guest
  marker `Pip is turning the pages`, `errors: []`, `logs: []`.
* Build: `Jubilee-Valley.html` 10,445,898 bytes, cache `jubilee-valley-e6b71bd520`.

Fixed during this pass: the first build of the HUD hint used an undefined
`stone` color in `hud.js`. Both playtests failed until it was replaced with the
existing `#635864` color; after the fix both passed with 0 errors.

Not checked: real touch, sound by ear (the chime was only checked in state),
Spanish by eye for the four new strings, and a human playthrough.

## Next improvements pass (21 December 2026)

Items 4–10 of the 21 December improvement list, built and checked with
targeted QA only (no full playtests; see the testing rule in `HANDOFF.md`).
Build: `Jubilee-Valley.html` 10,480,585 bytes, cache `604b05f241`.

### What was built

1. **Co-op “Come with me”** — join approval in `server.mjs` and `coop.js`,
   copy invite link and `?join=CODE` prefill, host map travel to guests, and a
   Couch play section in the panel.
2. **County line driving** — new optional drive mode in Jubilee Express with
   coins, three tracks, journey bar, gentle bumps and full steam (`train.js`).
3. **Story Hall and reading** — “Try this one next”, G Pick for me, Verse for
   today HUD card, and read-along highlight on the story card (`cinema.js`,
   `hud.js`, `faithData.mjs`, `voice.js`).
4. **Pets and cabin** — bell and scarf accessories, three tricks (spin, roll
   over, dance), pet on the title screen and journal/Keepsakes, pets hidden in
   a friend’s cabin (`rescue.js`, `home.js`, `menus.js`, `painter.js`).
5. **Family recap and certificate** — two new prints on the Grown-ups page
   with T and C (`grownups.js`, `faithUI.js`).
6. **Couch play** — Player 1 / pass / Player 2 / result / finish for Lantern
   Ball and Mower race (`pinball.js`, `racing.js`).

### Checks run

* A targeted feature script (`run.sh eval`): verse page opens at the chosen
  verse; Story Hall lobby suggests `Creation` and G opens story 0; the county
  line drive finishes with +30 talents on the first ride; pet B buys bow
  (200→160), bell (→135) and scarf (→100); Trick teaches trick 2; journal
  renders with a pet; Grown-ups T prints the recap and C prints the
  certificate; couch pinball and race go Player 1 → pass → turn 2 → result →
  exit, and `ctx.couch` clears. Errors: `[]`.
* `tools/qa/run.sh coop6` — ask gate (guest waits, host sees `asks`, allow,
  connected both), invite link true, shared kitchen, cabin guests, host travel
  moved the guest to `(88,-2)` and toast, `LOGS []`.
* `tools/qa/playcoop.mjs` — passed: cabin decor, boat, project, Story night
  markers, Hymn sing, `errors: []`, `logs: []`, room connected.
* Screenshots seen (1280×720): title with pet pill; valley HUD with Verse for
  today; Story Hall lobby with suggestion and Pick for me; Lantern Rescue with
  Bell 25 and 2/3 tricks; Grown-ups page with Family recap and Certificate;
  train choose and drive; couch pinball and race start. Fixed from the
  screenshots: train coin pill overlapped the sound button (moved left and
  journey bar made taller); couch pinball pass hint overlapped the flippers
  (moved to a dark pill above the launch button).
* Spanish: new strings added to `es.json` and `i18n.js`; a short Spanish pass
  showed the new recap/certificate/train/pet/couch strings translated. Found
  and fixed that the hotkey rule caught sentences starting with one capital
  and a space (for example “A week in the valley · Family recap”); those rules
  now sit before the hotkey rule. Remaining report items are old line pieces
  (counts like “0 de 30”) or story titles already translated in their own
  screens.

Not checked: real two-device co-op race, real phone touch, speech by ear,
a real printer, and a human playthrough.

## Full campaign route (21 December 2026)

Item #3 of the improvement list: a scripted route from a new save to the
Story Hall premiere, played with real keys on the built file (no save edits).
Run with `tools/qa/run.sh eval campaign.js` (about 2–3 minutes because it plays
the 24-second popcorn round and draws every step in headless Chrome).

### Route and result

All steps passed with `errors: []`, `ok: true`. Build unchanged:
`Jubilee-Valley.html` 10,480,585 bytes, cache `604b05f241`.

1. **Start.** New save at the title, Space closes the welcome chat. Walk,
   jump and open/close the journal work. Goal: “Visit the Story Hall”.
2. **Story Hall.** Opens on the lobby. Space starts *Creation*; the story is
   marked seen (1 of 30), reading progress moves, M returns to the lobby, Esc
   closes. Goal: “Meet Caleb the blacksmith”.
3. **Caleb.** The forge shows the work order offer. Space accepts it
   (`show.started`), and Space on the missing lens row sends the player out to
   Salt Mine. Goal: “Find Enoch by the mine entrance”.
4. **Mine.** Walk right 28 frames from the entrance to Enoch’s booth (“Focus”).
   Space starts the lens puzzle; the 3-ring sequence (D D Space, A Space,
   A A A Space) solves it (`show.lens` true). Hold Space and circle the gallery
   until the bag has 5 coal (6 dug in 10 loops), Esc banks 9 coal in town.
   Goal: “Win the popcorn stand reel”.
5. **Popcorn cart.** Space starts the round. A small steering helper follows
   the next falling gold kernel (Space/D held via the game’s own keys). Round
   score 41 pops in 24 seconds; reel won first try (`show.reel` true, best 41).
   Esc closes. Goal: “Build the story lantern”.
6. **Forge.** Space starts the forge minigame; wait for the light to enter the
   arc, then Space, three times. Lantern built (`show.built` true), 5 coal
   spent. Space rides to the Story Hall. Goal: “Open the Story Hall”.
7. **Premiere.** Story Hall opens on the premiere (`opening`), plays through
   to `award`, sets `show.premiere`, `show.premiereDay = 1` and `flags.deed`.
   Space returns to the lobby, Esc closes. The autosave contains the premiere,
   deed, lens, reel and built flags. Goal after the story: “Hear another
   story”.

Final state: Day 1, one story heard, 135 talents, 4 coal, no errors. This is a
scripted route, not a real child; a human playthrough and real devices are
still not checked.

## Release checklist pass (22 December 2026)

Work done before humans join: the parts of the release list that need no
account, no printer and no parent. Build: `Jubilee-Valley.html` 10,480,565
bytes, cache `f10d66d3f5`.

### Wording fixes (DESIGN.md section 3 and the section 12 checklist)

The built file had six player-visible words that break the rules. All six are
renamed, with Spanish entries in `es.json`:

| Old | New | Where | Spanish |
| --- | --- | --- | --- |
| `Fossil Vault` | `Keepsake Vault` | deep mine gallery | `Bóveda de Recuerdos` |
| `Lucky duck` | `Bath duck` | spa hat | `Pato de baño` |
| `Beginner’s luck. Back to the mine.` | `Good rolling. Back to the mine.` | bowling win line | `«Buen tiro. De vuelta a la mina.»` |
| `Trilobite` | `Shell Stone` | Salt Mine keepsake find | `Piedra Concha` |
| `Fern Imprint` | `Leaf Stone` | Salt Mine keepsake find | `Piedra Hoja` |
| `Spiral Ammonite` | `Spiral Stone` | Salt Mine keepsake find | `Piedra Espiral` |

The three keepsake finds keep their same 3D silhouettes and colours; only the
names and the code comments changed. The old names are gone from the build
(text count 0). Internal names (`relics`, `fossilNames`) stay in the code and
are never shown to players.

### Checks run

* **Forbidden-word scan of the build:** no section 3 word in a player-visible
  string. Remaining hit: `relics` (internal save key and file name).
* **Bible data (`bsb.mjs`, `kjv.mjs`):** 56 references each, same key sets,
  none empty. QA: new save starts on `bible: bsb`, English by default.
* **PWA and offline (`tools/qa/run.sh pwa`):** `pass: true`. Manifest, 3
  icons, service worker, offline reload (`online: false`, loaded, Day 4
  restored) all pass. The only network code in the source is the optional
  co-op WebSocket; the only `http` text in the build is the SVG namespaces.
* **Credit:** title screen (`arrival.js`) shows “Built on Smoove Hollow by
  bonejohnson8 · MIT · Credits”; the Credits page and `CREDITS.md` match.
* **Targeted QA on the new words (temp script, deleted):** `errors: []`.
  Spanish switches on through Settings row 8 (`html lang=es`), the six new
  names return their Spanish text, and English returns `Keepsake Vault`.
  Credits and Wardrobe open. Missing-string report holds only the key names
  `/ S` and `/ D`.
* **Docs:** added `PRIVACY.md` (privacy note and content list for parents)
  and linked it from `README.md`. `DESIGN.md` section 12 now ticks the six
  items checked above.

### Still needs a human

* A human playthrough in a normal browser (sound, read-aloud by ear, touch,
  gamepad, Day 2 and later, Lord’s Day, side activities).
* Two-window co-op by hand, then the host choice.
* Every story card read by a second person; every picture checked by eye;
  verses checked against a printed BSB and KJV; master-file match in `bible/`.
* A parent walking the title, play, save and leave with no help.
* A native Spanish reader’s review; a professional COPPA / GDPR-K check
  (the new `PRIVACY.md` is a plain note, not legal advice).
* Publishing a web page, the legal checks and the mobile wrap need accounts
  or owner decisions.

Not checked: real two-device co-op, real phone touch, speech by ear, a real
printer. No full playtests were run (owner’s testing rule).

## For parents card and touch prompts (22 December 2026)

Owner decisions: put a **For parents** card on the title screen. Host choice
and pricing are still open. Build: `Jubilee-Valley.html` 10,485,259 bytes,
cache `25f4f9c658`.

### What changed

* **Title screen button and card.** Wide: a **For parents** pill beside
  **Credits · MIT**. Phone: a pill above **Valley Tour**. It opens a four-block
  card (Safe by design, Offline and private, Made for families, Full note) on
  wide and phone. No links out; the full note stays in `PRIVACY.md`. All card
  strings and the read-aloud text have Spanish entries in `es.json`.
* **Phone title.** A full-menu page now opens over the title screen on a
  phone, so **Credits** and the parents card work from the title. The quality
  toggle is wide-only; on the phone it sat under the look button. Auto stays
  the phone default.
* **Touch prompts.** Where a stage showed key names on a phone or tablet, it
  now says tap or hides the key hint: Valley Kitchen picker and footer,
  Lantern Rescue fetch throw, Stillwater boat footer, Jubilee Express footer.

### Checks run

* **Build:** OK (`game.js` 2.7 MB, 99 ms). No bundle errors.
* **Wide QA (temp lines script, deleted):** clicked the **For parents** pill at
  (1014, 666); `ctx.modal.name` = `parents`, page title “Jubilee Valley • For
  parents”. Esc closes. Settings row 8 switches to Spanish: `html lang=es`,
  the card shows **Para padres**, **Seguro por diseño**, **Sin conexión y
  privado**, **Hecho para familias**, **Nota completa**. Switching back gives
  `lang=en`. Screenshots of the wide title, English card and Spanish card
  inspected: layout clean, no overlap.
* **Phone QA (temp mobile script, deleted):** 390×844 viewport. Title shows the
  **For parents** pill above **Valley Tour**. `ctx.open('parents')` shows the
  phone card with all four blocks and a **Back** button, and Back closes it.
  Credits also opens on the phone title now. The Spanish card shows **Para
  padres** and **Atrás**. The top row no longer shows the faint **Auto** pill
  under **Play as**.
* **Docs:** `README.md`, `PRIVACY.md`, `DESIGN.md` section 21 and this file
  updated.

### Not checked

* Real phone or tablet touch by hand. The touch prompt fixes were built and
  read in code, not played on a device.
* Read-aloud voice by ear for the new card.
* No full playtests were run (owner’s testing rule).

## Cloudflare hosting and online co-op (22 December 2026)

Owner chose Cloudflare for hosting: the game page on Cloudflare Pages and the
Co-op Valley room server on Cloudflare Workers with Durable Objects (free
plan, no card). Build: `Jubilee-Valley.html` 10,485,597 bytes, cache
`a40046fe15`.

### What changed

* **Room server for Cloudflare** (`cloudflare/coop-worker/`): same messages as
  `coop-server/server.mjs`, one Durable Object per 4-letter room code, room
  state in Durable Object storage, player state in WebSocket attachments,
  WebSocket hibernation (no duration cost while a room is idle). A Worker in
  front picks a free room code for Create and routes Join by `?room=CODE`.
  Same 4-player cap, 8 pending asks, host approval, host close, phrase rate
  limit and input cleaning.
* **Game client** (`hollow10/src/coop.js`): on a hosted page (not localhost or
  127.0.0.1) the room server defaults to
  `wss://jubilee-valley-coop.dexiadigi.workers.dev`; local pages still use
  `127.0.0.1:8787`; `?coop=wss://...` still overrides. Join sends `?room=CODE`.
  Error text is now “Could not reach the room server. Check your connection
  and try again.” (Spanish added). The panel subtitle now says “Rooms for 1–4
  friends · no accounts · preset phrases only” (Spanish added).
* **Pages files** (`cloudflare/pages/`): `_headers` (manifest type
  `application/manifest+json`, `no-cache`, `nosniff`, `no-referrer`) and
  `index.html`, which forwards `/` to the game and keeps `?join=` and `?coop=`.
  `cloudflare/deploy-pages.sh` builds, stages the six files plus `_headers` and
  `index.html`, creates the Pages project if missing, and deploys. Docs are in
  `cloudflare/README.md`.

### Live at

* Game page: https://jubilee-valley.pages.dev (Pages project `jubilee-valley`)
* Room server: https://jubilee-valley-coop.dexiadigi.workers.dev

### Checks run

* **Build:** OK (`game.js` 2.7 MB). Bundle OK.
* **Local Worker (`wrangler dev --port 8788`, tests pointed at it with
  `?coop=ws://127.0.0.1:8788`):** `coop6.mjs` passed (ask gate, host approval,
  Tea party together to done, cabin home, host travel, close; `LOGS []`).
  `playcoop.mjs` passed (host decor, boat, project, Story night, Hymn sing,
  late join/leave; `logs: []`, both connected). `coop4.mjs` gives the same
  result as the old Node server: it does not click Allow, so its guest stays
  waiting (the script predates host approval).
* **Protocol probe, local Worker (temp script, deleted):** bad code error; 4
  players fill the room and the 5th gets “This room is full (4 players).”;
  after 13 s idle (hibernation) a guest move still reaches the host and host
  `team-start` still reaches the guest; host close sends `closed` and closes
  guest sockets; a late join to the closed code gets “No room with that
  code.”
* **Live Worker probe (temp script, deleted):** create, waiting, host allow,
  move after 13 s idle, team start, score and host close all worked on
  `wss://jubilee-valley-coop.dexiadigi.workers.dev`.
* **Live game page:** `https://jubilee-valley.pages.dev/` returns the small
  forward page; `/Jubilee-Valley.html` gives 308 to `/Jubilee-Valley` (clean
  URL; 10,485,597 bytes, holds the Worker URL). Headers: manifest
  `application/manifest+json`, `no-cache`; icons `image/png`.
* **Live co-op:** `coop6.mjs` against
  `https://jubilee-valley.pages.dev/Jubilee-Valley.html` (no `?coop` override,
  so it used the deployed Worker by default) passed with `LOGS []`.
* **Live offline app:** `pwa.mjs` against the live page: `pass: true`, service
  worker activated at `/sw.js`, cache `jubilee-valley-a40046fe15` holds the
  page, manifest and icons, `installabilityErrors: []`, offline reload loaded
  the saved day twice.

### Not checked

* Two real households on two networks, phones or tablets, or real typists. The
  live checks were two headless Chrome windows on this Mac.
* Daily limits under long play (free plan: 100,000 requests a day; incoming
  WebSocket messages count as 1/20 of a request, so about 14 hours of 4-player
  play a day at 10 moves a second per player).
* Custom domain (none set up; `pages.dev` and `workers.dev` are the free
  addresses).
* No full playtests were run (owner’s testing rule).

## Share, feedback, landing page and parent drafts (23 December 2026)

Owner decisions: add Share and Send feedback (dexiadigi@gmail.com) to the title
screen, build a one-page landing site at the free `pages.dev` address, draft a
parent letter and a 5-question feedback form, and update `PRIVACY.md` for the
Cloudflare co-op. Build: `Jubilee-Valley.html` 10,487,848 bytes, cache
`f3246e96be`.

### What changed

* **PRIVACY.md.** Single-player section now explains the Share and Send
  feedback buttons (nothing is sent unless tapped). Co-op section names
  Cloudflare Pages and Workers, connection data handled by Cloudflare, room
  state in Cloudflare storage only while the room is open and deleted when the
  host or last player leaves; no chat logs. Questions adds dexiadigi@gmail.com
  and asks parents not to send child details.
* **Title screen (`hollow10/src/arrival.js`).** Wide: **Share** and **Send
  feedback** pills above **Credits · MIT** and **For parents**. Phone:
  **Share**, **For parents** and **Send feedback** pills above **Valley Tour**.
  Share uses the device share sheet when present, else copies
  `https://jubilee-valley.pages.dev/` and shows “Link copied!” (or a prompt if
  copy is blocked). Send feedback opens `mailto:dexiadigi@gmail.com` with
  subject “Jubilee Valley feedback”. Spanish entries added (3797 keys).
* **Parents card (`menus.js`, `pocket.js`).** Co-op line now says it runs
  online with a 4-letter room code; Full note lists dexiadigi@gmail.com.
* **Landing page (`cloudflare/pages/index.html`, `shots/`).** Replaces the
  forward page at `/`: Play free button, what is inside, four pictures (title,
  valley, Story Hall, phone), For parents summary with PRIVACY.md link,
  feedback email, credits. `deploy-pages.sh` stages `pages/shots/`. No external
  scripts, fonts or analytics. Query/hash links still forward to the game.
* **Outreach drafts.** `outreach/PARENT-LETTER.md` and
  `outreach/FEEDBACK-FORM.md`.
* **Docs:** `README.md`, `cloudflare/README.md`, `DESIGN.md` section 22, this
  file, `HANDOFF.md`.

### Checks run

* **Build:** OK (`game.js` 2.7 MB, 96 ms); no bundle warnings. Placed from
  `localStorage` and Spanish dictionary keys checked with Python.
* **Wide QA (temp lines script, deleted):** with clipboard stubbed, clicking
  Share at (826, 614) copied `https://jubilee-valley.pages.dev/` and showed
  “Link copied!”. With `navigator.share` present it passed title, text and URL.
  Send feedback at (1014, 614) built
  `mailto:dexiadigi@gmail.com?subject=Jubilee Valley feedback`. Clicking For
  parents at (1014, 666) still opens the card; screenshots inspected: pills do
  not overlap Credits/load/look, card text fits, no clipped lines.
* **Phone QA (temp mobile script, deleted):** 390×844 viewport. Title shows
  Share, For parents and Send feedback in one row above Valley Tour; the same
  clipboard, share-sheet and mailto stubs worked; the card opens and its text
  fits; screenshot inspected.
* **Landing page live:** `/` 200 text/html with the landing content; `/shots/`
  pictures 200 `image/jpeg`; `/Jubilee-Valley.html` 308 → `/Jubilee-Valley`
  200; `/?join=ABCD#qa` forwarded to `/Jubilee-Valley?join=ABCD#qa`. Wide and
  390×844 screenshots of `/` inspected: all five images loaded, no horizontal
  overflow on phone. No browser errors.
* **Live offline app:** `pwa.mjs` against the live game page: `pass: true`,
  cache `jubilee-valley-f3246e96be`, offline reload loaded the saved day twice.

### Not checked

* The real share sheet and mail app on a phone or computer by hand. Headless
  Chrome checks used stubs and recorded the clipboard/mailto values.
* Read-aloud for the new title labels by ear; native Spanish review of the new
  strings.
* A real parent or child using the landing page, letter or form.
* No full playtests were run (owner’s testing rule).

## Full playtest: one new boy player (23 December 2026)

Owner asked for a full playtest of the whole game as one new boy player.
Build: `Jubilee-Valley.html` 10,487,848 bytes, cache `jubilee-valley-f3246e96be`
(no code changed in this pass).

**Player.** Noah, age 7, new save, Boy look. He is a scripted persona
(`tools/qa/playboy.js`) plus the full-campaign route (`tools/qa/campaign.js`),
not a real child. Runs: headless Chrome 1280 × 720, a phone viewport
390 × 844, and a sound probe. All 41 clay-toy picture files were looked at on
contact sheets. Audio was muted and could not be heard; no touch screen,
gamepad, printer or second computer was used.

### How the day went

1. **Title.** Started on “Play as: Boy”. Clicking the look button went
   Boy → Girl → Man → Woman → Boy. The boy is a small kid with curls, freckles,
   a teal tee and denim shorts, beside a mouse in a blue cap, a bunny in a
   flower dress and a glowing lantern. Welcome card closed in one Space press;
   the saved look was `boy`.
2. **First walk.** Walked along the path from (0.45, 7.5) to (0.45, 4.99).
   Space jumped with nothing near. Said hello to Bram (2 presses) and made
   friend 1. The “Your first day” card ticked all four steps after the Story
   Hall visit. Journal tabs went County → Night shift → Keepsakes → Today and
   reopened on Today. Goal: “Visit the Story Hall”.
3. **Story Hall.** `C` opened the 30-card lobby with “Try this one next:
   Creation”. Space played *Creation* (Genesis 1:1) as a 15 s film with the new
   read-along line under the screen. `N` toggled notes, `P` printed the sheet,
   Space moved to *The fall*, `M` went back to the lobby, `Esc` closed. Seen 2.
4. **Photo and album.** `P` opened the studio; turning with `D` and Space saved
   one postcard, and the studio closed itself. In the album, `P`/`W`/`C` made
   the postcard, week and coloring prints (7 prints in the run).
5. **Meeting House.** The door said “Visit Meeting House”. Hub opened on the
   hub page. Giving suppers cost 25 talents (80 → 55). Wrote and saved one
   prayer. Worship: 4 Next clicks and Finish (Day 1). Printed the progress
   sheet and Week 1; `D` moved to week 2; `H` opened the guide. Back outside no
   story popped at the door. After a 1.5-unit walk The Letter opened by itself
   (4 Space presses). The later scene stayed shut and the HUD showed
   “A story is ready”; `storyHint` was `loaf`. Martha gave her thank-you line
   (2 presses, `needThanks_supper`).
6. **Family night.** Six steps 0 → 5 with Space; `P` printed the night sheet;
   one night saved for Day 1.
7. **Gifts and side activities.** Gift box: +22 Day 1, +29 Day 2. Valley
   Kitchen Apple pie: five presses, +20, postcard. Jubilee Express: `D` to
   Cedar Falls, Space hopped off, ride 1, +20, postcard. Lantern Rescue:
   adopted Pip (free), played fetch 3 of 3, bond 2.
8. **Wardrobe.** Hair, outfit, color and hat all changed with `D` and went
   back to the start look (two hats owned from the start now).
9. **Sleep to Day 2.** Cabin → Sleep until 8 AM. Day 2 at 8:02, back in the
   valley. Saved record: Day 2, look `boy`, 3 postcards, 2 stories, 1 prayer,
   2 friends.
10. **Stage sweep.** All 34 activities were entered and played with a short
    key burst: 0 errors. `deep` showed its normal lift chat. `smith` closed
    after 10 frames because the key burst finished his first task and moved to
    the next one; that is the normal task chain, not an error.
11. **Campaign route.** From a new save with real keys: read *Creation* →
    accept Caleb’s work order → solve Enoch’s lens and dig 6 coal (9 banked) →
    win the popcorn reel with 41 pops → forge the lantern (coal 9 → 4) → the
    premiere, deed and `show.premiereDay` 1. All steps passed (`ok: true`,
    `errors: []`). Final state: Day 1, 135 talents, 4 coal, 1 story. Goal after
    the premiere: “Hear another story”.

### Fun rating

**Fun: 8/10** (new boy, first session). This is the tester’s summed rating
from the run, not a quote from a real child.

Best moments: the Story Hall *Creation* film on the big screen; the climax of
the campaign (the mine pick-up, the popcorn reel and the lantern reveal); the
daily gift box with confetti; Lantern Ball; the Mowdown race (fast, with a
place and a prize); the Jubilee Express; Pip catching the ball; and the first
cheap hats (Star clips 15, Big bow 20, Goggles 25; the Train cap is free from
the start).

Least fun: the reading blocks before the first dig (Welcome card, then The
Letter by itself after about four seconds of walking, four pages), the two
separate stops (Story Hall, then Caleb, then the mine) before anything to hit,
and a first Lantern Ball score that paid 0 talents.

### What worked well

- **Character and look.** The boy looks like a kid in the title, valley,
  cabin, mine, pinball, diner, photo studio and wardrobe. Title, parents card,
  map, Today, Story Hall, Meeting House, Family night, Market Row, cabin,
  settings, controls and co-op panel all drew cleanly on wide and phone.
- **Guided start.** Welcome card (1 press), path walk, first-day card ticking
  on its own, Today list with plain directions, a goal pill and gold beacon,
  and a goal chain that names the next stop at every step (checked in both the
  campaign and the persona run).
- **Story Hall.** 30 cards readable in a 6 × 5 grid, suggestion, notes,
  print, next/back keys, read-along caption, seen count and next reward all
  work; the first reward at 3 stories is close enough to reach on Day 1.
- **Meeting House.** Every page opened and drew; giving, prayer editor,
  worship, fruit, grownups, hymns, verses, church year and Family night all
  respond to keys and clicks. The Letter no longer pops at the Meeting House
  door; the later scene waits behind a HUD hint.
- **Save and day loop.** Sleep to Day 2 kept every counter (postcards, stories,
  prayer, friends, look, day) and the next gift amount changed (22 → 29).
- **No new console errors or exceptions** in the persona run, campaign run,
  picture tours or sound probe.

### Issues found (ranked)

1. **The race screen uses “$” instead of “talents” (wording rule).**
   `racing.js` line 343 draws “First prize  $110 + $80 bonus” and line 357
   draws “1st place    •    +$110”. The Spanish entries in `es.json` also keep
   the `$`. Every other screen uses talents, and DESIGN.md section 6 replaced
   scrip/currency with talents. The “+ $80 bonus” also does not say it is the
   first win only (the code adds 80 only when `r.wins` is 0). Suggest: “First
   prize 110 talents + 80 first win” and “1st place • +110 talents”.
2. **The phone welcome card is keyboard-only.** On a 390 × 844 touch viewport
   the first card still says “Use W A S D to walk. Press E to talk or use.
   Press Space to jump when nothing is near. Press H …”. A phone player has
   none of those keys; the touch layout shows a stick and round buttons.
   Fix: give a touch text when `ctx.touch` is true (and a Spanish entry).
3. **The phone HUD hides the next step.** The wide HUD has the goal pill, the
   “Your first day” card, “Verse for today”, the “A story is ready” card and
   the radio/backpack/icons row. The phone in-world HUD (`roam.js`) shows only
   zone, day, clock, radio, map and grid; the “Up next” card lives inside the
   pocket (one tap on grid). A new player on a phone sees no next step on the
   main screen. Add a small goal pill (or first-day steps) under the day chip.
4. **The title always says “THE VALLEY TOUR”.** Under “JUBILEE VALLEY” a
   green sash reads “THE VALLEY TOUR” on wide and phone, and there is also a
   separate “Valley Tour” button. A first-time player can think the game is
   called “The Valley Tour”. Suggest “A VALLEY ADVENTURE” or drop the sash.
5. **“Today step done!” toast draws over open pages.** The queued toast from
   a finished story step appears on top of the Meeting House pages (hub,
   giving, worship, hymns, verses, fruit, grownups), Family night, and the
   phone journal, where it covers the “Neighbors” and “County rail” buttons
   for about 2.6 s. Show it only back in the valley, or dock it above the
   footer line.
6. **Lantern Ball can pay 0 talents.** Prize is `score >= 20000 ? 85 :
   floor(score / 260)`. A low first score (125 in the 19 December kid run, and
   easy for a 7-year-old) pays nothing, while last place in the race (20), a
   lost bowl (15) and a poor golf round (15) still pay. Suggest a small floor
   (5 or 10) or a lower divisor (`score / 200`), and show “Score ÷ 260 =
   talents” on the result card.
7. **Phone Co-op pill overlaps buttons.** On the phone title the floating
   “Co-op Valley” pill sits over the top of the “Stories” shortcut in the
   bottom bar. In the world the same pill sits over the top of the round Jump
   button. Move it up or to a clear corner on touch layouts.
8. **The Letter interrupts the first walk.** About 4 game-seconds after the
   first move it opens by itself (4 pages). It has a Skip button, but the
   new player has not reached the Story Hall by then. Consider the same HUD
   hint card as later scenes, or show it after the first story.
9. **Phone Today cards are taller than their text.** Each card is about 170 px
   tall with two lines, so half the card is empty and the page needs air to
   show three items. Small tidy-up.
10. **Phone pinball marquee is just “LANTERN”.** Wide and phone both draw
    “LANTERN” only (not “Lantern Ball”). It matches the code; a new player
    called the game “the lantern game” and looked for “Ball”. Not a bug; a
    wording choice to keep or change.

### Balance notes (from the run and the source numbers)

- **Start:** 80 talents, 0 coal, 0 gems; 2 hats owned (Valley curls, Train
  cap). One upgrade costs 75, so the first purchase is possible at once.
- **Income on Day 1 in this run:** gift +22, kitchen +20, train +20, first
  story tier 60 at 3 stories, 25 spent on giving → 80 → 55 after giving. The
  campaign route ended at 135 talents and 4 coal. A child who does the main
  route and the gift/kitchen/train has about 120–160 talents on Day 1.
- **Repeatable income:** gift 15–30 a day; first kitchen dish 20 a day; diner
  shift up to 90; race 1st 110 (plus 80 first-ever win), 2nd 70, 3rd 42,
  4th 20; bowling win 75 (+45 first win, +5 a strike), tie 35, loss 15; golf
  15–120; freight 20–260 first solve per yard (15 yards, 5 after that);
  fishing 7–41 + 0.078 a cm; mine coal 5, gems 35, deep bonuses 80–800 every
  few galleries; county-line train coins + 5; porch requests 60 → 80 a day;
  popcorn up to 55; pinball up to 85. A steady day gives about 150–300 talents.
- **Prices:** 14 paid hats 15–130 (700 for all; 1 unlock from the midnight
  show); 18 cabin decor items 15–60 (625 for all); pet bow 40, bell 25,
  scarf 35 (100 per pet, 4 pets free to adopt); 3 tools 75 / 180 / 360 each
  (615 each, 1,845 all); 5 giving needs 20–45 (155 once each); 4 town
  projects 375 talents + 34 coal (~170 if sold). About 4,800 talents buys
  everything; repeatable play covers that without a grind wall, and the
  story tiers alone pay 4,280 at 30 stories.
- **Time:** 1 game hour passes every 36 s of walking (a day from 8 AM rolls
  at midnight after about 9.6 min; night falls at 19:00 after about 6.6 min).
  Each activity exit adds 0.54 h. Sleeping sets 8:00 next day. Fine for a
  session, but a child who never sleeps reaches the Lord’s Day (Day 7) in
  under an hour and half the work sites close; consider a slower clock.
- **Difficulty:** diner patience drops from 16.5 s (order 1) to 9.45 s (order
  6) with 2 allowed mistakes and 1.4 s lost a miss — tight for age 7; the
  first three orders are fine. Popcorn needs 18 pops in 24 s (a 41-pop round
  was easy for the helper, a young child may need two tries). Freight yards
  1–8 cost 1–3 flips and pay 20–60; good ramp.
- **Fairness:** Lantern Ball at 0 below 260 points is the one clear payout
  gap (issue 6). Everything else pays something for trying.

### Art review (all 41 files on contact sheets, plus 49 screens)

- **Style holds.** Soft clay-toy diorama pictures, matte clay, chunky rounded
  shapes, warm light; the 3D world matches. No faces of Jesus or the Father;
  no letters or words inside the 41 pictures. The `scene-letter` seal is now a
  plain star; `story-tree`, `story-supper`, `fest-christmas`, `fest-harvest`
  and `scene-redline` are all better populated.
- **Favourites this pass:** `fest-choir` (three singing chicks), `fest-easter`
  (empty tomb, warm light), `story-ark` (ark, animals and rainbow), `story-coin`
  (a girl sweeping with a lamp, friends at the door), `story-elijah` (fire on
  the altar, crowd and water jars), `story-samuel` (crowd around the stone,
  frog at the foot), `story-sea` (walls of water, people seen from behind),
  `story-stone` (David and the giant shadow), `story-shipwreck` (ship, cove,
  campfire and tent), `story-staff` (shepherd and sheep), `story-stars`
  (child under the stars), `story-storm` (boat and lantern in the dark),
  `story-sun`, `story-supper` (four children, lamb and bread at the table),
  `story-tomb`, `story-tree` (apple tree, fence, butterflies), `story-vineyard`,
  `story-zacchaeus` (boy in the tree, cat on the branch), `story-fish` (goofy
  great fish), `scene-thanks` and `scene-invitation` (long table, lamps, a
  mouse on the table).
- **Weakest (all still fine):** `scene-paid` (a key and a paper on a desk is
  quiet and reads slow without the story), `scene-redline` (a red line across
  a ledger is still hard to decode at a glance), `story-cross` (three crosses
  in a bright sunrise — gentle, and the calmest picture of the set). Mild
  tension only (Goliath shadow, the great fish mouth, dark storm); nothing
  gory. `scene-letter` now has a plain star seal, no letters.
- **In-game art.** The title scene, cabin, Story Hall front, cinema seats,
  Market Row millinery, pinball cabinet, diner set, mine walls, the train
  window view and the wheel gate all look finished. The boy looks like the
  same child everywhere.
- **Screens seen:** wide — title, parents card, welcome, HUD, Today, map,
  Story Hall lobby/card/notes, 8 Meeting House pages, Family night, wardrobe,
  photo studio, neighbors, Mercantile, town projects, co-op panel, controls,
  settings, mine, pinball, freight, fishing, rescue, diner, race, kitchen,
  train, cabin, market, wheel gate. Phone — title, parents, welcome, HUD,
  Today, lobby, story card, Meeting House hub, journal, mine, pinball.

### Music and audio review

Audio could not be heard in headless Chrome (the AudioContext stays suspended
without a real click, and the harness runs with `--mute-audio`). The notes
below come from the code and a state probe; a person must still listen.

- **Valley Radio.** Eight public-domain hymn arrangements (Amazing Grace;
  Holy, Holy, Holy; Come Thou Fount; What a Friend We Have in Jesus; It Is
  Well With My Soul; Old 100th; Jesus Loves Me; Joy to the World), each with
  words, a short story, a verse and a full synthetic arrangement (419–528
  notes). Radio page 1 has Hymn Drop, Cloudline, Stargazer and Beacon Tower
  (sunset show, +250 once). Page 0 has Auto by zone, Classic score and Hymn
  story, plus a daily request line (+60, +80 after the first Porch Sing).
- **Zone music.** The probe confirmed the tune id changes by place and time:
  title → `disc6` (Jesus Loves Me), Jubilee/start → `disc0` (Amazing Grace),
  Stillwater Lake → `disc3` (What a Friend), Market Square / Market Row →
  `disc2` (Come Thou Fount), night at 21:00 → `disc5` (Old 100th). Radio
  record pick changed `disc7` → `disc6`. Mute toggled and saved.
- **Scope.** 16 area/stage scores in `music.js`, plus special music for
  Bellwater (four buoy bells), the Vale cues, the porch band, sing-along, the
  kitchen and cinema tones. One dynamic compressor and a short echo bus; the
  hymn sing and read-aloud duck the music to 0.32.
- **Read aloud.** Toggle works (Setting row 3 and `R` in pages). The headless
  browser reported 19 system voices; the caption strip was already checked in
  an earlier pass. Could not hear pronunciation or volume.
- **Small notes for a person to listen for:** the title starts on Jesus Loves
  Me and the first walk swaps straight to Amazing Grace (two very different
  tunes in a few seconds — check the crossfade sounds smooth); the hymn
  arrangements use synthetic voices that may sound thin on phone speakers;
  the radio requests and zone music are the same eight hymns, so a long
  session may feel repetitive.

### What the new boy player asked for (ranked)

1. Fix race money to talents (and say the 80 bonus is for the first win only).
2. Give Lantern Ball a few talents for any score and show how score becomes
   talents.
3. Make the first five minutes hit something sooner: a shorter letter (or a
   hint card), and a visible next stop at all times.
4. Put the “Up next” card (and touch words) on the phone main screen.
5. More trains and machines: a second county-line track, coins counted on the
   result card, more Valley Freight yards (already 15) and a train hop from
   the map (the depot already warps).
6. Let the pet come along to more places (the train window is the favourite;
   try the mine lift or the diner).
7. Mark visited places on the map (a tick beside the place name).
8. More co-op together time (the persona played alone this run; co-op was
   checked earlier; the list from 16–19 December still stands).

### Checks run for this playtest

- `tools/qa/run.sh eval playboy.js` — all checks passed, 0 errors, 7 prints
  (look `boy`, 30 cards, goal chain, letter waits for walk, `storyHint` `loaf`,
  Day 2 save, 34 stages, `smith` early close is the task chain).
- `tools/qa/run.sh eval campaign.js` — `ok: true`, `errors: []`, Day 1,
  135 talents, 4 coal, 1 story, deed + premiere saved.
- Wide picture tour (temp script, deleted) — 38 shots, 0 console errors.
- Phone picture tour (temp script, deleted, 390 × 844) — 11 shots, 0 errors.
- Co-op panel + Controls pictures (temp script, deleted).
- Sound probe (temp script, deleted) — tune ids per zone, radio pick, mute,
  read-aloud toggle, `speechSynthesis` 19 voices. Playback not audible.
- Art contact sheets (temp files, deleted) — all 41 pictures.
- Data read from source for the balance numbers (rewards, prices, timers).

### Limits

- Noah is a scripted persona, not a real child; “Fun: 8/10” is the tester’s
  judgement.
- One player, English, Boy look, first two days plus the campaign route. No
  Spanish, co-op, Lord’s Day by hand, phone touch or gamepad.
- No sound, read-aloud or music by ear; no printer, no real phone.
- The phone pictures are a 390 × 844 headless viewport with mouse clicks;
  real touch scrolling in the phone Story Hall lobby and album was not tried.

## Fix pass after the boy playtest (23 December 2026)

Owner asked to fix the issues found in the full boy playtest and do the
improvements asked for. Build: `Jubilee-Valley.html` 10,489,513 bytes, cache
`jubilee-valley-712bc1300d`. `DESIGN.md` section 23 lists the rules.

### What changed

1. **Race money in talents.** Start HUD: “First prize 110 talents + 80 first
   win” (the 80 bonus is for the first win only). Result card: “1st place • +N
   talents”. Spanish keys added for both and a `Motor N` pattern.
2. **Phone welcome card.** When `ctx.touch` is true the welcome chat says:
   “Tap and drag to walk. Tap the buttons on the screen to talk, use and catch
   bugs. Tap ? in your pocket for all the controls. The Meeting House is east in
   Cedar Falls. The Story Hall is above town.” Spanish entry added.
3. **Phone HUD next step.** `roam.js` adds a tappable “Up next” pill under the
   day chip (opens the map) and the “A story is ready / At the Meeting House”
   card (opens the waiting grace scene). The catch note and world toast moved
   down to make room.
4. **Title sash.** Now reads “A VALLEY ADVENTURE”; the size shrinks to fit
   (needed for “UNA AVENTURA EN EL VALLE”).
5. **Today toast over pages.** The Today step toast is tagged and held back
   while any page, stage, radio or the tour is open, then shows again in the
   valley.
6. **Lantern Ball.** Prize is `score >= 20000 ? 85 : max(5, floor(score / 260))`.
   Wide and phone result cards add “Score ÷ 260, at least 5 talents”. Marquee
   and HUD board read “LANTERN BALL” (phone “LANTERN BALL   20,000”; Spanish
   “BOLA FAROL”).
7. **Phone Co-op pill.** On screens up to 560 px wide it sits at `bottom: 33%`,
   clear of the Stories shortcut and the round action button.
8. **The Letter waits for a hint.** No grace scene opens on its own, including
   the first letter. `readyStory()` returns any waiting scene, the HUD card
   (wide and phone) opens it directly, and `tickFaith` keeps only the Lord’s
   Day bell. `playboy.js` / `playgirl.js` use the hint card now.
9. **Phone Today cards.** Shorter cards (max 116 px, 18 px gap) that fit their
   text.
10. **Wishes.** Train county-line result now counts coins: “County line to
    <stop>! • <n> coins • +<total> talents • +20 first ride” (Spanish
    patterns). Map visited ticks were already on the stop badge. Not built in
    this pass (bigger features): a second county-line track, the pet in the
    mine lift or diner, more co-op together time.

### Checks run

Targeted wide and phone scripts only (temp files in `/tmp`, deleted). No full
playtest was run (owner’s testing rule).

- `python3 build.py` — built 10,489,513 bytes, cache `712bc1300d`.
- Wide run (1280 × 720): title sash fits; start HUD shows the letter hint card
  (`storyHint` `letter`, no auto modal); the card opens the letter (`scene`
  `letter`, `letterSeen` 1); Today toast shows in the valley, is absent over
  the journal and the Worship page, and returns after closing; Lantern Ball
  125 points → `lastPrize` 5 and result card shows the formula; race 1st place
  → `lastPrize` 190 (110 + 80 first win); train drive finished with coins in
  the message; no console errors.
- Phone run (390 × 844): `touch`/`portrait` true; welcome card shows the touch
  words; HUD shows the “Up next” pill and “A story is ready / At the Meeting
  House” card; Today cards fit; Lantern Ball 125 → 5 talents and the result
  card fits; title sash fits; Co-op pill clear of the bottom bar; no console
  errors.
- Spanish: switched language in Settings; checked `tr()` for every new or
  changed string (race, Lantern Ball, sash, hint card, touch welcome, train
  message) — all return Spanish.
- `node --check tools/qa/playboy.js` and `playgirl.js` — syntax OK.
- Screens viewed: wide title, HUD hint, letter, race start, race result,
  pinball result, Today toast world/journal/page/back; phone title, welcome,
  HUD, Today, pinball start, pinball result.

### Limits

- Not run: `playboy.js`, `playgirl.js`, `campaign.js` (owner’s rule), real
  touch, audio by ear, co-op with two households, printer.
- The Co-op pill on the phone title now sits over the edge of the title art
  (bunny), not over any button.
- Bigger wishes (second county-line track, pet in the mine lift or diner, more
  co-op together time) remain open for the owner.

## Next improvements pass (24 December 2026)

Items 5–7, 9, 10, 12, 13, 14 and 15 of the ranked list. Build:
`python3 build.py` → `Jubilee-Valley.html` 2,927,971 bytes (was
10,492,137), cache `f051ebe3e0`, 41 art files in `art/`
and 10 music files in `music/`. No full playtest was run (owner’s rule).

- **Checks run:** `node --check coop-server/server.mjs` and
  `cloudflare/coop-worker/src/index.js` (ok); esbuild bundle check (ok); the
  whole build (`build.py`, ok); a targeted headless `#qa` script (temp,
  deleted) on the title, Settings → Install app, the install page, train route
  switch, diner and mine with an active pet, co-op getters, and Spanish on the
  new screens: no console errors, backup key written with the old day,
  `Restore last save` available, install card opens, train `Valley line` →
  `Creekside line`, diner and mine stages load, Spanish missing list 0.
  A Node protocol test (temp local server by the co-op workstream) covered
  join with `notes`+`busy`, live note delivery, bad preset/code rejection,
  guest-started `picnic`/`stars`, host close and the daily room cap.
- **Offline:** `tools/qa/run.sh pwa` passed (`pass: true`, cache
  `jubilee-valley-f051ebe3e0`, 55 cached files including all 41 art files,
  offline reload ×2, day 4 kept).
- **Screens viewed:** wide title (English/Spanish pill clear of other pills),
  Add to Home Screen card, train choose screen on both routes. Not viewed:
  Creekside drive scenery, pet on the diner counter and lift, phone title with
  the new pill and Restore button, landing page in Spanish (its inline script
  passed `node --check` only), install card in Spanish.
- **Limits:** worker not deployed (`wrangler deploy` still needed for the
  live `/note`, `/usage` and `busy` messages); page not deployed; no real
  phone, audio, two-household co-op, printer or human checks; Creekside
  scenery and pet positions were only reasoned from code coordinates.

## Creekside drive scenery fix (25 December 2026)

A check of the live site found that the Creekside line drive showed only plain
grass and sky: in `hollow10/src/train.js` `drawDrive` the opaque grass fill
was painted after `paintCreek`/`paintLand`, so the hills, creek, willows and
trestle bridge (all below `HORIZON` = 330) were hidden. The Valley line drive
had the same problem. Fix: `paintCreek` and `paintLand` take an optional
`skyH` so the sky fills only down to the horizon, and `drawDrive` now paints
the grass ground first, then the scenery over it, then the tracks. The choose
screen is unchanged (`skyH` defaults to the full height).

Build: `python3 build.py` → `Jubilee-Valley.html` 2,927,994 bytes, cache
`42dc399f6d`, 10 music files, 41 art files. Deployed with
`sh cloudflare/deploy-pages.sh` (62 files, 2 uploaded). Live checks: page 200,
2,927,994 bytes, live `sw.js` `HASH='42dc399f6d'`. Worker was not changed.

- **Targeted QA (temp script, deleted):** headless Chrome on the local build
  entered the train, flipped to the Creekside line (`R`) and drove it for 240
  steps (`phase: "drive"`, `line: "Creekside line"`, 2 coins); one picture
  showed the morning sky, green hills, willow trees, the blue creek, reeds,
  rocks, flowers, the timber trestle bridge, coins and the log, with the
  tracks and train on top. A second picture of the Valley line drive showed
  hills, houses, trees and flowers. No console errors. No full playtest was
  run (owner's rule). Not viewed: live page after deploy (the local build and
  the live page are the same bytes), phone view of the drive.


## Full playtest: one new girl player (27 December 2026)

Owner asked for one great playtest of the entire game as a new player.
Build: `Jubilee-Valley.html` 2,959,705 bytes (25 December 2026), cache
`c1a024302e`. No game code was changed for this pass; only
`tools/qa/campaign.js` was patched so it presses Esc on the new Valley Tour
card after the first story.

**Player.** Mia, age 9, first time, new save, Girl look. She is a scripted
persona (temp scripts, deleted) plus the full campaign route
(`tools/qa/campaign.js`), not a real child. Runs: headless Chrome 1280 × 720,
a phone viewport 390 × 844 (touch), a Spanish text-coverage check and the
campaign route. Audio was muted and could not be heard; no real phone,
printer, gamepad or second computer was used.

### How the day went

1. **Title and look.** Started on “Character: Boy ›”. Clicking it opened the
   Wardrobe (not a quick look cycle). `S` picked the Look row, `D` set
   `girl`, hair went to Braids; Esc closed; the title read “Character: Girl ›”
   and the first press started the game as `girl`. A “Now playing as a girl.”
   toast was still on screen over the first welcome card.
2. **Welcome cards.** Three short cards: (1) “Welcome to Jubilee Valley / Use
   W A S D to walk. Press Space to jump. Follow the gold ring and arrow.”;
   (2) “Go to the Story Hall / Press M for the map. Press C outdoors for a
   story. Or pick The Story Hall on the map, then press E at its doors.”;
   (3) “More to do / Press H for all controls. Press I, then Things to do, to
   see every game and place. Try Valley Tour too: 12 short games.” Space
   closed the last one, and the saved look was `girl`.
3. **First HUD.** Goal pill “Visit the Story Hall”, “Your first day” card
   with four steps, gold arrow at the right edge (it clicks open the map).
   Walked `W`, jumped with nothing near, and said hello to Bram (2 presses,
   friend 1). The “A story is ready” card stayed hidden while the first-day
   steps were open. Note: right after the welcome card closed, the Jubilee
   Express drove across the foreground track and hid the player (see issue 7).
4. **Journal.** `I` opened “Miner’s journal” with an “Up next” card (goal name,
   place and keys), Valley memories 0/12, tabs County / Night shift /
   Keepsakes / Today, and buttons for Meeting House, Valley Tour, Things to
   do, Save file, Load file, Wardrobe, Profile A and New game. `A`/`D`
   switched tabs and the journal reopened on the last tab. `W`/`S` focus
   rings cover 8 places and skip “Things to do” (issue 2). Today cards and
   Save file row overlap on this tab (issue 3).
5. **Map and quick travel.** `M` opened “County rail” on Home (01 of 39).
   `S` × 3 picked The Story Hall, Space travelled there (player at 500, −2.8),
   the gold arrow offered “Visit the Story Hall” and the E prompt worked.
   The Market Square map showed two overlaps (issue 6).
6. **Story Hall.** Space at the doors opened the lobby: 30 cards, “Try this
   one next: Creation”. Space played *Creation* (Genesis 1:1) with the
   read-along line; `N` toggled notes; `P` made the print sheet; Space moved
   to *The fall* (Romans 6:23); `M` went to the lobby; Esc closed the Hall.
   Seen 2. In the lobby after two stories the hint said “Try this one next:
   Noah and the ark” but Space read *Creation* again (issue 1). `G` (“Pick
   for me”) then read *Noah and the ark*, seen 3, and the 3-story reward paid
   +60 talents (80 → 140).
7. **Valley Tour offer and a stop.** As soon as the Hall closed the “Try
   Valley Tour?” card appeared: “12 short games, each with a verse. Your
   save is not changed.” with “Try a Valley Tour game” / “Not now”. Space
   took the first choice and opened the Valley Tour grid (12 stops, 0 / 12;
   “Your save is not changed.”). Space entered stop 01 “Salt of the Earth”
   (`mine` in tour mode); Esc left the stop back to the grid; Space listed the
   stops; Esc closed the tour to the valley. The gold goal arrow was hidden
   in the grid and stop. Save before and after differed only in `hour` (the
   clock ticked while the card sat open); money 80, stories 2 and day 1 were
   the same. The card shows only once (`flags.tourOffer`).
8. **The Letter.** The goal moved to “Meet Caleb the blacksmith” and the HUD
   showed the “A story is ready” card. Clicking the card opened the Letter on
   the story page: 3 pages, 4th press ended the scene back on the story page
   (`faith.story.letter` 1), the story card left the HUD and the next hint
   was `loaf`. No grace scene opened on its own after a 5.9-unit walk.
9. **Meeting House.** `M` → The Story Hall, `W W A` → Meeting House, Space
   travelled, Space at the doors → hub (after closing the Letter with Esc).
   Gave 25 talents for forty suppers (140 → 115); the prayer editor opened,
   saved 1 prayer and closed; worship went through 4 steps and finished on
   Day 1; fruit, grown-ups, hymns and verses pages all opened; `P` on
   grown-ups printed the progress sheet (3,576 characters) and `W` printed
   Week 1 (1,205 characters), `D` moved to week 2, `H` opened the guide.
   Martha later said her thank-you line (2 presses, `needThanks_supper`).
   If the Letter was closed with the X instead of Esc, the Hall door opened
   the Grace story page instead of the hub (issue 8).
10. **Album and coloring.** Photo studio opened, one postcard saved (Market
    Square, Day 1), studio closed itself. In the album `P` printed the album
    (732 characters), `W` the week sheet (1,421), `C` opened the coloring
    picker with the clay picture of Creation, and Space printed the coloring
    page with the black-and-white outline picture (`<img>`, 47,267
    characters). A first test script saw the blank “Draw the story here” box
    because it ran without yielding while the pictures were still loading;
    run line by line, the picture came out. Not a game fault.
11. **Family night, gift, kitchen, train, rescue.** Family night: 6 steps
    0 → 5, `P` printed the night sheet, 1 night saved for Day 1. Gift box:
    +22 on Day 1 and +29 on Day 2. Valley Kitchen apple pie: 5 presses, +20
    and a postcard. Jubilee Express: `D` to Cedar Falls, Space hopped off,
    ride 1, +20 and a postcard. Lantern Rescue: adopted Pip (free), 3 of 3
    fetches inside the green ring, bond 2.
12. **Wardrobe, sleep, Day 2.** Wardrobe opened from the journal; hair
    changed with `D`. Cabin → Sleep until 8 AM: Day 2 at 8:02, back in the
    valley; saved record: Day 2, look `girl`, 3 postcards, 1 prayer, 1
    friend, 177 talents, `show.seen` 5; Day 2 gift gained 29; hint still
    `loaf`. Ended the day with 177 talents.
13. **Stage sweep.** All 34 activities entered and given a short key burst:
    0 errors. `smith` closed after 10 frames because the burst finished his
    first task and moved to the next one (normal task chain); `deep` opened
    its normal lift chat. `outside` had no page open after the Meeting House
    and no grace pop-up.
14. **Campaign route.** From a new save with real keys: read *Creation* →
    Esc on the Valley Tour card (“Not now”, recorded once) → accept Caleb’s
    work order → solve Enoch’s lens and dig 6 coal (9 banked) → win the
    popcorn reel with 41 pops → forge the lantern (coal 9 → 4) → the
    premiere, deed and `show.premiereDay` 1. All checks passed (`ok: true`,
    `errors: []`). Final state: Day 1, 135 talents, 4 coal, 1 story. Goal
    after the premiere: “Hear another story”.
15. **Phone (390 × 844 touch).** Title: “Character: Boy ›”, Radio, Load,
    Share / For parents / Send feedback, Valley Tour “12 short games”,
    “Move in ›”, bottom row Shadow Vale / Flight / Stories. The three welcome
    cards show the touch words: “Tap and drag on the left side to walk. Tap A
    to talk or use. Follow the gold ring and arrow.” / “Tap the map button at
    the top. Pick The Story Hall, then tap Travel here. Tap A at its doors.” /
    “Tap ? for all controls. Open Things to do to see every game and place.
    Try Valley Tour too: 12 short games.” The phone HUD now shows the “Visit
    the Story Hall” goal pill under the day chip, plus Radio, map and pocket
    buttons, the joystick and the net button. Today page cards are now tight
    (the old “tall cards” note is fixed), but the list still uses keyboard
    words (issue 4). Map opens on the Jubilee tab with the A–Z button, Home
    panel, “Shadow Vale ›” and “Travel here”. After a first story the same
    “Try Valley Tour?” card appears with two stacked buttons (“Try a Valley
    Tour game” on top, “Not now” below). The tour grid is a 3 × 4 card grid
    with “Tap a stop to play. Exit it to come back here.”

### Fun rating

**Fun: 8/10** (new girl, first session). This is the tester’s summed rating
from the run, not a quote from a real child.

Best moments: the first 30 seconds (three tiny welcome cards, a clear goal
pill, a gold arrow that opens the map, and one Space on the map puts you at
the Story Hall doors); the Story Hall film of *Creation* with notes and the
read-along line; the “Try Valley Tour?” card arriving right after the first
story with the promise that the save is not changed; the Valley Tour grid
(it is the best-looking screen in the game) and the Salt of the Earth stop;
Pip catching the ball; the kitchen, gift and train quick wins.

Least fun: the lobby pointing to “Noah and the ark” while Space reads
*Creation* again; being told by the welcome card to open Things to do with
the keyboard and then not being able to select it in the journal; the
third Today card being cut by the Save file row; the train covering the
player in the first seconds.

### What worked well

- **New opening is much better than 23 December.** The three welcome cards
  are short and on wide and phone they name the exact keys or taps; the first
  HUD has the goal pill, the four-step card and the gold arrow; the arrow
  click opens the map; map travel to The Story Hall lands next to its door
  with the goal lit; the goal chain moves on by itself (Visit the Story
  Hall → Meet Caleb the blacksmith → and in the campaign to Hear another
  story). The 23 December issues “title always says THE VALLEY TOUR”,
  “phone welcome is keyboard-only”, “phone HUD hides the next step”, “Today
  toast over open pages”, “Letter interrupts the first walk” and the tall
  phone Today cards are all fixed in what I saw.
- **Look and Wardrobe.** “Character: … ›” opening the Wardrobe is clear; the
  Girl look is consistent in title, valley, cabin, menu portraits and the
  Welcome card; the look was saved as `girl`.
- **Story Hall.** 30 readable cards, the film, notes on/off, print, next/back,
  read-along, seen count, the +60 three-story reward and Esc to leave all
  work. The lobby hint and “Pick for me” work when used with G.
- **Valley Tour.** Offer card once, save unchanged (only the clock moved),
  goal arrow hidden in the grid and stop, entering a stop and coming back to
  the grid and out to the valley all work on wide; the phone offer card has
  two clean stacked buttons and the tour grid is readable at 390 px.
- **Letter and Meeting House.** The HUD story card opens the Letter (not the
  Letter by itself), 3 pages, ends cleanly; giving, prayer editor, worship,
  pages, grown-ups prints, week sheet, guide and Martha’s thanks all work.
- **Day loop and activities.** Photo, album prints, coloring print with a
  real outline picture, family night, gift (+22, +29), kitchen, train,
  rescue, sleep to Day 2 keeping every counter, and all 34 activities
  entered with no console errors.
- **No console errors or exceptions** in the persona run, campaign run,
  Spanish check, coloring probe, wide tour (23 shots) and phone tour (11
  shots).

### Issues found (ranked)

1. **The Story Hall lobby Space reads the wrong story after two stories.**
   Lobby hint: “Try this one next: Noah and the ark”, the highlight and the
   “Space Read story 01” button still point at *Creation*. Pressing Space
   plays *Creation* again, `seen` stays 2 and no reward is paid. `G` (“Pick
   for me”) reads the named next story and pays the +60 at 3 stories. Cause:
   `lobby()` in `cinema.js` leaves the old `active` card selected; the
   default action reads `active` instead of `nextUnseen()`. A child following
   the hint repeats a story. Fix: when the lobby opens (and after a story),
   set the selection to `nextUnseen()` (or make Space read that when the
   highlighted card is already seen).
2. **“Things to do” cannot be reached by keyboard, and the welcome card
   sends you there.** Welcome card 3 says “Press I, then Things to do, to see
   every game and place.” In the journal, `W`/`S` cycles 8 focus spots (Up
   next, Meeting House, Valley Tour, Save file, Load file, Wardrobe, Profile,
   New game) and “Things to do” has no focus ring and no key shortcut
   (`menus.js` line 168). Only a mouse click opens it. It also sits across
   the bottom border of the left panel. Fix: add it as focus slot 8 (or a
   `T` key) and draw its ring; nudge it up inside the panel.
3. **Journal Today tab: the third card runs under the Save file row.** At
   1280 × 720 card 3 “Hear a Bible story” is overlapped by the “Save file” /
   “Load file” buttons, so its bottom border is cut. Cards 1 and 2 are fine.
   Fix: make the Today card a little shorter or start it higher, or move the
   action row down.
4. **Phone Today list uses keyboard words.** On the 390 × 844 phone the
   three Today cards read “The Story Hall · Press C outdoors, or press M,
   pick The Story Hall, and press E.”, “Press I, open Meeting House, and pick
   Prayer.” and “Press C outdoors, or walk to the Story Hall.” The welcome
   cards on the same phone correctly say Tap. Fix: touch wording in
   `todayList()` (and Spanish entries), as was done for the welcome cards.
5. **Phone title overlaps.** The “Español” pill sits on top of the right end
   of the yellow “Move in ›” button, and the “Co-op Valley” pill sits on the
   rabbit’s arm/body. The bottom row and the rest are clear. Fix: move
   Español next to the “?” button or under Move in, and lift Co-op Valley to
   a clear corner.
6. **Map: the quest tracker covers The Story Hall label, and the Shadow Vale
   pill covers the Valley Tour button.** After travel to The Story Hall, the
   Market Square map shows the dark “Meet Caleb at the forge” tracker card
   (Lost lens / Golden reel / 0 / 5 coal) on top of the “The Story Hall”
   icon label, so only part of the name shows; the tracker also appears
   before Caleb has given the work order. On the Jubilee map the dark “Shadow
   Vale ›” pill overlaps the right end of the “Valley Tour” button. Fix: dock
   the tracker in a free corner (or below the map), and keep the Shadow Vale
   pill clear of the buttons (as was done on the phone title).
7. **The train passes over the player at the start.** Right after the welcome
   card closes (about 8:02–8:03 AM) the Jubilee Express rolls across the
   track in front of the start path: on wide both coach roofs hide the child
   from the shoulders down, on phone the engine covers most of her. It is
   only a few seconds, but it is the first view of the valley. Fix: hold the
   train until the player has taken a few steps, or start the kid farther
   from the track.
8. **Meeting House door opens the last faith page if the Letter was closed
   with the X.** Reading the Letter from the HUD card puts the faith modal on
   page `story` (scene letter); closing it with X and then pressing E at the
   Meeting House door opens the Grace story page instead of the hub. Esc
   from the story page goes to the hub and fixes the memory for next time.
   Fix: the door always opens the hub, or closing the Letter resets
   `lastFaithPage` to `hub`.
9. **“Now playing as a girl.” toast lingers over the first welcome card.**
   After changing look in the title wardrobe the toast is still up when card
   1 appears and sits across the card’s lower text area. Minor: dismiss
   toasts when the welcome card opens.

### Balance notes

- **This run:** 80 talents at start. Day 1: 3-story reward +60 (80 → 140),
  giving 25 (→ 115), gift +22 (→ 137), kitchen +20 (→ 157), train +20
  (→ 177). Day 2 gift +29. No zero-payout surprise on this route; all the
  amounts matched the source and the 23 December table still holds.
- **What a new player can earn in the first 20 minutes without trying hard:**
  gift 20+, first kitchen dish 20, first train ride 20, two or three stories
  (60 at three), and the free tour stops pay nothing but give a verse. Enough
  for the cheap hats (15–25) or a first tool save (75).
- **Costs seen in the opening:** none pushed the player below 80 before the
  first purchase; giving 25 is the only spend the route offered and it is
  voluntary.
- **Timing:** three welcome cards + map travel + one 15-second story is
  about 1 minute of reading; the goal moves to Caleb on its own. The Letter
  hint waits without opening by itself, which fixed the old interruption.
- **The Valley Tour does not touch progress:** the save comparison showed
  only `hour` changed (the clock runs while a card is open). Money, stories,
  day and flags were identical.

### What the new girl player asked for (ranked)

1. Make the Story Hall lobby read the story it points to next when Space is
   pressed.
2. Let the keyboard open “Things to do” in the journal (the welcome card
   tells you to).
3. Tidy the journal: keep the third Today card clear of the Save file row,
   and keep the Things to do button inside the left panel.
4. Give the phone Today list the same touch words as the welcome cards.
5. Stop “Español” and “Co-op Valley” covering the Move in button and the
   rabbit on the phone title.
6. Keep the map clean: no tracker over The Story Hall label, no Shadow Vale
   pill over the Valley Tour button.
7. Let the kid see the valley before the train crosses the path.
8. Open the Meeting House on its hub every time.

### Checks run for this playtest

- New-player persona run wide (temp script, deleted): opening, welcome cards,
  HUD, arrow click, journal, map travel, Story Hall film/notes/print, tour
  offer, tour stop and back, save compare, Letter, Meeting House, photo,
  album and coloring, family night, gift, kitchen, train, rescue, wardrobe,
  sleep to Day 2, all 34 stages — 0 errors, 6 prints.
- Follow-up persona run wide (temp script, deleted): Story Hall lobby after
  two stories (found issue 1), `G` pick and +60, Letter 3 pages → story page,
  Meeting House hub, giving, prayer, worship, grown-ups prints (3,576 and
  1,205 characters), Martha thanks, album prints, coloring picker.
- Coloring print probe, line by line (temp script, deleted): picker preview
  showed the clay picture; Space printed the outline sheet (`<img>`, 47,267
  characters). An earlier synchronous run hit the blank fallback because the
  pictures were still loading — not a game fault.
- `tools/qa/run.sh eval campaign.js` (patched for the Valley Tour card):
  `ok: true`, `errors: []`, Day 1, 135 talents, 4 coal, 1 story, deed and
  premiere saved, tour offer recorded once.
- `tools/qa/run.sh eval esqa.js`: no errors; `totalMissing` 28, all proper
  nouns, tune names, credits or page fragments (“New Britain”, “Nicaea”,
  “Nettleton”, “Ville du Havre”, “Old 100th”, “Antioch”, “Reina-Valera
  1909”, “Este dispositivo: computadora”, “Servir: …”); none of the new
  opening strings.
- Wide picture tour (temp script, deleted): 23 shots — 0 console errors.
  Shot: title, wardrobe (boy/girl), welcome 1 and 3, HUD start, journal,
  journal Today, Today page, map, map pick, Story Hall door/lobby/movie/
  notes, tour offer, tour grid, tour stop, tour story card, HUD after, Letter.
- Phone picture tour (temp script, deleted, 390 × 844): 11 shots — title,
  welcome 1–3, HUD start, Today, map, tour offer, tour grid — 0 errors.
- Note for the QA tooling: `tools/qa/playboy.js` and `playgirl.js` are stale.
  They click the title look button at (570, 666) and expect it to cycle the
  look, but that button now opens the Wardrobe. They were not used for this
  playtest and need updating before they are trusted again.

### Limits

- Mia is a scripted persona, not a real child; “Fun: 8/10” is the tester’s
  judgement.
- One player, English, Girl look, first day plus the start of Day 2 and the
  campaign route. No Spanish play-through (text coverage only), no second
  human in co-op, no gamepad, no Lord’s Day by hand.
- No sound, music or read-aloud by ear; no printer, no real phone. Prints
  were checked as sheet HTML, not on paper.
- The phone checks are a 390 × 844 headless viewport with synthetic input;
  real finger drags, taps on the canvas buttons and touch scrolling in the
  phone Story Hall lobby and album were not tried this pass.
- The save from this run was a fresh QA profile; nothing was committed,
  rebuilt or deployed for this playtest.
