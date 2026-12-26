// Co-op Valley local room server (free tools only: Node.js + ws).
// 4 players per room, 4-letter room code, no accounts.
// No typing chat: only preset kind phrases and cheers are allowed.
// Same messages and HTTP /note route as the Cloudflare room server.
import http from 'node:http'
import {WebSocketServer} from 'ws'

const PORT = Number(process.env.COOP_PORT || 8787)
const HOST = process.env.COOP_HOST || '127.0.0.1'
const MAX_PLAYERS = 4
const MAX_PENDING = 8
const CODE_LETTERS = 'ABCDEFGHJKLMNPQRSTUVWXYZ'
const PHRASES = {thanks: 'Thank you!', go: "Let's go!", peace: 'Peace be with you!', cheer: 'Hooray!', again: 'Again!', nice: 'Nice one!', yay: 'Yay!', photo: 'Photo time!'}
const TEAM_GAMES = ['pinball', 'race', 'fish']
const TOGETHER_KINDS = ['pie', 'tea', 'lantern', 'picnic', 'stars']
// Preset notes only: children pick from a short list and never type a message.
const NOTE_PRESETS = {
  postcard: ['p1', 'p2', 'p3', 'p4', 'p5', 'p6'],
  prayer: ['r1', 'r2', 'r3', 'r4', 'r5', 'r6']
}
const NOTE_MAX = 10
const NOTE_TTL = 7 * 24 * 60 * 60 * 1000
// New rooms per UTC day. A gentle guard like the Cloudflare server's;
// set COOP_DAILY_CAP to try the busy message or the pause in tests.
const DAILY_ROOM_CAP = Math.max(1, Number(process.env.COOP_DAILY_CAP || 5000))
const BUSY_AT = 0.8
const BUSY_MSG = 'Co-op is resting for today. Rooms open again tomorrow. Offline play still works.'
const CORS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
  'Access-Control-Allow-Headers': 'content-type'
}
const utcDay = () => new Date().toISOString().slice(0, 10)
function cleanNoteKind(kind, id) {
  const list = NOTE_PRESETS[kind]
  return Array.isArray(list) && typeof id === 'string' && list.includes(id)
}
// Notes wait in memory until they expire (7 days) or roll off (10 per code).
const notes = new Map()
function loadNotes(code) {
  const now = Date.now()
  const list = (notes.get(code) || []).filter(n => cleanNoteKind(n.kind, n.preset) && now - n.at < NOTE_TTL)
  if (list.length) notes.set(code, list)
  else notes.delete(code)
  return list
}
function dayGuard() {
  const day = utcDay()
  if (!globalThis.jvDay || globalThis.jvDay.day !== day) globalThis.jvDay = {day, rooms: 0}
  return globalThis.jvDay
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

// Friendly preset names, no typing chat. A wanted name is used when it is free,
// else the first free preset name, else a plain fallback.
function pickLabel(room, want) {
  const taken = new Set([...room.clients.values()].map(c => c.label))
  for (const p of room.pending?.values() || []) taken.add(p.label)
  if (NAMES.includes(want) && !taken.has(want)) return want
  for (const n of NAMES) if (!taken.has(n)) return n
  let n = room.clients.size + (room.pending?.size || 0) + 1
  while (taken.has('Friend ' + n)) n++
  return 'Friend ' + n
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
function peerStyle(c) { return {style: {...c.style}} }

const rooms = new Map()
const busyNow = () => dayGuard().rooms >= Math.ceil(DAILY_ROOM_CAP * BUSY_AT)

function roomCode() {
  let code = ''
  for (let i = 0; i < 4; i++) code += CODE_LETTERS[Math.floor(Math.random() * CODE_LETTERS.length)]
  return code
}

function send(ws, msg) {
  if (ws.readyState === 1) ws.send(JSON.stringify(msg))
}

function broadcast(room, msg, exceptId = null) {
  const data = JSON.stringify(msg)
  for (const c of room.clients.values()) {
    if (c.id !== exceptId && c.ws.readyState === 1) c.ws.send(data)
  }
}

function peer(c) {
  return {id: c.id, label: c.label, x: c.x, z: c.z, yaw: c.yaw, pose: c.pose ?? -1, color: c.color, here: c.here || '', ...peerStyle(c)}
}

function leave(ws) {
  // A guest who is still waiting for the host to answer is not in the room yet.
  if (ws._pending) {
    const {room, id} = ws._pending
    ws._pending = null
    const p = room.pending?.get(id)
    if (p) {
      room.pending.delete(id)
      const host = room.clients.get(room.hostId)
      if (host) send(host.ws, {t: 'ask-gone', id})
    }
  }
  const room = ws._room
  if (!room) return
  const id = ws._id
  ws._room = null
  room.clients.delete(id)
  if (id === room.hostId) {
    // The host can close the room at once.
    for (const p of room.pending?.values() || []) {
      if (p.ws._pending) p.ws._pending = null
      send(p.ws, {t: 'error', msg: 'The host closed the room.'})
    }
    room.pending?.clear()
    for (const c of room.clients.values()) {
      send(c.ws, {t: 'closed'})
      c.ws._room = null
    }
    room.clients.clear()
    rooms.delete(room.code)
    // Notes for the code are kept until they expire.
    return
  }
  if (room.team) {
    delete room.team.scores[id]
    room.team.done = room.team.done.filter(x => x !== id)
    broadcast(room, {t: 'team', team: room.team})
  }
  broadcast(room, {t: 'peer-left', id})
  if (room.clients.size === 0) rooms.delete(room.code)
}

function sendJson(res, status, body) {
  res.writeHead(status, {'content-type': 'application/json; charset=utf-8', ...CORS})
  res.end(JSON.stringify(body))
}
// Small HTTP side: POST /note sends a preset postcard or prayer to a room code.
const server = http.createServer((req, res) => {
  const url = new URL(req.url || '/', 'http://localhost')
  if (req.method === 'OPTIONS') { res.writeHead(204, CORS); res.end(); return }
  if (url.pathname === '/note') {
    if (req.method !== 'POST') return sendJson(res, 405, {ok: false, msg: 'Send notes with POST.'})
    let raw = ''
    let tooBig = false
    req.on('data', chunk => { raw += chunk; if (raw.length > 4000) { tooBig = true; req.destroy() } })
    req.on('end', () => {
      if (tooBig) return sendJson(res, 400, {ok: false, msg: 'Bad note.'})
      let m
      try { m = JSON.parse(raw) } catch { return sendJson(res, 400, {ok: false, msg: 'Bad note.'}) }
      const code = String(m?.code || '').toUpperCase().replace(/[^A-Z]/g, '').slice(0, 4)
      if (code.length !== 4) return sendJson(res, 400, {ok: false, msg: 'Type the 4-letter room code.'})
      if (!cleanNoteKind(m?.kind, m?.id)) return sendJson(res, 400, {ok: false, msg: 'Pick a postcard or a prayer.'})
      const list = loadNotes(code)
      const note = {id: 'n' + Date.now().toString(36) + Math.floor(Math.random() * 1e6).toString(36), kind: m.kind, preset: m.id, at: Date.now()}
      list.push(note)
      while (list.length > NOTE_MAX) list.shift()
      notes.set(code, list)
      const room = rooms.get(code)
      if (room) broadcast(room, {t: 'notes', notes: [note]})
      sendJson(res, 200, {ok: true})
    })
    return
  }
  res.writeHead(200, {'content-type': 'text/plain; charset=utf-8', ...CORS})
  res.end('Jubilee Valley Co-op Valley room server. Open the game to play.\n')
})
server.on('error', err => {
  if (err.code === 'EADDRINUSE') console.error(`Port ${PORT} is busy. Stop the other room server, or run with COOP_PORT=8788 and open the game with ?coop=ws://127.0.0.1:8788`)
  else console.error(err.message)
  process.exit(1)
})
const wss = new WebSocketServer({server})

wss.on('connection', ws => {
  ws.isAlive = true
  ws.on('pong', () => { ws.isAlive = true })

  ws.on('message', raw => {
    let m
    try { m = JSON.parse(String(raw)) } catch { return }
    if (!m || typeof m.t !== 'string') return

    if (m.t === 'create') {
      if (ws._room || ws._pending) return
      const guard = dayGuard()
      if (guard.rooms >= DAILY_ROOM_CAP) { send(ws, {t: 'error', msg: BUSY_MSG}); return }
      guard.rooms++
      let code = roomCode()
      while (rooms.has(code)) code = roomCode()
      const room = {code, hostId: 'p1', nextId: 1, nextAsk: 0, clients: new Map(), pending: new Map(), feast: null, team: null, together: null, home: null, boat: null, project: null, watch: null}
      rooms.set(code, room)
      ws._room = room
      ws._id = 'p1'
      const c = {id: 'p1', label: pickLabel(room, m.name), color: COLORS.p1, style: cleanStyle(m.style), ws, x: 0, z: 0, yaw: 0, pose: -1, here: '', lastSay: 0}
      room.clients.set(c.id, c)
      send(ws, {t: 'joined', code, id: c.id, host: true, label: c.label, color: c.color, hostLabel: c.label, peers: [], feast: room.feast, team: room.team, together: room.together, home: room.home, boat: room.boat, project: room.project, watch: room.watch, notes: loadNotes(code), busy: busyNow()})
      console.log(`Room ${code} opened by ${c.label}`)
      return
    }

    if (m.t === 'join') {
      if (ws._room || ws._pending) return
      const code = String(m.code || '').toUpperCase().replace(/[^A-Z]/g, '').slice(0, 4)
      const room = rooms.get(code)
      if (!room) { send(ws, {t: 'error', msg: 'No room with that code. Check the letters.'}); return }
      if (room.clients.size >= MAX_PLAYERS) { send(ws, {t: 'error', msg: 'This room is full (4 players).'}); return }
      if (room.pending.size >= MAX_PENDING) { send(ws, {t: 'error', msg: 'The room is busy. Try again in a moment.'}); return }
      const host = room.clients.get(room.hostId)
      if (!host) { send(ws, {t: 'error', msg: 'No room with that code. Check the letters.'}); return }
      // The guest waits here until the host says Allow.
      const askId = 'q' + (++room.nextAsk)
      const label = pickLabel(room, m.name)
      const pending = {id: askId, label, style: cleanStyle(m.style), ws}
      room.pending.set(askId, pending)
      ws._pending = {room, id: askId}
      send(ws, {t: 'waiting'})
      send(host.ws, {t: 'ask', id: askId, label, style: {...pending.style}})
      console.log(`Room ${code}: ${label} asks to join`)
      return
    }

    if (m.t === 'allow') {
      const room = ws._room
      if (!room || ws._id !== room.hostId) return
      const askId = typeof m.id === 'string' ? m.id : ''
      const p = room.pending.get(askId)
      if (!p) return
      room.pending.delete(askId)
      if (!m.ok) {
        if (p.ws._pending) p.ws._pending = null
        send(p.ws, {t: 'error', msg: 'The host did not let you in this time.'})
        console.log(`Room ${room.code}: the host did not let ${p.label} in`)
        return
      }
      if (p.ws.readyState !== 1) return
      if (room.clients.size >= MAX_PLAYERS) {
        if (p.ws._pending) p.ws._pending = null
        send(p.ws, {t: 'error', msg: 'This room is full (4 players).'})
        return
      }
      room.nextId++
      const id = 'p' + room.nextId
      const label = p.label
      const c = {id, label, color: COLORS[id] || COLORS.p2, style: {...p.style}, ws: p.ws, x: 0, z: 0, yaw: 0, pose: -1, here: '', lastSay: 0}
      const existing = [...room.clients.values()].map(peer)
      const hostLabel = room.clients.get(room.hostId)?.label || ''
      room.clients.set(id, c)
      p.ws._pending = null
      p.ws._room = room
      p.ws._id = id
      send(p.ws, {t: 'joined', code: room.code, id, host: false, label, color: c.color, hostLabel, peers: existing, feast: room.feast, team: room.team, together: room.together, home: room.home, boat: room.boat, project: room.project, watch: room.watch, notes: loadNotes(room.code), busy: busyNow()})
      broadcast(room, {t: 'peer-join', id, label, color: c.color, pose: -1, here: '', style: {...c.style}}, id)
      console.log(`Room ${room.code}: ${label} joined (${room.clients.size}/${MAX_PLAYERS})`)
      return
    }

    const room = ws._room
    if (!room) return
    const c = room.clients.get(ws._id)
    if (!c) return

    if (m.t === 'move') {
      const x = Number(m.x), z = Number(m.z), yaw = Number(m.yaw)
      if (!Number.isFinite(x) || !Number.isFinite(z) || !Number.isFinite(yaw)) return
      if (Math.abs(x) > 1600 || Math.abs(z) > 1600) return
      c.x = Math.round(x * 1000) / 1000
      c.z = Math.round(z * 1000) / 1000
      c.yaw = Math.round(yaw * 1000) / 1000
      c.pose = Number.isInteger(m.pose) && m.pose >= -1 && m.pose <= 5 ? m.pose : -1
      c.here = typeof m.here === 'string' && /^[a-z]{1,12}$/.test(m.here) ? m.here : ''
      broadcast(room, {t: 'move', id: c.id, x: c.x, z: c.z, yaw: c.yaw, pose: c.pose, here: c.here}, c.id)
      return
    }

    if (m.t === 'together') {
      if (!TOGETHER_KINDS.includes(m.id)) return
      const step = Number.isInteger(m.step) && m.step >= 0 && m.step <= 8 ? m.step : 0
      room.together = {id: m.id, step, done: !!m.done}
      broadcast(room, {t: 'together', ...room.together})
      return
    }

    if (m.t === 'home') {
      if (c.id !== room.hostId) return
      const active = cleanHome(m.active)
      if (!active) return
      room.home = active
      broadcast(room, {t: 'home', active})
      return
    }

    if (m.t === 'boat-start') {
      if (c.id !== room.hostId) return
      room.boat = {goal: Math.max(4, room.clients.size * 2), caught: {}, done: false}
      broadcast(room, {t: 'boat', boat: {...room.boat}, start: true})
      return
    }

    if (m.t === 'boat-catch') {
      const b = room.boat
      if (!b || b.done) return
      const mine = Number.isInteger(b.caught[c.id]) && b.caught[c.id] >= 0 ? b.caught[c.id] : 0
      if (mine >= 99) return
      b.caught[c.id] = mine + 1
      const total = Object.values(b.caught).reduce((a, n) => a + (Number(n) || 0), 0)
      if (total >= b.goal) b.done = true
      broadcast(room, {t: 'boat', boat: {goal: b.goal, caught: {...b.caught}, done: b.done}})
      return
    }

    if (m.t === 'project-start') {
      if (c.id !== room.hostId) return
      const p = PROJECTS[m.id]
      if (!p) return
      room.project = {id: m.id, coal: 0, money: 0, done: false}
      broadcast(room, {t: 'project', project: room.project})
      return
    }

    if (m.t === 'project-give') {
      const pr = room.project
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
      broadcast(room, {t: 'project', project: pr, by: c.id, acceptedCoal, acceptedMoney})
      return
    }

    if (m.t === 'watch-start') {
      if (c.id !== room.hostId) return
      let id = null
      if (m.kind === 'story') id = intIn(m.id, STORY_COUNT - 1)
      else if (m.kind === 'hymn') id = intIn(m.id, HYMN_COUNT - 1)
      if (id == null) return
      room.watch = {kind: m.kind, id, index: 0}
      broadcast(room, {t: 'watch', watch: room.watch})
      return
    }

    if (m.t === 'watch-step') {
      if (c.id !== room.hostId || !room.watch || room.watch.kind !== 'story') return
      const index = intIn(m.index, STORY_COUNT - 1)
      if (index == null) return
      room.watch = {...room.watch, index}
      broadcast(room, {t: 'watch', watch: room.watch})
      return
    }

    if (m.t === 'watch-end') {
      if (c.id !== room.hostId || !room.watch) return
      room.watch = null
      broadcast(room, {t: 'watch', watch: null})
      return
    }

    if (m.t === 'travel') {
      if (c.id !== room.hostId) return
      const site = typeof m.site === 'string' ? m.site : ''
      if (!/^[a-z0-9_]{1,24}$/.test(site)) return
      broadcast(room, {t: 'travel', site, by: c.label}, room.hostId)
      return
    }

    if (m.t === 'team-start') {
      if (c.id !== room.hostId || !TEAM_GAMES.includes(m.game)) return
      const mode = m.mode === 'versus' ? 'versus' : 'team'
      room.team = {game: m.game, mode, round: ((room.team?.round) || 0) + 1, scores: {}, done: []}
      broadcast(room, {t: 'team', team: room.team})
      return
    }

    if (m.t === 'team-score') {
      const t = room.team
      if (!t || t.game !== m.game || !TEAM_GAMES.includes(m.game)) return
      const score = Math.max(0, Math.min(100000, Math.round(Number(m.score) || 0)))
      if (m.add) t.scores[c.id] = Math.min(9999999, (t.scores[c.id] || 0) + score)
      else t.scores[c.id] = score
      if (m.done && !t.done.includes(c.id)) t.done.push(c.id)
      broadcast(room, {t: 'team', team: t})
      return
    }

    if (m.t === 'style') {
      c.style = cleanStyle(m.style)
      broadcast(room, {t: 'peer-style', id: c.id, style: {...c.style}}, c.id)
      return
    }

    if (m.t === 'say') {
      const phrase = PHRASES[m.key]
      if (!phrase) return
      const now = Date.now()
      if (now - c.lastSay < 400) return
      c.lastSay = now
      broadcast(room, {t: 'say', id: c.id, label: c.label, phrase})
      return
    }

    if (m.t === 'feast') {
      const fsel = Number(m.fsel), fstep = Number(m.fstep)
      if (!Number.isInteger(fsel) || fsel < 0 || fsel > 4) return
      if (!Number.isInteger(fstep) || fstep < 0 || fstep > 6) return
      room.feast = {fsel, fstep, fdone: !!m.fdone}
      broadcast(room, {t: 'feast', ...room.feast})
      return
    }

    if (m.t === 'leave') { leave(ws); return }
    if (m.t === 'close') { leave(ws); return }
  })

  ws.on('close', () => leave(ws))
  ws.on('error', () => {})
})

const beat = setInterval(() => {
  for (const ws of wss.clients) {
    if (ws.isAlive === false) { ws.terminate(); continue }
    ws.isAlive = false
    ws.ping()
  }
}, 30000)
wss.on('close', () => clearInterval(beat))

server.listen(PORT, HOST, () => {
  console.log(`Co-op Valley room server on ws://${HOST}:${PORT}`)
  console.log('Leave this running. Press Ctrl+C to stop.')
})
