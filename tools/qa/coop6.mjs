import {spawn} from 'node:child_process'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
const sleep=ms=>new Promise(r=>setTimeout(r,ms))
const base=process.env.JV_URL||'http://127.0.0.1:8891/Jubilee-Valley.html'
const shots=process.env.JVQA_OUT||path.join(os.tmpdir(),'jubilee-qa')
fs.mkdirSync(shots,{recursive:true})
async function client(tag){
 const port=9700+Math.floor(Math.random()*150), prof=path.join(os.tmpdir(),'jvqa-prof-'+tag+'-'+port)
 const chrome=spawn(process.env.CHROME_BIN||'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',['--headless=new','--remote-debugging-port='+port,'--user-data-dir='+prof,'--no-first-run','--no-default-browser-check','--enable-unsafe-swiftshader','--use-angle=swiftshader','--hide-scrollbars','--mute-audio','--window-size=1280,720','about:blank'],{stdio:'ignore'})
 let wsUrl
 for(let i=0;i<60;i++){try{const r=await fetch(`http://127.0.0.1:${port}/json/list`);const j=await r.json();const p=j.find(x=>x.type==='page');if(p){wsUrl=p.webSocketDebuggerUrl;break}}catch{}await sleep(200)}
 if(!wsUrl)throw Error('no chrome '+tag)
 const ws=new WebSocket(wsUrl);await new Promise(r=>ws.addEventListener('open',r))
 let id=0;const pending=new Map(),logs=[]
 ws.addEventListener('message',e=>{const m=JSON.parse(e.data);if(m.id&&pending.has(m.id)){pending.get(m.id)(m);pending.delete(m.id)}else if(m.method==='Runtime.consoleAPICalled'){const t=m.params.args.map(a=>a.value??a.description).join(' ');if(/error|warn|exception/i.test(m.params.type+' '+t))logs.push(tag+' CONSOLE '+m.params.type+': '+t)}else if(m.method==='Runtime.exceptionThrown'){logs.push(tag+' EXCEPTION: '+(m.params.exceptionDetails.exception?.description||m.params.exceptionDetails.text))}})
 const send=(method,params={})=>new Promise(r=>{const i=++id;pending.set(i,r);ws.send(JSON.stringify({id:i,method,params}))})
 await send('Page.enable');await send('Runtime.enable');await send('Emulation.setDeviceMetricsOverride',{width:1280,height:720,deviceScaleFactor:1,mobile:false})
 await send('Page.navigate',{url:base+'#qa'});await sleep(3200)
 const ev=async expr=>{const r=await send('Runtime.evaluate',{expression:expr,awaitPromise:true,returnByValue:true});if(r.result?.exceptionDetails)return {err:r.result.exceptionDetails.exception?.description||r.result.exceptionDetails.text};return r.result?.result?.value}
 for(let i=0;i<40&&!(await ev('typeof game!=="undefined" && !!window.game.ctx'));i++)await sleep(250)
 const shot=async name=>{const r=await send('Page.captureScreenshot',{format:'png'});fs.writeFileSync(path.join(shots,name+'.png'),Buffer.from(r.result.data,'base64'))}
 return {tag,ev,shot,logs,close(){ws.close();chrome.kill();setTimeout(()=>{try{fs.rmSync(prof,{recursive:true,force:true})}catch{}},300)}}
}
const A=await client('A'),B=await client('B')
const step=`for(let i=0;i<6;i++)game.step(.033);`
for(const c of [A,B]) await c.ev(`(()=>{game.ctx.start();${step}game.ctx.close();${step}return 1})()`)
await A.ev('game.coop.createRoom();1');await sleep(700)
const code=await A.ev('game.coop.code');console.log('room',code)
await B.ev(`game.coop.joinRoom(${JSON.stringify(code)});1`);await sleep(900)
console.log('ask gate',JSON.stringify({status:await B.ev('game.coop.status'),waiting:await B.ev('game.coop.waiting'),asks:await A.ev('game.coop.asks'),link:(await A.ev('game.coop.inviteLink')).includes('join='+code)}))
await A.ev(`(()=>{const b=document.querySelector('.coop-asks [data-act="allow"]');if(b){b.click();return 1}return 0})()`);await sleep(900)
for(const c of [A,B]) await c.ev(`game.coop.open();for(let i=0;i<2;i++)game.step(.033);1`)
console.log('connected',await A.ev('game.coop.status'),await B.ev('game.coop.status'))
console.log('together row host',await A.ev(`!document.querySelector('.coop-togetherrow').hidden`),'guest',await B.ev(`document.querySelector('.coop-togetherrow').hidden`))
// Host starts Tea party from the panel.
await A.ev(`(()=>{const s=document.querySelector('.coop-togetherrow select');s.value='tea';document.querySelector('.coop-togetherrow button').click();return 1})()`)
await sleep(900)
for(const c of [A,B]) await c.ev(step)
console.log('kitchen opened A',await A.ev(`({mode:game.mode,kind:game.stage?.kind,step:game.stage?.step})`),'B',await B.ev(`({mode:game.mode,kind:game.stage?.kind,step:game.stage?.step})`))
await A.ev(`game.coop.open();1`)
console.log('together status',JSON.stringify(await A.ev(`({panel:document.querySelector('.coop-together').textContent,together:game.coop.together})`)))
// Alternate presses: every press advances both windows.
const seq=['A','B','A','B','A']
for(const who of seq){
 const c=who==='A'?A:B
 await c.ev(`(()=>{game.hit('Space');for(let i=0;i<3;i++)game.step(.033);return 1})()`)
 await sleep(350)
 for(const x of [A,B]) await x.ev(step)
}
console.log('after five A',await A.ev(`({step:game.stage?.step,done:game.stage?.done,flag:game.s.flags.kitchen,post:(game.s.faith.postcards||[]).some(p=>p.zone==='Valley Kitchen · Tea party')})`),'B',await B.ev(`({step:game.stage?.step,done:game.stage?.done,flag:game.s.flags.kitchen,post:(game.s.faith.postcards||[]).some(p=>p.zone==='Valley Kitchen · Tea party')})`))
await A.shot('coop6-tea')
// Space after done leaves the kitchen.
for(const c of [A,B]) await c.ev(`(()=>{game.hit('Space');for(let i=0;i<10;i++)game.step(.033);return 1})()`)
await sleep(300)
console.log('after exit A',await A.ev('game.mode'),'B',await B.ev('game.mode'))
// Cabin presence: both enter their cabin, each sees the other inside.
for(const c of [A,B]) await c.ev(`(()=>{game.ctx.enter('home');for(let i=0;i<10;i++)game.step(.033);return 1})()`)
await sleep(1200)
for(const c of [A,B]) await c.ev(step)
console.log('home A',await A.ev(`({mode:game.mode,guests:game.stage?.guests,peerHere:game.coop.peers[0]?.here})`),'B',await B.ev(`({mode:game.mode,guests:game.stage?.guests,peerHere:game.coop.peers[0]?.here})`))
await A.shot('coop6-cabin')
// Come with me: the host sends a place and the guest follows.
for(const c of [A,B]) await c.ev(`(()=>{if(game.mode){game.ctx.exit();for(let i=0;i<8;i++)game.step(.033)}return 1})()`)
await sleep(300)
await A.ev(`(()=>{game.coop.travel('union');for(let i=0;i<8;i++)game.step(.033);return 1})()`);await sleep(500)
for(const c of [A,B]) await c.ev(step)
console.log('travel guest',JSON.stringify(await B.ev(`(()=>{const u=game.sites.find(s=>s.id==='union');return {pos:[Math.round(game.s.x),Math.round(game.s.z)],union:u?[Math.round(u.x),Math.round(u.z)]:null,hostLabel:game.coop.hostLabel}})()`)))
await A.ev(`game.coop.leaveRoom();for(let i=0;i<4;i++)game.step(.033);1`);await sleep(500);await B.ev(step)
console.log('after close',JSON.stringify(await B.ev(`({status:game.coop.status,together:game.coop.together})`)))
console.log('LOGS',JSON.stringify([...A.logs,...B.logs]))
A.close();B.close();await sleep(300);process.exit(0)
