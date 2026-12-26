// Co-op Valley room server for Cloudflare Workers and Durable Objects.
// One Durable Object per room (named by the 4-letter room code).
// 1-4 players, no accounts, no typing chat: preset kind phrases only.
// Same messages as coop-server/server.mjs. Uses WebSocket hibernation so an
// open room does not cost duration while nothing is being sent.
//
// Extra routes on the same Durable Object namespace (no extra bindings):
// - `USAGE_ID` (idFromName('__usage__')) counts new rooms per UTC day and
//   keeps a soft cap so a busy day cannot burn the whole free plan silently.
// - Room objects also keep a small list of preset postcards and prayers for
//   their code (key `notes`), kept when a room closes and dropped after 7 days.

const MAX_PLAYERS = 4
const MAX_PENDING = 8
const CODE_LETTERS = 'ABCDEFGHJKLMNPQRSTUVWXYZ'
const PHRASES = {thanks: 'Thank you!', go: "Let's go!", peace: 'Peace be with you!', cheer: 'Hooray!', again: 'Again!', nice: 'Nice one!', yay: 'Yay!', photo: 'Photo time!'}
const TEAM_GAMES = ['pinball', 'race', 'fish']
const TOGETHER_KINDS = ['pie', 'tea', 'lantern', 'picnic', 'stars']
// Preset notes only: children pick from a short list, they never type a message.
const NOTE_PRESETS = {
  postcard: ['p1', 'p2', 'p3', 'p4', 'p5', 'p6'],
  prayer: ['r1', 'r2', 'r3', 'r4', 'r5', 'r6']
}
const NOTE_MAX = 10
const NOTE_TTL = 7 * 24 * 60 * 60 * 1000
// New rooms per UTC day. Free plan: 100k requests/day. This cap is a gentle
// guard, not a measurement of the account usage; real alerts are set in the
// Cloudflare dashboard.
const DAILY_ROOM_CAP = 1500
const BUSY_AT = 0.8
const USAGE_ID = '__usage__'
const BUSY_MSG = 'Co-op is resting for today. Rooms open again tomorrow. Offline play still works.'
const CORS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
  'Access-Control-Allow-Headers': 'content-type'
}
const utcDay = () => new Date().toISOString().slice(0, 10)
function json(body, status = 200, extra = {}) {
  return new Response(JSON.stringify(body), {status, headers: {'content-type': 'application/json; charset=utf-8', ...CORS, ...extra}})
}
function cleanNoteKind(kind, id) {
  const list = NOTE_PRESETS[kind]
  return Array.isArray(list) && typeof id === 'string' && list.includes(id)
}
function wsRefuse(message, ctx) {
  const pair = new WebSocketPair()
  const [client, server] = Object.values(pair)
  server.accept()
  try { server.send(JSON.stringify({t: 'error', msg: message})) } catch {}
  const close = async () => { await new Promise(r => setTimeout(r, 80)); try { server.close(1013, 'busy') } catch {} }
  try { ctx?.waitUntil?.(close()) } catch { close() }
  return new Response(null, {status: 101, webSocket: client})
}
const LOOKS = ['boy', 'girl', 'man', 'woman']
const COLORS = {p1: '#2f8f86', p2: '#d96e78', p3: '#e0a53a', p4: '#7d6bc4'}
const NAMES = ['Pip', 'Lark', 'Fern', 'Ollie', 'Sage', 'Bea', 'Kit', 'Wren']
const PROJECTS = {
  bridge: {name: 'South bridge', coal: 4, money: 40},
  orchard: {name: 'Community orchard', coal: 6, money: 65},
  bath: {name: 'Spring boiler', coal: 9, money: 90},
  wheel: {name: 'Jubilee wheel', coal: 15, money: 180}
}
const STORY_COUNT = 30
const HYMN_COUNT = 8

function randomCode() {
  const bytes = crypto.getRandomValues(new Uint8Array(4))
  let code = ''
  for (let i = 0; i < 4; i++) code += CODE_LETTERS[bytes[i] % CODE_LETTERS.length]
  return code
}

