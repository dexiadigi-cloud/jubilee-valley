# Hosting Jubilee Valley on Cloudflare (free plan)

This folder holds the Cloudflare setup for the game:

- **Cloudflare Pages** serves the game page (`Jubilee-Valley.html`, the offline
  files and icons). Free for static files, no card.
- **Cloudflare Workers + Durable Objects** runs the Co-op Valley room server
  (`coop-worker/`). One Durable Object per room, named by the 4-letter room
  code. Free plan: 100,000 requests a day, 13,000 GB-s of duration a day,
  WebSocket hibernation, no card. Incoming WebSocket messages count as 1/20 of
  a request. The game sends 10 move messages a second per player, so four
  players use about 40 messages a second: roughly 14 hours of 4-player play
  a day fits in the free request limit.

## URLs

- Home page (landing): https://jubilee-valley.pages.dev/
- Game page: https://jubilee-valley.pages.dev/Jubilee-Valley (redirects from
  `/Jubilee-Valley.html`)
- Room server: `wss://jubilee-valley-coop.dexiadigi.workers.dev` (WebSocket)
  - `ws://127.0.0.1:8787` (local `coop-server/server.mjs`) is still the default
    when the page is opened on `localhost` / `127.0.0.1`.
  - `?coop=wss://...` on the page URL overrides the room server address.

## Deploy

Needs the Cloudflare login (wrangler):

```sh
npx wrangler login                  # first time only
cloudflare/deploy-pages.sh          # build + deploy the game page
(cd cloudflare/coop-worker && npx wrangler deploy)   # deploy the room server
```

`deploy-pages.sh` creates the `jubilee-valley` Pages project on the first run if
it is missing, then builds the game and uploads the staged files (including the
landing page and `pages/shots/`).

If the room server URL ever changes, update `COOP_REMOTE` at the top of
`hollow10/src/coop.js` and run both commands again.

## Test the room server on this Mac

```sh
cd cloudflare/coop-worker && npx wrangler dev --port 8787
```

Then run the normal co-op QA (from `hollow_game/`, page served on port 8891):

```sh
tools/qa/run.sh coop
tools/qa/run.sh coop6
JV_URL=http://127.0.0.1:8891/Jubilee-Valley.html JVQA_OUT=/tmp/jvqa-play node tools/qa/playcoop.mjs
```

## Limits and guard (free plan)

- The free plan gives about 100,000 requests a day and 13,000 GB-s of duration
  a day. Incoming WebSocket messages count 20:1, so four players moving at
  10 messages a second fit in about 14 hours of play a day.
- The room server adds a gentle guard. It counts new rooms per UTC day in one
  small Durable Object named `__usage__` (the same `ROOM` namespace, no extra
  binding). Constants at the top of `coop-worker/src/index.js`:
  `DAILY_ROOM_CAP = 1500` new rooms a day and `BUSY_AT = 0.8`.
  - From 80% of the cap, the `joined` message carries `busy: true`, and the
    Co-op panel shows: “Co-op is busy today. Rooms may pause until tomorrow.
    Offline play still works.”
  - At the cap, a new room gets a calm message (“Co-op is resting for today.
    Rooms open again tomorrow. Offline play still works.”) instead of a raw
    failure. Joining an open room still works.
  - The guard counts new rooms only. It is a cushion, not a measurement of the
    account's requests or duration.
- **Real alerts must be set in the Cloudflare dashboard by the owner.** The
  worker was live on 26 December 2026 (`https://jubilee-valley-coop.dexiadigi.workers.dev`
  answered HTTP 200). There is no alert API used here, and this repo does not
  create or change dashboard settings. To set the alerts: open
  https://dash.cloudflare.com, pick the account, open **Notifications** (the
  bell), choose **Add**, and pick the Workers usage / billing alert for
  requests and duration; send it to your email. Menu names can change. The
  **Workers & Pages** page for `jubilee-valley-coop` also shows requests,
  errors and duration under its metrics tab. Check the alert once after a busy
  day.
- The local Node server (`coop-server/server.mjs`) mirrors the guard in memory
  with the same 80% busy notice. Its cap defaults to 5000 rooms a day; set
  `COOP_DAILY_CAP=3` (for example) to try the busy notice or the pause.
- **Postcards and prayers.** `POST /note` on the room server (same host as the
  WebSocket) sends a preset postcard or prayer to a 4-letter code, with no
  room needed. Only the kind and preset id are stored (no typed text): up to
  10 notes per code, dropped after 7 days. Players in a room with that code
  get the note at once, and it is included in `joined` for later joiners. The
  game shows it in the Co-op panel under “Notes for this room” and adds a
  small keepsake to the Family album. `reset()` deletes only the live room
  state (`state`), so notes for a code survive until they expire.
- **More together time.** `TOGETHER_KINDS` now has five one-button activities:
  apple pie, tea party, lantern walk, picnic lunch and star walk. Any player in
  the room can start or advance one.

## Notes

- The room server keeps a room only while players are connected. When the
  host leaves, the room closes and its live Durable Object state is deleted
  (the small notes mailbox for that code is kept up to 7 days). No accounts,
  no chat logs, no stored personal data.
- Cloudflare Pages redirects `/Jubilee-Valley.html` to `/Jubilee-Valley`
  (308, clean URL). The manifest `start_url`, the service worker cache and the
  invite links all still work through the redirect; the live PWA check passed.
- `pages/_headers` sets `application/manifest+json` for the manifest and
  `no-cache` so a new build shows at once.
- `pages/index.html` is the one-page landing site at `/` (Play free, what is
  inside, four pictures, For parents, feedback email, credits). It uses no
  external scripts or fonts and no analytics. Any query or hash is forwarded to
  `Jubilee-Valley.html` so old `?join=CODE`, `?coop=...` and `#screen` links
  still open the game.
- `pages/shots/` holds the four landing pictures (`title.jpg`, `valley.jpg`,
  `stories.jpg`, `phone.jpg`), about 150–190 KB each.
- `PRIVACY.md` is updated for the online co-op: Cloudflare hosts the page and
  rooms, room state is deleted when the host or last player leaves, and the
  title's Share and Send feedback buttons are described. The landing page links
  to `PRIVACY.md` in the public repo, so keep the public copy in step.
- The Pages project is `jubilee-valley`; set `PAGES_PROJECT` to use another
  name.
