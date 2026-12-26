// 2-player co-op persona playtest (scripted host "Pip" and friend "Fern").
// Checks host cabin decor, shared boat, shared project and watch together.
import {spawn} from 'node:child_process'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
const sleep = ms => new Promise(r => setTimeout(r, ms))
const base = process.env.JV_URL || 'http://127.0.0.1:8891/Jubilee-Valley.html'
const shots = process.env.JVQA_OUT || path.join(os.tmpdir(), 'jubilee-qa')
fs.mkdirSync(shots, {recursive: true})
async function client(tag) {
  const port = 9700 + Math.floor(Math.random() * 150), prof = path.join(os.tmpdir(), 'jvqa-prof-' + tag + '-' + port)
  const chrome = spawn(process.env.CHROME_BIN || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', ['--headless=new', '--remote-debugging-port=' + port, '--user-data-dir=' + prof, '--no-first-run', '--no-default-browser-check', '--enable-unsafe-swiftshader', '--use-angle=swiftshader', '--hide-scrollbars', '--mute-audio', '--window-size=1280,720', 'about:blank'], {stdio: 'ignore'})
  let wsUrl
  for (let i = 0; i < 60; i++) { try { const r = await fetch(`http://127.0.0.1:${port}/json/list`); const j = await r.json(); const p = j.find(x => x.type === 'page'); if (p) { wsUrl = p.webSocketDebuggerUrl; break } } catch {} await sleep(200) }
  if (!wsUrl) throw Error('no chrome ' + tag)
  const ws = new WebSocket(wsUrl); await new Promise(r => ws.addEventListener('open', r))
  let id = 0; const pending = new Map(), logs = []
  ws.addEventListener('message', e => { const m = JSON.parse(e.data); if (m.id && pending.has(m.id)) { pending.get(m.id)(m); pending.delete(m.id) } else if (m.method === 'Runtime.consoleAPICalled') { const t = m.params.args.map(a => a.value ?? a.description).join(' '); if (/error|warn|exception/i.test(m.params.type + ' ' + t)) logs.push(tag + ' CONSOLE ' + m.params.type + ': ' + t) } else if (m.method === 'Runtime.exceptionThrown') { logs.push(tag + ' EXCEPTION: ' + (m.params.exceptionDetails.exception?.description || m.params.exceptionDetails.text)) } })
  const send = (method, params = {}) => new Promise(r => { const i = ++id; pending.set(i, r); ws.send(JSON.stringify({id: i, method, params})) })
  await send('Page.enable'); await send('Runtime.enable'); await send('Emulation.setDeviceMetricsOverride', {width: 1280, height: 720, deviceScaleFactor: 1, mobile: false})
  await send('Page.navigate', {url: base + '#qa'}); await sleep(3200)
  const ev = async expr => { const r = await send('Runtime.evaluate', {expression: expr, awaitPromise: true, returnByValue: true}); if (r.result?.exceptionDetails) return {err: r.result.exceptionDetails.exception?.description || r.result.exceptionDetails.text}; return r.result?.result?.value }
  for (let i = 0; i < 240 && !(await ev('typeof game!=="undefined" && !!window.game.ctx')); i++) await sleep(250)
  if (!(await ev('typeof game!=="undefined" && !!window.game.ctx'))) {
    const info = await ev('({href: location.href, ready: document.readyState, title: document.title, body: (document.body && document.body.innerText || "").slice(0, 200)})')
    console.error('NOT READY', tag, JSON.stringify(info), JSON.stringify(logs))
    throw Error('game hook not ready ' + tag)
  }
  const shot = async name => { const r = await send('Page.captureScreenshot', {format: 'png'}); fs.writeFileSync(path.join(shots, name + '.png'), Buffer.from(r.result.data, 'base64')) }
  return {tag, ev, shot, logs, close() { ws.close(); chrome.kill(); setTimeout(() => { try { fs.rmSync(prof, {recursive: true, force: true}) } catch {} }, 300) }}
}
const out = {notes: [], errors: []}
const A = await client('A'), B = await client('B')
const step = `for(let i=0;i<8;i++)game.step(.033);`
for (const c of [A, B]) await c.ev(`(()=>{game.ctx.start();${step}if(game.ctx.modal){game.ctx.close();${step}}return 1})()`)
// Give both players building supplies so the shared project can finish.
for (const c of [A, B]) await c.ev(`(()=>{game.s.coal=30;game.s.money=300;return {coal:game.s.coal,money:game.s.money}})()`)
await A.ev('game.coop.createRoom();1'); await sleep(800)
const code = await A.ev('game.coop.code')
out.room = code
await B.ev(`game.coop.joinRoom(${JSON.stringify(code)});1`); await sleep(1000)
// The host lets the guest in (join approval).
out.joinAsk = {waiting: await B.ev('game.coop.waiting'), asks: await A.ev('game.coop.asks')}
await A.ev(`(()=>{const b=document.querySelector('.coop-asks [data-act="allow"]');if(b){b.click();return 1}return 0})()`); await sleep(900)
for (const c of [A, B]) await c.ev(`(()=>{game.coop.open();${step}return 1})()`)

// 1. Host cabin decor is shared and the guest sees it.
out.hostDecor = await (async () => {
  await A.ev(`(()=>{game.s.home=game.s.home||{};game.s.home.active=[3,2,1,2,1,0];game.s.home.owned=[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23];game.ctx.enter('home');${step}return 1})()`)
  await sleep(900)
  for (const c of [A, B]) await c.ev(step)
  out.notes.push('host roomHome ' + JSON.stringify(await A.ev('game.coop.roomHome')))
  await B.ev(`(()=>{game.ctx.enter('home');${step}return 1})()`)
  await sleep(900)
  for (const c of [A, B]) await c.ev(step)
  const r = {guestSees: await B.ev('game.coop.roomHome'), hostLabel: await B.ev('game.coop.hostLabel'), guestOwn: await B.ev('game.s.home?.active||null')}
  await B.shot('playcoop-01-visiting-cabin')
  return r
})()

// 2. Shared boat fishing.
out.boat = await (async () => {
  for (const c of [A, B]) await c.ev(`(()=>{if(game.mode){game.ctx.exit();${step}}return 1})()`)
  await sleep(300)
  await A.ev(`(()=>{game.coop.startBoat();${step}return 1})()`)
  await sleep(900)
  for (const c of [A, B]) await c.ev(step)
  const opened = {A: await A.ev(`({mode:game.mode,stage:game.stage?.mode||null})`), B: await B.ev(`({mode:game.mode,stage:game.stage?.mode||null})`)}
  await A.shot('playcoop-02-boat-host')
  await B.shot('playcoop-02-boat-guest')
  for (let i = 0; i < 4; i++) {
    await A.ev(`(()=>{game.coop.boatCatch();return 1})()`); await sleep(250)
    await B.ev(`(()=>{game.coop.boatCatch();return 1})()`); await sleep(250)
    for (const c of [A, B]) await c.ev(step)
  }
  const state = {A: await A.ev('game.coop.boat'), B: await B.ev('game.coop.boat')}
  await B.shot('playcoop-03-boat-done')
  for (const c of [A, B]) await c.ev(`(()=>{game.hit('Escape');${step}return 1})()`)
  await sleep(400)
  return {opened, state}
})()

// 3. Shared town project.
out.project = await (async () => {
  await A.ev(`(()=>{game.coop.startProject('bridge');${step}return 1})()`); await sleep(700)
  for (const c of [A, B]) await c.ev(step)
  const started = {A: await A.ev('game.coop.project'), B: await B.ev('game.coop.project')}
  await B.ev(`(()=>{game.coop.giveProject();return 1})()`); await sleep(600)
  await A.ev(`(()=>{game.coop.giveProject();return 1})()`); await sleep(700)
  for (const c of [A, B]) await c.ev(step)
  const after = {A: await A.ev(`({p:game.coop.project,money:game.s.money,coal:game.s.coal})`), B: await B.ev(`({p:game.coop.project,money:game.s.money,coal:game.s.coal})`)}
  for (const c of [A, B]) await c.ev(`(()=>{game.coop.open();${step}return 1})()`)
  await A.shot('playcoop-04-project-panel')
  return {started, after}
})()

// 4. Watch together: a story night, then a hymn sing.
out.watchStory = await (async () => {
  await A.ev(`(()=>{game.coop.startWatch('story',25);${step}return 1})()`); await sleep(1200)
  for (const c of [A, B]) await c.ev(step)
  const opened = {A: await A.ev(`({mode:game.mode,title:game.stage?.deck?.title||null,index:game.stage?.deck?.index??null,marker:game.stage?.watchMarker||null})`), B: await B.ev(`({mode:game.mode,title:game.stage?.deck?.title||null,marker:game.stage?.watchMarker||null})`)}
  await A.shot('playcoop-05-watch-story-host')
  await B.shot('playcoop-05-watch-story-guest')
  // Host moves to the next story. The guest should follow.
  await A.ev(`(()=>{game.stage.playItem(26);${step}return 1})()`); await sleep(900)
  for (const c of [A, B]) await c.ev(step)
  const synced = {A: await A.ev('game.stage?.deck?.title||null'), B: await B.ev('game.stage?.deck?.title||null')}
  await B.shot('playcoop-06-watch-story-next-guest')
  // Host leaves the Story Hall; both should return to the valley.
  await A.ev(`(()=>{game.ctx.exit();for(let i=0;i<14;i++)game.step(.033);return 1})()`); await sleep(1000)
  for (const c of [A, B]) await c.ev(step)
  const ended = {A: await A.ev(`({mode:game.mode,watch:game.coop.watch})`), B: await B.ev(`({mode:game.mode,watch:game.coop.watch})`)}
  return {opened, synced, ended}
})()

out.watchHymn = await (async () => {
  for (const c of [A, B]) await c.ev(`(()=>{if(game.mode){game.ctx.exit();${step}}if(game.ctx.modal){game.ctx.close();${step}}return 1})()`)
  await sleep(300)
  await A.ev(`(()=>{game.coop.startWatch('hymn',2);${step}return 1})()`); await sleep(1200)
  for (const c of [A, B]) await c.ev(step)
  const opened = {A: await A.ev(`({modal:game.ctx.modal?.name||null,page:game.ctx.modal?.page||null,watch:!!game.ctx.modal?.watch,hsel:game.ctx.modal?.hsel??null})`), B: await B.ev(`({modal:game.ctx.modal?.name||null,page:game.ctx.modal?.page||null,watch:!!game.ctx.modal?.watch,hsel:game.ctx.modal?.hsel??null})`)}
  await A.shot('playcoop-07-watch-hymn-host')
  await B.shot('playcoop-07-watch-hymn-guest')
  await A.ev(`(()=>{game.hit('Escape');${step}return 1})()`); await sleep(900)
  for (const c of [A, B]) await c.ev(step)
  const ended = {A: await A.ev(`({modal:game.ctx.modal?.name||null,watch:game.coop.watch})`), B: await B.ev(`({modal:game.ctx.modal?.name||null,watch:game.coop.watch})`)}
  return {opened, ended}
})()

out.logs = [...A.logs, ...B.logs]
out.status = {A: await A.ev('game.coop.status'), B: await B.ev('game.coop.status')}
console.log(JSON.stringify(out, null, 1))
A.close(); B.close(); await sleep(300); process.exit(0)
