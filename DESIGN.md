# Jubilee Valley — design charter

This file is the rule book for the whole game. Every later choice follows it.
If a scene, a word or a mechanic breaks these rules, we change it.

Status (22 December 2026): the single-player web game is built. The 1–4 player
Co-op Valley mode (section 10) runs online on Cloudflare Workers with Durable
Objects, and the game page is on Cloudflare Pages
(https://jubilee-valley.pages.dev). All 41 clay-toy pictures are installed. The King
James Version option is in the Meeting House header, with Spanish (RV1909) as
a full language. Passes 4–6 (sections 13–15) add the Jubilee Express ride,
Valley Kitchen, daily gift, goal beacon, seasonal ambience, fetch, more freight
yards, mine extras and co-op together time. A kid-playtest fix pass (section 16),
the family pack, co-op promises and Spanish pass (section 17), a small
friction fix pass from the 21 December playtests (section 18) and a follow-up
pass (section 19) follow.

## 1. Who plays it

- Core age: 7 to 12. A 9-year-old can read it.
- A parent can play it with a child.
- No reading is needed to walk around. Each challenge has a picture and a sound.
- One price. No ads, no in-app buys, no loot boxes, no data collection, no
  free chat. Online Co-op Valley allows only preset kind phrases and cheers
  (section 10).

## 2. Statement of faith

- The Nicene Creed.
- Salvation by grace alone, through faith in Christ alone.
- The Bible is God's word, without error in what it teaches.
- The bodily return of Christ.
- Protestant. Not Catholic. Not progressive.

We keep this line narrow and the creed central. We teach no denominational
distinctive and no political position.

## 3. What we never show or teach

- No magic, spells, charms or occult power. Wonders come from God. Machines are
  plainly machines.
- No fortune telling, horoscopes, mediums or talking spirits. Stars are for
  wonder and for naming (Psalm 19), never for guidance.
- No gambling, card packs, chance buys or timed pressure to buy.
- No alcohol, tobacco or drugs. No taverns.
- No romance plot, no flirting. Friendship and family only.
- No gore, no blood, no killing. No human enemy to fight.
- No face of Jesus and no face of the Father. Use light, a hand, a silhouette, a
  doorway or a voice. This respects readers who take the second commandment
  seriously.
- No Catholic elements: no priest as go-between, no devotion to Mary or the
  saints, no rosary, no relic with power, no purgatory, no icon.
- No progressive elements: no affirming content, no "be true to yourself" moral,
  no "all paths lead to God", no gender ideology.
- No prosperity gospel. Giving is never shown to pay back in cash.
- No evolution and no long ages. Rocks and amber hold keepsakes and old tools,
  not fossils of millions of years.

## 4. What we do show

Grace. Gratitude. Rest. Honest work. Generosity. Hospitality. Courage. Truth.
Forgiveness. Care for the poor, the widow, the orphan and the stranger.

The story spine, already in the code: a debt you did not make, paid in full by
another, long before you arrived. We tell it gently. No sermon at the end. One
short scene, one verse.

The cabin is a gift. The player never buys it, and no stamp count unlocks it.
The deed arrives in the paid-in-full scene at the Story Hall.

## 5. The 12 stops of the Valley Tour

Each stop keeps its mini-game. Only the skin and the words change.

| Stop | Activity | Story | Verse |
| --- | --- | --- | --- |
| 1 | Salt Mine | Salt of the earth | Matthew 5:13 |
| 2 | Stillwater Lake | The great catch | Luke 5:6 |
| 3 | Harvest Hill | Run the good race | 1 Corinthians 9:24 |
| 4 | Lantern Ball | A light on a stand | Matthew 5:15 |
| 5 | Cloudline | Wings like eagles | Isaiah 40:31 |
| 6 | Hymn Drop | Sing a new song | Ephesians 5:19 |
| 7 | Stargazer Ridge | The heavens declare | Psalm 19:1 |
| 8 | Beacon Tower | Tell the good news | Romans 10:14 |
| 9 | Shadow Vale | The light shines in the dark | John 1:5 |
| 10 | A Lamp to My Feet | A lamp to my feet | Psalm 119:105 |
| 11 | Bellwater | The lost are found | Luke 19:10 |
| 12 | Porch Sing | Sing together | Colossians 3:16 |

## 6. Words we use

| Old word | New word |
| --- | --- |
| Smoove Hollow | Jubilee Valley |
| Grand Tour | Valley Tour |
| scrip | talents |
| Lower Smoove | Milltown |
| Copper Falls | Cedar Falls |
| Signal Ridge | Beacon Ridge |
| Sunset Square | Market Square |
| Cinder Vale | Shadow Vale |
| Rock Hall | Heritage Hall |
| Union Hall | Meeting House |
| Company Store | The Mercantile |
| The Picture Show | The Story Hall |
| Hollow Radio | Valley Radio |
| Needle Drop | Hymn Drop |

## 7. The rules for a new mechanic

A mechanic must do one of these:

1. Teach a true thing about God, people or work.
2. Give the player a kind choice with a real effect on a neighbour.
3. Make rest, giving, gratitude or courage feel good.

If it only fills time, we do not add it.

## 8. Faith features in the Meeting House

The Meeting House is the centre of the church life in the valley. It holds:

- A short Lord’s Day service with eight lessons that follow the Nicene faith.
  It can be attended once per game day. No rule of one denomination is taught.
- A prayer journal. Private prayers stay in the local save only.
- Giving to five valley needs. Each gift costs talents and never pays back in
  cash. The helper may say thank you. That is all.
- Verse memory for the twelve tour stops and twenty-five Story Hall cards, with
  first-letter practice and a read-aloud voice.
- Eight hymns with words, a short history and a sing-along tune.
- Five church-year feasts that may be kept on any day, more than once.
- The Nicene Creed with plain notes. “Catholic” is explained as the whole Church.
- Six short grace-story scenes. Each can be skipped. Old saves start quiet.

### Bible text

The game uses two public-domain translations:

- **Berean Standard Bible (BSB)** is the default for every verse.
- **King James Version (KJV)** is the player option. The Meeting House header
  has a **Bible: BSB / KJV** button that switches all verse displays, verse
  memory and read-aloud text.

Never ship NIV or ESV text. The two verse files are `src/bsb.mjs` and
`src/kjv.mjs`, with the same 46 references. Both are checked against the master
BSB and KJV verse files. Every quotation
keeps its reference, and the Meeting House and Story Hall name the active
translation beside the text.

The Lord’s Day is every seventh day: shops and work sites rest, the bell rings
once, and nothing is lost.

## 9. Pictures and the art style

The Story Hall cards, the five church-year scenes and the six grace-story
banners use soft clay-toy 3D diorama pictures. The style matches the toy-like
3D world: matte clay, rounded chunky shapes, soft shadows, no outlines. The
player approved this style.

- Picture files live in `hollow10/assets/art/` and are packed into the build
  as `window.JV_ART`.
- Every picture has a code-drawn fallback (`src/storyArt.js`, `src/faithArt.js`)
  for the time before it loads and for any missing file.
- A picture never shows the face of Jesus or the Father (use a back view, a
  silhouette, light or a doorway), never shows words or letters, and follows
  section 3 (no magic, no gore, no prosperity gospel).

## 10. Playing together: the 1–4 player co-op plan (Co-op Valley)

Status: the local proof is built (16 December 2026): `coop-server/server.mjs`
(Node.js + `ws`) and `hollow10/src/coop.js`, with shared walking, preset kind
phrases and cheers, a shared feast, group photos (friends show in Photo mode
and their poses sync) and co-op games in two modes: Team score (one shared
score for Lantern Ball, Mower race or Fishing) and Head-to-head (each player
plays their own run, sees every score live, and gets a winner or tie line when
all players finish). Together time (section 15) lets the host start one Valley
Kitchen activity for all. The co-op promises (section 17) add Fish together
(one shared boat, `boat.js`), Build together (one town project), Watch
together (the host leads a Story night or Hymn sing and guests follow) and
host cabin decor when a friend visits. It has no typing chat, no accounts, no
ads and no tracking, and it uses free tools only. Online rooms now run on
Cloudflare Workers with Durable Objects (`cloudflare/coop-worker/`, one object
per 4-letter room code, WebSocket hibernation, free plan), and the game page
is on Cloudflare Pages (`cloudflare/pages/`, `cloudflare/deploy-pages.sh`).
The local Node server stays for testing on this Mac. Run steps are in
`README.md` and `cloudflare/README.md`. The owner chose this plan on 15 December 2026
and picked Co-op Valley as the co-op mode. The offline single-player game stays
as it is.

- **Who plays:** 1 to 4 players. The offline game is 1 player. Online Co-op
  Valley is 4 players per room (2 to 4 is the sweet spot): one host and up to
  3 friends. Up to 8 players is a possible later party room for a hymn sing
  or story night, not the first target. Do not aim for dozens at once.
- **How a room works:** the host opens a room and gets a 4-letter code or a
  link. Friends join with the code. Each player walks in the host's valley as
  their own character and sees the others move.
- **What players do together:** walk, fish, mine, race, sing, keep a feast
  and help town projects.
- **Saves:** each player keeps their own money, keepsakes and verse list in
  their own save. No accounts at first.
- **Talking:** no typing chat and no voice. Only preset kind phrases
  ("Thank you!", "Let's go!", "Peace be with you!") and cheers.
- **Safety:** simple room codes, the host can close the room at once, no ads
  and no tracking. Check child privacy rules (COPPA / GDPR-K) and write a
  short privacy note before release.
- **Offline stays offline:** online play is an optional button. The “no
  network call” rule gets one added line for this optional mode only.
- **Tools:** free and open-source only. The browser WebSocket link is built
  in. Room server: Node.js with the `ws` library or Colyseus (MIT). Art tools
  if needed: Blender, Krita, Inkscape.
- **Local proof (built):** a small local test on this Mac: two browser
  windows, one room, shared walking plus shared activities. No account, no
  cost. Run steps are in `README.md`. Next: the owner plays it in two windows,
  then we pick a host.
- **Where it runs (chosen 22 December 2026):** room server on Cloudflare
  Workers with Durable Objects (free plan: 100,000 requests a day, 13,000 GB-s
  duration a day, WebSocket hibernation; incoming WebSocket messages count as
  1/20 of a request, so four players at 10 moves a second fit in about 14 hours
  of play a day; paid from $5 a month). Game page on Cloudflare Pages (free,
  no card, 25 MiB max file). The local Node server stays for tests on this Mac.
  Fallbacks: Railway Free runs the Node server unchanged; Render free sleeps
  after 15 idle minutes; itch.io is a good storefront (single HTML file) but
  cannot host the room server or the offline app.
- **Other co-op ideas:** Watch together is now built (section 17). Postcards
  and prayers sent to a friend's code (not live) are not built. The owner
  picked Co-op Valley as the first co-op mode.

## 11. Owner decisions (from the first build chat, 14–16 December 2026)

These are the choices the owner made, or the changes the owner approved, in
the first build chat. Later work follows them.

- **Name:** Jubilee Valley.
- **Faith line:** Nicene Creed; Protestant; salvation by grace alone, through
  faith in Christ alone; the Bible is God's word; the bodily return of Christ.
  Christian in design top to bottom. Not Catholic. Not progressive.
- **Bible text:** Berean Standard Bible (BSB) is the default. The King James
  Version (KJV) is the player option in the Meeting House header. Never ship
  NIV or ESV.
- **Release order:** web first (one offline HTML file), then mobile. Roblox is
  a separate, later experiment only.
- **Credit:** keep the code under MIT. Keep the Smoove Hollow (MIT) credit in
  every published copy and in `CREDITS.md`. Art, music, story, names and icons
  are all rights reserved (`LICENSE-ASSETS.md`).
- **Make the game ours:** rename the old cast, places, signs and arcade words;
  remove the crude arcade cabinet, the old film and the risky songs. Replace
  them with public-domain hymns with words, writers and years; no fake views
  or ranks. No “jackpot”, “multiball” or “rat bonus” language.
- **Grace, not payback:** the cabin deed is a gift at the paid-in-full scene,
  never bought and never tied to a stamp count. Town projects and giving
  never pay back in cash. Adding “Serve” to each need is good.
- **Story:** include The fall and The cross in the Story Hall, so the story
  runs from Creation to the empty tomb and the paid-in-full scene.
- **Player look:** the main character has normal, modest proportions. Four
  shared-style clay looks exist: Boy, Girl (children) and Man, Woman (adults).
  The player picks a look on the title screen and can change look, hair,
  outfit, color and hat in the Wardrobe (journal on desktop, pocket on phone);
  hats stay. The title figure follows the player look.
- **Shadow Vale:** light against dark, by the power of Jesus and the Holy
  Spirit, not by the player's own power. The boss is the Accuser. The surge
  shows “In Jesus' name”. The win card shows James 4:7.
- **Lantern Ball:** the mascot is a lantern, not a rat. The bumpers spell
  L-I-T.
- **Title art:** a white dove over the lantern. The title character is the
  player look (Boy, Girl, Man or Woman), not the old miner.
- **Art:** clay-toy 3D diorama pictures made by the assistant's image tool
  are approved (“close enough, it looks good”). The owner does not need to
  render them. All pictures keep one style: soft matte clay, rounded chunky
  shapes, warm light, soft shadows. Same rules as section 9.
- **Words:** keepsakes and finds, not fossils, relics or millions of years.
  Salt, not coal, in the mine. Calm town words, not factory words.
- **Meeting House:** a real church in play: Lord's Day service with eight
  lessons (once per game day), prayer journal with answered marks, giving and
  serving to five valley needs, 35 memory verses, 8 hymns with stories and
  sing-along, five church-year feasts (any day, more than once), the Nicene
  Creed, and six short grace-story scenes that can be skipped. Old saves
  start quiet. The Lord's Day is every seventh day: rest, the bell rings
  once, nothing is lost.
- **Read aloud:** available across the game, with a caption strip.
- **Saves:** two slots A/B and New game; old saves still work.
- **Co-op:** Co-op Valley online is the chosen multiplayer mode (section 10).
  Use free and open-source tools only. No free chat, no child accounts, no
  data collection. Publish on a free host such as itch.io or GitHub Pages.

The owner's aim: a very fun, safe game that is Christian in every part, for
families and for Christians of all ages.

## 12. Content checklist before a release

Checked on 22 December 2026 is marked `[x]`; see `PLAYTEST.md`, “Release
checklist pass (22 December 2026)”.

- [x] No word from section 3 appears in the build. (Renamed Fossil Vault,
      Lucky duck, Beginner’s luck, Trilobite, Fern Imprint and Spiral
      Ammonite. Only internal code names such as `relics` remain; they are not
      shown to players.)
- [ ] BSB is the default, KJV is available from the Meeting House header, both
      match the master files in `bible/`, and every reference is shown.
      (BSB default and the KJV option are confirmed. `bsb.mjs` and `kjv.mjs`
      hold the same 56 references, none empty. The match against the master
      files in `bible/` is not checked from this folder.)
- [ ] Every verse is checked against a printed BSB and KJV before a paid release.
- [ ] Every picture follows section 9: no face of Jesus or the Father, no words
      or letters, no gore or magic.
- [x] When co-op is built: no typing chat, no child accounts, no data
      collection, and every task can be done alone offline. (Checked in code:
      preset phrases only, no accounts, each save stays on its own device,
      room server keeps rooms in memory. Real two-device play is still open.)
- [ ] Every story card was read by a second person.
- [ ] A parent can reach the title, play, save and leave without help.
- [x] The build runs offline with no network call. (The `pwa` QA passed:
      offline reload works. The only network code is the optional co-op
      WebSocket.)
- [x] The Smoove Hollow (MIT) code credit is on the title screen, the Credits
      card and in `CREDITS.md`. Art, music, story, names and icons are all
      rights reserved (`LICENSE-ASSETS.md`).
- [x] A short privacy note and content list for parents is written
      (`PRIVACY.md`). A professional COPPA / GDPR-K check is still needed
      before a paid release.

## 13. Fourth pass rules (18 December 2026)

- **Four distinct looks.** Boy, Girl, Man and Woman stay in one clay style with
  modest, normal proportions. Each look gets small shape and face cues so it
  reads at a glance (adult height and build, facial hair and jaw on Man, softer
  face and waist on Woman, child size and rosy cheeks on Girl, freckles and
  cowlick on Boy). The wardrobe paper doll must match the 3D look.
- **Gamepad and keyboard/mouse both work.** The game must be fully playable
  with a controller or with keyboard and mouse, at the same time. The Controls
  card lists both groups. Prompts show controller names while a pad is in use
  and key names otherwise.
- **Space is jump and use.** In the open, Space jumps (a small visual hop, no
  skip over collision). Near a person or thing, Space uses it. E always talks
  or uses. A mouse click and gamepad A follow the same rule.
- **No impassible paths.** Every site, pickup, plot and orchard spot must be
  reachable on foot. Lamps and decor on walk lanes go beside the building, not
  in front of it. After a terrain or collider change, run the flood-fill check
  and a straight walk test.
- **Diner ease curve.** The first orders are forgiving (16.5 s patience, 4
  allowed mistakes). Later orders get tighter (down to 9.4 s and 2 mistakes).
  A wrong tray keeps the order alive, names the next food and says the seconds
  lost.
- **Story Hall notes.** Every story has a short context line, three talk
  questions, a passage reference and a short prayer. Opening Notes pauses the
  timer. A story auto-advances 15 s after it opens. The lobby shows stories
  seen and the next reward, and the main button says “Read story NN”.
  New stories must keep the same fields, follow section 9 for pictures, and
  match the BSB and KJV master files.

## 14. Fifth pass rules (18 December 2026)

- **Accessibility is a setting, not a mode.** Settings holds Text size
  (Normal / Large, 1.15×), Easy-read font (Atkinson Hyperlegible, OFL, replaces
  all three game fonts), Less motion (calmer stage sweeps, a small jump and no
  camera shake in the Salt Mine), Read aloud (with on-screen captions in the
  Story Hall on wide and phone screens), Install app, Save code, Load from code
  and Family profiles. Settings are saved in `jubilee.valley.settings` and
  shared by all profiles on the device.
- **Every screen draws with large text.** Measure with `textScale()` (never a
  fixed pixel width) when fitting text. Long lists (verses, notes, shelves,
  controls, diner, settings) must fit at Large without overlap.
- **Easy-read font covers every font.** The easy font must override Fat, Body
  and Title before first draw, and turn off cleanly after reload.
- **Four family profiles.** Profiles A–D each keep their own save
  (`jubilee.valley.save`, then `.b`, `.c`, `.d`). Switching saves the current
  profile and reloads. Old single-save files load as Profile A. No passwords,
  accounts or cloud sync.
- **Spaced verse review.** Reading a story adds its verse for tomorrow. Due
  verses appear in the Story Hall lobby (Remember). Remembered verses move to
  a 3-day then 7-day step; missed verses return tomorrow. Review never costs
  talents and never blocks play. The phone lobby has Print and Remember buttons,
  and the phone review screen uses Show / Again / I remembered.
- **Printable story sheets.** Every story prints a single page with the verse,
  three talk questions and the prayer, using the current Bible version and day.
  Print CSS hides the game. Works from the lobby, shelf, story top bar and
  phone lobby/movie (P key or Print button).
- **Diner practice and shape cues.** Practice has no pay, no records, 24 s per
  order and unlimited mistakes. Every tray, receipt row, touch ticket and touch
  tray shows a shape as well as a color and name (circle, square, triangle,
  diamond) so color is never the only cue.
- **Journal keys.** W/S moves focus through the eight journal rows and Space or
  A chooses. The gold ring is visible on every row, including Profile and
  New game.
- **Offline app.** The build produces a manifest, icons and a network-first
  service worker with cache fallback. Cache files are relative to the HTML
  file so any folder or static host works. The game must still open by double
  clicking the single HTML file without a server.

## 15. Sixth pass rules (19 December 2026)

- **Celebration layer.** `ctx.celebrate(text)` plays the jingle, shows the toast
  and throws paper confetti on the wide screen. Use it for real wins: story
  rewards, deep mine bonuses, three-catch fetch, a finished kitchen activity,
  the first train gift and the daily gift. Do not use it for small taps.
- **Up next beacon.** The current goal from `goal(s)` shows as a pulsing gold
  ring and soft beam at its site in the world. It hides on the title screen,
  in Photo mode and in any menu or stage. The world marker never replaces the
  journal and phone “Up next” card; all three read the same `goal(s)`.
- **Daily gift.** One wrapped box waits near the cabin path at (3.6, 1.2).
  Space or E opens it once per game day. It pays 15 + (day × 7 mod 16)
  talents (15 to 30) and says a neighbor left it. It saves as `giftDay`; old
  saves load with `giftDay: 0`. It is a gift, never a payout for giving and
  never a random draw.
- **Seasonal ambience.** Light particles drift over the world canvas by real
  calendar month: snow in December–February, petals in March–May, fireflies
  in June–August and leaves in September–November. They are decoration only.
  Less motion turns them off.
- **Story Hall rewards every three.** Rewards come at 3, 6, 9, 12, 15, 18, 21,
  23 and 25 stories (+60, +120, +180, +240, +300, +360, +420, +500, +600;
  2,780 total). The lobby shows the next reward and, once any story is seen, how
  many of the seven hidden critters are found. Old saves keep their earned flags.
- **Two new action stories (25 total).** “Samuel’s stone of help” (1 Samuel
  7:12, passage 1 Samuel 7:2–12) and “Zacchaeus in the tree” (Luke 19:10,
  passage Luke 19:1–10) join the Story Hall. Both use verses already in the
  BSB and KJV files. Their clay-toy pictures are `story-samuel.jpg` and
  `story-zacchaeus.jpg`, each with one hidden critter (a green frog by the
  stone, an orange cat on the branch). Both follow section 9: no face of
  Jesus (back view only in the Zacchaeus picture), no words or letters.
- **Jubilee Express.** A platform post at the rail depot (`station.x + 4.4`)
  offers a short one-button ride. A/D or the arrows choose one of four stops:
  Jubilee Valley, Cedar Falls, Milltown or Beacon Ridge. Space hops off and
  warps to that stop. The first ride gives +20 talents and a “Jubilee Express”
  postcard. The player look, hat and active pet ride in the carriage window.
  Ride count is kept in `flags.expressRides`.
- **Valley Kitchen (one-button activities).** A picnic table near the cabin
  path at (−3.6, 1.6) opens Valley Kitchen: Apple pie, Tea party or Lantern
  walk. Each has five steps, one press each. Alone, the player picks a recipe
  first; the first finished activity each game day pays 20 talents (saved in
  `flags.kitchenDay`). A finished activity adds a “Valley Kitchen · <name>”
  postcard once per day and counts in `flags.kitchen`. In Co-op Valley the host
  picks a kind in the panel; every player enters the same activity and each
  press moves the step for all (no picker, shared postcard). The room server
  keeps the last together state and sends it to late joiners.
- **Fetch.** In Lantern Rescue, Play fetch starts a three-throw timing game:
  Space throws when the marker is in the green zone. Three catches celebrate.
  A daily heart is still paid once per game day, and a missed throw never
  costs a heart or talents.
- **Pet cards.** The journal Keepsakes tab lists owned pets with hearts, trick
  and bow, beside the prayer, feast and postcard rows. It keeps the 8-row fit.
- **Valley Freight** has 15 yards. The three new yards are The orchard local,
  Milltown mail and The last caboose; the end card says “All 15 yards!”.
- **Salt Mine extras.** The pick model shows its upgrade tier (shaft bands,
  brass head from tier 2, glowing tip when forged or tier 3). A small mole
  helper trots beside the miner from Gallery 2. One crystal seam in seven
  (fixed by tile and gallery, so it cannot be farmed) hides a geode worth +1
  moonstone.
- **Co-op presence and together time.** Each player sends `here` (their active
  stage) with movement. Friends who are in their own cabin at the same time
  appear as guests in the room. Each player still sees their own decor; host
  cabin decor sharing is not built yet (it is built later, in section 17).
  Together time is the shared one-button
  activity above, not a live shared mini-game. Walking, preset phrases, feasts,
  photos, team score and head-to-head live scores stay as before.
- **Not built in this pass.** A cabin visit that shows the host's own decor
  to friends (only the friends' characters are shared), a live shared
  side-by-side mini-game inside one stage, and branching tracks in Valley
  Freight (new yards use the same lever model). Add them only with the same
  rules and QA. (Cabin decor sharing was added later, in section 17; the other
  two are still open.)

## 16. Kid-playtest fixes (20 December 2026)

A scripted kid-persona playtest of the sixth-pass build (`PLAYTEST.md`) found
issues. This pass fixes them with no new services, accounts or typing chat.

- **Up next flow.** Before the deed, `goal(s)` says “Visit the Story Hall”
  until a story is read or the story lantern is started; after that it uses
  `showGoal(s)` (for example “Meet Caleb the blacksmith”). The journal footer
  and the phone share one helper, `deedLine(s)`, so “A gift waits at the Story
  Hall” no longer sounds like the gift box.
- **Valley Kitchen solo picker and reward.** Alone, Valley Kitchen shows three
  recipe cards (Apple pie, Tea party, Lantern walk). A/D changes the card;
  Space or a click starts it. The first finished activity each game day pays
  20 talents and saves `flags.kitchenDay`; once per day only, so it cannot be
  farmed. Co-op together time skips the picker. A guest who finishes a shared
  activity quietly gets the daily reward when the slot is free.
- **Story Hall lobby cards.** The card number now shares the bottom line with
  the verse reference (for example “02 · Romans 6:23”). The title uses the
  full card width and never sits under the number.
- **Space rule.** Space jumps when the player is moving. When the player
  stands still near a prompt, Space uses it; E always uses the nearby thing.
  The HUD prompt still shows E.
- **Co-op panel.** On 1280×720 the panel sits lower and nearly full height,
  and Leave room / Close room is pinned (sticky) at the bottom, always in
  view. The head-to-head result line stays inside the game box for host and
  friends. “Together time” logs once when it opens and once when it finishes.
- **Preset names.** A player can pick a preset name (Pip, Lark, Fern, Ollie,
  Sage, Bea, Kit, Wren) or leave “Pick for me”; the room server then gives the
  first free preset name. The panel shows role and name apart (“You are the
  host · Pip”, “You joined as a friend · Fern”). Presets only: still no typing
  chat, and the server accepts only names on that list.
- **Cabin guests.** Friends in the cabin use the look shared in `peer.style`
  (look, hair, outfit, color, hat) and show their name label above the head.
- **Small visual fixes.** Confetti draws under toasts. The celebrate toast in
  Lantern Rescue sits left of the pet card so it never covers the pet name.
  Valley Kitchen shows the dish name as the title and “Valley Kitchen” as the
  subtitle. The wardrobe says “New hats and outfits are for sale at Market
  Row”, and changing the hat with only one owned shows that hint as a toast.
- **Not changed:** the offline game, saves, the charter and the co-op safety
  rules. `flags.kitchenDay` lives in the free-form flags object, so old saves
  load without a schema change.

## 17. Family pack, co-op promises and Spanish (21 December 2026)

This pass adds items 4–10 from the ranked improvement list. All new state lives
in existing save fields or the free-form `flags` object, so old saves load
without a schema change. The charter and the co-op safety rules are unchanged:
no accounts, ads, tracking or typing chat, and no new words or pictures that
break section 3.

- **Today and the first day.** The journal has a fourth tab, **Today** (A / D
  moves between the four tabs), and the phone **More** tab has **Today**. The
  page shows three simple items: Up next (goal with plain directions), Faith
  step and Joy step, all derived from the save. On Day 1 the HUD shows a small
  card with four steps (walk, jump, say hello to a neighbour, hear a story at
  the Story Hall). `world.js` sets `flags.jumped` in `jump()`; the other steps
  reuse `flags.moved`, `friends` and `show.seen`. The card disappears when all
  four are done. `today.js` holds the list and both layouts.
- **Co-op promises.** The Co-op Valley panel now has three new live sections,
  all led by the host and synced by `coop-server/server.mjs`:
  - **Fish together** opens `boat.js`, a Stillwater boat stage where each Space
    press or click casts and reels one catch into one shared boat. When the
    boat is full both saves get the daily reward and postcard once.
  - **Build together** lets every player give coal and talents to one town
    project. The server caps each gift to the remaining cost.
  - **Watch together** opens the same Story Hall story (host turns pages,
    guests follow through `watchTo`) or the same Meeting House hymn page.
    Leaving the story or closing the hymn page on the host ends it for all.
  - Cabin visiting now shares the host’s real decor: the host sends
    `home` when the room opens and when decor changes; a guest in their own
    cabin sees the host’s decor read-only with the heading “Friend’s decor”.
    The panel can scroll with the new sections; Leave / Close room stays
    pinned at the bottom.
- **Keepsake album and print pack.** Every photo becomes a postcard in the
  **Family album** (`keepsake.js`): wide layout with a postcard, list and print
  buttons, and a phone layout. Prints: the whole album (P), a k-means line-art
  coloring page for any Story Hall story (C, then choose), and a “week in the
  valley” sheet (W). The prayers answered, feast cards, pets and verses
  learned lists stay on the right. `#print-sheet` moved outside `<main>` so
  printed sheets print alone.
- **Fruit of the Spirit and neighbours who remember.** `fruit.mjs` derives
  nine traits from acts already in the save, each with five stages (Seed,
  Sprout, Leaf, Bud, Fruit). They show on the Meeting House **Fruit** page.
  `county.js` adds `neighbourMemory` and `rememberedNeeds`: a neighbour whose
  need you gave or served has a memory line in their greeting and in the
  Neighbours panel. Gifts still never pay back.
- **Grown-ups page and `CURRICULUM.md`.** The Meeting House has ten cards now.
  **Grown-ups** (`grownups.js`) shows a score-free progress list, the Fruit
  stages, a printable progress sheet (P) and a 12-week lesson pack with a
  printable week page (W), week change (A / D) and the how-to guide (H or
  Space). `CURRICULUM.md` is the same 12-week plan on paper for families,
  churches and classes.
- **Family night and the parables.** The Meeting House banner and the phone
  **More** tab open **Family night** (`familynight.js`): Welcome, Story, Verse,
  Talk together, Pray, Good night. It uses any of the 30 stories, prints the
  night’s page (P), and saves one night per game day in
  `flags.familyNights` / `flags.familyNightDay`. The Story Hall grows from 25
  to 30 stories with five parables (the lost coin, the two builders, the
  servant who would not forgive, the workers in the vineyard, the mustard
  seed). Rewards now sit at 3, 6, 9, 12, 15, 18, 21, 23, 25, 28 and 30
  (4,280 talents in all), and the lobby is a 6 by 5 grid. Five new clay-toy
  pictures (1568 by 480) match the earlier art: no faces of Jesus or the
  Father, no words in the pictures.
- **Spanish version.** **Settings → Language** switches the whole game between
  English and Español (row 8 of nine settings). `i18n.js` translates at the
  display primitives (`ui.txt`, `folio.text/copy`, pocket, cinema, toasts,
  read-aloud, settings DOM, printed HTML via `trHtml`) with an exact
  dictionary (`es.json`, about 3,700 entries), a whitespace-normalised lookup,
  regex patterns for counts/days/buttons, and a “·” / “•” segment splitter.
  Already-Spanish text is returned unchanged so double passes are safe. In
  Spanish the Bible switches to Reina-Valera 1909 (public domain, `rv.mjs`, 56
  refs) and back to BSB on English; KJV stays the English option. Untranslated
  strings are recorded on `#qa` (`window.game.i18n`) for the QA script and are
  never shown to players.
- **Not changed:** the offline game, the save schema, the charter, and the
  co-op safety rules. All new keys live in `flags` or existing structures.

## 18. Friction fixes from the 21 December playtests

The Boy/Girl and family-pack playtests passed with no bugs. They listed four
small frictions. This pass fixes them without changing saves, the charter or
the co-op rules.

- **Grace story waits after a menu.** After the player closes a menu, chat or
  stage, `tickFaith` waits 3 seconds and a short walk (0.6 units) before a
  grace story opens on its own. The first “letter” scene still waits 4 seconds
  after the player first walks. Leaving the Meeting House no longer opens a
  story at the door.
- **Journal remembers its tab.** The desktop journal reopens on the last tab
  the player looked at (County, Night shift, Keepsakes or Today) for the rest
  of the session. A fresh session still opens on County, or Night shift when
  the player stands in the lower town.
- **Photo studio closes after saving.** Space saves the postcard, shows
  “Postcard saved to your Family album.” and closes the studio. P opens it again.
- **Free starter hat.** New saves start with the Train cap (hat 8) as well as
  Valley curls, so the Wardrobe hat row has two choices from the start. Old
  saves keep their hats and can buy it at Market Row. Toasts like “Hat: Train
  cap” are translated in Spanish.
- **Next ideas (not built):** choose a room host and publish the web page;
  real phone, sound and human playtests; native Spanish review and KJV check;
  a scripted full-campaign route to the premiere; more parent print pages.

## 19. Follow-up pass (21 December 2026)

Four follow-up items from the 21 December brainstorm. Saves, the charter and
the co-op safety rules do not change.

- **Grace stories wait for a hint.** No grace scene pops up on its own, not
  even the first “letter” scene (since the 23 December 2026 fix pass below).
  When one is ready, the HUD shows a small clickable card between the day card
  and the radio: “A story is ready / At the Meeting House”. The card opens
  that grace scene directly (`readyStory(s)` in `faithData.mjs`). Old saves
  with `storyQuiet` stay quiet.
- **First walk on the path.** `START` moves from `(1.1, 1.5)` to `(0.45, 7.5)`
  on the cabin path. Holding W at the start walks along the path (past the
  gift box and Valley Kitchen table) instead of straight into the cabin door.
- **Today step feedback.** When a Today faith or joy step changes from open to
  done, the game plays a soft two-note chime and draws a short gold sparkle
  around the day card. A toast says “Today step done! <step>”. If the step
  finishes inside a story or menu, the toast waits until the player is back in
  the valley. This is not the full celebration layer.
- **Memory like the journal.** The Meeting House reopens on the last main page
  the player looked at in the session (hub, worship, prayer, needs, verses,
  hymns, calendar, creed, story, fruit or grownups). Explicit links (a hymn
  sing, verse practice, the prayer thanks page) still open their own page. The
  Family album reopens on the last postcard and coloring story.
- **Co-op Story night marker.** While a Story night is live, the host sees a
  gold pill “Your turn to turn the page” and guests see “<Host> is turning the
  pages”. The host still turns the pages (section 17). The shared Valley
  Kitchen and lantern walk (section 15 “Do together”) was already built; the
  kitchen now shows the players’ names at the table when more than one plays.

## 20. Next improvements pass (21 December 2026)

Items 4–10 of the 21 December improvement list. The charter, the offline rule
and the co-op safety rules do not change.

- **Co-op “Come with me”.** A join request now waits for the host. The host
  sees “<Name> asks to join” with **Allow** and **Not now** in the Co-op panel;
  the guest sees “Waiting for the host to let you in…”. A host can copy an
  invite link (`?join=CODE`, with any `coop` server link kept). Opening that
  link opens the panel with the code filled in; the host still approves. When
  the host picks a place on the county rail, every guest travels there too and
  hears “<Host> is going to <Place>.” Guests can still walk and travel alone.
- **County line drive.** The Jubilee Express keeps its quick ride (A/D stop,
  Space hop off). A new **T · Drive the county line** starts a short side-view
  drive to the chosen stop: three tracks, A/D to switch track, floating coins,
  a journey bar, gentle hay-bale bumps and Space for full steam. Arriving pays
  the collected coins plus a small bonus, with the same first-ride reward,
  postcard and destination. Esc leaves without a reward. No fail state.
- **Story Hall picks and suggestions.** The lobby shows “Try this one next:
  <title>” for the first unseen story. **G · Pick for me** opens an unseen
  story, or a random one when all 30 are seen.
- **Verse for today and read-along.** The HUD shows a small clickable “Verse
  for today” card under the day and hint cards. One verse is picked by game day
  from the 40 memory verses; clicking opens Verse memory on that verse. While
  a story is read aloud, a soft gold highlight moves behind the active title,
  verse or story line on the story card (in the game language). The speech
  strip still highlights the current word, and a time fallback moves the
  highlight when the browser sends no word events.
- **More pet and cabin life.** After the bow, the pet accessory button buys a
  bell (25) then a scarf (35), shown on the pet. Pets learn spin, roll over and
  dance at 3, 4 and 5 hearts; Trick cycles through learned tricks. The active
  pet shows on the title screen, in the journal and in Keepsakes with hearts.
  A friend’s cabin hides the pets. Cabin decor stays 6 categories for co-op.
- **Family recap and certificate.** The Grown-ups page adds **Family recap**
  (T) and **Certificate** (C) buttons and keys. The recap prints the last 7
  game days (stories, verses, prayers, worship, feasts, giving, serving,
  favours, neighbours, family nights, Fruit, a talk-together story and next
  week). The certificate prints what the child has learned and done with
  Psalm 119:105 and signature lines. No scores, no ranking, and private prayer
  text is never printed.
- **Couch play for two on one device.** The Co-op panel has a Couch play
  section for Lantern Ball and Mower race (wide screen only). Players take
  turns on the same device: Player 1 plays a run, a pass screen hands the
  device to Player 2, then the result shows the winner or tie and Space/click
  finishes. Solo play and co-op rooms are unchanged.
- **Spanish.** All new visible strings are in `es.json` or `i18n.js` patterns.

## 21. Title screen parents card and touch prompt fixes (22 December 2026)

Owner decision: the title screen gets a **For parents** button. It opens a
short in-game card. The full note and content list stay in `PRIVACY.md`.

- **Where.** Wide title: a pill beside **Credits** at the bottom right.
  Phone title: a pill above **Valley Tour**. The card works from the title on
  both layouts. On a phone, a full-menu page may now open over the title
  screen; this also lets **Credits** open from the phone title.
- **What it says.** Four blocks: Safe by design (no ads, accounts, tracking
  or in-app purchases; progress stays on this device); Offline and private
  (single player offline; co-op preset phrases only; today local network
  only); Made for families (ages 7 to 12, no fail state, rest day, printable
  Grown-ups pages); Full note (points to `PRIVACY.md` beside the game files;
  read aloud uses the device voice). No links out to other sites and no
  network call. Keep the card and `PRIVACY.md` promises in step; every card
  string and its read-aloud text stay in `es.json`.
- **Phone title row.** The quality toggle is shown on the wide title only.
  On the phone it sat under the look button. Auto remains the phone default.
- **Touch prompts.** Where a stage shows key names on a screen, use tap
  wording on touch or hide the key hint: Valley Kitchen (picker and footer),
  Lantern Rescue fetch throw, Stillwater boat footer, Jubilee Express footer.

## 22. Share, feedback, landing page and parent drafts (23 December 2026)

Owner decisions: add **Share** and **Send feedback** (dexiadigi@gmail.com) on
the title screen, build a simple one-page landing site at the free `pages.dev`
address, draft a parent letter and a 5-question feedback form, and bring
`PRIVACY.md` in line with the Cloudflare co-op.

- **Title screen.** Wide: **Share** and **Send feedback** pills sit in a row
  above **Credits** and **For parents** (bottom right). Phone: **Share**,
  **For parents** and **Send feedback** pills sit above **Valley Tour**.
  **Share** opens the device share sheet when it exists; otherwise it copies
  `https://jubilee-valley.pages.dev/` and shows “Link copied!” for about 2.8 s
  (then a prompt with the link if copying is blocked). **Send feedback** opens
  `mailto:dexiadigi@gmail.com` with subject “Jubilee Valley feedback”. Both are
  optional, do nothing until tapped, and add no tracking. Every label has a
  Spanish entry in `es.json`.
- **Parents card.** The co-op line now says it runs online with a 4-letter
  room code (not “home network”); **Full note** lists dexiadigi@gmail.com.
- **`PRIVACY.md`.** The single-player section explains the Share and Send
  feedback buttons and that nothing is sent unless someone taps them. The
  co-op section names Cloudflare Pages and Workers, says Cloudflare handles
  connection data such as IP addresses, and says room state is kept in
  Cloudflare storage only while the room is open and deleted when the host or
  last player leaves. No chat logs, no stored personal data. Questions section
  adds dexiadigi@gmail.com and asks parents not to send child details.
- **Landing page.** `cloudflare/pages/index.html` at
  https://jubilee-valley.pages.dev/ replaces the forward-only page. One page:
  hero with **Play free**, what is inside, four pictures
  (`cloudflare/pages/shots/`), phone note, For parents summary with a link to
  `PRIVACY.md` on the public repo, feedback email, credits. No external
  scripts, fonts or analytics. Any query or hash still forwards to
  `Jubilee-Valley.html`, so invite links work.
- **Outreach drafts.** `outreach/PARENT-LETTER.md` (one-page parent letter and
  a short message version) and `outreach/FEEDBACK-FORM.md` (five questions for
  parents and form settings). Ask parents, not children; no child names.

## 23. Fix pass after the boy playtest (23 December 2026)

Fixes for the ten issues in `PLAYTEST.md` “Full playtest: one new boy player”.
Wording follows section 6 (talents, never `$`).

- **Race screen wording.** `racing.js` start HUD: “First prize 110 talents +
  80 first win” (the 80 bonus is for the first win only). Result card: “1st
  place • +110 talents”. Spanish entries in `es.json` and the `Motor N`
  pattern in `i18n.js`.
- **Phone welcome card.** When `ctx.touch` is true, the welcome chat uses
  touch words (“Tap and drag to walk… Tap ? in your pocket…”), with a Spanish
  entry.
- **Phone HUD next step.** `roam.js` adds a tappable “Up next” goal pill under
  the day chip (opens the map) and the same “A story is ready / At the Meeting
  House” card as the wide HUD (opens the waiting grace scene). The catch note
  and world toast move down to y 286/290 to make room.
- **Title sash.** “A VALLEY TOUR” → “A VALLEY ADVENTURE”. The text shrinks to
  fit the sash (needed for the longer Spanish text).
- **Today toast over pages.** The Today step toast is tagged and held back
  while any page, stage, radio or the tour is open. It returns in the valley.
- **Lantern Ball pay.** Prize is `score >= 20000 ? 85 : max(5, floor(score /
  260))`, so any score pays at least 5 talents. Wide and phone result cards
  add “Score ÷ 260, at least 5 talents”. The marquee and HUD board now read
  “LANTERN BALL” (phone: “LANTERN BALL   20,000”; Spanish “BOLA FAROL”).
- **Phone Co-op pill.** On narrow portrait screens (max-width 560 px) the pill
  sits at `bottom: 33%` so it no longer covers the Stories shortcut or the
  round action button.
- **The Letter waits for a hint.** `readyStory()` now returns any waiting
  grace scene, including `letter`. `tickFaith` no longer opens the letter on
  its own; the HUD card opens the scene directly (`{page:'story', scene}`).
  `playboy.js` / `playgirl.js` updated to use the hint card.
- **Phone Today cards.** Shorter cards (max 116 px, 18 px gap) that fit their
  two lines of text.
- **Small wishes.** Jubilee Express county-line result message now counts the
  coins: “County line to <stop>! • <n> coins • +<total> talents • +20 first
  ride” (Spanish patterns in `i18n.js`). Map visited ticks were already shown
  on the stop badge. Bigger wishes (a second county-line track, the pet in the
  mine lift or diner, more co-op together time) are not built in this pass.

## 24. Next improvements pass (24 December 2026)

Owner chose items 5–7, 9, 10, 12, 13, 14 and 15 of the ranked list. The
charter, the offline rule, the co-op safety rules and the save schema do not
change (new data lives in existing fields such as `flags`).

- **Smaller page for phones.** The 41 pictures are no longer base64 inside
  `Jubilee-Valley.html`. `build.py` copies `assets/art/*.jpg` to `art/` beside
  the page, lists the keys in `window.JV_ART`, and copies the list into
  `sw.js` (`ART_FILES`) for the offline cache. `src/artImg.js` loads
  `art/<key>.jpg` in the background and keeps the code-art fallback. The page
  is about 2.9 MB (was about 10.5 MB); the cache hash covers the pictures.
  `cloudflare/deploy-pages.sh` copies `art/` and `music/`. The monorepo
  `.gitignore` ignores `/art/` and `/music/`; the public repo stores the 41
  pictures in `art/` and the ten tracks in `music/` so a clone can serve the
  page without a build.
- **Save backup and Restore last save.** `save()` and `loadCode()` keep the
  previous valid journal under `<slot key>.bak`, and `newGame()` keeps it too.
  If the current save is missing or invalid at start-up, the title shows
  **Restore last save** (wide and phone). It validates the backup before use.
- **Add to Home Screen card.** New page `install` (wide and phone) with iPhone
  and iPad steps (Share → Add to Home Screen → Add), Android steps, computer
  note and “visit online once” line. Settings → Install app uses the browser
  prompt when it exists; otherwise it opens this card.
- **Language on the title.** An **English / Español** pill sits on the wide
  and phone title. It runs the same switch as Settings → Language, including
  the BSB / RV1909 change, and the cached title crest now redraws.
- **Landing page.** `cloudflare/pages/index.html` adds a **Questions parents
  ask** FAQ (free, ages, offline, co-op safety, sitting length, install), an
  **English / Español** switch for the whole page (kept on the device only),
  and notes on the co-op notes retention. Still one page, no scripts from
  other sites.
- **Second county-line track.** `train.js` keeps the **Valley line** and adds
  the **Creekside line** (26 s, 22 coins, +7 bonus, creek, reeds, wildflowers
  and a trestle bridge). Pick the route with R or a tap on the choose screen;
  T / the button drives the chosen route. First Creekside arrival adds a
  `Creekside line` postcard. No fail state.
- **Pet in the mine lift and diner.** The active pet rides the Salt Mine lift
  on every gallery and sits on the Welcome Table counter (with bow, bell and
  scarf); it hops when an order is served.
- **More co-op together time.** `kitchen.js` and both room servers add
  **Picnic lunch** and **Star walk** to Do together. Any player in the room can
  start or step a together activity.
- **Postcards and prayers to a friend's code.** In the Co-op panel, choose a
  4-letter room code, Postcard or Prayer, and one preset message (6 each, no
  free typing). `POST /note` stores it on the room server (at most 10 per code,
  7 days) and the room delivers it in `joined.notes` and live as `notes`. The
  receiver sees it in the panel and keeps a `Postcard from a friend` / `Prayer
  from a friend` entry in the Family album (`s.flags.friendNotes` stores ids).
  Both servers match. `PRIVACY.md`, the parents card and the landing page say
  notes are kept up to 7 days.
- **Room server guard and alert.** The worker adds a singleton usage Durable
  Object (`__usage__`, `DAILY_ROOM_CAP=1500`, `BUSY_AT=0.8`), a calm `busy`
  flag in `joined`, and a friendly error when the daily new-room cap is met.
  The local Node server has the same shape (`COOP_DAILY_CAP`). Real usage alert
  emails must be set by the owner in the Cloudflare dashboard (see
  `cloudflare/README.md`).
- **Accessibility finish.** Large text also covers the map labels and toasts;
  Less motion now stops confetti, screen transitions, the Today sparkle, the
  title crest bob and spark pulse, the chat arrow pulse, train bob and bump
  shake, and the loading icon animation (`body.jv-motion`). Remaining gaps:
  raw-font stage labels in a few activities (`guide.js`, `sportPhone.js`,
  `mobile.js`) and a few stage particle effects.
- **Spanish.** All new strings are in `es.json` (about 60 entries); `i18n.js`
  patterns cover “N rides so far”, “Start <recipe>”, “Hop off at <stop>”,
  “N steps” and more common Spanish words in the already-Spanish check.
- **Not done / needs the owner:** deploy the page and run `npx wrangler
  deploy` in `cloudflare/coop-worker` for the live room server; real
  two-household co-op test; real phone and audio checks; native Spanish review.

## 23. Playtest fixes: feedback, credits, Valley Tour, help, exits, character and Things to do (25 December 2026)

Owner playtest notes: **Send feedback** did nothing; the title MIT credit
should be the owner's credit and open the foundation note; **Valley Tour**
needs a clear meaning beside **Move in**; help must fit computer and phone and
detect the device; **Family night** needs a visible exit and every screen must
be exitable; naming and dressing the character must be easy to find; players
need a guide to the fun things in the valley.

- **Send feedback.** The title button (wide and phone) now opens an in-game
  card (`feedback` in `menus.js`, `feedbackPhone` in `pocket.js`). It shows
  dexiadigi@gmail.com, **Copy email address** (clipboard via `copyText` in
  `options.js`, with a select-and-copy hint if blocked) and **Open email app**
  (`mailto:` with the subject “Jubilee Valley feedback”, with a fallback hint).
  The card repeats the parent guidance: no child name, age or school; nothing
  is sent unless someone sends it; the game collects no data.
- **Title credit and Credits card.** Wide footer: **Jubilee Valley © 2026
  Jeremiah Lee · Dexia Digi · MIT** (phone shows the same line at the bottom).
  Tapping it opens **Credits**, which now leads with the owner's copyright and
  “An original Christian family game” line, then **Built on an open
  foundation**: “Based on Smoove Hollow by bonejohnson8, used under the MIT
  license” and the source link, then what we keep, Bible and hymns, **Rendered
  music** (ACE Music V1 Flash, commercial use allowed, no rights claimed), and
  open source. The wide title pill **Credits · MIT** is renamed **Credits** so
  the owner credit is the one shown by default.
- **Valley Tour vs Move in.** The title pill shows **Valley Tour** with a
  second line **12 short games**. **Move in** starts a new save; **Valley
  Tour** plays a short stop with a temporary journal and does not change the
  save. The tour grid note reads “Try a short game, then read its verse. Your
  save is not changed.”
- **Help by device.** Controls picks the help from the device (`ctx.touch`,
  from `(pointer: coarse)` or the first touch). Touch mode lists the phone
  buttons and gestures; computer mode lists keyboard, mouse and controller
  (with Shadow Vale). A button shows the other device's help
  (`ctx.modal.alt`), and a line says **This device: computer / phone or
  tablet**. Entry points: wide title **How to play**; phone title **?**; **H**
  or **?** in the world; Settings/phone More. Phone full-page help keeps its
  back arrow and **Back** button.
- **Exits.** **Family night** now draws a round **×** close button at the top
  right on every step (wide and phone), beside the existing Esc/back routes.
  An exit audit (`tools/qa` run on 25 December): all 20 full-menu modals close
  with Esc on a wide screen; **Meeting House** projects return to the Meeting
  House hub on Esc by design; all 34 activities exit with Esc (Stillwater Cave
  shows a confirm chat first, which Esc closes). Every phone full-menu page
  (including Family night, Wardrobe, Controls, Credits, Things to do and Send
  feedback) closes from the top-left back arrow and its **Back** button. The
  title's Character button opens the Wardrobe.
- **Naming and dressing.** `s.name` (free text, up to 14 letters, kept on this
  device) is saved by a small DOM dialog (`openCharName` in `options.js`,
  styled inline; **Save name**, **Cancel**, blank removes the name). The
  Wardrobe heading is **Your character** with six rows: **Name**, **Look**,
  **Hair**, **Outfit**, **Color**, **Hat**; on the wide screen W/S moves and
  A/D or Space changes a row (row 0 opens the name box). The footer reads
  “Name and dress your character here. More hats wait at Market Row.” The
  wide title button now reads **Character: Boy ›** (or Girl, Man, Woman) and
  opens the Wardrobe, and title edits save when a save already exists.
- **Things to do.** A new **todo** card lists eight ways to play: Valley Tour,
  Games and races, Dig, build and grow, Stories and church, Animals and water,
  Town jobs, Make it yours (opens the Wardrobe), and Play together (co-op).
  The first six open the County rail map at the right stop. It opens from
  **Today** (wide **Things to do** button), the wide journal's **Things to do**
  button, and the phone journal **More** list. The welcome chat now mentions
  Things to do, the Wardrobe and the controls key/button.
- **Spanish.** All new and changed strings are in `es.json` (including phone
  credits, feedback hints, Things to do rows, controls and name dialog). The
  Spanish title tour pill and **Load save file** (“Cargar partida”) use smaller
  text or shorter words so they fit the fixed pill sizes; **Character: Niño ›**
  translates the look name.

## 25. Licence split: MIT code, reserved assets (26 December 2026)

- **Code stays MIT.** `LICENSE` covers the game code (JavaScript, build
  scripts, tools, co-op server) and the code inside `Jubilee-Valley.html`. It
  keeps both copyright notices: © 2026 Jeremiah Lee — Dexia Digi (Jubilee
  Valley) and © 2026 bonejohnson8 (Smoove Hollow, MIT).
- **Assets are all rights reserved.** New file `LICENSE-ASSETS.md` covers the
  art, music, story and lesson text, the Spanish text, the trademarks
  “Jubilee Valley™” and “Dexia Digi™”, the logo and the icons. Playing, sharing
  the link or an unmodified copy for free, and showing it in a home, church or
  classroom are allowed. Selling, changing the art, music, story or text and
  sharing the change, and reuse in another product or to train AI systems are
  not.
- **Built file notice.** `template.html` now opens with a comment that holds the
  code MIT notice (both copyright lines and the full MIT text) and the asset
  notice, so a shared `Jubilee-Valley.html` carries them without the other
  files.
- **Docs and card.** `CREDITS.md`, `README.md`, `PRIVACY.md`, `CURRICULUM.md`,
  `hollow10/README.md`, the wide and phone credits cards and the read-aloud
  credits text say: code MIT; art, music, story, names and icons all rights
  reserved. The title footer line drops “· MIT” and now reads **Jubilee
  Valley © 2026 Jeremiah Lee · Dexia Digi** (wide and phone).
- **Earlier copies.** Copies published before 26 December 2026 were under the
  MIT licence (all files) and stay under it. The public repo history keeps that
  old licence; the split applies from this commit on.
- **Not claimed.** Bible text (BSB, KJV, RV1909) and the hymn tunes and words
  stay public domain. Three.js and the fonts keep their own licences. The ACE
  Music notes for the ten rendered tracks stay in `CREDITS.md`.

## 26. Licence follow-through, accessibility finish and story-pack groundwork (26 December 2026)

Owner chose items 2, 5, 11 and 12 of the ranked next-steps list.

- **Live site carries the licence (item 2).** `cloudflare/deploy-pages.sh`
  copies `LICENSE`, `LICENSE-ASSETS.md`, `CREDITS.md` and `PRIVACY.md` beside
  the page and deploys every HTML file in `cloudflare/pages/`. New page
  `cloudflare/pages/use.html` (“How you may use Jubilee Valley”, English and
  Spanish) lists what is allowed (play, share the link or an unmodified copy,
  show it in a home, church or classroom, print the game's pages for use with
  the game), what is not (sell, share changes, reuse in another product or to
  train AI, misuse the names), which licence covers what, and the contact
  address. The landing page links to it from the For parents row, a new FAQ
  entry (“Can I use it in my church or class?”) and the footer (which also
  links the licence, credits and privacy files). `PRIVACY.md` is now linked
  beside the game instead of on GitHub. The GitHub Support cache purge for old
  commits is left for later, as the owner asked.
- **Asset stamps and licence guard (item 5).** New
  `hollow10/tools/stamp_assets.py` writes the copyright notice into the ten
  MP3 files (ID3v2.3 title, artist, album, copyright, comment; audio data
  untouched) and the 41 JPG pictures (one XMP APP1 block after the JFIF/Exif
  headers; pixels untouched). It is idempotent. `hollow10/build.py` now fails
  if `Jubilee-Valley.html` lacks the MIT and asset notices, or if any shipped
  picture or track has no stamp. `CREDITS.md` now says the ten tracks were
  made locally on a Mac with the ACE Music V1 Flash model, with no acemusic.ai
  account or plan, so the web-site Free-plan limit does not apply. New
  `MUSIC-PROVENANCE.md` records the facts and what to keep; no prompt log
  exists. Correction the same day: the first stamp swapped two titles. The
  24 December trim table (prompt 4 → `hall.mp3`, prompt 10 → `stage.mp3`) and
  the durations show `hall.mp3` is Market Row (53.2 s, ~117 bpm) and
  `stage.mp3` is Beacons & Lamplight (61.2 s, ~125 bpm). The game wiring was
  already right (`market` and shops use slot `hall`; `stage` and `onAir` use
  slot `reunion`). The titles in `stamp_assets.py`, the ID3 tags and
  `MUSIC-PROVENANCE.md` are corrected; `stamp_assets.py --force` re-stamps.
- **Accessibility finish (item 11).** With Large text on, the remaining
  measuring code now scales with `textScale()` so labels wrap and centre at
  the drawn size: `guide.js` (centered note, place/time label),
  `sportPhone.js` (float button, catch name), `mobile.js` (stage info wrap,
  story shelf title). Less motion now also stops decorative particles: the
  catch sparkles in fishing (`sportPhone.js`), karaoke sparkles and falling
  confetti (`karaoke.js`), Glow Putt win confetti (`golf.js`), Valley Freight
  success spray (`freight.js`), the Story Hall screen confetti (`theater.js`),
  hot spring petals and sparks (`spa.js`), cabin sparkles (`home.js`) and
  forge sparks (`clock.js`). Choosing Less motion in Settings now also updates
  the `jv-motion` body class at once (`options.js`). The co-op worker answered
  HTTP 200 on 26 December 2026; the dashboard alert steps are written out in
  `cloudflare/README.md` for the owner to click (there is no alert API).
- **Story packs (item 12): groundwork only.** A local plan file
  `STORY-PACKS.md` (kept out of the public repo, like `PLAN.md`) records how
  a pack plugs in, what content each pack needs, charter-safe story ideas for
  a first pack, and the open choices (verse master source, new clay-toy art,
  price). No pack content is added yet: the 30 stories, 12 tour stops and 56
  Bible references are unchanged.

## 27. First 20 minutes: one clear goal and a step-by-step welcome (26 December 2026)

Owner asked how the first 20 minutes feel for a new player, then chose the
recommended fixes. The first day now gives one call at a time.

- **One clear goal at minute one.** On Day 1, while a first-day step is still
  open, the wide HUD and the phone HUD hide the gold “A story is ready · At the
  Meeting House” hint and the “Verse for today” card. The goal pill and the
  first-day steps are the only calls. The hint and the verse return when the
  four steps are done, or on Day 2 at the latest. Old saves and later days are
  unchanged.
- **Step-by-step welcome.** The single long welcome chat is now three short
  cards, one idea per card: (1) walk and jump, follow the gold ring and arrow;
  (2) go to the Story Hall: press M for the map, press C outdoors for a story,
  or pick The Story Hall and press E at its doors (touch: map button, pick The
  Story Hall, tap Travel here, tap A); (3) more to do: H for controls, I then
  Things to do, and Valley Tour with 12 short games. The chat card shows
  “1 of 3”; Space, E, click or tap steps to the next card. Spanish keys are in
  `es.json`. `wrap()` in `painter.js` now translates the whole sentence before
  it wraps, so phone cards also show Spanish.
- **Early Valley Tour offer.** After the first Story Hall story, and once per
  save (`flags.tourOffer`), a card asks “Try Valley Tour?” with “12 short
  games, each with a verse. Your save is not changed.” Buttons: **Try a Valley
  Tour game** and **Not now** (Esc also closes). Wide card in `menus.js`;
  phone buttons in `mobile.js`. Space or click on the card starts the tour.
- **Plain where-to-go wording.** Every “Up next” direction in `today.js` now
  uses the stop name on the county rail map: “Press M, pick Popcorn Cart, and
  press E.” The Story Hall keeps “Press C outdoors” first. The fallback still
  reads “Press M for the map, choose <place>, and press E at the door.”
- **Off-screen goal arrow.** When the gold ring of the “Up next” place is off
  screen, the wide HUD draws a gold arrow on a clean screen edge that points to
  it. It pulses, and a click opens the county rail map at that stop. Its
  direction is in `world.goalGuide`; it hides in Valley Tour and when the ring
  is on screen. The phone keeps its Up next card with the map button.
- **Prayer step wording.** The Today faith step now reads “Press I, open
  Meeting House, and pick Prayer.” (Spanish in `es.json`).
- **Spanish.** All 36 new or changed strings are in `es.json` (welcome cards,
  tour offer, rail-map directions, prayer step).
## 28. Playtest fixes: lobby, journal, phone title, map, train and grace door (27 December 2026)

Owner asked for the fixes from the new-player playtest (section “Full
playtest: one new girl player” in `PLAYTEST.md`).

- **Story Hall lobby reads the story it points to.** `lobby()` in `cinema.js`
  now selects `nextUnseen()` (also on first open), so the highlight, the
  “Try this one next” hint and the “Space Read story” button always match.
  After the last story it keeps the last choice.
- **Things to do in the journal.** The journal focus ring now has a ninth
  spot for “Things to do” (`W` wraps from Up next to it; `Space` opens it).
  “Meeting House / Valley Tour / Things to do” sit inside the left panel:
  rows at y 540 and 582, no more over the panel border.
- **Journal Today cards.** Cards are a little shorter (panel 314 px high,
  gap 8) so the third card and its shadow stay clear of Save file / Load file.
- **Phone Today words.** `todayList(s, goal, touch)` and `goalHelp(id, touch)`
  give touch directions on the phone: “Tap the map button at the top. Pick
  …, then tap Travel here. Tap A …”, “Tap the pocket button, open Meeting
  House, and pick Prayer.”, “Walk to the Story Hall and tap A at its doors.”
  New Spanish pattern in `i18n.js` and 6 new `es.json` entries.
- **Phone title.** The “?” / Español / Restore helper row now sits above the
  Share row, not on the Move in button. On a narrow screen the Co-op Valley
  pill hides on the title (`body.jv-title`) and appears in the valley.
- **Maps.** The Market Square work-order card shows only after Caleb gives
  the order (`show.started`) and is docked in the bottom water strip, clear
  of the Story Hall label. On the wide map “Travel here” is y 512 (h 52) and
  “Valley Tour” y 574 (h 34) inside the right card; the Shadow Vale pill at
  y 626 no longer touches it.
- **Train at the start.** The Jubilee Express waits off screen until the
  child first walks (`flags.moved`), then rolls on. The first view of the
  valley is clear.
- **Meeting House door.** A story page is never a landing page: opening the
  Meeting House after closing the Letter with X shows the hub, not the Grace
  story page.
- **No toast over the welcome.** Starting the game clears a title toast
  (“Now playing as a girl.”).

## 29. Valley Lamps loop: today's call, valley lamps and repeat kindness (30 December 2026)

Owner asked to implement the loop plan in `LOOPS.md` (30 December 2026):
help a neighbour, earn talents and thanks, give and light a valley lamp,
and new call tiers arrive as the lamps go up. Built in plain kid English
with Spanish for every new string.

- **New pure module `src/calls.mjs`.** Rules and data with no drawing code,
  testable in Node. `LAMP_COST=30`, `LAMP_COAL=2`, `LAMP_MAX=12`, tiers at
  3/6/9 lamps, verse Matthew 5:15. Ten neighbours (`CALLERS`) with four
  rungs each (`ladder`): Martha/serve suppers, Mr. Hale/bank pieces,
  Boaz/fish, Toby/train, Amos/mower race, Hannah/soak, Jasper/Rail Run,
  Ruth/keepsake, Bram/sell haul, Silas/bowling. Tier 1 is one job; tier 2
  adds a twist (`leg.test(detail)`, e.g. cave fish, top two, win, a haul of
  40, a new keepsake; Ruth's tier 2 costs 1 gem); tier 3 joins two jobs;
  tier 4 joins two jobs and pays part of the reward as a postcard or coal.
  `offerCalls(s)` offers two callers a day in a fixed rotation (same two
  after a reload); `tierFor(s,kind)` needs the neighbour's last rung done
  and the lamp milestone. Morning card, Lord's Day rest, first day rule
  (`day<2` with no calls done refuses with `reason:'first'`).
- **Save (version 5, no bump).** `additions()` adds `calls:freshCalls()`,
  `lamps:0`, `lampsDay:0`, `kindness:{}`. `checked()` fills defaults with
  the existing `if(n.x===undefined)` pattern; an old save loads cleanly.
  Repeat kindness lives in top-level `s.kindness` (`{id:{n,day}}`), never
  in `faith`. `validFaith` is untouched.
- **Hooks.** `ctx.callHook?.(hook,n,detail)` in `main.js` runs
  `callMade(s,hook,n,detail)` and shows a progress/done toast. Called
  where the reward already lands: diner serve (`dine`), miner carry
  (`mine`, with lift), fishing catch (`fish`, spot lake/coast/deep), train
  ride (`train`, creek line), mower race finish (`race`, place), cart
  finish (`cart`, won), bowling game (`bowl`, won), spa soak (`soak`),
  keepsake find (`keepsake`, first), Mercantile sell (`sell`, value).
  Hooks only count while a call is open for today; they never change pay.
- **`src/lamps.js` (wide `callsPanel`/`lampsPanel`, phone `callsPhone`/
  `lampsPhone`).** The `calls` card offers two calls (First call / Call
  N, cost line if a gem is needed, pay line), a done state, the Lord's Day
  rest note and the first-day note. The `lamps` page shows `Lamps lit: N of
  12`, the next lamp note, the pay line, the pay-or-blocked button (cost,
  need N more talents/coal, finish the call first, already lit today, the
  valley is lit), the 12 lamp row, and the verse. Both open from the
  Meeting House hub (`Valley lamps`) and the journal/day buttons.
- **Day beats.** Sleep in the cabin calls `ctx.woke()`, which takes a
  `nightSummary(s)` snapshot (day that ended, call done 0/1, lamp lit 0/1,
  gifts shared that day, the next day's two callers, Lord's Day flag).
  `step()` opens the `night` card the next morning if the player is
  welcomed and not in the intro, Valley Tour, a stage or a modal. Space
  (or Esc, or its button) opens the `calls` morning card; the night
  teaser and the morning offers show the same two callers. One lamp per
  day: needs today's call done, 30 talents and 2 coal; a full 12 shows the
  thank-you toast. Lamps do not open on the Lord's Day or before day 2.
- **Today, HUD, world.** `today.js` card 1 shows today's call (offer,
  active, done) instead of the campaign goal when there is one; a new
  `Today's call` button sits beside Back and Things to do (phone too).
  `hud.js`, journal Up next and the gold ring use `ctx.goalView()` (the
  open call first, else the campaign `goal()`), so the campaign QA path is
  unchanged. `world.js` adds 12 lamp posts along the road; a post's flame
  is lit when `s.lamps > i`.
- **HUD call progress count.** `callPill(s)` returns
  `Call: <short> · <done> of <total>` (for example
  `Call: Bank 3 pieces from the mine · 1 of 3`), where done/total sum
  every leg of the call. It hides when the call is done. The same line is
  the journal Up next line and the gold ring target.
- **Night card (`night` modal, wide `nightPanel` + phone `nightPhone`).**
  Heading `Day N in your valley`, the three number tiles (calls done,
  lamps lit, gifts shared with singular/plural captions), the teaser
  (`Tomorrow’s callers: Martha and Mr. Hale.` or the Lord's Day rest
  sentence) and `See today’s call`. On the phone it is a full phone
  screen (`night` is in `fullMenu`, with its own dynamic heading).
- **Road light warms at dusk.** Four warm `PointLight`s sit at 2 m over
  lamp posts 1, 4, 7 and 12 on the east road (x 60, 76, 92, 104). At
  dusk and early morning (`dim > 0`) each light grows with the lamps in
  its part of the row up to intensity 26 at full, so 6 lamps light the
  first two and 12 light all four. In daylight the lights are off while
  the flames stay on. Nothing is added to the road mesh itself.
- **Repeat kindness.** `canGiveAgain` / `giveNeedAgain` in `calls.mjs`
  after `KINDNESS_GAP=3` days, same cost, never pays cash, adds to
  `faith.giving`, lights today's lamp if it is not lit (`giftLights`), and
  counts in `s.kindness[id].n`. The give page (wide + phone) shows
  `Give again: N talents` or the wait note.
- **Spanish.** 126 new `es.json` entries (UI, every ladder short/text/leg,
  toast lines) and 21 new patterns in `i18n.js` (pill, day-card prefixes,
  done toast, pay lines, lamp lines, `Give again`, `Need N more
  talents/coal`, `You need N more talents/coal.`, `Needs N gem(s)`,
  `Call N`, `Lamp N of 12 is lit.`, `Lamps lit: N of 12`).
- **QA.** New `tools/qa/loopsqa.js` eval (start, day 1 no call, day 2 pick,
  do call + pay + stamp, light lamp + one per day, tiers 1–4, Lord's Day,
  morning card after real cabin sleep, repeat kindness, old save defaults).
  `esqa.js` extended: calls offer/active/first/Lord's Day, lamps 0–12 and
  ready, Today call, needs give-again and wait, all 40 rungs and composed
  loop lines through `tr()`. Result: `loopsqa.js` all checks pass (including
  the Spanish check: 158 of 158 loop strings translated, none missing);
  The night card, HUD count and dusk road lights were added the same day:
  `loopsqa.js` now checks the night snapshot (day 3: call 1, lamp 1, gifts
  2), that the night teaser matches the morning offers, the Lord's Day
  teaser, and the HUD count (`0 of 1` then `1 of 3` on a part-done call).
  `esqa.js` covers the night card, its captions and the new lines; its 6
  remaining gaps are older (e.g. the Hot Springs map hint). `campaign.js`
  passes with no errors and the same campaign goals (day 1 has no call
  yet). Road lights were checked in-page: 4 lights, off at 0 lamps and in
  daylight, 26 at 12 lamps at dusk, first two on at 6 lamps.
  Wide (1280×720) and phone (390×844) screenshots were taken and read:
  calls offer, lamps page at 0 and 12 lamps, Today card, HUD pill, and the
  phone calls, lamps and Today pages. The lamp row and the “Lamps lit”
  line were checked at 0–12. The 12 world lamp posts exist at x 60–104 on
  the east road and all flames show at 12 lamps; only the top edge of
  them shows from the road at z 6, under the HUD. The night card was read
  in wide and phone shots (normal and Lord's Day), the HUD pill in the
  valley, and the east road at dusk was compared at 0, 6 and 12 lamps and
  in daylight. `esqa.js` caught one missing entry for the Lord's Day
  teaser (the rest sentence without its tail); it was added. Build:
  `Jubilee-Valley.html` 3,002,013 bytes, cache `7d4befc2d1`.
- **Not done from the plan:** the manual 5-minute fun test; PWA re-run
  after this build; public repo commit and deploy (owner asks first).
