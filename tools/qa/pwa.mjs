// PWA check: manifest, service worker, cache contents, installability and
// offline reload. Needs the game served on localhost or 127.0.0.1 (a service
// worker only registers on https or localhost).
//
//   tools/qa/run.sh pwa
//   node tools/qa/pwa.mjs http://127.0.0.1:8891/Jubilee-Valley.html#qa /tmp/out/run
import {spawn} from 'node:child_process'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
const url = process.argv[2] || 'http://127.0.0.1:8891/Jubilee-Valley.html#qa'
const out = process.argv[3] || path.join(os.tmpdir(), 'jubilee-qa', 'run')
const port = 9750 + Math.floor(Math.random() * 200)
const prof = path.join(os.tmpdir(), 'jvqa-pwa-' + port)
const chrome = spawn(process.env.CHROME_BIN || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', [
  '--headless=new', '--remote-debugging-port=' + port, '--user-data-dir=' + prof,
  '--no-first-run', '--no-default-browser-check', '--enable-unsafe-swiftshader',
  '--use-angle=swiftshader', '--hide-scrollbars', '--mute-audio', '--window-size=1280,720', 'about:blank'
], { stdio: 'ignore' })
const sleep = ms => new Promise(r => setTimeout(r, ms))
let wsUrl
for (let i = 0; i < 60; i++) {
  try {
    const r = await fetch(`http://127.0.0.1:${port}/json/list`)
    const j = await r.json()
    const p = j.find(x => x.type === 'page')
    if (p) { wsUrl = p.webSocketDebuggerUrl; break }
  } catch {}
  await sleep(150)
}
if (!wsUrl) { console.error('no chrome'); chrome.kill(); process.exit(1) }
const ws = new WebSocket(wsUrl)
await new Promise(r => ws.addEventListener('open', r))
let id = 0
const pending = new Map(), logs = []
ws.addEventListener('message', e => {
  const m = JSON.parse(e.data)
  if (m.id && pending.has(m.id)) { pending.get(m.id)(m); pending.delete(m.id) }
  else if (m.method === 'Runtime.exceptionThrown') logs.push('EXCEPTION ' + (m.params.exceptionDetails.exception?.description || m.params.exceptionDetails.text))
  else if (m.method === 'Runtime.consoleAPICalled' && m.params.type === 'error') logs.push('CONSOLE ' + m.params.args.map(a => a.value || a.description || '').join(' '))
})
const send = (method, params = {}) => new Promise(r => { const i = ++id; pending.set(i, r); ws.send(JSON.stringify({ id: i, method, params })) })
const ev = async expr => {
  const r = await send('Runtime.evaluate', { expression: expr, awaitPromise: true, returnByValue: true })
  if (r.result?.exceptionDetails) return { err: r.result.exceptionDetails.exception?.description || r.result.exceptionDetails.text }
  return r.result?.result?.value
}
const shot = async name => {
  const r = await send('Page.captureScreenshot', { format: 'png' })
  fs.writeFileSync(out + '-' + name + '.png', Buffer.from(r.result.data, 'base64'))
}
await send('Page.enable'); await send('Runtime.enable'); await send('Network.enable')
await send('Emulation.setDeviceMetricsOverride', { width: 1280, height: 720, deviceScaleFactor: 1, mobile: false })
await send('Page.navigate', { url }); await sleep(3500)
const report = {}
report.initial = await ev(`(async()=>{
  const reg=await Promise.race([navigator.serviceWorker.ready,new Promise(r=>setTimeout(()=>r(null),8000))])
  const keys=await caches.keys()
  const cache=keys[0]?await caches.open(keys[0]):null
  const cached=cache?await cache.keys():[]
  const m=await (await fetch('manifest.webmanifest')).json()
  const ico=await fetch('icon-192.png')
  return {
    sw:!!reg,active:reg?.active?.state||null,script:reg?.active?.scriptURL||null,keys,
    cached:cached.map(r=>r.url.split('/').pop()).sort(),
    manifest:{name:m.name,display:m.display,icons:m.icons.length,start:m.start_url},
    icon192:ico.ok,iconBytes:(await ico.blob()).size,
    link:document.querySelector('link[rel=manifest]')?.getAttribute('href'),
    theme:document.querySelector('meta[name=theme-color]')?.content,
    apple:!!document.querySelector('link[rel=apple-touch-icon]')
  }
})()`)
const inst = await send('Page.getInstallabilityErrors')
report.installabilityErrors = inst.result?.installabilityErrors || inst
// Open the game, save a clear day marker, then go offline and reload twice.
await ev(`game.ctx.start();for(let i=0;i<6;i++)game.step(.033);game.ctx.close();game.s.day=4;game.ctx.save();'ok'`)
await send('Network.emulateNetworkConditions', { offline: true, latency: 0, downloadThroughput: 0, uploadThroughput: 0 })
await send('Page.reload', { ignoreCache: false }); await sleep(9000)
report.offline = await ev(`(async()=>{
  const ico=await caches.match('icon-192.png')
  let fetchOk=null
  try{const r=await fetch('manifest.webmanifest');fetchOk=r.ok}catch{fetchOk=false}
  return {ready:document.readyState,online:navigator.onLine,loaded:!!window.game,title:document.title,day:window.game?.s?.day??null,sw:!!navigator.serviceWorker.controller,cacheIcon:!!ico,fetchOk}
})()`)
await shot('pwa-offline')
await send('Page.reload', { ignoreCache: false }); await sleep(7000)
report.offline2 = await ev(`({loaded:!!window.game,day:window.game?.s?.day??null})`)
await send('Network.emulateNetworkConditions', { offline: false, latency: 0, downloadThroughput: -1, uploadThroughput: -1 })
const ok = report.initial.sw && report.initial.active === 'activated' &&
  ['Jubilee-Valley.html', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png'].every(f => report.initial.cached.includes(f)) &&
  report.initial.manifest.name === 'Jubilee Valley' && report.initial.icon192 &&
  Array.isArray(report.installabilityErrors) && report.installabilityErrors.length === 0 &&
  report.offline.online === false && report.offline.loaded && report.offline.day === 4 && report.offline.sw &&
  report.offline.fetchOk && report.offline.cacheIcon &&
  report.offline2.loaded && report.offline2.day === 4
report.pass = ok
console.log(JSON.stringify(report, null, 1))
if (logs.length) console.log(logs.slice(0, 5).join('\n'))
ws.close(); chrome.kill(); await sleep(200)
try { fs.rmSync(prof, { recursive: true, force: true }) } catch {}
process.exit(ok ? 0 : 1)
