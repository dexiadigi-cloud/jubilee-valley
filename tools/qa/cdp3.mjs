import {spawn} from 'node:child_process'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
const [url,out,scriptPath,waitMs='3200']=process.argv.slice(2)
const port=9500+Math.floor(Math.random()*250), prof=path.join(os.tmpdir(),'jvqa-prof-'+port)
const chrome=spawn(process.env.CHROME_BIN||'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',['--headless=new','--remote-debugging-port='+port,'--user-data-dir='+prof,'--no-first-run','--no-default-browser-check','--enable-unsafe-swiftshader','--use-angle=swiftshader','--hide-scrollbars','--mute-audio','--window-size=1280,720','about:blank'],{stdio:'ignore'})
const sleep=ms=>new Promise(r=>setTimeout(r,ms))
let wsUrl
for(let i=0;i<60;i++){try{const r=await fetch(`http://127.0.0.1:${port}/json/list`);const j=await r.json();const p=j.find(x=>x.type==='page');if(p){wsUrl=p.webSocketDebuggerUrl;break}}catch{}await sleep(200)}
if(!wsUrl){console.error('no chrome');chrome.kill();process.exit(1)}
const ws=new WebSocket(wsUrl);await new Promise(r=>ws.addEventListener('open',r))
let id=0;const pending=new Map(),logs=[]
ws.addEventListener('message',e=>{const m=JSON.parse(e.data);if(m.id&&pending.has(m.id)){pending.get(m.id)(m);pending.delete(m.id)}else if(m.method==='Runtime.consoleAPICalled'){const t=m.params.args.map(a=>a.value??a.description).join(' ');if(/error|warn|exception/i.test(m.params.type+' '+t))logs.push('CONSOLE '+m.params.type+': '+t)}else if(m.method==='Runtime.exceptionThrown'){logs.push('EXCEPTION: '+(m.params.exceptionDetails.exception?.description||m.params.exceptionDetails.text))}})
const send=(method,params={})=>new Promise(r=>{const i=++id;pending.set(i,r);ws.send(JSON.stringify({id:i,method,params}))})
await send('Page.enable');await send('Runtime.enable');await send('Emulation.setDeviceMetricsOverride',{width:1280,height:720,deviceScaleFactor:1,mobile:false})
await send('Page.navigate',{url});await sleep(+waitMs)
const ev=async expr=>{const r=await send('Runtime.evaluate',{expression:expr,awaitPromise:true,returnByValue:true});if(r.result?.exceptionDetails)return {err:r.result.exceptionDetails.exception?.description||r.result.exceptionDetails.text};return r.result?.result?.value}
const shot=async name=>{const r=await send('Page.captureScreenshot',{format:'png'});fs.writeFileSync(out+'-'+name+'.png',Buffer.from(r.result.data,'base64'))}
const click=async(x,y)=>{for(const type of ['mousePressed','mouseReleased'])await send('Input.dispatchMouseEvent',{type,x,y,button:'left',clickCount:1})}
if(scriptPath.startsWith('FILE:')){const code=fs.readFileSync(scriptPath.slice(5),'utf8');const v=await ev(code);console.log(typeof v==='string'?v:JSON.stringify(v,null,1))}else{
let script=fs.existsSync(scriptPath)?fs.readFileSync(scriptPath,'utf8'):scriptPath
for(const line of script.split('\n').filter(Boolean)){
 if(line.startsWith('SHOT ')){await shot(line.slice(5).trim());continue}
 if(line.startsWith('SLEEP ')){await sleep(+line.slice(6));continue}
 if(line.startsWith('CLICK ')){const [x,y]=line.slice(6).trim().split(/\s+/).map(Number);await click(x,y);await sleep(160);continue}
 const v=await ev(line)
 if(v!==undefined)console.log(line.slice(0,70),'=>',typeof v==='string'?v:JSON.stringify(v))
}}
if(logs.length)console.log(logs.join('\n'))
ws.close();chrome.kill();await sleep(200)
try{fs.rmSync(prof,{recursive:true,force:true})}catch{}
