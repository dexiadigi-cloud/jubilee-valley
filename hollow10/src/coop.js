// Co-op Valley local proof: optional online room for 1-4 players.
// No network call is made until the player opens Co-op Valley and creates or joins a room.
// No typing chat: only preset kind phrases and cheers. No accounts, no ads, no tracking.
import {FESTIVALS, completeFestival} from './faithData.mjs'
import {FEST_STEPS} from './faithUI.js'
import {STORY_TITLES, HYMN_TITLES} from './watchList.js'
import {tr} from './i18n.js'

const PHRASES = [
  ['thanks', 'Thank you!'],
  ['go', "Let's go!"],
  ['peace', 'Peace be with you!'],
  ['cheer', 'Hooray!'],
  ['nice', 'Nice one!'],
  ['again', 'Again!'],
  ['yay', 'Yay!'],
  ['photo', 'Photo time!']
]
const TEAM_GAMES = {pinball: 'Lantern Ball', race: 'Mower race', fish: 'Fishing'}
const TEAM_LIST = Object.entries(TEAM_GAMES)
const TOGETHER = [['pie', 'Apple pie'], ['tea', 'Tea party'], ['lantern', 'Lantern walk'], ['picnic', 'Picnic lunch'], ['stars', 'Star walk']]
const NAMES = ['Pip', 'Lark', 'Fern', 'Ollie', 'Sage', 'Bea', 'Kit', 'Wren']
const TOGETHER_NAME = Object.fromEntries(TOGETHER)
const PHRASE_TEXT = Object.fromEntries(PHRASES)
// Preset postcards and prayers for a friend's room code. No free typing.
const NOTE_KINDS = [['postcard', 'Postcard'], ['prayer', 'Prayer']]
const NOTES = {
  postcard: [
    ['p1', 'A happy hello from my valley!'],
    ['p2', 'Thinking of you today. God bless!'],
    ['p3', 'Thank you for playing with me!'],
    ['p4', 'Sending you a smile and a sunny day.'],
    ['p5', 'You are a kind friend. Peace be with you!'],
    ['p6', 'Happy Lord’s Day! Enjoy some rest.']
  ],
  prayer: [
    ['r1', 'Lord, please bless my friend today.'],
    ['r2', 'Thank you, God, for my friends.'],
    ['r3', 'Please give my friend a peaceful day.'],
    ['r4', 'Lord, help my friend and keep them safe.'],
    ['r5', 'Thank you for our families and for rest.'],
    ['r6', 'Please bless our next time together.']
  ]
}
function noteText(kind, preset) {
  const list = NOTES[kind] || []
  const hit = list.find(p => p[0] === preset)
  return hit ? hit[1] : ''
}
// Notes go over a small HTTP route on the same room server (no room needed).
function noteUrl() {
  try {
    const u = new URL(serverUrl(''))
    u.protocol = u.protocol === 'wss:' ? 'https:' : 'http:'
    u.search = ''
    u.hash = ''
    u.pathname = u.pathname.replace(/\/$/, '') + '/note'
    return u.toString()
  } catch { return '' }
}
const SERVER_PORT = 8787
// Hosted Co-op Valley room server (Cloudflare Worker + Durable Object).
// Local pages (localhost / 127.0.0.1) still use the local Node room server.
const COOP_REMOTE = 'wss://jubilee-valley-coop.dexiadigi.workers.dev'
const PROJECTS = {
  bridge: {name: 'South bridge', coal: 4, money: 40},
  orchard: {name: 'Community orchard', coal: 6, money: 65},
  bath: {name: 'Spring boiler', coal: 9, money: 90},
  wheel: {name: 'Jubilee wheel', coal: 15, money: 180}
}
const PROJECT_LIST = Object.entries(PROJECTS)
const COLORS = ['#2f8f86', '#d96e78', '#e0a53a', '#7d6bc4']

function serverUrl(code) {
  let base = ''
  try {
    base = new URLSearchParams(location.search).get('coop') || ''
  } catch {}
  if (!base) {
    const host = location.hostname || ''
    const local = !host || host === '127.0.0.1' || host === 'localhost'
    base = local ? (location.protocol === 'https:' ? 'wss' : 'ws') + '://' + host + ':' + SERVER_PORT : COOP_REMOTE
  }
  if (!code) return base
  return base + (base.includes('?') ? '&' : '?') + 'room=' + encodeURIComponent(code)
}

function mk(tag, cls, text) {
  const e = document.createElement(tag)
  if (cls) e.className = cls
  if (text != null) e.textContent = tr(String(text))
  return e
}

