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
 const shot=async name=>{const r=await send('Page.captureScreenshot',{format:'png'});fs.writeFileSync(path.join(shots,name+'.png'),Buffer.from(r.result.data,'base64'))}
 return {tag,ev,shot,logs,close(){ws.close();chrome.kill();setTimeout(()=>{try{fs.rmSync(prof,{recursive:true,force:true})}catch{}},300)}}
}
const A=await client('A'),B=await client('B')
const step=`for(let i=0;i<6;i++)game.step(.033);`
for(const c of [A,B]) await c.ev(`(()=>{game.ctx.start();${step}game.ctx.close();${step}return 1})()`)
await A.ev('game.coop.createRoom();1');await sleep(700)
const code=await A.ev('game.coop.code');console.log('room',code)
await B.ev(`game.coop.joinRoom(${JSON.stringify(code)});1`);await sleep(900)
for(const c of [A,B]) await c.ev(`game.coop.open();for(let i=0;i<2;i++)game.step(.033);1`)
console.log('host mode row visible',await A.ev(`!document.querySelector('.coop-modes').hidden`),'guest hidden',await B.ev(`document.querySelector('.coop-modes').hidden`))
// Host picks Head-to-head then starts Lantern Ball
await A.ev(`document.querySelector('[data-mode="versus"]').click();1`);await sleep(120)
console.log('mode btn on',await A.ev(`document.querySelector('[data-mode="versus"]').classList.contains('on')`))
await A.ev(`document.querySelector('[data-game="pinball"]').click();1`);await sleep(500);await B.ev(step);await A.ev(step)
console.log('after start A',JSON.stringify(await A.ev('game.coop.team')),'B mode',await B.ev('game.coop.mode'))
console.log('panel A:',JSON.stringify(await A.ev(`document.querySelector('.coop-team').textContent`)))
console.log('panel B:',JSON.stringify(await B.ev(`document.querySelector('.coop-team').textContent`)))
console.log('finish btn shown A',await A.ev(`!document.querySelector('.coop-finish').hidden`),'B',await B.ev(`!document.querySelector('.coop-finish').hidden`))
// Non-host cannot start a versus game (call bypass)
await B.ev(`game.coop.startTeam('race','versus');1`);await sleep(300)
console.log('guest start ignored',await A.ev('game.coop.team.game'))
// Real pinball live hook: A enters pinball, launches and plays for about 1.4s
await A.ev(`game.ctx.enter('pinball');for(let i=0;i<8;i++)game.step(.033);game.hit('Space');for(let i=0;i<55;i++)game.step(.033);1`)
await sleep(350);await B.ev(step)
console.log('live pinball: A team',JSON.stringify(await A.ev('game.coop.team')),'B sees',JSON.stringify(await B.ev('game.coop.team')))
await A.ev(`game.hit('Escape');for(let i=0;i<8;i++)game.step(.033);1`);await sleep(150)
// Direct finish scores (A host, B friend) -> guest wins
await A.ev(`game.coop.teamScore('pinball',0,true,1500);1`);await sleep(300);await B.ev(step)
console.log('after A finish result',await A.ev('game.coop.result'),'B',await B.ev('game.coop.result'))
await B.ev(`game.coop.teamScore('pinball',0,true,2200);1`);await sleep(400);await A.ev(step);await B.ev(step)
console.log('final pinball A:',JSON.stringify(await A.ev(`({team:game.coop.team,result:game.coop.result,toast:document.querySelector('.coop-log').textContent.split('\\n').slice(-1)[0]})`)),'B result',await B.ev('game.coop.result'))
console.log('finish btn after both done A/B',await A.ev(`document.querySelector('.coop-finish').hidden`),await B.ev(`document.querySelector('.coop-finish').hidden`))
await A.ev(`for(let i=0;i<3;i++)game.step(.033);1`);await A.shot('coop4-versus-result')
// Fishing versus: host clicks fish (mode should still be versus), catches add live, then Finish my run buttons
await A.ev(`document.querySelector('[data-game="fish"]').click();1`);await sleep(400);await A.ev(step);await B.ev(step)
console.log('fish round',JSON.stringify(await A.ev('game.coop.team')))
await A.ev(`game.coop.teamAdd('fish',30);game.coop.teamAdd('fish',15);1`)
await B.ev(`game.coop.teamAdd('fish',25);1`);await sleep(500);await A.ev(step);await B.ev(step)
console.log('fish live A',JSON.stringify(await A.ev('game.coop.team.scores')),'B',JSON.stringify(await B.ev('game.coop.team.scores')))
console.log('panel A fish',JSON.stringify(await A.ev(`document.querySelector('.coop-team').textContent`)))
await B.ev(`document.querySelector('.coop-finish').click();1`);await sleep(350);await A.ev(step)
console.log('after B finish',await A.ev('game.coop.result'))
await A.ev(`game.coop.finishTeam();1`);await sleep(400);await B.ev(step)
console.log('fish final result A',await A.ev('game.coop.result'),'B',await B.ev('game.coop.result'),'panel B',JSON.stringify(await B.ev(`document.querySelector('.coop-team').textContent`)))
// Switch back to Team score and confirm shared total still works
await A.ev(`document.querySelector('[data-mode="team"]').click();document.querySelector('[data-game="race"]').click();1`);await sleep(400);await A.ev(step);await B.ev(step)
console.log('team round',JSON.stringify(await A.ev('game.coop.team')),'panel',JSON.stringify(await A.ev(`document.querySelector('.coop-team').textContent`)))
await B.ev(`game.coop.teamScore('race',140);1`);await sleep(300);await A.ev(`game.coop.teamScore('race',160);1`);await sleep(400);await B.ev(step)
console.log('team final total',await A.ev('game.coop.teamTotal'),'result',await A.ev('game.coop.result'),'panel A',JSON.stringify(await A.ev(`document.querySelector('.coop-team').textContent`)))
// Host closes
await A.ev(`game.coop.leaveRoom();for(let i=0;i<4;i++)game.step(.033);1`);await sleep(500);await B.ev(step)
console.log('after close',JSON.stringify(await B.ev(`({status:game.coop.status,team:game.coop.team})`)))
console.log('LOGS',JSON.stringify([...A.logs,...B.logs]))
A.close();B.close();await sleep(300);process.exit(0)
