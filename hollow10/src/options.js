// Settings actions, install support for the offline app, and the save-code
// text box. The drawing lives in menus.js and pocket.js.
import {setting,setSetting,textScale,reduceMotion,easyFont,applyBody,lang} from './access.js'
import {tr} from './i18n.js'
import {setBible} from './faithData.mjs'
let installPrompt=null,installed=false,codeBox=null
export const SETTING_ROWS=9
export function initApp(){
 applyBody()
 const loadingText=document.querySelector('#loading span')
 if(loadingText)loadingText.textContent=tr(loadingText.textContent)
 addEventListener('beforeinstallprompt',e=>{e.preventDefault();installPrompt=e})
 addEventListener('appinstalled',()=>{installPrompt=null;installed=true})
 registerWorker()
}
function registerWorker(){
 if(typeof navigator==='undefined'||!('serviceWorker' in navigator))return
 const host=location.hostname
 if(location.protocol!=='https:'&&!(location.protocol==='http:'&&(host==='localhost'||host==='127.0.0.1')))return
 try{navigator.serviceWorker.register('./sw.js').catch(()=>{})}catch{}
}
export function installState(){
 if(installed)return 'installed'
 if(typeof matchMedia==='function'&&matchMedia('(display-mode: standalone)').matches)return 'installed'
 if(typeof navigator!=='undefined'&&navigator.standalone===true)return 'installed'
 return installPrompt?'ready':'manual'
}
export async function installApp(){
 const state=installState()
 if(state==='installed')return 'Jubilee Valley is already installed on this device.'
 if(state!=='ready')return 'Open the browser menu and choose Install app, or Add to Home Screen.'
 const p=installPrompt;installPrompt=null
 try{
  p.prompt()
  const choice=await p.userChoice
  return choice?.outcome==='accepted'?'Jubilee Valley was added to your device.':'Install was cancelled.'
 }catch{return 'Use the browser menu to add Jubilee Valley to your home screen.'}
}
export function settingLabel(row,s){
 if(row===0)return setting('text')==='large'?'Large':'Normal'
 if(row===1)return easyFont()?'On':'Off'
 if(row===2)return reduceMotion()?'Less motion':'Normal'
 if(row===3)return s?.faith?.readAloud?'On':'Off'
 if(row===8)return lang()==='es'?'Español':'English'
 return ''
}
// Switch the game language from Settings or the title screen. In Spanish the
// Bible moves to Reina-Valera 1909 and returns to BSB in English.
export function toggleLang(s,ctx){
 const next=lang()==='es'?'en':'es'
 setSetting('lang',next);applyBody()
 const f=s?.faith
 if(f){
  if(next==='es'&&f.bible!=='rv1909'){f.bible='rv1909';setBible('rv1909')}
  else if(next==='en'&&f.bible==='rv1909'){f.bible='bsb';setBible('bsb')}
 }
 if(ctx?.intro)ctx.saveLang?.();else ctx?.save?.()
 ctx?.tone?.(560,.07,'sine',.04)
 ctx?.toast?.(next==='es'?'Idioma: Español.':'Language: English.')
 return next
}
// Rows 0 to 3 change a value. Rows 4 to 7 run an action.
export function changeSetting(ctx,row,dir){
 const s=ctx.state
 if(row===0){
  setSetting('text',setting('text')==='large'?'normal':'large')
  applyBody();ctx.save?.();ctx.tone?.(560,.07,'sine',.04)
  ctx.toast?.(setting('text')==='large'?'Text size: Large.':'Text size: Normal.')
 }else if(row===1){
  setSetting('font',easyFont()?'default':'easy')
  ctx.save?.();  ctx.toast?.(easyFont()?'Easy-read font on. Reloading…':'Easy-read font off. Reloading…')
  setTimeout(()=>location.reload(),450)
 }else if(row===2){
  setSetting('motion',setting('motion')==='reduce'?'auto':'reduce')
  applyBody();ctx.save?.();ctx.tone?.(560,.07,'sine',.04)
  ctx.toast?.(setting('motion')==='reduce'?'Motion: Less motion.':'Motion: Normal.')
 }else if(row===3){
  if(!s.faith)s.faith={readAloud:false}
  s.faith.readAloud=!s.faith.readAloud
  ctx.save?.();ctx.tone?.(560,.07,'sine',.04)
  ctx.toast?.(s.faith.readAloud?'Read aloud on.':'Read aloud off.')
 }
}
export async function runSetting(ctx,row){
 const s=ctx.state
 if(row===4){
  const state=installState()
  if(state==='ready'){
   const msg=await installApp()
   ctx.toast?.(msg)
   return
  }
  if(state==='installed'){ctx.toast?.('Jubilee Valley is already installed on this device.');return}
  ctx.open?.('install')
  return
 }
 if(row===5){openSaveCode(ctx,'save');return}
 if(row===6){openSaveCode(ctx,'load');return}
 if(row===7){ctx.open?.('profiles');return}
 if(row===8){toggleLang(s,ctx)}
}
export function settingsRowHint(row){
 return [
  'Make letters 15 percent bigger.',
  'Use a plain, clear font for all text.',
  'Calm the camera, shakes and jumps.',
  'The game can read stories and pages aloud.',
  'Add Jubilee Valley to your home screen and play offline.',
  'Copy your whole save as text.',
    'Load a game from pasted save text.',
  'Four local profiles keep each player’s game safe.',
  'Change the language of the game and the Bible.'
  ][row]||''
}
export function settingValueText(row,s){return settingLabel(row,s)}
// Copy text to the clipboard, with a fallback for older browsers.
export async function copyText(text){
 try{if(navigator.clipboard?.writeText){await navigator.clipboard.writeText(text);return true}}catch{}
 try{
  const ta=document.createElement('textarea');ta.value=text;ta.setAttribute('readonly','');ta.style.position='fixed';ta.style.opacity='0'
  document.body.append(ta);ta.select();const ok=document.execCommand('copy');ta.remove();return ok
 }catch{return false}
}
// A small DOM dialog lets a child type a character name without taking over
// the canvas keys. The name stays on this device and is never sent anywhere.
let nameBox=null
export function closeCharName(){if(nameBox){nameBox.remove();nameBox=null}}
export function openCharName(ctx){
 closeCharName()
 const s=ctx.state
 const wrap=document.createElement('div');wrap.id='jv-char-name'
 wrap.style.cssText='position:absolute;inset:0;z-index:9;display:grid;place-items:center;padding:18px;background:#160f2899;font-family:Body,sans-serif'
 const card=document.createElement('div')
 card.style.cssText='width:min(380px,92%);background:#fff9ec;color:#392138;border:3px solid #ffca45;border-radius:24px;padding:20px 22px;box-shadow:0 16px 36px #120a2c80;text-align:center'
 const title=document.createElement('div');title.textContent=tr('Your character’s name');title.style.cssText='font:26px Fat,sans-serif;color:#26877e;margin-bottom:10px'
 const input=document.createElement('input');input.type='text';input.maxLength=14;input.value=(s.name||'');input.placeholder=tr('Type a name');input.autocomplete='off';input.spellcheck=false;input.setAttribute('aria-label',tr('Character name'))
 input.style.cssText='width:100%;border:2px solid #d9c5a0;border-radius:14px;padding:10px 12px;background:#fff;color:#392138;text-align:center;font:22px Body,sans-serif;outline:none;user-select:text;-webkit-user-select:text;touch-action:manipulation'
 const row=document.createElement('div');row.style.cssText='display:flex;gap:10px;margin-top:12px'
 const cancel=document.createElement('button');cancel.type='button';cancel.textContent=tr('Cancel');cancel.style.cssText='flex:1;border:0;border-radius:16px;padding:10px 12px;font:16px Fat,sans-serif;cursor:pointer;background:#efe5cf;color:#4b4358'
 const save=document.createElement('button');save.type='button';save.textContent=tr('Save name');save.style.cssText='flex:1;border:0;border-radius:16px;padding:10px 12px;font:16px Fat,sans-serif;cursor:pointer;background:#26877e;color:#fff9ec'
 const tip=document.createElement('div');tip.textContent=tr('Up to 14 letters. This name stays on this device. Leave it blank to remove the name.');tip.style.cssText='font-size:13px;color:#7a6a55;margin-top:8px'
 row.append(cancel,save);card.append(title,input,row,tip);wrap.appendChild(card)
 ;(document.querySelector('main')||document.body).appendChild(wrap)
 nameBox=wrap
 function close(){closeCharName();try{ctx.tone?.(430,.06,'sine',.04)}catch{}}
 function commit(){
  const clean=input.value.replace(/\s+/g,' ').trim().slice(0,14)
  if(clean)s.name=clean;else delete s.name
  closeCharName()
  try{
   ctx.save?.()
   ctx.jingle?.();ctx.tone?.(660,.1,'sine',.06,880)
   ctx.toast?.(clean?tr('Name saved')+': '+clean:tr('Name cleared.'))
  }catch{}
 }
 cancel.onclick=close
 save.onclick=commit
 input.addEventListener('keydown',e=>{e.stopPropagation();if(e.key==='Enter'){e.preventDefault();commit()}else if(e.key==='Escape'){e.preventDefault();close()}})
 wrap.addEventListener('pointerdown',e=>{if(e.target===wrap)close()})
 setTimeout(()=>{try{input.focus();input.select()}catch{}},30)
}
export function closeSaveCode(){if(codeBox){codeBox.remove();codeBox=null}}
export function openSaveCode(ctx,mode='save'){
 closeSaveCode()
 const wrap=document.createElement('div')
 wrap.id='jv-save-code'
 wrap.innerHTML='<div class="jv-box" role="dialog" aria-modal="true"></div>'
 const box=wrap.firstChild
 const h=document.createElement('h2')
 h.textContent=tr(mode==='load'?'Load from a save code':'Your save code')
 const p=document.createElement('p')
 p.textContent=tr(mode==='load'?'Paste a Jubilee Valley save code below, then choose Load game.':'Copy this text and keep it safe. Paste it later on another device to bring your game with you.')
 const ta=document.createElement('textarea')
 ta.id='save-code-text'
 ta.spellcheck=false
 ta.setAttribute('aria-label',tr(mode==='load'?'Save code':'Your save code'))
 if(mode==='save'){ta.readOnly=true;ta.value=JSON.stringify(ctx.state)}
 else ta.placeholder=tr('Paste your save code here')
 const status=document.createElement('div')
 status.className='jv-status';status.setAttribute('role','status')
 const row=document.createElement('div');row.className='jv-row'
 const close=document.createElement('button');close.type='button';close.className='jv-close';close.textContent=tr('Close')
 close.onclick=closeSaveCode
 row.append(close)
 if(mode==='save'){
  const file=document.createElement('button');file.type='button';file.className='jv-close';file.textContent=tr('Save file')
  file.onclick=()=>ctx.download?.()
  const copy=document.createElement('button');copy.type='button';copy.className='jv-go';copy.textContent=tr('Copy code')
  copy.onclick=async()=>{
   try{
    if(navigator.clipboard?.writeText)await navigator.clipboard.writeText(ta.value)
    else throw Error()
    status.textContent=tr('Copied. Keep it safe.')
   }catch{
    ta.focus();ta.select()
    let ok=false
    try{ok=document.execCommand('copy')}catch{}
    status.textContent=tr(ok?'Copied. Keep it safe.':'Select the code and copy it.')
   }
  }
  row.append(file,copy)
 }else{
  const load=document.createElement('button');load.type='button';load.className='jv-go';load.textContent=tr('Load game')
  load.onclick=()=>{
   const msg=ctx.loadCode?.(ta.value)||'Paste a save code first.'
   status.textContent=tr(msg)
   if(msg==='Game loaded.'){setTimeout(closeSaveCode,350)}
  }
  row.append(load)
 }
 box.append(h,p,ta,status,row)
 wrap.addEventListener('keydown',e=>{if(e.key==='Escape'){e.preventDefault();closeSaveCode()}})
 document.body.append(wrap)
 codeBox=wrap
 setTimeout(()=>{try{mode==='load'?ta.focus():ta.select()}catch{}},30)
}
export {textScale,reduceMotion,easyFont}