export function createCoop(ctx) {
  const state = {
    ws: null, status: 'idle', code: '', id: '', host: false, label: '', color: '', hostLabel: '',
    peers: new Map(), log: [], error: '', roomFeast: null, pendingFeast: null, team: null, together: null, pendingTogether: null, resultKey: '',
    roomHome: null, boat: null, pendingBoat: null, project: null, projectDoneId: '', watch: null, pendingWatch: null,
    waiting: false, asks: [], notes: [], busy: false, sending: false
  }
  let pendingAction = null, closingSelf = false, sendAcc = 0, panelOpen = false, sentStyle = '', pickMode = 'team', sentHome = '', homeAcc = 0, noteCodeEdited = false

  const root = document.getElementById('coop-layer')
  if (!root) return {tick() {}, feastStep() {}, createRoom() {}, joinRoom() {}, say() {}, startFeast() {}, leaveRoom() {}, startTeam() {}, teamScore() {}, teamAdd() {}, startBoat() {}, boatCatch() {}, startProject() {}, giveProject() {}, startWatch() {}, watchStep() {}, watchEnd() {}, shareHome() {}, travel() { return false }}

  root.textContent = ''
  root.style.display = 'block'
  const tagsEl = mk('div', 'coop-tags')
  root.appendChild(tagsEl)
  const tagEls = new Map()
  const bubbles = {}

  const pill = mk('button', 'coop-pill', 'Co-op Valley')
  pill.type = 'button'
  pill.title = tr('Co-op Valley: play together online')
  root.appendChild(pill)

  const panel = mk('div', 'coop-panel')
  panel.hidden = true
  root.appendChild(panel)

  const head = mk('div', 'coop-head')
  head.appendChild(mk('b', null, 'Co-op Valley'))
  const closeBtn = mk('button', 'coop-x', '×')
  closeBtn.type = 'button'
  closeBtn.setAttribute('aria-label', 'Close')
  head.appendChild(closeBtn)
  panel.appendChild(head)
  const subEl = mk('div', 'coop-sub', 'Rooms for 1–4 friends · no accounts · preset phrases only')
  panel.appendChild(subEl)

  const statusEl = mk('div', 'coop-status')
  const idle = mk('div', 'coop-idle')
  const note = mk('p', 'coop-note', 'Open a room or join a friend. Walk together, keep a shared feast, and play team or head-to-head games. There is no typing chat.')
  const nameRow = mk('div', 'coop-row')
  nameRow.appendChild(mk('span', 'coop-codelabel', 'Your name'))
  const nameSel = mk('select', 'coop-select')
  {
    const auto = mk('option', null, 'Pick for me')
    auto.value = ''
    nameSel.appendChild(auto)
    for (const n of NAMES) {
      const o = mk('option', null, n)
      o.value = n
      nameSel.appendChild(o)
    }
  }
  nameRow.appendChild(nameSel)
  const joinRow = mk('div', 'coop-row')
  const codeInput = mk('input', 'coop-code')
  codeInput.type = 'text'
  codeInput.maxLength = 4
  codeInput.placeholder = tr('4 letters')
  codeInput.autocomplete = 'off'
  codeInput.spellcheck = false
  codeInput.setAttribute('aria-label', tr('4-letter room code'))
  const joinBtn = mk('button', 'coop-btn', 'Join room')
  joinBtn.type = 'button'
  joinRow.append(codeInput, joinBtn)
  const joinNote = mk('div', 'coop-status', '')
  joinNote.hidden = true
  const createBtn = mk('button', 'coop-btn coop-btn-main', 'Create a room')
  createBtn.type = 'button'
  idle.append(note, nameRow, joinRow, joinNote, createBtn, statusEl)
  panel.appendChild(idle)
  // A calm notice on a busy day for the free room server.
  const busyEl = mk('div', 'coop-status coop-busy', '')
  busyEl.hidden = true
  panel.appendChild(busyEl)

  // Couch play: two friends share one device and take turns.
  const couch = mk('div', 'coop-couch')
  couch.style.cssText = 'border-top:1px solid #eadfca;margin-top:6px;padding-top:5px'
  couch.appendChild(mk('div', 'coop-label', 'Couch play · 2 players, one device'))
  const couchRow = mk('div', 'coop-row')
  for (const [id, label] of [['pinball', 'Lantern Ball'], ['race', 'Mower race']]) {
    const b = mk('button', 'coop-btn', label)
    b.type = 'button'
    b.dataset.couch = id
    b.addEventListener('click', () => { b.blur(); openPanel(false); ctx.startCouch?.(id) })
    couchRow.appendChild(b)
  }
  couch.appendChild(couchRow)
  panel.appendChild(couch)

  const live = mk('div', 'coop-live')
  const codeRow = mk('div', 'coop-coderow')
  codeRow.appendChild(mk('span', 'coop-codelabel', 'Room code'))
  const codeEl = mk('strong', 'coop-codebig', '')
  codeRow.appendChild(codeEl)
  live.appendChild(codeRow)
  const inviteRow = mk('div', 'coop-row')
  const inviteBtn = mk('button', 'coop-btn', 'Copy invite link')
  inviteBtn.type = 'button'
  inviteRow.appendChild(inviteBtn)
  const inviteNote = mk('div', 'coop-status', '')
  live.append(inviteRow, inviteNote)
  const roleEl = mk('div', 'coop-role', '')
  const playersEl = mk('div', 'coop-players', '')
  live.append(roleEl, playersEl)
  // Host approval: friends wait here until the host lets them in.
  const askBox = mk('div', 'coop-asks', '')
  askBox.style.cssText = 'display:flex;flex-direction:column;gap:4px;margin:5px 0'
  live.appendChild(askBox)
  const sayLabel = mk('div', 'coop-label', 'Kind words')
  live.appendChild(sayLabel)
  const sayRow = mk('div', 'coop-sayrow')
  for (const [key, text] of PHRASES) {
    const b = mk('button', 'coop-btn coop-say', text)
    b.type = 'button'
    b.dataset.key = key
    b.addEventListener('click', () => { b.blur(); say(key) })
    sayRow.appendChild(b)
  }
  live.appendChild(sayRow)
  const feastLabel = mk('div', 'coop-label', 'Keep a feast together')
  live.appendChild(feastLabel)
  const feastRow = mk('div', 'coop-row')
  const feastSel = mk('select', 'coop-select')
  FESTIVALS.forEach((fv, i) => {
    const o = mk('option', null, fv.name)
    o.value = String(i)
    feastSel.appendChild(o)
  })
  const feastBtn = mk('button', 'coop-btn', 'Start a feast')
  feastBtn.type = 'button'
  feastRow.append(feastSel, feastBtn)
  live.appendChild(feastRow)
  const togetherLabel = mk('div', 'coop-label', 'Do together (one button)')
  const togetherRow = mk('div', 'coop-row coop-togetherrow')
  const togetherSel = mk('select', 'coop-select')
  for (const [id, label] of TOGETHER) {
    const o = mk('option', null, label)
    o.value = id
    togetherSel.appendChild(o)
  }
  const togetherBtn = mk('button', 'coop-btn', 'Start together')
  togetherBtn.type = 'button'
  togetherRow.append(togetherSel, togetherBtn)
  const togetherEl = mk('div', 'coop-status coop-together', '')
  live.append(togetherLabel, togetherRow, togetherEl)

  // Live shared boat fishing.
  const boatLabel = mk('div', 'coop-label', 'Fish together (live)')
  const boatRow = mk('div', 'coop-row')
  const boatBtn = mk('button', 'coop-btn', 'Start boat fishing')
  boatBtn.type = 'button'
  boatRow.appendChild(boatBtn)
  const boatEl = mk('div', 'coop-status', '')
  live.append(boatLabel, boatRow, boatEl)

  // Shared town project: everyone can give coal and talents to one build.
  const projectLabel = mk('div', 'coop-label', 'Build together')
  const projectRow = mk('div', 'coop-row')
  const projectSel = mk('select', 'coop-select')
  for (const [id, p] of PROJECT_LIST) {
    const o = mk('option', null, p.name)
    o.value = id
    projectSel.appendChild(o)
  }
  const projectBtn = mk('button', 'coop-btn', 'Start project')
  projectBtn.type = 'button'
  projectRow.append(projectSel, projectBtn)
  const projectEl = mk('div', 'coop-status', '')
  const projectGive = mk('button', 'coop-btn', 'Give what I can')
  projectGive.type = 'button'
  projectGive.hidden = true
  live.append(projectLabel, projectRow, projectEl, projectGive)

  // Watch together: a story night or hymn sing led by the host.
  const watchLabel = mk('div', 'coop-label', 'Watch together')
  const watchKindRow = mk('div', 'coop-row')
  const watchKindSel = mk('select', 'coop-select')
  {
    const story = mk('option', null, 'Story night')
    story.value = 'story'
    const hymn = mk('option', null, 'Hymn sing')
    hymn.value = 'hymn'
    watchKindSel.append(story, hymn)
  }
  watchKindRow.appendChild(watchKindSel)
  const watchRow = mk('div', 'coop-row')
  const watchSel = mk('select', 'coop-select')
  const watchBtn = mk('button', 'coop-btn', 'Start watching')
  watchBtn.type = 'button'
  const watchEndBtn = mk('button', 'coop-btn', 'End watching')
  watchEndBtn.type = 'button'
  watchEndBtn.hidden = true
  watchRow.append(watchSel, watchBtn)
  const watchEl = mk('div', 'coop-status', '')
  live.append(watchLabel, watchKindRow, watchRow, watchEndBtn, watchEl)
  function fillWatchItems() {
    const list = watchKindSel.value === 'hymn' ? HYMN_TITLES : STORY_TITLES
    watchSel.textContent = ''
    list.forEach((title, i) => {
      const o = mk('option', null, title)
      o.value = String(i)
      watchSel.appendChild(o)
    })
  }
  fillWatchItems()
  const teamLabel = mk('div', 'coop-label', 'Co-op games')
  const modeRow = mk('div', 'coop-row coop-modes')
  const teamModeBtns = {}
  for (const [key, label] of [['team', 'Team score'], ['versus', 'Head-to-head']]) {
    const b = mk('button', 'coop-btn coop-mode-btn', label)
    b.type = 'button'
    b.dataset.mode = key
    b.addEventListener('click', () => { b.blur(); pickMode = key; render() })
    modeRow.appendChild(b)
    teamModeBtns[key] = b
  }
  const teamRow = mk('div', 'coop-row')
  for (const [key, label] of TEAM_LIST) {
    const b = mk('button', 'coop-btn coop-team-btn', label)
    b.type = 'button'
    b.dataset.game = key
    b.addEventListener('click', () => { b.blur(); startTeam(key) })
    teamRow.appendChild(b)
  }
  const teamEl = mk('div', 'coop-status coop-team', '')
  const finishBtn = mk('button', 'coop-btn coop-finish', 'Finish my run')
  finishBtn.type = 'button'
  finishBtn.hidden = true
  finishBtn.addEventListener('click', () => { finishBtn.blur(); finishTeam() })
  live.append(teamLabel, modeRow, teamRow, teamEl, finishBtn)
  const liveStatus = mk('div', 'coop-status')
  live.appendChild(liveStatus)
  const logEl = mk('div', 'coop-log')
  live.appendChild(logEl)
  const leaveBtn = mk('button', 'coop-btn coop-leave', 'Leave room')
  leaveBtn.type = 'button'
  live.appendChild(leaveBtn)
  panel.appendChild(live)

  function send(msg) {
    if (state.ws && state.ws.readyState === 1) {
      state.ws.send(JSON.stringify(msg))
      return true
    }
    return false
  }

  function localStyle() {
    const s = ctx.state || {}
    return {look: s.look || 'boy', hair: s.hair | 0, outfit: s.outfit | 0, tint: s.tint | 0, hat: s.hat | 0}
  }
  function styleKey(st) { return [st.look, st.hair, st.outfit, st.tint, st.hat].join('/') }
  function localStyleMsg() { return {t: 'style', style: localStyle()} }

  function render() {
    const on = state.status === 'connected'
    pill.textContent = tr(on ? 'Co-op · ' + state.code : 'Co-op Valley')
    pill.classList.toggle('on', on)
    idle.hidden = on
    live.hidden = !on
    subEl.hidden = on
    // Keep Couch play inside the visible area: after Create a room offline,
    // or above the pinned Leave room button when connected.
    if (on) live.insertBefore(couch, leaveBtn)
    else idle.insertBefore(couch, statusEl)
    statusEl.textContent = state.error ? tr(state.error) : (state.status === 'connecting' ? tr('Connecting to the room server…') : state.status === 'waiting' ? tr('Waiting for the host to let you in…') : '')
    statusEl.className = 'coop-status' + (state.error ? ' err' : '')
    busyEl.textContent = state.busy ? tr('Co-op is busy today. Rooms may pause until tomorrow. Offline play still works.') : ''
    busyEl.hidden = !state.busy
    notesGotLabel.hidden = !state.notes.length
    notesGotEl.hidden = !state.notes.length
    notesGotEl.textContent = state.notes.slice(-6).map(n => tr(noteLabel(n.kind)) + ': ' + tr(noteText(n.kind, n.preset))).join('\n')
    if (on) {
      if (!noteCodeEdited) noteCode.value = state.code
      codeEl.textContent = state.code
      inviteRow.hidden = !state.host
      inviteNote.hidden = !state.host || !inviteNote.textContent
      askBox.textContent = ''
      askBox.hidden = !state.host || !state.asks.length
      for (const a of state.asks) {
        const row = mk('div', 'coop-row')
        row.style.cssText = 'background:#eef5ea;border-radius:11px;padding:5px 8px;justify-content:space-between'
        row.appendChild(mk('span', null, a.label + ' asks to join'))
        const yes = mk('button', 'coop-btn', 'Allow')
        yes.type = 'button'; yes.dataset.act = 'allow'; yes.dataset.id = a.id
        yes.addEventListener('click', () => { yes.blur(); answerAsk(a.id, true) })
        const no = mk('button', 'coop-btn', 'Not now')
        no.type = 'button'; no.dataset.act = 'deny'; no.dataset.id = a.id
        no.addEventListener('click', () => { no.blur(); answerAsk(a.id, false) })
        row.append(yes, no)
        askBox.appendChild(row)
      }
      roleEl.textContent = tr((state.host ? 'You are the host' : 'You joined as a friend') + ' · ' + state.label)
      const others = [...state.peers.values()].map(p => p.label)
      playersEl.textContent = tr('In this room: ' + (state.peers.size + 1) + ' of 4' + (others.length ? ' · ' + others.join(', ') : ' · waiting for friends'))
      liveStatus.textContent = ''
      liveStatus.className = 'coop-status'
      logEl.textContent = state.log.slice(-5).join('\n')
      leaveBtn.textContent = tr(state.host ? 'Close room' : 'Leave room')
      togetherRow.hidden = false
      togetherSel.hidden = false
      togetherEl.textContent = state.together ? tr(tr(TOGETHER_NAME[state.together.id]) + (state.together.done ? ' · finished together' : ' · step ' + (state.together.step + 1))) : ''
      boatRow.hidden = !state.host
      boatBtn.hidden = !state.host
      boatEl.textContent = tr(state.boat ? (state.boat.done ? 'The boat is full! ✓' : 'Boat: ' + boatTotal() + ' of ' + state.boat.goal + ' fish') : (state.host ? 'Start a shared fishing boat for everyone.' : 'The host can start a shared fishing boat.'))
      projectRow.hidden = !state.host
      projectSel.hidden = !state.host
      projectBtn.hidden = !state.host
      const pr = state.project, pc = pr && PROJECTS[pr.id]
      projectEl.textContent = tr(pr && pc ? (pr.done ? tr(pc.name) + ' · built together ✓' : pc.name + ': ' + pr.coal + '/' + pc.coal + ' coal · ' + pr.money + '/' + pc.money + ' talents') : (state.host ? 'Pick a town project and build it together.' : 'The host can start a town project.'))
      projectGive.hidden = !(pr && !pr.done)
      watchKindRow.hidden = !state.host
      watchSel.hidden = !state.host
      watchBtn.hidden = !state.host
      watchEndBtn.hidden = !(state.host && state.watch)
      if (state.watch) {
        const wt = state.watch.kind === 'story' ? STORY_TITLES[state.watch.id] : HYMN_TITLES[state.watch.id]
        watchEl.textContent = tr((state.watch.kind === 'story' ? 'Story night: ' : 'Hymn sing: ') + (tr(wt) || 'Watch together') + (state.host ? ' · you are leading' : ' · join in'))
      } else watchEl.textContent = tr(state.host ? 'Pick a story or hymn for everyone.' : 'The host can start a story or hymn night.')
      modeRow.hidden = !state.host
      teamRow.hidden = !state.host
      for (const [key, b] of Object.entries(teamModeBtns)) b.classList.toggle('on', pickMode === key)
      teamEl.textContent = teamText()
      finishBtn.hidden = !(state.team && (state.team.mode || 'team') === 'versus' && !(state.team.done || []).includes(state.id))
    } else {
      inviteRow.hidden = true
      inviteNote.hidden = true
      askBox.hidden = true
      askBox.textContent = ''
      togetherRow.hidden = true
      togetherEl.textContent = ''
      boatRow.hidden = true
      boatBtn.hidden = true
      boatEl.textContent = ''
      projectRow.hidden = true
      projectEl.textContent = ''
      projectGive.hidden = true
      watchKindRow.hidden = true
      watchRow.hidden = true
      watchEndBtn.hidden = true
      watchEl.textContent = ''
      modeRow.hidden = true
      teamRow.hidden = true
      teamEl.textContent = ''
      finishBtn.hidden = true
    }
  }

  function teamList(t) {
    const list = [{id: state.id, label: 'You'}]
    for (const p of state.peers.values()) list.push({id: p.id, label: p.label})
    return list.map(p => ({...p, score: Number(t?.scores?.[p.id]) || 0, done: (t?.done || []).includes(p.id)}))
  }

  function teamWinner(t) {
    if (!t || t.mode !== 'versus') return ''
    const list = teamList(t)
    if (list.length < 2 || !list.every(p => p.done)) return ''
    const best = Math.max(...list.map(p => p.score))
    const winners = list.filter(p => p.score === best)
    if (winners.length === list.length) return 'It is a tie at ' + best.toLocaleString('en-US') + '!'
    const names = winners.map(p => p.id === state.id ? 'You' : p.label)
    if (winners.length === 1) return winners[0].id === state.id ? 'You win! ' + best.toLocaleString('en-US') : winners[0].label + ' wins! ' + best.toLocaleString('en-US')
    return 'Tie game! ' + names.join(' and ') + ' at ' + best.toLocaleString('en-US')
  }

  function teamText() {
    const t = state.team
    if (state.status !== 'connected') return ''
    if (!t) return tr(state.host ? 'No game yet. Pick a mode and a game to start.' : 'No game yet. The host can start Lantern Ball, Mower race or Fishing.')
    const label = tr(TEAM_GAMES[t.game] || 'Co-op game')
    const list = teamList(t)
    if ((t.mode || 'team') === 'versus') {
      const rows = list.map(p => tr(p.id === state.id ? 'You' : p.label) + '  ' + (t.scores?.[p.id] == null ? '—' : p.score.toLocaleString('en-US')) + (p.done ? '  ✓' : '')).join('   ')
      const result = tr(teamWinner(t))
      return tr('Head-to-head') + ' · ' + label + '\n' + rows + (result ? '\n' + result : '')
    }
    const total = list.reduce((a, p) => a + p.score, 0)
    const mine = Number(t.scores?.[state.id]) || 0
    return label + ' · ' + tr('Team total') + ' ' + total.toLocaleString('en-US') + ' · ' + tr('You') + ' ' + mine.toLocaleString('en-US') + ' · ' + tr('Finished') + ' ' + (t.done || []).length + ' ' + tr('of') + ' ' + (state.peers.size + 1)
  }

  function addLog(text) {
    state.log.push(tr(String(text)))
    if (state.log.length > 14) state.log.shift()
  }

  function clearRoom() {
    const hadWatch = !!state.watch
    state.status = 'idle'
    state.code = ''
    state.id = ''
    state.host = false
    state.label = ''
    state.color = ''
    state.hostLabel = ''
    state.waiting = false
    state.asks = []
    state.peers.clear()
    sentStyle = ''; sentHome = ''; homeAcc = 0
    state.roomFeast = null
    state.pendingFeast = null
    state.team = null
    state.together = null
    state.pendingTogether = null
    state.resultKey = ''
    state.roomHome = null
    state.boat = null
    state.pendingBoat = null
    state.project = null
    state.projectDoneId = ''
    state.watch = null
    state.pendingWatch = null
    state.log = []
    state.busy = false
    noteCodeEdited = false
    pickMode = 'team'
    for (const el of tagEls.values()) el.remove()
    tagEls.clear()
    for (const k of Object.keys(bubbles)) delete bubbles[k]
    ctx.world?.syncFriends?.([])
    if (hadWatch) ctx.watchClosed?.()
    render()
  }

  function boatTotal() {
    return Object.values(state.boat?.caught || {}).reduce((a, n) => a + (Number(n) || 0), 0)
  }

  function markProjectBuilt(pr) {
    if (!pr || !pr.done) return
    const p = PROJECTS[pr.id]
    if (!p) return
    if (state.projectDoneId === pr.id) return
    state.projectDoneId = pr.id
    const s = ctx.state
    if (!s) return
    if (!s.projects) s.projects = {}
    if (!s.projects[pr.id]) {
      s.projects[pr.id] = true
      try { ctx.save?.() } catch {}
      addLog('Built together: ' + p.name)
      if (ctx.celebrate) ctx.celebrate('Built together: ' + p.name + '!')
      else ctx.toast?.('Built together: ' + p.name + '!')
    }
  }

  function applyBoatMessage(m) {
    const prev = state.boat
    state.boat = m.boat ? {goal: Math.max(1, m.boat.goal | 0), caught: {...(m.boat.caught || {})}, done: !!m.boat.done} : null
    if (!state.boat) { state.pendingBoat = null; return }
    const b = state.boat
    if (m.start && (!prev || prev.done || prev.goal !== b.goal)) addLog('Boat fishing started.')
    if (b.done && !prev?.done) addLog('The boat is full!')
    if (ctx.activity === 'boat' && ctx.stage?.applyBoat) {
      ctx.stage.applyBoat(b)
      state.pendingBoat = null
    } else if (!b.done && (m.start || state.pendingBoat)) {
      const inv = {goal: b.goal, caught: {...b.caught}, done: false}
      if (ctx.openBoat?.(inv)) state.pendingBoat = null
      else {
        state.pendingBoat = inv
        if (m.start) ctx.toast?.('Boat fishing started! It will open when you are free.')
      }
    }
  }

  function applyWatchMessage(m) {
    const w = m.watch
    const prev = state.watch
    const next = w ? {kind: w.kind === 'hymn' ? 'hymn' : 'story', id: Math.max(0, w.id | 0), index: Math.max(0, w.index | 0)} : null
    state.watch = next
    if (next) {
      const same = prev && prev.kind === next.kind && prev.id === next.id
      if (same) {
        if (next.kind === 'story') ctx.watchStepTo?.(next.index)
      } else {
        const title = next.kind === 'story' ? (STORY_TITLES[next.id] || 'A story') : (HYMN_TITLES[next.id] || 'A hymn')
        addLog((next.kind === 'story' ? 'Story night: ' : 'Hymn sing: ') + title)
        if (ctx.startWatch?.(next)) state.pendingWatch = null
        else {
          state.pendingWatch = {...next}
          ctx.toast?.(next.kind === 'story' ? 'A friend started a story night. It will open when you are free.' : 'A friend started a hymn sing. It will open when you are free.')
        }
      }
    } else if (prev) {
      state.pendingWatch = null
      ctx.watchClosed?.()
      if (!state.host) ctx.toast?.('The watch together ended.')
    }
  }

  function onMessage(m) {
    if (!m || typeof m.t !== 'string') return
    if (m.t === 'joined') {
      state.status = 'connected'
      state.code = m.code
      state.id = m.id
      state.host = !!m.host
      state.label = m.label || ''
      state.color = m.color || ''
      state.peers.clear()
      for (const p of m.peers || []) state.peers.set(p.id, {...p, style: {...(p.style || {})}})
      const mine = localStyle();sentStyle = styleKey(mine)
      state.roomFeast = m.feast || null
      state.team = m.team ? {game: m.team.game, mode: m.team.mode || 'team', round: m.team.round | 0, scores: {...(m.team.scores || {})}, done: [...(m.team.done || [])]} : null
      state.together = m.together ? {id: m.together.id, step: m.together.step | 0, done: !!m.together.done} : null
      state.roomHome = Array.isArray(m.home) && m.home.length === 6 ? m.home.map(v => Number.isInteger(v) && v >= 0 && v <= 3 ? v : 0) : null
      state.hostLabel = m.host ? state.label : (m.hostLabel || '')
      sentHome = ''; homeAcc = 0
      state.boat = m.boat ? {goal: Math.max(1, m.boat.goal | 0), caught: {...(m.boat.caught || {})}, done: !!m.boat.done} : null
      state.pendingBoat = state.boat && !state.boat.done ? {goal: state.boat.goal, caught: {...state.boat.caught}, done: false} : null
      state.project = m.project ? {id: m.project.id, coal: Math.max(0, m.project.coal | 0), money: Math.max(0, m.project.money | 0), done: !!m.project.done} : null
      state.projectDoneId = ''
      state.watch = m.watch ? {kind: m.watch.kind === 'hymn' ? 'hymn' : 'story', id: Math.max(0, m.watch.id | 0), index: Math.max(0, m.watch.index | 0)} : null
      state.pendingWatch = state.watch ? {...state.watch} : null
      state.error = ''
      state.waiting = false
      state.asks = []
      state.log = []
      state.busy = !!m.busy
      addLog('You joined room ' + state.code + '.')
      state.notes = []
      if (Array.isArray(m.notes)) addFriendNotes(m.notes)
      if (m.feast) handleFeast(m.feast)
      if (state.project) markProjectBuilt(state.project)
      // The host shares the cabin decor so friends see it when they visit.
      if (state.host) {
        const a = Array.isArray(ctx.state?.home?.active) ? ctx.state.home.active.slice(0, 6) : []
        while (a.length < 6) a.push(0)
        sentHome = ''; shareHome(a)
      }
      render()
      return
    }
    if (m.t === 'waiting') { state.status = 'waiting'; state.waiting = true; state.error = ''; render(); return }
    if (m.t === 'ask') {
      if (!state.host) return
      const id = typeof m.id === 'string' ? m.id : ''
      const label = typeof m.label === 'string' && m.label ? m.label : 'A friend'
      if (!id || state.asks.some(a => a.id === id)) return
      state.asks.push({id, label})
      ctx.toast?.(label + ' asks to join the room.')
      if (!ctx.stage && !ctx.activity && !ctx.modal && !ctx.radioOpen && !ctx.tourOpen) openPanel(true)
      render()
      return
    }
    if (m.t === 'ask-gone') {
      state.asks = state.asks.filter(a => a.id !== m.id)
      render()
      return
    }
    if (m.t === 'travel') {
      if (state.host) return
      const site = typeof m.site === 'string' ? m.site : ''
      if (!/^[a-z0-9_]{1,24}$/.test(site)) return
      ctx.coopFollow?.(site, typeof m.by === 'string' && m.by ? m.by : (state.hostLabel || 'Host'))
      return
    }
    if (m.t === 'error') {
      state.error = m.msg || 'Could not join.'
      state.waiting = false
      if (state.ws && state.status !== 'connected') {
        state.status = 'lobby'
        // Close the socket so the next try opens a fresh one.
        try { state.ws.close() } catch {}
      }
      render()
      return
    }
    if (m.t === 'notes') { addFriendNotes(m.notes); render(); return }
    if (m.t === 'move') {
      const p = state.peers.get(m.id)
      if (p) { p.x = m.x; p.z = m.z; p.yaw = m.yaw; if (Number.isInteger(m.pose)) p.pose = m.pose; if (typeof m.here === 'string') p.here = m.here }
      return
    }
    if (m.t === 'peer-join') {
      state.peers.set(m.id, {id: m.id, label: m.label, color: m.color || '', x: m.x || 0, z: m.z || 0, yaw: m.yaw || 0, pose: Number.isInteger(m.pose) ? m.pose : -1, here: m.here || '', style: {...(m.style || {})}})
      addLog(m.label + ' joined the valley.')
      render()
      return
    }
    if (m.t === 'peer-style') {
      const p = state.peers.get(m.id)
      if (p) p.style = {...(m.style || {})}
      return
    }
    if (m.t === 'peer-left') {
      const p = state.peers.get(m.id)
      state.peers.delete(m.id)
      const el = tagEls.get(m.id)
      if (el) { el.remove(); tagEls.delete(m.id) }
      delete bubbles[m.id]
      addLog((p?.label || 'A friend') + ' left the room.')
      render()
      return
    }
    if (m.t === 'say') {
      const phrase = typeof m.phrase === 'string' ? m.phrase : ''
      if (!PHRASES.some(p => p[1] === phrase)) return
      const label = m.id === state.id ? 'You' : (m.label || 'Friend')
      addLog(label + ': ' + phrase)
      if (m.id === state.id) ctx.toast?.('You said: ' + phrase)
      else {
        bubbles[m.id] = {text: phrase, ttl: 4}
        ctx.toast?.(label + ': ' + phrase)
      }
      render()
      return
    }
    if (m.t === 'feast') { handleFeast(m); return }
    if (m.t === 'together') { handleTogether(m); return }
    if (m.t === 'home') {
      state.roomHome = Array.isArray(m.active) && m.active.length === 6 ? m.active.map(v => Number.isInteger(v) && v >= 0 && v <= 3 ? v : 0) : null
      return
    }
    if (m.t === 'boat') { applyBoatMessage(m); render(); return }
    if (m.t === 'project') {
      if (!m.project) { state.project = null; render(); return }
      const pr = {id: m.project.id, coal: Math.max(0, m.project.coal | 0), money: Math.max(0, m.project.money | 0), done: !!m.project.done}
      state.project = pr
      if (!pr.done && pr.coal === 0 && pr.money === 0) state.projectDoneId = ''
      const s = ctx.state
      if (m.by === state.id && s) {
        const ac = Math.max(0, m.acceptedCoal | 0), am = Math.max(0, m.acceptedMoney | 0)
        if (ac || am) {
          if (ac) s.coal = Math.max(0, (s.coal | 0) - ac)
          if (am) s.money = Math.max(0, (s.money | 0) - am)
          try { ctx.save?.() } catch {}
          const parts = []
          if (ac) parts.push(ac + ' coal')
          if (am) parts.push(am + (am === 1 ? ' talent' : ' talents'))
          ctx.toast?.('You gave ' + parts.join(' and ') + '.')
        }
      }
      markProjectBuilt(pr)
      render()
      return
    }
    if (m.t === 'watch') { applyWatchMessage(m); render(); return }
    if (m.t === 'team') {
      const prev = state.team
      state.team = m.team ? {game: m.team.game, mode: m.team.mode || 'team', round: m.team.round | 0, scores: {...(m.team.scores || {})}, done: [...(m.team.done || [])]} : null
      if (state.team && (!prev || prev.round !== state.team.round || prev.game !== state.team.game)) {
        const label = TEAM_GAMES[state.team.game] || 'Co-op game'
        if (state.team.mode === 'versus') {
          addLog('Head-to-head: ' + label + '. Each player plays their own run.')
          ctx.toast?.('Head-to-head ' + label + '! Play your own run.')
        } else {
          addLog('Team game: ' + label + '. Every player adds to one shared score.')
          ctx.toast?.('Team ' + label + '! Play a round to add your score.')
        }
      }
      const result = teamWinner(state.team)
      const resultKey = result ? state.team.round + '|' + result : ''
      if (resultKey && resultKey !== state.resultKey) {
        state.resultKey = resultKey
        addLog('Result: ' + result)
        ctx.toast?.('Head-to-head: ' + result)
      }
      render()
      return
    }
    if (m.t === 'closed') {
      const was = state.status === 'connected'
      closingSelf = true
      try { state.ws?.close() } catch {}
      state.ws = null
      clearRoom()
      if (was) ctx.toast?.('The host closed the room.')
    }
  }

  function connect(action, room = '') {
    state.error = ''
    if (state.ws && state.ws.readyState === 1) { action(); return }
    if (state.ws && state.ws.readyState === 0) { pendingAction = action; return }
    let ws
    try { ws = new WebSocket(serverUrl(room)) } catch {
      state.error = 'Could not reach the room server. Check your connection and try again.'
      render()
      return
    }
    state.ws = ws
    state.status = 'connecting'
    render()
    pendingAction = action
    ws.onopen = () => {
      if (state.ws !== ws) return
      state.status = 'lobby'
      const a = pendingAction
      pendingAction = null
      if (a) a()
      render()
    }
    ws.onmessage = e => {
      if (state.ws !== ws) return
      let m
      try { m = JSON.parse(e.data) } catch { return }
      onMessage(m)
    }
    ws.onerror = () => {
      if (state.ws !== ws) return
      if (state.status !== 'connected') {
        state.error = 'Could not reach the room server. Check your connection and try again.'
      }
    }
    ws.onclose = () => {
      if (state.ws !== ws) return
      const wasConnected = state.status === 'connected'
      const quiet = closingSelf
      closingSelf = false
      state.ws = null
      pendingAction = null
      clearRoom()
      if (wasConnected && !quiet) {
        state.error = 'The connection closed.'
        render()
      }
    }
  }

  function createRoom() {
    openPanel(true)
    state.pendingFeast = null
    connect(() => send({t: 'create', style: localStyle(), name: nameSel.value}))
  }

  function joinRoom(raw) {
    openPanel(true)
    const code = String(raw || '').toUpperCase().replace(/[^A-Z]/g, '').slice(0, 4)
    codeInput.value = code
    if (code.length !== 4) { state.error = 'Type the 4-letter room code.'; render(); return }
    connect(() => send({t: 'join', code, style: localStyle(), name: nameSel.value}), code)
  }

  function answerAsk(id, ok) {
    if (state.status !== 'connected' || !state.host) return
    state.asks = state.asks.filter(a => a.id !== id)
    send({t: 'allow', id, ok})
    render()
  }

  function inviteUrl() {
    if (!state.code) return ''
    try {
      const coop = new URLSearchParams(location.search).get('coop')
      const q = new URLSearchParams()
      if (coop) q.set('coop', coop)
      q.set('join', state.code)
      const u = new URL(location.href)
      u.search = q.toString()
      u.hash = ''
      return u.toString()
    } catch { return '' }
  }

  async function copyInvite() {
    const link = inviteUrl()
    if (!link) return
    let ok = false
    try {
      if (navigator.clipboard?.writeText) { await navigator.clipboard.writeText(link); ok = true }
    } catch {}
    if (ok) {
      inviteNote.textContent = tr('Invite link copied.')
      ctx.toast?.('Invite link copied.')
    } else {
      inviteNote.textContent = tr('Copy this invite link: ') + link
    }
    render()
  }

  function travel(siteId) {
    if (state.status !== 'connected' || !state.host) return false
    const site = String(siteId || '')
    if (!/^[a-z0-9_]{1,24}$/.test(site)) return false
    return send({t: 'travel', site})
  }

  function leaveRoom() {
    if (state.ws && state.ws.readyState === 1) {
      send({t: state.host ? 'close' : 'leave'})
    }
    closingSelf = true
    try { state.ws?.close() } catch {}
    state.ws = null
    clearRoom()
    render()
  }

  function say(key) {
    if (state.status !== 'connected') return
    if (!PHRASE_TEXT[key]) return
    send({t: 'say', key})
  }

  function startTeam(game, mode = pickMode) {
    if (state.status !== 'connected' || !state.host || !TEAM_GAMES[game]) return
    pickMode = mode === 'versus' ? 'versus' : 'team'
    send({t: 'team-start', game, mode: pickMode})
    render()
  }

  function teamScore(game, score, done = true, versusScore = score) {
    if (state.status !== 'connected' || !state.team || state.team.game !== game || !TEAM_GAMES[game]) return
    const raw = (state.team.mode || 'team') === 'versus' ? versusScore : score
    const v = Math.max(0, Math.min(9999999, Math.round(Number(raw) || 0)))
    send({t: 'team-score', game, score: v, done: !!done})
  }

  function teamAdd(game, points) {
    if (state.status !== 'connected' || !state.team || state.team.game !== game || !TEAM_GAMES[game]) return
    const v = Math.max(0, Math.min(100000, Math.round(Number(points) || 0)))
    if (v > 0) send({t: 'team-score', game, score: v, done: false, add: true})
  }

  function finishTeam(game = state.team?.game) {
    if (state.status !== 'connected' || !state.team || state.team.game !== game || !TEAM_GAMES[game]) return
    send({t: 'team-score', game, score: 0, done: true, add: true})
  }

  function startFeast(fsel) {
    if (state.status !== 'connected') return
    const i = Number.isInteger(+fsel) ? Math.max(0, Math.min(FESTIVALS.length - 1, +fsel)) : 0
    send({t: 'feast', fsel: i, fstep: 0, fdone: false})
  }

  function feastStep(fsel, fstep, fdone) {
    if (state.status !== 'connected') return
    const ev = {fsel: fsel | 0, fstep: fstep | 0, fdone: !!fdone}
    const cur = state.roomFeast
    if (cur && cur.fsel === ev.fsel && cur.fstep === ev.fstep && !!cur.fdone === ev.fdone) return
    send({t: 'feast', ...ev})
  }

  function applyFeast(ev) {
    const fsel = Math.max(0, Math.min(FESTIVALS.length - 1, Number(ev.fsel) | 0))
    const fv = FESTIVALS[fsel]
    const n = FEST_STEPS[fv.id] || 4
    const fstep = Math.max(0, Math.min(n, Number(ev.fstep) | 0))
    const fdone = !!ev.fdone
    const u = ctx.modal
    if (u && u.name === 'faith' && u.page === 'festival') {
      const before = !!u.fdone
      u.fsel = fsel
      u.fstep = fstep
      u.fdone = fdone
      if (fdone && !before) {
        const first = completeFestival(ctx.state, fv.id)
        try { ctx.jingle?.() } catch {}
        ctx.save?.()
        ctx.toast?.(fv.done + (first ? '  Together!' : ''))
      }
      return true
    }
    if (ctx.radioOpen || ctx.tourOpen || ctx.stage || ctx.activity || ctx.inTour || ctx.intro) return false
    if (u && u.name !== 'faith') return false
    ctx.open('faith', {page: 'festival', fsel, fstep, fdone})
    if (fdone) {
      const first = completeFestival(ctx.state, fv.id)
      if (first) ctx.save?.()
      try { ctx.jingle?.() } catch {}
      ctx.toast?.(fv.done + '  Together!')
    } else {
      ctx.toast?.(fv.name + ': keep the feast together!')
    }
    return true
  }

  function handleFeast(ev) {
    const fsel = Number(ev.fsel) | 0
    state.roomFeast = {fsel, fstep: Number(ev.fstep) | 0, fdone: !!ev.fdone}
    if (applyFeast(state.roomFeast)) {
      state.pendingFeast = null
    } else {
      state.pendingFeast = {...state.roomFeast}
      if (!state.pendingFeast.fstep && FESTIVALS[fsel]) ctx.toast?.(FESTIVALS[fsel].name + ': a friend started a feast. Join when you are free.')
    }
    render()
  }

  function togetherText() {
    const t = state.together
    if (!t || state.status !== 'connected') return ''
    const name = TOGETHER_NAME[t.id] || 'Together'
    return name + (t.done ? ' · finished together' : ' · step ' + (t.step + 1))
  }

  function applyTogether(ev) {
    if (!ev || !TOGETHER_NAME[ev.id]) return false
    const id = ev.id, step = Math.max(0, Math.min(8, Number(ev.step) | 0)), done = !!ev.done
    if (ctx.activity === 'kitchen' && ctx.stage?.kind === id && ctx.stage?.applyTogether) {
      ctx.stage.applyTogether({id, step, done})
      return true
    }
    if (ctx.stage || ctx.activity || ctx.radioOpen || ctx.tourOpen || ctx.inTour || ctx.intro || ctx.modal) return false
    if (ctx.openKitchen?.({id, step, done, party: true})) {
      if (!step && !done) ctx.toast?.('Together time: ' + TOGETHER_NAME[id] + '! Press Space for each step.')
      return true
    }
    return false
  }

  function handleTogether(ev) {
    const id = TOGETHER_NAME[ev.id] ? ev.id : 'pie'
    const before = state.together, fresh = !before || before.done || before.id !== id
    state.together = {id, step: Math.max(0, Math.min(8, Number(ev.step) | 0)), done: !!ev.done}
    if (applyTogether(state.together)) state.pendingTogether = null
    else {
      state.pendingTogether = {...state.together}
      if (!state.together.step && !state.together.done) ctx.toast?.(TOGETHER_NAME[id] + ': a friend started a together activity. Join when you are free.')
    }
    if (state.together.done ? fresh || !before?.done : fresh) addLog((state.together.done ? 'Finished together: ' : 'Together time: ') + TOGETHER_NAME[id])
    render()
  }

  function startTogether(id) {
    // Any player in the room can start or step a together activity.
    if (state.status !== 'connected' || !TOGETHER_NAME[id]) return
    send({t: 'together', id, step: 0, done: false})
    render()
  }

  function togetherStep(id, step, done) {
    if (state.status !== 'connected' || !TOGETHER_NAME[id]) return
    send({t: 'together', id, step: Math.max(0, Math.min(8, Number(step) | 0)), done: !!done})
  }

  function startBoat() {
    if (state.status !== 'connected' || !state.host) return
    send({t: 'boat-start'})
    render()
  }

  function boatCatch() {
    if (state.status !== 'connected' || !state.boat || state.boat.done) return
    send({t: 'boat-catch'})
  }

  function startProject(id) {
    if (state.status !== 'connected' || !state.host || !PROJECTS[id]) return
    send({t: 'project-start', id})
    render()
  }

  function giveProject() {
    if (state.status !== 'connected' || !state.project || state.project.done) return
    const cost = PROJECTS[state.project.id]
    if (!cost) return
    const s = ctx.state || {}
    const coal = Math.min(Math.max(0, Math.floor(Number(s.coal) || 0)), Math.max(0, cost.coal - state.project.coal))
    const money = Math.min(Math.max(0, Math.floor(Number(s.money) || 0)), Math.max(0, cost.money - state.project.money))
    if (coal <= 0 && money <= 0) { ctx.toast?.('You need more coal or talents.'); return }
    send({t: 'project-give', coal, money})
  }

  function startWatch(kind, id) {
    if (state.status !== 'connected' || !state.host) return
    const k = kind === 'hymn' ? 'hymn' : 'story'
    const i = Math.floor(Number(id))
    if (!Number.isInteger(i) || i < 0 || i >= (k === 'hymn' ? HYMN_TITLES.length : STORY_TITLES.length)) return
    send({t: 'watch-start', kind: k, id: i})
    render()
  }

  function watchStep(index) {
    if (state.status !== 'connected' || !state.host || state.watch?.kind !== 'story') return
    const i = Math.floor(Number(index))
    if (!Number.isInteger(i) || i < 0 || i >= STORY_TITLES.length || state.watch.index === i) return
    send({t: 'watch-step', index: i})
  }

  function watchEnd() {
    if (state.status !== 'connected' || !state.host || !state.watch) return
    send({t: 'watch-end'})
    render()
  }

  function shareHome(active) {
    if (state.status !== 'connected' || !state.host) return
    if (!Array.isArray(active) || active.length !== 6) return
    const a = active.map(v => Number.isInteger(v) && v >= 0 && v <= 3 ? v : 0)
    const key = a.join('/')
    if (key === sentHome) return
    sentHome = key
    send({t: 'home', active: a})
  }

  function openPanel(v) {
    panelOpen = v == null ? !panelOpen : !!v
    panel.hidden = !panelOpen
    if (panelOpen) render()
  }

  pill.addEventListener('click', () => { pill.blur(); openPanel() })
  closeBtn.addEventListener('click', () => { closeBtn.blur(); openPanel(false) })
  createBtn.addEventListener('click', () => { createBtn.blur(); createRoom() })
  joinBtn.addEventListener('click', () => { joinBtn.blur(); joinRoom(codeInput.value) })
  codeInput.addEventListener('input', () => {
    codeInput.value = codeInput.value.toUpperCase().replace(/[^A-Z]/g, '').slice(0, 4)
    state.error = ''
  })
  codeInput.addEventListener('keydown', e => {
    e.stopPropagation()
    if (e.key === 'Enter') { e.preventDefault(); joinRoom(codeInput.value) }
  })
  feastBtn.addEventListener('click', () => { feastBtn.blur(); startFeast(feastSel.value) })
  togetherBtn.addEventListener('click', () => { togetherBtn.blur(); startTogether(togetherSel.value) })
  boatBtn.addEventListener('click', () => { boatBtn.blur(); startBoat() })
  projectBtn.addEventListener('click', () => { projectBtn.blur(); startProject(projectSel.value) })
  projectGive.addEventListener('click', () => { projectGive.blur(); giveProject() })
  watchKindSel.addEventListener('change', () => { fillWatchItems(); render() })
  watchBtn.addEventListener('click', () => { watchBtn.blur(); startWatch(watchKindSel.value, watchSel.value) })
  watchEndBtn.addEventListener('click', () => { watchEndBtn.blur(); watchEnd() })
  leaveBtn.addEventListener('click', () => { leaveBtn.blur(); leaveRoom() })
  inviteBtn.addEventListener('click', () => { inviteBtn.blur(); copyInvite() })

  // Postcards and prayers: a calm, non-live note for a friend's room code.
  const notesBox = mk('div', 'coop-notes')
  notesBox.style.cssText = 'border-top:1px solid #eadfca;margin-top:6px;padding-top:5px'
  notesBox.appendChild(mk('div', 'coop-label', 'Postcards and prayers'))
  const noteRow = mk('div', 'coop-row')
  const noteCode = mk('input', 'coop-code')
  noteCode.type = 'text'
  noteCode.maxLength = 4
  noteCode.placeholder = tr('4 letters')
  noteCode.autocomplete = 'off'
  noteCode.spellcheck = false
  noteCode.setAttribute('aria-label', tr('Friend’s room code'))
  const noteKindSel = mk('select', 'coop-select')
  for (const [id, label] of NOTE_KINDS) {
    const o = mk('option', null, label)
    o.value = id
    noteKindSel.appendChild(o)
  }
  noteRow.append(noteCode, noteKindSel)
  const noteMsgRow = mk('div', 'coop-row')
  const noteMsgSel = mk('select', 'coop-select')
  const noteSend = mk('button', 'coop-btn', 'Send note')
  noteSend.type = 'button'
  noteMsgRow.append(noteMsgSel, noteSend)
  const noteStatus = mk('div', 'coop-status', '')
  notesBox.append(noteRow, noteMsgRow, noteStatus)
  panel.appendChild(notesBox)
  function fillNotes() {
    noteMsgSel.textContent = ''
    for (const [id, text] of (NOTES[noteKindSel.value] || [])) {
      const o = mk('option', null, text)
      o.value = id
      noteMsgSel.appendChild(o)
    }
  }
  fillNotes()
  noteCode.addEventListener('input', () => {
    noteCode.value = noteCode.value.toUpperCase().replace(/[^A-Z]/g, '').slice(0, 4)
    noteCodeEdited = true
    noteStatus.textContent = ''
  })
  noteKindSel.addEventListener('change', () => { fillNotes() })
  noteSend.addEventListener('click', () => { noteSend.blur(); sendNote() })
  // Notes a friend sent to this code (live in the room, or waiting for it).
  const notesGotLabel = mk('div', 'coop-label', 'Notes for this room')
  notesGotLabel.hidden = true
  const notesGotEl = mk('div', 'coop-status coop-notegot', '')
  notesGotEl.hidden = true
  notesBox.append(notesGotLabel, notesGotEl)

  function noteLabel(kind) { return kind === 'prayer' ? 'Prayer from a friend' : 'Postcard from a friend' }
  // Keep the notes seen so far in flags (plain ids only, no personal text),
  // and add a small keepsake to the Family album once per note.
  function addFriendNotes(list) {
    if (!Array.isArray(list) || !list.length) return
    const s = ctx.state
    if (!s) return
    s.flags = s.flags || {}
    const seen = s.flags.friendNotes && Array.isArray(s.flags.friendNotes.ids) ? s.flags.friendNotes.ids.slice(-40) : []
    let fresh = 0
    for (const raw of list) {
      if (!raw || typeof raw.id !== 'string' || !raw.id || raw.id.length > 40) continue
      if (raw.kind !== 'postcard' && raw.kind !== 'prayer') continue
      if (!noteText(raw.kind, raw.preset)) continue
      const note = {id: raw.id, kind: raw.kind, preset: raw.preset}
      if (!state.notes.some(n => n.id === note.id)) {
        state.notes.push(note)
        if (state.notes.length > 12) state.notes.shift()
      }
      if (seen.includes(note.id)) continue
      seen.push(note.id)
      fresh++
      const f = s.faith
      const zone = noteLabel(note.kind)
      if (f && Array.isArray(f.postcards) && f.postcards.length < 60 && !f.postcards.some(p => p.zone === zone && p.day === s.day)) {
        f.postcards.push({zone, day: s.day})
      }
      addLog(note.kind === 'prayer' ? 'A friend sent you a prayer.' : 'A friend sent you a postcard.')
    }
    if (fresh) {
      s.flags.friendNotes = {ids: seen.slice(-40)}
      try { ctx.save?.() } catch {}
      ctx.toast?.(fresh > 1 ? 'You have new notes from a friend!' : 'A friend sent you a note!')
    }
  }
  async function sendNote() {
    if (state.sending) return
    const code = String(noteCode.value || '').toUpperCase().replace(/[^A-Z]/g, '').slice(0, 4)
    if (code.length !== 4) { noteStatus.textContent = tr('Type the 4-letter room code.'); return }
    const kind = noteKindSel.value === 'prayer' ? 'prayer' : 'postcard'
    const id = noteMsgSel.value
    if (!noteText(kind, id)) return
    const url = noteUrl()
    if (!url) { noteStatus.textContent = tr('Could not send the note. Check the connection and try again.'); return }
    state.sending = true
    noteStatus.textContent = tr('Sending…')
    try {
      const res = await fetch(url, {method: 'POST', headers: {'content-type': 'application/json'}, body: JSON.stringify({code, kind, id})})
      let body = null
      try { body = await res.json() } catch {}
      if (res.ok && body && body.ok) noteStatus.textContent = tr('Sent! It will wait for your friend.')
      else noteStatus.textContent = tr((body && body.msg) || 'Could not send the note. Check the connection and try again.')
    } catch {
      noteStatus.textContent = tr('Could not send the note. Check the connection and try again.')
    }
    state.sending = false
  }

  // An invite link fills in the room code and opens the panel.
  ;(() => {
    let code = ''
    try { code = (new URLSearchParams(location.search).get('join') || '').toUpperCase().replace(/[^A-Z]/g, '').slice(0, 4) } catch {}
    if (code.length !== 4) return
    codeInput.value = code
    joinNote.textContent = tr('Invite code filled in. Pick a name and press Join room.')
    joinNote.hidden = false
    panelOpen = true
    panel.hidden = false
  })()

  function updateTags(dt) {
    for (const id of Object.keys(bubbles)) {
      bubbles[id].ttl -= dt
      if (bubbles[id].ttl <= 0) delete bubbles[id]
    }
    const show = !ctx.intro && !ctx.stage && !ctx.modal && !ctx.radioOpen && !ctx.tourOpen && !!ctx.world?.project
    const rect = root.getBoundingClientRect()
    for (const id of [...tagEls.keys()]) {
      if (!state.peers.has(id)) { tagEls.get(id).remove(); tagEls.delete(id) }
    }
    for (const p of state.peers.values()) {
      let el = tagEls.get(p.id)
      if (!el) { el = mk('div', 'coop-tag'); tagsEl.appendChild(el); tagEls.set(p.id, el) }
      if (!show) { el.style.display = 'none'; continue }
      const pos = ctx.world.project(p.x, 2.62, p.z)
      if (!pos.inside) { el.style.display = 'none'; continue }
      el.style.display = 'block'
      el.style.setProperty('--c', p.color || '#ffd258')
      el.style.left = (pos.x / 1280 * rect.width) + 'px'
      el.style.top = (pos.y / 720 * rect.height) + 'px'
      const b = bubbles[p.id]
      el.textContent = b ? tr(p.label) + ': ' + tr(b.text) : p.label
    }
  }

  function tick(dt) {
    const locked = !!(ctx.modal || ctx.stage || ctx.activity || ctx.radioOpen || ctx.tourOpen || ctx.inTour)
    pill.style.display = locked || panelOpen ? 'none' : ''
    panel.style.display = locked ? 'none' : (panelOpen ? '' : 'none')
    if (state.status === 'connected') {
      sendAcc += dt
      if (sendAcc >= 0.1) {
        sendAcc = 0
        const pose = ctx.modal?.name === 'photo' ? (ctx.modal.pose | 0) : -1
        send({t: 'move', x: ctx.state.x, z: ctx.state.z, yaw: ctx.world?.yaw || 0, pose, here: ctx.activity || ''})
        const st = localStyle(), key = styleKey(st)
        if (key !== sentStyle) { sentStyle = key; send(localStyleMsg()) }
      }
      if (state.pendingFeast && applyFeast(state.pendingFeast)) {
        state.pendingFeast = null
        render()
      }
      if (state.pendingTogether && applyTogether(state.pendingTogether)) {
        state.pendingTogether = null
        render()
      }
      homeAcc += dt
      if (homeAcc >= 0.5) {
        homeAcc = 0
        if (state.host) {
          const raw = Array.isArray(ctx.state?.home?.active) ? ctx.state.home.active : []
          const active = Array.from({length: 6}, (_, i) => Number.isInteger(raw[i]) && raw[i] >= 0 && raw[i] <= 3 ? raw[i] : 0)
          const key = active.join('/')
          if (key !== sentHome) { sentHome = key; send({t: 'home', active}) }
          if (state.label && state.hostLabel !== state.label) state.hostLabel = state.label
        }
      }
      if (state.pendingBoat) {
        if (!state.boat || state.boat.done) state.pendingBoat = null
        else if (ctx.openBoat?.(state.pendingBoat)) state.pendingBoat = null
      }
      if (state.pendingWatch && state.watch) {
        if (ctx.startWatch?.(state.watch)) state.pendingWatch = null
      }
      if (state.peers.size) {
        ctx.world?.syncFriends?.([...state.peers.values()].map(p => ({id: p.id, x: p.x, z: p.z, yaw: p.yaw, pose: p.pose, color: p.color, ...(p.style || {})})))
      }
    }
    updateTags(dt)
  }

  render()

  return {
    tick, feastStep, createRoom, joinRoom, leaveRoom, say, startFeast, startTeam, teamScore, teamAdd, finishTeam, startTogether, togetherStep,
    startBoat, boatCatch, startProject, giveProject, startWatch, watchStep, watchEnd, shareHome, travel,
    get asks() { return state.asks.map(a => ({id: a.id, label: a.label})) },
    get waiting() { return !!state.waiting },
    get inviteLink() { return inviteUrl() },
    get players() { return [{id: state.id, label: state.label || 'You', color: state.color || COLORS[0], you: true}, ...[...state.peers.values()].map(p => ({id: p.id, label: p.label, color: p.color || '#ffd258'}))] },
    get roomHome() { return state.roomHome },
    get hostLabel() { return state.hostLabel },
    get boat() { return state.boat },
    get project() { return state.project },
    get watch() { return state.watch },
    get team() { return state.team },
    get mode() { return state.team?.mode || 'team' },
    get result() { return teamWinner(state.team) },
    open: () => openPanel(true),
    get status() { return state.status },
    get code() { return state.code },
    get label() { return state.label },
    get host() { return state.host },
    get error() { return state.error },
    get peers() { return [...state.peers.values()] },
    get roomFeast() { return state.roomFeast },
    get together() { return state.together },
    get busy() { return !!state.busy },
    get notes() { return state.notes.map(n => ({...n})) },
    get notePresets() { return {postcard: NOTES.postcard.map(p => p[1]), prayer: NOTES.prayer.map(p => p[1])} },
    get panelOpen() { return panelOpen },
    get phrases() { return PHRASES.map(p => p[1]) },
    get teamTotal() { return Object.values(state.team?.scores || {}).reduce((a, b) => a + (Number(b) || 0), 0) }
  }
}