function cleanStyle(s) {
  const src = s && typeof s === 'object' ? s : {}
  const int = (v, min, max, fallback) => Number.isInteger(v) && v >= min && v <= max ? v : fallback
  return {
    look: LOOKS.includes(src.look) ? src.look : 'boy',
    hair: int(src.hair, 0, 4, 0),
    outfit: int(src.outfit, 0, 6, 0),
    tint: int(src.tint, 0, 4, 0),
    hat: int(src.hat, 0, 15, 0)
  }
}
function cleanHome(a) {
  if (!Array.isArray(a) || a.length !== 6) return null
  if (!a.every(v => Number.isInteger(v) && v >= 0 && v <= 3)) return null
  return a.slice()
}
const intIn = (v, max) => Number.isInteger(v) && v >= 0 && v <= max ? v : null

function peerOf(info) {
  return {id: info.id, label: info.label, x: info.x, z: info.z, yaw: info.yaw, pose: info.pose ?? -1, color: info.color, here: info.here || '', style: {...info.style}}
}

const freshState = code => ({code, hostId: 'p1', nextId: 1, nextAsk: 0, feast: null, team: null, together: null, home: null, boat: null, project: null, watch: null})

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url)
    if (request.method === 'OPTIONS') return new Response(null, {status: 204, headers: CORS})
    // Send a preset postcard or prayer to a room code (no room needed).
    if (url.pathname === '/note') {
      if (request.method !== 'POST') return json({ok: false, msg: 'Send notes with POST.'}, 405)
      let m
      try { m = await request.json() } catch { return json({ok: false, msg: 'Bad note.'}, 400) }
      const code = String(m?.code || '').toUpperCase().replace(/[^A-Z]/g, '').slice(0, 4)
      if (code.length !== 4) return json({ok: false, msg: 'Type the 4-letter room code.'}, 400)
      if (!cleanNoteKind(m?.kind, m?.id)) return json({ok: false, msg: 'Pick a postcard or a prayer.'}, 400)
      try {
        const res = await env.ROOM.get(env.ROOM.idFromName(code)).fetch('https://room/note', {
          method: 'POST', headers: {'content-type': 'application/json'}, body: JSON.stringify({kind: m.kind, id: m.id})
        })
        const body = await res.json().catch(() => ({ok: false, msg: 'Could not send the note.'}))
        return json(body, res.status || 200)
      } catch { return json({ok: false, msg: 'Could not send the note.'}, 503) }
    }
    if (request.headers.get('Upgrade') !== 'websocket') {
      return new Response('Jubilee Valley Co-op Valley room server. Open the game to play.\n', {headers: {'content-type': 'text/plain; charset=utf-8', ...CORS}})
    }
    const asked = (url.searchParams.get('room') || '').toUpperCase().replace(/[^A-Z]/g, '').slice(0, 4)
    if (asked.length === 4) {
      // Join (or a new connection to) the room with this code.
      return env.ROOM.get(env.ROOM.idFromName(asked)).fetch(request)
    }
    // No room code: open a new room with a free code. Count it against the
    // daily soft cap first so a very busy day gets a calm message, not errors.
    let guard = {allowed: true, busy: false}
    try {
      const u = await env.ROOM.get(env.ROOM.idFromName(USAGE_ID)).fetch('https://usage/usage', {method: 'POST'})
      if (u.ok) guard = await u.json()
    } catch {}
    if (guard && guard.allowed === false) return wsRefuse(BUSY_MSG, ctx)
    for (let i = 0; i < 10; i++) {
      const code = randomCode()
      const inner = new URL('https://room/ws')
      inner.searchParams.set('code', code)
      inner.searchParams.set('create', '1')
      const res = await env.ROOM.get(env.ROOM.idFromName(code)).fetch(new Request(inner.toString(), request))
      if (res.status !== 409) return res
    }
    return new Response('The rooms are busy. Try again in a moment.', {status: 503})
  }
}

export class Room {
  constructor(ctx, env) {
    this.ctx = ctx
    this.env = env
    this.state = freshState('')
    ctx.blockConcurrencyWhile(async () => {
      const saved = await ctx.storage.get('state')
      if (saved && typeof saved === 'object') this.state = {...freshState(''), ...saved}
    })
  }

