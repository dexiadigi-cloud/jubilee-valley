// Small read-aloud helper. The game works without speech support; buttons
// should call available() first so they can show a plain message instead.
import {lang} from './access.js'
import {tr} from './i18n.js'
let current=null,spoken='',markAt=0,markLen=0,boundarySeen=false,startedAt=0,estMs=0
const nowMs=()=>typeof performance!=='undefined'&&performance.now?performance.now():Date.now()
export function available(){
 return typeof window !== 'undefined' && typeof window.speechSynthesis !== 'undefined' && typeof window.SpeechSynthesisUtterance !== 'undefined'
}
export function stopSpeech(){
 if(!available())return
 try{window.speechSynthesis.cancel()}catch{}
 current=null;spoken='';markAt=0;markLen=0;boundarySeen=false;startedAt=0;estMs=0
}
export function speaking(){
 return !!(available() && window.speechSynthesis.speaking)
}
export function speak(text,{rate=.94,pitch=1}={}){
 stopSpeech()
 if(!available()||!text)return false
 try{
  const str=tr(String(text))
  const pre=lang()==='es'?'es':'en'
  const u=new window.SpeechSynthesisUtterance(str)
  u.lang=pre==='es'?'es-ES':'en-US';u.rate=rate;u.pitch=pitch
  const voices=window.speechSynthesis.getVoices?.()||[]
  const re=new RegExp('^'+pre+'[-_]','i')
  const pick=voices.find(v=>re.test(v.lang)&&v.localService)||voices.find(v=>re.test(v.lang))
  if(pick)u.voice=pick
  spoken=str;boundarySeen=false;startedAt=nowMs();markAt=0;markLen=0
  // A gentle time estimate for browsers that do not send word boundary events.
  estMs=Math.max(1500,str.length/(14*rate*(pre==='es'?1.12:1))*1000)
  u.onstart=()=>{if(current===u){startedAt=nowMs();markAt=0;markLen=0}}
  u.onboundary=e=>{if(current!==u)return;if(e.name&&e.name!=='word')return;boundarySeen=true;markAt=e.charIndex||0;markLen=e.charLength||0}
  u.onend=()=>{if(current===u){current=null;spoken='';markAt=0;markLen=0;boundarySeen=false}}
  current=u
  window.speechSynthesis.speak(u)
  return true
 }catch{return false}
}
// The word being spoken now, for the on-screen caption strip.
export function caption(){
 if(!available()||!spoken)return null
 const syn=window.speechSynthesis
 if(!syn.speaking&&!syn.pending)return null
 let mark=markAt
 if(!boundarySeen&&estMs>0){
  const p=Math.max(0,Math.min(1,(nowMs()-startedAt)/estMs))
  mark=Math.min(Math.max(0,spoken.length-1),Math.floor(p*spoken.length))
 }
 return {text:spoken,mark,len:markLen}
}