  async fetch(request) {
    const url = new URL(request.url)
    if (url.pathname === '/note') return this.receiveNote(request)
    if (url.pathname === '/usage') return this.usage(request)
    if (request.headers.get('Upgrade') !== 'websocket') return new Response('Co-op Valley room', {status: 200})
    if (url.searchParams.get('create') === '1') {
      // Only one open room per code: refuse if any socket is still here.
      if (this.ctx.getWebSockets().length) return new Response('Room in use', {status: 409})
      const code = (url.searchParams.get('code') || '').toUpperCase().replace(/[^A-Z]/g, '').slice(0, 4)
      if (code.length !== 4) return new Response('Bad room code', {status: 400})
      this.state = freshState(code)
      await this.ctx.storage.put('state', this.state)
    }
    const pair = new WebSocketPair()
    const [client, server] = Object.values(pair)
    this.ctx.acceptWebSocket(server)
    return new Response(null, {status: 101, webSocket: client})
  }

  info(ws) {
    try { return ws.deserializeAttachment() || null } catch { return null }
  }
  allInfos() {
    const out = []
    for (const ws of this.ctx.getWebSockets()) {
      const info = this.info(ws)
      if (info) out.push({ws, info})
    }
    return out
  }
  players() { return this.allInfos().filter(p => p.info.id) }
  pendings() { return this.allInfos().filter(p => p.info.ask) }
  hostWs() { return this.players().find(p => p.info.id === this.state.hostId) || null }
  save() { return this.ctx.storage.put('state', this.state) }
  async reset() {
    // Keep the notes mailbox (preset postcards and prayers) when a room closes.
    this.state = freshState('')
    await this.ctx.storage.delete('state')
  }

  // Daily new-room counter. Lives in its own Durable Object named USAGE_ID.
  async usage(request) {
    const day = utcDay()
    const saved = await this.ctx.storage.get('usage')
    let u = saved && saved.day === day ? {day, rooms: Number(saved.rooms) || 0} : {day, rooms: 0}
    if (request.method === 'POST') {
      u.rooms++
      await this.ctx.storage.put('usage', u)
    }
    return json({
      day: u.day, rooms: u.rooms,
      allowed: u.rooms <= DAILY_ROOM_CAP,
      busy: u.rooms >= Math.ceil(DAILY_ROOM_CAP * BUSY_AT)
    })
  }
  async busyNow() {
    try {
      const res = await this.env.ROOM.get(this.env.ROOM.idFromName(USAGE_ID)).fetch('https://usage/usage')
      const u = await res.json()
      return !!u.busy
    } catch { return false }
  }

  // Preset postcards and prayers for this room code. No free typing is stored:
  // only the kind and the preset id, so no personal text is kept.
  async loadNotes() {
    const raw = await this.ctx.storage.get('notes')
    if (!Array.isArray(raw)) return []
    const now = Date.now()
    return raw.filter(n => n && cleanNoteKind(n.kind, n.id) && now - (n.at | 0) < NOTE_TTL)
  }
  async receiveNote(request) {
    if (request.method !== 'POST') return json({ok: false, msg: 'Send notes with POST.'}, 405)
    let m
    try { m = await request.json() } catch { return json({ok: false, msg: 'Bad note.'}, 400) }
    if (!cleanNoteKind(m?.kind, m?.id)) return json({ok: false, msg: 'Pick a postcard or a prayer.'}, 400)
    const notes = await this.loadNotes()
    const note = {id: 'n' + Date.now().toString(36) + Math.floor(Math.random() * 1e6).toString(36), kind: m.kind, preset: m.id, at: Date.now()}
    notes.push(note)
    while (notes.length > NOTE_MAX) notes.shift()
    await this.ctx.storage.put('notes', notes)
    // Anyone already in a room with this code gets the note at once.
    this.broadcast({t: 'notes', notes: [note]})
    return json({ok: true})
  }
  send(ws, msg) {
    try { ws.send(JSON.stringify(msg)) } catch {}
  }
  broadcast(msg, exceptWs = null) {
    const data = JSON.stringify(msg)
    for (const p of this.players()) {
      if (p.ws === exceptWs) continue
      try { p.ws.send(data) } catch {}
    }
  }

  // Friendly preset names, no typing chat. A wanted name is used when it is
  // free, else the first free preset name, else a plain fallback.
  pickLabel(want) {
    const taken = new Set()
    for (const p of this.allInfos()) taken.add(p.info.ask ? p.info.ask.label : p.info.label)
    if (NAMES.includes(want) && !taken.has(want)) return want
    for (const n of NAMES) if (!taken.has(n)) return n
    let n = this.players().length + this.pendings().length + 1
    while (taken.has('Friend ' + n)) n++
    return 'Friend ' + n
  }

  joinedMessage(id, host, label, color, hostLabel, peers, notes = [], busy = false) {
    const s = this.state
    return {t: 'joined', code: s.code, id, host, label, color, hostLabel, peers, feast: s.feast, team: s.team, together: s.together, home: s.home, boat: s.boat, project: s.project, watch: s.watch, notes, busy}
  }

  async webSocketMessage(ws, raw) {
    let m
    try { m = JSON.parse(typeof raw === 'string' ? raw : new TextDecoder().decode(raw)) } catch { return }
    if (!m || typeof m.t !== 'string') return
    const info = this.info(ws)

    if (m.t === 'create') {
      if (info && (info.id || info.ask)) return
      if (!this.state.code || this.hostWs()) return
      const c = {id: 'p1', label: this.pickLabel(m.name), color: COLORS.p1, style: cleanStyle(m.style), x: 0, z: 0, yaw: 0, pose: -1, here: '', lastSay: 0}
      ws.serializeAttachment(c)
      const notes = await this.loadNotes(), busy = await this.busyNow()
      this.send(ws, this.joinedMessage(c.id, true, c.label, c.color, c.label, [], notes, busy))
      return
    }

    if (m.t === 'join') {
      if (info && (info.id || info.ask)) return
      const code = String(m.code || '').toUpperCase().replace(/[^A-Z]/g, '').slice(0, 4)
      const host = this.hostWs()
      if (!this.state.code || code !== this.state.code || !host) { this.send(ws, {t: 'error', msg: 'No room with that code. Check the letters.'}); return }
      if (this.players().length >= MAX_PLAYERS) { this.send(ws, {t: 'error', msg: 'This room is full (4 players).'}); return }
      if (this.pendings().length >= MAX_PENDING) { this.send(ws, {t: 'error', msg: 'The room is busy. Try again in a moment.'}); return }
      // The guest waits here until the host says Allow.
      this.state.nextAsk = (this.state.nextAsk | 0) + 1
      const askId = 'q' + this.state.nextAsk
      await this.save()
      const label = this.pickLabel(m.name)
      const ask = {id: askId, label, style: cleanStyle(m.style)}
      ws.serializeAttachment({ask})
      this.send(ws, {t: 'waiting'})
      this.send(host.ws, {t: 'ask', id: askId, label, style: {...ask.style}})
      return
    }

    if (m.t === 'allow') {
      if (!info || !info.id || info.id !== this.state.hostId) return
      const askId = typeof m.id === 'string' ? m.id : ''
      const guest = this.pendings().find(p => p.info.ask.id === askId)
      if (!guest) return
      if (!m.ok) {
        guest.ws.serializeAttachment({})
        this.send(guest.ws, {t: 'error', msg: 'The host did not let you in this time.'})
        return
      }
      if (this.players().length >= MAX_PLAYERS) {
        guest.ws.serializeAttachment({})
        this.send(guest.ws, {t: 'error', msg: 'This room is full (4 players).'})
        return
      }
      this.state.nextId = (this.state.nextId | 0) + 1
      const id = 'p' + this.state.nextId
      const ask = guest.info.ask
      const existing = this.players().map(p => peerOf(p.info))
      const hostLabel = this.players().find(p => p.info.id === this.state.hostId)?.info.label || ''
      const c = {id, label: ask.label, color: COLORS[id] || COLORS.p2, style: {...ask.style}, x: 0, z: 0, yaw: 0, pose: -1, here: '', lastSay: 0}
      guest.ws.serializeAttachment(c)
      await this.save()
      const notes = await this.loadNotes(), busy = await this.busyNow()
      this.send(guest.ws, this.joinedMessage(id, false, c.label, c.color, hostLabel, existing, notes, busy))
      this.broadcast({t: 'peer-join', id, label: c.label, color: c.color, pose: -1, here: '', style: {...c.style}}, guest.ws)
      return
    }

    if (!info || !info.id) return
    const host = info.id === this.state.hostId

    if (m.t === 'move') {
      const x = Number(m.x), z = Number(m.z), yaw = Number(m.yaw)
      if (!Number.isFinite(x) || !Number.isFinite(z) || !Number.isFinite(yaw)) return
      if (Math.abs(x) > 1600 || Math.abs(z) > 1600) return
      const next = {
        ...info,
        x: Math.round(x * 1000) / 1000,
        z: Math.round(z * 1000) / 1000,
        yaw: Math.round(yaw * 1000) / 1000,
        pose: Number.isInteger(m.pose) && m.pose >= -1 && m.pose <= 5 ? m.pose : -1,
        here: typeof m.here === 'string' && /^[a-z]{1,12}$/.test(m.here) ? m.here : ''
      }
      ws.serializeAttachment(next)
      this.broadcast({t: 'move', id: info.id, x: next.x, z: next.z, yaw: next.yaw, pose: next.pose, here: next.here}, ws)
      return
    }

    if (m.t === 'together') {
      if (!TOGETHER_KINDS.includes(m.id)) return
      const step = Number.isInteger(m.step) && m.step >= 0 && m.step <= 8 ? m.step : 0
      this.state.together = {id: m.id, step, done: !!m.done}
      await this.save()
      this.broadcast({t: 'together', ...this.state.together})
      return
    }

    if (m.t === 'home') {
      if (!host) return
      const active = cleanHome(m.active)
      if (!active) return
      this.state.home = active
      await this.save()
      this.broadcast({t: 'home', active})
      return
    }

    if (m.t === 'boat-start') {
      if (!host) return
      this.state.boat = {goal: Math.max(4, this.players().length * 2), caught: {}, done: false}
      await this.save()
      this.broadcast({t: 'boat', boat: {...this.state.boat}, start: true})
      return
    }

    if (m.t === 'boat-catch') {
      const b = this.state.boat
      if (!b || b.done) return
      const mine = Number.isInteger(b.caught[info.id]) && b.caught[info.id] >= 0 ? b.caught[info.id] : 0
      if (mine >= 99) return
      b.caught[info.id] = mine + 1
      const total = Object.values(b.caught).reduce((a, n) => a + (Number(n) || 0), 0)
      if (total >= b.goal) b.done = true
      await this.save()
      this.broadcast({t: 'boat', boat: {goal: b.goal, caught: {...b.caught}, done: b.done}})
      return
    }

    if (m.t === 'project-start') {
      if (!host) return
      const p = PROJECTS[m.id]
      if (!p) return
      this.state.project = {id: m.id, coal: 0, money: 0, done: false}
      await this.save()
      this.broadcast({t: 'project', project: this.state.project})
      return
    }

    if (m.t === 'project-give') {
      const pr = this.state.project
      if (!pr || pr.done) return
      const cost = PROJECTS[pr.id]
      if (!cost) return
      const coal = intIn(m.coal, 1000) ?? 0
      const money = intIn(m.money, 1000) ?? 0
      const acceptedCoal = Math.min(coal, Math.max(0, cost.coal - pr.coal))
      const acceptedMoney = Math.min(money, Math.max(0, cost.money - pr.money))
      if (acceptedCoal + acceptedMoney <= 0) return
      pr.coal += acceptedCoal
      pr.money += acceptedMoney
      if (pr.coal >= cost.coal && pr.money >= cost.money) pr.done = true
      await this.save()
      this.broadcast({t: 'project', project: pr, by: info.id, acceptedCoal, acceptedMoney})
      return
    }

    if (m.t === 'watch-start') {
      if (!host) return
      let id = null
      if (m.kind === 'story') id = intIn(m.id, STORY_COUNT - 1)
      else if (m.kind === 'hymn') id = intIn(m.id, HYMN_COUNT - 1)
      if (id == null) return
      this.state.watch = {kind: m.kind, id, index: 0}
      await this.save()
      this.broadcast({t: 'watch', watch: this.state.watch})
      return
    }

    if (m.t === 'watch-step') {
      if (!host || !this.state.watch || this.state.watch.kind !== 'story') return
      const index = intIn(m.index, STORY_COUNT - 1)
      if (index == null) return
      this.state.watch = {...this.state.watch, index}
      await this.save()
      this.broadcast({t: 'watch', watch: this.state.watch})
      return
    }

    if (m.t === 'watch-end') {
      if (!host || !this.state.watch) return
      this.state.watch = null
      await this.save()
      this.broadcast({t: 'watch', watch: null})
      return
    }

    if (m.t === 'travel') {
      if (!host) return
      const site = typeof m.site === 'string' ? m.site : ''
      if (!/^[a-z0-9_]{1,24}$/.test(site)) return
      this.broadcast({t: 'travel', site, by: info.label}, ws)
      return
    }

    if (m.t === 'team-start') {
      if (!host || !TEAM_GAMES.includes(m.game)) return
      const mode = m.mode === 'versus' ? 'versus' : 'team'
      this.state.team = {game: m.game, mode, round: ((this.state.team?.round) || 0) + 1, scores: {}, done: []}
      await this.save()
      this.broadcast({t: 'team', team: this.state.team})
      return
    }

    if (m.t === 'team-score') {
      const t = this.state.team
      if (!t || t.game !== m.game || !TEAM_GAMES.includes(m.game)) return
      const score = Math.max(0, Math.min(100000, Math.round(Number(m.score) || 0)))
      if (m.add) t.scores[info.id] = Math.min(9999999, (t.scores[info.id] || 0) + score)
      else t.scores[info.id] = score
      if (m.done && !t.done.includes(info.id)) t.done.push(info.id)
      await this.save()
      this.broadcast({t: 'team', team: t})
      return
    }

    if (m.t === 'style') {
      const style = cleanStyle(m.style)
      ws.serializeAttachment({...info, style})
      this.broadcast({t: 'peer-style', id: info.id, style: {...style}}, ws)
      return
    }

    if (m.t === 'say') {
      const phrase = PHRASES[m.key]
      if (!phrase) return
      const now = Date.now()
      if (now - (info.lastSay || 0) < 400) return
      ws.serializeAttachment({...info, lastSay: now})
      this.broadcast({t: 'say', id: info.id, label: info.label, phrase})
      return
    }

    if (m.t === 'feast') {
      const fsel = Number(m.fsel), fstep = Number(m.fstep)
      if (!Number.isInteger(fsel) || fsel < 0 || fsel > 4) return
      if (!Number.isInteger(fstep) || fstep < 0 || fstep > 6) return
      this.state.feast = {fsel, fstep, fdone: !!m.fdone}
      await this.save()
      this.broadcast({t: 'feast', ...this.state.feast})
      return
    }

    if (m.t === 'leave' || m.t === 'close') {
      await this.leave(ws)
      try { ws.close(1000, 'left') } catch {}
    }
  }

  async leave(ws) {
    const info = this.info(ws)
    if (!info) return
    if (info.ask) {
      // A guest who is still waiting for the host to answer is not in the room yet.
      ws.serializeAttachment({})
      const host = this.hostWs()
      if (host) this.send(host.ws, {t: 'ask-gone', id: info.ask.id})
      return
    }
    if (!info.id) return
    const id = info.id
    ws.serializeAttachment({})
    if (id === this.state.hostId) {
      // The host can close the room at once.
      for (const p of this.allInfos()) {
        if (p.ws === ws) continue
        p.ws.serializeAttachment({})
        if (p.info.ask) {
          this.send(p.ws, {t: 'error', msg: 'The host closed the room.'})
        } else if (p.info.id) {
          this.send(p.ws, {t: 'closed'})
          try { p.ws.close(1000, 'closed') } catch {}
        }
      }
      try { ws.close(1000, 'closed') } catch {}
      await this.reset()
      return
    }
    if (this.state.team) {
      delete this.state.team.scores[id]
      this.state.team.done = (this.state.team.done || []).filter(x => x !== id)
      await this.save()
      this.broadcast({t: 'team', team: this.state.team})
    }
    this.broadcast({t: 'peer-left', id})
    if (!this.players().length) await this.reset()
  }

  async webSocketClose(ws) {
    await this.leave(ws)
  }

  async webSocketError(ws) {
    try { ws.close(1011, 'error') } catch {}
    await this.leave(ws)
  }
}
