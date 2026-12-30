// Meeting House screens: worship, prayer journal, giving, verse memory,
// hymns, church year, creed and the valley grace story. One shared modal,
// drawn for the wide screen and the portrait phone.
import records from './records.json'
import {textScale} from './access.js'
import {available as speechReady,speak,stopSpeech} from './voice.js'
import {
 NEEDS,need,firstOpenNeed,FESTIVALS,festival,PRAYER_PROMPTS,prayerPrompt,
 LESSONS,lessonForWeek,lessonNumber,HYMN_COPY,HYMN_REFS,CREED,
 STORY_SCENES,scene,sceneUnlocked,MEMORY_VERSES,
 savePrayer,giveNeed,serveNeed,keepPrayerAnswered,finishService,completeFestival,markVerseLearned,
 isLordDay,daysToLordDay,verseFor,freshFaith,worshipStatus,
 BIBLE_IDS,BIBLE_VERSIONS,bibleName,bibleVersion,setBible
} from './faithData.mjs'
import {text,copy,surface,gradient,emblem,ink,paper,pine,mint,stone,rule,white,gold,arrow} from './folio.js'
import {rect,oval,line,icon} from './painter.js'
import {festArt,festMark,sceneArt} from './faithArt.js'
import {artFor,drawCover} from './artImg.js'
import {fruitState,fruitSummary} from './fruit.mjs'
import {grownupRows,weekStory,WEEKS,printGrownupProgress,printCurriculumLesson,printFamilyRecap,printCertificate} from './grownups.js'
import {tr} from './i18n.js'
import {canGiveAgain,giveNeedAgain} from './calls.mjs'

const HYMN_TITLES=['Amazing Grace','Holy, Holy, Holy','Come, Thou Fount of Every Blessing','What a Friend We Have in Jesus','It Is Well with My Soul','Praise God, from Whom All Blessings Flow','Jesus Loves Me','Joy to the World']
const CARDS=[
 {id:'worship',title:'Worship',note:'The Lord’s Day service'},
 {id:'prayer',title:'Prayer',note:'Your prayer journal'},
 {id:'needs',title:'Giving',note:'Gifts that cost and bless'},
 {id:'verses',title:'Verses',note:'Hide the word in your heart'},
 {id:'hymns',title:'Hymns',note:'Old songs of the Church'},
 {id:'calendar',title:'Church year',note:'Five short celebrations'},
 {id:'creed',title:'Creed',note:'The old faith we share'},
 {id:'story',title:'Grace story',note:'The valley’s great gift'},
 {id:'fruit',title:'Fruit',note:'Kindness grows in you.'},
 {id:'grownups',title:'Grown-ups',note:'Progress and lesson pack'}
]
export const FEST_STEPS={advent:5,christmas:4,easter:3,harvest:5,choir:5}
const FEST_DO={advent:'Light a lantern',christmas:'Sing the next line',easter:'Roll the stone',harvest:'Set a place at the table',choir:'Invite a neighbor'}
const STORY_HINTS={letter:'',loaf:'Meet a neighbor in the valley.',redline:'Start Caleb’s quest at the forge.',invitation:'Build the Story Hall.',paid:'Open the Story Hall.',thanks:'Finish “Paid in Full”.'}
let voiceMark='',hymnTimers=[],hymnNow='',hymnStart=0,editor=null,lastFaithPage=null
const MAIN_PAGES=new Set(['hub','worship','prayer','needs','verses','hymns','calendar','creed','story','fruit','grownups'])

function closeEditor(){if(editor){editor.remove();editor=null}}
export function faithLeave(ctx){closeEditor();stopSpeech();voiceMark='';stopHymn(ctx)}

function stopHymn(ctx){
 for(const t of hymnTimers)clearTimeout(t)
 hymnTimers=[];hymnNow='';hymnStart=0
 if(ctx?.music?.duck)ctx.music.duck(1)
}
function singHymn(ctx,id,idx){
 if(hymnNow===id){stopHymn(ctx);return}
 stopHymn(ctx)
 const rec=records.find(r=>r.id===id)
 if(!rec)return
 try{ctx.music.duck(.32)}catch{}
 hymnNow=id;hymnStart=Date.now()
 const beat=60/(rec.bpm||90),mel=rec.notes.filter(n=>n[4]===0),maxSec=36
 let end=0
 for(const [b,pitch,len] of mel){
  const t=b*beat
  if(t>maxSec)break
  const freq=440*Math.pow(2,(pitch-69)/12)
  const dur=Math.max(.12,Math.min((len||1)*beat*.9,2.4))
  end=Math.max(end,t+dur)
  hymnTimers.push(setTimeout(()=>{if(hymnNow===id)ctx.tone(freq,dur,'triangle',.1)},Math.round(t*1000)))
 }
 hymnTimers.push(setTimeout(()=>{if(hymnNow===id){hymnNow='';hymnStart=0;try{ctx.music.duck(1)}catch{}}},Math.round(Math.min(maxSec+2,end+1)*1000)))
 ctx.toast?.('Sing along: '+HYMN_TITLES[idx])
}

function pageKey(u){
 if(u.page==='festival')return 'festival|'+u.fsel
 return [u.page,u.kind,u.vpage,u.vsel,u.vmode,u.vreveal,u.hsel,u.hverse||0,u.fsel,u.cpage,u.scene,u.sp,u.wstep,u.wlesson,u.pos].join('|')
}
function pageSpeech(ctx){
 const s=ctx.state,f=s.faith,u=ctx.modal,page=u.page
 if(page==='hub')return 'Meeting House. Day '+s.day+'. '+(isLordDay(s.day)?'Today is the Lord’s Day.':'The next Lord’s Day is in '+daysToLordDay(s.day)+' days.')
 if(page==='worship'){
  const l=LESSONS[u.wlesson??lessonNumber(s)]
  if(u.wstep===0)return 'Call to worship. '+verseFor('Psalm 100:4')
  if(u.wstep===1)return 'Hymn. '+HYMN_TITLES[Number(l.hymn.slice(4))]+'. '+HYMN_COPY[l.hymn].lyrics[0][0]
  if(u.wstep===2)return l.title+'. '+l.body.join(' ')
  if(u.wstep===3)return 'Prayer. '+l.prayer
  return 'Go in peace. Serve the Lord with gladness. Colossians 3:16.'
 }
 if(page==='prayer'){
  const p=prayerPrompt(u.kind||'thanks')
  return p.title+'. '+p.help+' '+p.verse
 }
 if(page==='needs'){
  const n=NEEDS[u.pos||0]
  return n.title+'. '+n.desc+' Cost '+n.cost+' talents.'
 }
 if(page==='verses'){
  if(u.vsel==null||!MEMORY_VERSES[u.vsel])return 'Verse memory. Choose a verse to learn.'
  const v=MEMORY_VERSES[u.vsel]
  if(u.vmode==='hide'&&!u.vreveal)return v.ref+'. Hidden. Try to say the verse from memory.'
  return v.ref+'. '+(u.vmode==='first'?'First letters. ':'')+v.verse
 }
 if(page==='hymns'){
  if(u.hsel==null)return 'Hymns. Choose a hymn to sing.'
  const id='disc'+u.hsel,h=HYMN_COPY[id],st=h.lyrics.length
  const vi=Math.max(0,Math.min(st-1,u.hverse||0))
  return HYMN_TITLES[u.hsel]+'. Verse '+(vi+1)+' of '+st+'. '+h.lyrics[vi].join(' ')+' '+h.story
 }
 if(page==='calendar'){
  if(u.fsel!=null){const fv=FESTIVALS[u.fsel];return fv.name+'. '+fv.about+' '+fv.verse}
  return 'Church year. Five short celebrations for the whole year.'
 }
 if(page==='festival'){
  const fv=FESTIVALS[u.fsel||0]
  return fv.name+'. '+fv.about+' '+fv.verse
 }
 if(page==='creed'){
  const sec=CREED.sections[u.cpage||0]
  return sec.name+'. '+sec.creed+' In plain words: '+sec.plain
 }
 if(page==='fruit'){
  return 'Fruit of the Spirit. '+fruitState(s).map(x=>x.name+': '+x.stageName).join('. ')+'.'
 }
 if(page==='grownups'){
  const rows=grownupRows(s,ctx.storyCards?.()?.length||30)
  return 'For grown-ups. '+rows.map(r=>r[0]+': '+r[1]).join('. ')+'.'
 }
 if(page==='story'){
  if(u.scene){
   const sc=scene(u.scene)
   if(!sc)return 'The grace story.'
   return (sc.title+'. '+sc.sub+'. '+(sc.pages[u.sp||0]||'')+((u.sp||0)===sc.pages.length-1&&sc.talk?' Talk together: '+sc.talk:''))
  }
  return 'The grace story. '+STORY_SCENES.filter(x=>s.faith.story[x.id]).length+' of '+STORY_SCENES.length+' scenes seen.'
 }
 return ''
}

function btn(ctx,c,hit,x,y,w,h,label,fn,kind='primary',size=22){
 const over=hit(x,y,w,h,fn)&&!ctx.touch
 const dark=kind==='primary',quiet=kind==='quiet'
 const fill=dark?over?'#188467':gradient(c,x,y,0,h,'#167763',pine):quiet?over?'#e7e3db':'#f0eee6':over?'#c3e6d7':mint
 surface(c,x,y,w,h,h/2,fill,dark?1:0,dark?'#0e6757':null)
 text(c,label,x+w/2,y+h*.5+1,size,w-18,dark?white:quiet?stone:pine,'center')
 return over
}

export function faithOpen(ctx,opt={}){
 const s=ctx.state
 if(!s.faith)s.faith=freshFaith()
 setBible(s.faith.bible||'bsb')
 // A story page is never a landing page on its own (for example the Letter
 // closed with X). The Meeting House door always opens the hub.
 const remembered=lastFaithPage==='story'?'hub':lastFaithPage
 const u={...opt,name:'faith',opened:ctx.time,page:opt.page||remembered||'hub'}
 ctx.modal=u
 if(MAIN_PAGES.has(u.page))lastFaithPage=u.page
 try{ctx.tone(537,.09,'sine',.04,740)}catch{}
 if(u.page==='story'){
  if(u.scene)openScene(ctx,u.scene,u.sp||0)
  else {u.scene=null}
 }
 if(u.page==='prayer'&&!u.kind)u.kind='thanks'
}
function go(ctx,page,extra={}){
 const u=ctx.modal
 u.page=page
 if(MAIN_PAGES.has(page))lastFaithPage=page
 u.scene=null;u.sp=0;u.vsel=null;u.vmode='read';u.vreveal=false;u.vpage=0
 u.hsel=null;u.hverse=0;u.fsel=null;u.fstep=0;u.cpage=0;u.pos=0;u.wstep=0;u.wdone=false;u.wlesson=undefined;u.storyPage=0
 Object.assign(u,extra)
 if(page==='prayer'&&!u.kind)u.kind='thanks'
 if(page==='story'&&u.scene)openScene(ctx,u.scene,0)
 try{ctx.tone(520,.06,'sine',.03)}catch{}
}
function openScene(ctx,id,sp=0){
 const s=ctx.state,sc=scene(id)
 if(!sc)return
 if(!sceneUnlocked(s,id))return
 s.faith.story[id]=s.faith.story[id]||s.day
 ctx.modal.scene=id
 ctx.modal.page='story'
 const n=sc.pages.length
 ctx.modal.sp=Math.max(0,Math.min(n-1,sp|0))
 ctx.save?.()
}
function toggleRead(ctx){
 const f=ctx.state.faith
 f.readAloud=!f.readAloud
 voiceMark=''
 stopSpeech()
 if(f.readAloud&&!speechReady()){ctx.toast?.('Read aloud is on, but this browser has no voice.');}
 ctx.save?.();ctx.tone?.(560,.07,'sine',.04)
}

function toggleBible(ctx){
 const f=ctx.state.faith
 const ids=BIBLE_IDS
 const next=ids[(ids.indexOf(bibleVersion())+1)%ids.length]
 f.bible=next;setBible(next);stopSpeech();ctx.save?.()
 ctx.toast?.('Bible text: '+BIBLE_VERSIONS[next].name)
 ctx.tone?.(560,.07,'sine',.04)
}
function openEditor(ctx,kind){
 if(editor)return
 const wrap=document.createElement('div')
 wrap.id='jv-prayer-editor'
 wrap.style.cssText='position:fixed;inset:0;z-index:60;display:grid;place-items:center;background:#171226cc;padding:18px;touch-action:auto;'
 const box=document.createElement('div')
 box.style.cssText='width:min(560px,94vw);background:#fffaf0;border-radius:24px;padding:22px;box-shadow:0 18px 60px #0008;font-family:Body,sans-serif;'
 const h=document.createElement('div')
 h.textContent=tr('Write your prayer')
 h.style.cssText='font-family:Fat,sans-serif;font-size:28px;color:#272336;margin-bottom:6px;user-select:none;'
 const p=document.createElement('div')
 p.textContent=tr(prayerPrompt(kind).title)
 p.style.cssText='font-size:19px;color:#645f62;margin-bottom:12px;user-select:none;'
 const ta=document.createElement('textarea')
 ta.id='prayer-text';ta.maxLength=300
 ta.placeholder=tr('Dear God, ...')
 ta.style.cssText='width:100%;height:190px;resize:none;border:2px solid #d8cdb8;border-radius:16px;padding:14px;font-family:Body,sans-serif;font-size:21px;color:#272336;background:#fff;outline:none;user-select:text;-webkit-user-select:text;touch-action:auto;box-sizing:border-box;'
 const row=document.createElement('div')
 row.style.cssText='display:flex;gap:12px;margin-top:14px;justify-content:flex-end;'
 const cancel=document.createElement('button')
 cancel.id='prayer-cancel';cancel.type='button';cancel.textContent=tr('Cancel')
 cancel.style.cssText='border:none;border-radius:22px;padding:13px 24px;font-family:Fat,sans-serif;font-size:21px;background:#ece8df;color:#116a58;cursor:pointer;touch-action:manipulation;'
 const save=document.createElement('button')
 save.id='prayer-save';save.type='button';save.textContent=tr('Save prayer')
 save.style.cssText='border:none;border-radius:22px;padding:13px 26px;font-family:Fat,sans-serif;font-size:21px;background:#116a58;color:#fffefb;cursor:pointer;touch-action:manipulation;'
 cancel.onclick=()=>{closeEditor()}
 save.onclick=()=>{
  const s=ctx.state
  if(savePrayer(s,kind,ta.value)){
   ctx.save?.();ctx.toast?.('Prayer saved to your journal.')
   closeEditor();ctx.tone?.(660,.09,'sine',.04,880)
  }else{ctx.toast?.('Write a few words first.');ta.focus()}
 }
 row.append(cancel,save);box.append(h,p,ta,row);wrap.append(box)
 document.body.append(wrap)
 editor=wrap
 setTimeout(()=>{try{ta.focus()}catch{}},30)
}
function el(tag,cls,style){const d=document.createElement(tag);if(cls)d.className=cls;if(style)d.style.cssText=style;return d}

function header(ctx,c,W,H,hit,phone,title,canBack){
 const u=ctx.modal,f=ctx.state.faith
 const cy=phone?68:64
 if(!phone){
  surface(c,40,20,1200,680,36,gradient(c,0,20,0,680,'#fffcf4','#f9f3e7'),4,'#fffdf1')
  const bx=62
  if(canBack){
   const back=hit(bx,30,64,64,()=>go(ctx,'hub'))
   oval(c,bx+32,cy+4,27,27,back?'#c3e6d7':'#f0ece2')
   line(c,[bx+39,cy+4,bx+24,cy+4,bx+32,cy-4],'#272336',3.4)
   text(c,title,148,cy+4,38,500,ink)
  }else text(c,title,86,cy+4,38,560,ink)
  const on=f.readAloud,b=bibleVersion()
  const r0=hit(664,34,128,54,()=>toggleBible(ctx))
  surface(c,664,34,128,54,27,r0?'#e7e3db':'#f0eee6',0)
  text(c,'Bible: '+b.toUpperCase(),728,cy+4,18,118,pine,'center')
  const r1=hit(800,34,144,54,()=>toggleRead(ctx))
  surface(c,800,34,144,54,27,on?gold:r1?'#e7e3db':'#f0eee6',0)
  text(c,'Read aloud: '+(on?'On':'Off'),872,cy+4,18,130,on?ink:pine,'center')
  const r2=hit(952,34,178,54,()=>{
   if(!speechReady())ctx.toast?.('This browser has no read-aloud voice.')
   else{speak(pageSpeech(ctx));}
  })
  surface(c,952,34,178,54,27,r2?'#c3e6d7':mint,0)
  text(c,'Read this page',1041,cy+4,19,160,pine,'center')
  const close=hit(1141,39,70,70,ctx.close)
  oval(c,1176,cy+3,26,26,close?'#e4ddd1':'#f0ece2')
  icon(c,'x',1176,cy+3,.93,ink)
 }else{
  const back=hit(14,16,96,96,()=>canBack?go(ctx,'hub'):ctx.close())
  oval(c,62,cy,32,32,back?'#c3e6d7':'#f0ece2')
  line(c,[68,cy,54,cy,63,cy-9],ink,4)
  text(c,title,112,cy+3,36,300,ink)
  const on=f.readAloud,b=bibleVersion()
  const bb=hit(420,20,96,94,()=>toggleBible(ctx))
  surface(c,428,36,80,58,29,bb?'#e7e3db':'#f0eee6',0)
  text(c,b.toUpperCase(),468,cy+3,21,76,pine,'center')
  const rb=hit(524,20,104,94,()=>toggleRead(ctx))
  surface(c,532,36,88,58,29,on?gold:rb?'#e7e3db':'#f0eee6',0)
  text(c,on?'Read':'Read',576,cy+3,23,78,on?ink:stone,'center')
  const close=hit(624,20,84,94,ctx.close)
  oval(c,660,cy,29,29,close?'#e4ddd1':'#f0ece2')
  icon(c,'x',660,cy,1.02,ink)
 }
}

function viewport(ctx,phone){
 return phone?{x:24,y:124,w:672,h:ctx.phoneH-150}:{x:74,y:120,w:1132,h:512}
}
function drawHub(ctx,c,W,H,hit,phone){
 const s=ctx.state,f=s.faith,vp=viewport(ctx,phone)
 const attended=f.lastWorshipDay===s.day
 const lord=isLordDay(s.day)
 const info=lord?(attended?'The Lord’s Day. You have worshiped today.':'The Lord’s Day. The bell is ringing.'):'The next Lord’s Day is in '+daysToLordDay(s.day)+' '+(daysToLordDay(s.day)===1?'day':'days')+'.'
 text(c,info,vp.x,vp.y+8,phone?20:22,phone?320:700,lord?pine:stone)
 const bh0=phone?50:44,by0=vp.y-16,bw0=phone?160:150
 btn(ctx,c,hit,vp.x+vp.w-2*bw0-8,by0,bw0,bh0,'Valley lamps',()=>ctx.open('lamps'),'secondary',phone?18:19)
 btn(ctx,c,hit,vp.x+vp.w-bw0,by0,bw0,bh0,'Town projects',()=>ctx.open('projects'),'secondary',phone?18:19)
 const bannerH=phone?64:58,bannerGap=phone?10:12
 const top=vp.y+(phone?48:38),avail=vp.h-(phone?48:38)-bannerH-bannerGap
 const cols=phone?2:5,gap=phone?12:14
 const rows=Math.ceil(CARDS.length/cols),cw=(vp.w-gap*(cols-1))/cols,ch=Math.min(phone?190:196,(avail-gap*(rows-1))/rows)
 const notes={
  worship:attended?'You worshiped today.':lord?'The bell is ringing. Worship is ready.':'Rest on Day 7. Worship is open any day.',
  prayer:f.prayers.length?f.prayers.length+(f.prayers.length===1?' prayer saved.':' prayers saved.'):'Write a prayer to God.',
  needs:(()=>{const n=firstOpenNeed(s);return n?'Next: '+n.title:'Every need is met.'})(),
  verses:Object.keys(f.verses).length+' of '+MEMORY_VERSES.length+' verses learned.',
  hymns:'Sing along with 8 old hymns.',
  calendar:Object.keys(f.events).length+' of 5 celebrations kept.',
  creed:'The faith of the whole Church.',
  story:Object.keys(f.story).length+' of '+STORY_SCENES.length+' scenes seen.',
  fruit:fruitSummary(s),
  grownups:'Progress, print pack and 12-week plan.'
 }
 const compact=phone||ch>186
 CARDS.forEach((d,i)=>{
  const x=vp.x+(i%cols)*(cw+gap),y=top+Math.floor(i/cols)*(ch+gap)
  const over=hit(x,y,cw,ch,()=>go(ctx,d.id))
  surface(c,x,y,cw,ch,22,over?'#e3f4e9':'#fffdf7',over?2:1,'#efe5d1')
  rect(c,x+16,y+16,46,46,over?pine:mint,14)
  text(c,String(i+1),x+39,y+40,22,38,over?white:pine,'center')
  text(c,d.title,x+72,y+38,phone?24:23,cw-86,ink)
  surface(c,x+14,y+76,cw-28,1,0,'#eee4cf',0)
  if(compact&&ch<178){
   text(c,d.note,x+16,y+96,phone?18:17,cw-30,stone,'left','Body')
   copy(c,notes[d.id],x+16,y+114,cw-32,ch-124,phone?18:17,over?pine:ink)
  }else{
   text(c,d.note,x+16,y+99,phone?18:18,cw-30,stone,'left','Body')
   copy(c,notes[d.id],x+16,y+120,cw-32,ch-134,phone?19:19,over?pine:ink)
  }
  if(d.id==='worship'&&attended){oval(c,x+cw-25,y+26,13,13,pine);icon(c,'tick',x+cw-25,y+26,.8,white)}
 })
 const by=top+avail+bannerGap
 const hot=hit(vp.x,by,vp.w,bannerH,()=>ctx.open('familynight'))
 surface(c,vp.x,by,vp.w,bannerH,phone?22:24,hot?gradient(c,vp.x,by,0,bannerH,'#2c8f77',pine):gradient(c,vp.x,by,0,bannerH,'#167763',pine),1,'#0e6757')
 text(c,'Family night',vp.x+22,by+bannerH/2+1,phone?23:24,phone?180:210,white,'left')
 text(c,'A story, a verse and a prayer in 10 minutes',vp.x+vp.w-40,by+bannerH/2+1,phone?17:19,phone?390:640,'#fff1ad','right','Body')
 arrow(c,vp.x+vp.w-22,by+bannerH/2,1,'#fff1ad',1.05)
}

// Fruit of the Spirit: nine traits that grow through kind acts in the valley.
function drawFruit(ctx,c,W,H,hit,phone){
 const s=ctx.state,vp=viewport(ctx,phone),list=fruitState(s)
 const bearing=list.filter(f=>f.stage>=4).length
 text(c,bearing+' of '+list.length+' bearing fruit. The Spirit grows kind hearts as we follow Jesus.',vp.x,vp.y+4,phone?20:21,vp.w,stone,'left','Body')
 const top=vp.y+(phone?24:28)
 if(phone){
  const gap=8,rh=(vp.h-(top-vp.y)-gap*8)/9
  list.forEach((f,i)=>{
   const y=top+i*(rh+gap),on=f.stage>=4
   surface(c,vp.x,y,vp.w,rh,18,on?'#edf7ef':'#fffdf6',0,'#efe4cc')
   oval(c,vp.x+20,y+rh*.28,8,8,f.color)
   text(c,f.name,vp.x+36,y+rh*.28,22,vp.w-180,ink)
   text(c,f.ref,vp.x+vp.w-14,y+rh*.28,15,150,stone,'right','Body')
   for(let k=0;k<5;k++)oval(c,vp.x+18+k*18,y+rh*.56,6,6,k<=f.stage?f.color:'#ece3d0',0,k<=f.stage?'#ffffff66':'#d9cdb6',1.4)
   text(c,f.stageName+'  ·  step '+Math.min(5,f.stage+1)+' of 5',vp.x+118,y+rh*.56,16,190,f.stage>=4?pine:stone,'left','Body')
   text(c,on?'Keep growing in love and kindness.':'Next: '+f.next,vp.x+18,y+rh*.82,15,vp.w-34,pine,'left','Body')
  })
  return
 }
 const gap=12,cols=3,cw=(vp.w-gap*(cols-1))/cols,ch=(vp.h-32-gap*2)/3
 list.forEach((f,i)=>{
  const x=vp.x+(i%cols)*(cw+gap),y=top+Math.floor(i/cols)*(ch+gap),on=f.stage>=4
  surface(c,x,y,cw,ch,20,on?'#edf7ef':'#fffdf6',1,'#efe4cc')
  oval(c,x+22,y+27,10,10,f.color)
  text(c,f.name,x+40,y+27,24,cw-150,ink)
  text(c,f.ref,x+cw-16,y+28,16,124,stone,'right','Body')
  for(let k=0;k<5;k++)oval(c,x+21+k*19,y+58,6.5,6.5,k<=f.stage?f.color:'#ece3d0',0,k<=f.stage?'#ffffff66':'#d9cdb6',1.5)
  text(c,f.stageName,x+124,y+58,17,120,on?pine:stone,'left','Body')
  copy(c,f.short,x+16,y+71,cw-32,38,17,stone)
  text(c,on?'Keep growing in love and kindness.':'Next: '+f.next,x+16,y+ch-27,14,cw-26,pine,'left','Body')
 })
}

// Grown-ups: progress for parents and teachers, plus the printable lesson pack.
function drawGrownups(ctx,c,W,H,hit,phone){
 const s=ctx.state,u=ctx.modal,vp=viewport(ctx,phone)
 const rows=grownupRows(s,ctx.storyCards?.()?.length||30)
 u.week=Math.max(0,Math.min(WEEKS.length-1,Number.isInteger(u.week)?u.week:0))
 const w=weekStory(ctx,u.week)
 text(c,'A simple look at growth for parents and teachers. No scores. Progress stays on this device.',vp.x,vp.y+4,phone?18:20,vp.w,stone,'left','Body')
 const top=vp.y+(phone?26:30)
 const leftW=phone?vp.w:Math.floor(vp.w*.55)
 const rowsH=phone?Math.max(430,Math.floor((vp.h-40)*.52)):vp.h-(top-vp.y)-6
 surface(c,vp.x,top,leftW,rowsH,22,'#fffdf6',1,'#efe4cc')
 const step=Math.min(31,(rowsH-18)/rows.length)
 rows.forEach(([label,value],i)=>{
  const y=top+12+i*step+step*.5
  if(i)line(c,[vp.x+18,top+12+i*step,vp.x+leftW-18,top+12+i*step],'#efe6d6',1)
  text(c,label,vp.x+20,y,phone?19:18,leftW-150,ink,'left','Body')
  text(c,value,vp.x+leftW-20,y,phone?19:18,170,i===rows.length-1?pine:ink,'right',i===rows.length-1?'Fat':'Body')
 })
 const rx=phone?vp.x:vp.x+leftW+16,ry=phone?top+rowsH+12:top,rw=phone?vp.w:vp.w-leftW-16,rh=phone?vp.y+vp.h-ry-2:rowsH
 surface(c,rx,ry,rw,rh,22,'#fffdf6',1,'#efe4cc')
 text(c,'Family and teacher pack',rx+20,ry+30,phone?24:24,rw-40,ink)
 const wy=ry+50
 btn(ctx,c,hit,rx+20,wy,56,40,'‹',()=>{u.week=(u.week+WEEKS.length-1)%WEEKS.length;ctx.tone?.(430,.06,'sine',.03)},'secondary',26)
 text(c,'Week '+(u.week+1)+' of '+WEEKS.length,rx+rw/2,wy+22,phone?21:21,200,pine)
 btn(ctx,c,hit,rx+rw-76,wy,56,40,'›',()=>{u.week=(u.week+1)%WEEKS.length;ctx.tone?.(520,.06,'sine',.03)},'secondary',26)
 const ty=wy+56
 if(u.guide){
  const guide=['1. Read the week’s story in the Story Hall or print this week’s page.',
   '2. Look at the verse together in the current Bible version.',
   '3. Ask the three talk-together questions. Give everyone a turn.',
   '4. Pray the short prayer, then sing the week’s hymn.',
   '5. Play the suggested valley activity and make the keepsake.',
   'Use 12 weeks as written, or pair two stories a week for 6 weeks.',
   'The full guide is in CURRICULUM.md beside the game files.']
  const gh=Math.min(40,Math.max(16,(ry+rh-ty-190)/guide.length))
  guide.forEach((ln,i)=>copy(c,ln,rx+20,ty+i*gh,rw-40,gh-4,phone?18:17,ink))
 }else{
  text(c,w.title,rx+20,ty+4,phone?23:26,rw-40,ink)
  text(c,w.ref+'   ·   '+w.passage,rx+20,ty+34,phone?17:18,rw-40,pine,'left','Body')
  copy(c,'Hymn: '+w.hymn+'. '+w.home,rx+20,ty+50,rw-40,Math.max(40,(ry+rh-ty)-206),phone?18:18,stone)
 }
 const by=ry+rh-146
 btn(ctx,c,hit,rx+20,by,rw-40,40,'Print progress',()=>printGrownupProgress(ctx,rows),'primary',phone?20:20)
 const half=(rw-52)/2
 btn(ctx,c,hit,rx+20,by+46,half,40,'Print week '+String(u.week+1),()=>printCurriculumLesson(ctx,u.week),'secondary',phone?18:18)
 btn(ctx,c,hit,rx+32+half,by+46,half,40,u.guide?'Show week':'How to use this',()=>{u.guide=!u.guide;ctx.tone?.(520,.06,'sine',.03)},'secondary',phone?18:18)
 btn(ctx,c,hit,rx+20,by+92,half,40,'Family recap',()=>printFamilyRecap(ctx),'secondary',phone?18:18)
 btn(ctx,c,hit,rx+32+half,by+92,half,40,'Certificate',()=>printCertificate(ctx),'secondary',phone?18:18)
}

function drawWorship(ctx,c,W,H,hit,phone){
 const s=ctx.state,u=ctx.modal,vp=viewport(ctx,phone)
 if(u.wlesson==null)u.wlesson=lessonNumber(s)
 const l=LESSONS[u.wlesson%LESSONS.length],step=u.wstep||0
 const steps=['Welcome','Hymn','Lesson','Prayer','Go in peace']
 const total=5,barW=phone?vp.w-40:vp.w-40
 const finished=step===total-1&&!!u.wdone
 // step dots
 const dotY=vp.y+6
 text(c,'The Lord’s Day'+(isLordDay(s.day)?'':' service'),vp.x,dotY+2,24,400,isLordDay(s.day)?pine:stone,'left','Body')
 const top=vp.y+34
 // progress bar
 rect(c,vp.x,top,vp.w,8,'#e9e0cc',4)
 rect(c,vp.x,top,barW*((step+1)/total),8,pine,4)
 steps.forEach((name,i)=>{
  const x=vp.x+(vp.w/(total))*i+(phone?0:20)
  const over=hit(x,top+14,phone?vp.w/total:vp.w/total-20,36,()=>{u.wstep=i})
  text(c,name,x+(phone?vp.w/total*.5-10:0),top+32,phone?17:17,phone?vp.w/total-12:130,i===step||finished?pine:over?ink:stone,phone?'center':'left',i===step||finished?'Fat':'Body')
 })
 const by=top+52,bh=vp.h-(by-vp.y)-78
 surface(c,vp.x+2,by,vp.w-4,bh,26,'#fffdf6',1,'#efe4cc')
 const px=vp.x+30,py=by+26,pw=vp.w-60,ph=bh-52
 const small=phone&&bh<420
 if(step===0){
  const l2=isLordDay(s.day)?'This is the Lord’s Day. Rest from your work. Come and worship God.':'A quiet service of worship on Day '+s.day+'. The bell rings each Lord’s Day.'
  text(c,'Come and worship',px,py+10,phone?30:32,300,ink)
  copy(c,l2,px,py+26,pw,72,phone?22:21,stone)
  const v='“'+verseFor('Psalm 100:4')+'”'
  copy(c,v,px,py+ph*.46,pw,ph*.34,phone?23:24,pine)
  text(c,'Psalm 100:4',px+pw,py+ph*.8,19,200,stone,'right','Body')
 }else if(step===1){
  const idx=Number(l.hymn.slice(4))
  text(c,'Hymn · '+HYMN_TITLES[idx],px,py+10,phone?28:30,360,ink)
  text(c,'Tune: '+HYMN_COPY[l.hymn].tune+'   ·   '+HYMN_REFS[l.hymn],px,py+40,phone?19:19,420,stone,'left','Body')
  const lines=HYMN_COPY[l.hymn].lyrics[0].slice(0,phone?4:6)
  lines.forEach((ln,i)=>text(c,ln,px,py+82+i*(phone?31:31),phone?23:24,pw,ink,'left','Body'))
  const singX=px,singY=by+bh-120
  btn(ctx,c,hit,singX,singY,phone?200:200,54,hymnNow===l.hymn?'Stop singing':'Sing a verse',()=>singHymn(ctx,l.hymn,idx),'primary',phone?21:20)
  text(c,'Sung melody from the valley record.',singX+(phone?216:216),singY+34,18,pw-220,stone,'left','Body')
 }else if(step===2){
  text(c,l.title,px,py+8,phone?29:31,420,ink)
  text(c,l.ref,px+pw,py+10,phone?20:20,180,pine,'right','Body')
  const availH=ph-60
  const paras=l.body
  paras.forEach((p,i)=>{
   const y=py+38+i*((availH)/3)
   copy(c,p,px,y,pw,availH/3-8,phone?21:21,ink)
  })
  text(c,'Practice: '+l.practice,px,py+ph-6,phone?19:19,pw,stone,'left','Body')
 }else if(step===3){
  text(c,'Prayer',px,py+8,phone?29:31,200,ink)
  copy(c,l.prayer,px,py+44,pw,ph*.44,phone?25:26,ink)
  copy(c,'“'+verseFor('Matthew 11:28–30')+'”',px,py+ph*.58,pw,ph*.28,phone?20:21,stone)
  text(c,'Matthew 11:28–30',px+pw,py+ph*.9,18,200,stone,'right','Body')
 }else{
  const done=!!u.wdone
  text(c,done?'Go in peace.':'Ready to finish',px,py+10,phone?30:32,360,ink)
  copy(c,'Serve the Lord with gladness. You are sent out in His love and grace.',px,py+46,pw,62,phone?23:23,stone)
  copy(c,'“'+verseFor('Colossians 3:16')+'”',px,py+ph*.30,pw,ph*.26,phone?21:22,pine)
  text(c,'Colossians 3:16',px+pw,py+ph*.57,18,200,stone,'right','Body')
  copy(c,'Talk together: '+l.talk,px,py+ph*.64,pw,ph*.16,phone?20:19,pine)
  const f=s.faith
  text(c,done?'You worshiped today. Come back tomorrow.':'Worship today',px,py+ph*.86,phone?22:22,pw,done?pine:stone,'left','Body')
 }
 const fy=vp.y+vp.h-58
 const next=()=>{ if(step<4){u.wstep=step+1;ctx.tone?.(520,.06,'sine',.03)} else { if(!u.wdone){const first=finishService(s);u.wdone=true;ctx.save?.();ctx.jingle?.();ctx.toast?.(first?'Worshiped on Day '+s.day+'.':'You already worshiped today.')} } }
 if(step<4)btn(ctx,c,hit,vp.x+vp.w-(phone?230:230),fy,210,52,'Next',next,'primary',21)
 else if(!u.wdone)btn(ctx,c,hit,vp.x+vp.w-250,fy,230,52,'Finish worship',next,'primary',21)
 else btn(ctx,c,hit,vp.x+vp.w-250,fy,230,52,'Back to Meeting House',()=>go(ctx,'hub'),'secondary',20)
 if(step>0)btn(ctx,c,hit,vp.x, fy, 140, 52,'Back',()=>{u.wstep=step-1},'quiet',20)
}

function drawPrayer(ctx,c,W,H,hit,phone){
 const s=ctx.state,f=s.faith,u=ctx.modal,vp=viewport(ctx,phone)
 const kind=u.kind||'thanks',p=prayerPrompt(kind)
 const tabW=vp.w/4,tY=vp.y+2
 PRAYER_PROMPTS.forEach((q,i)=>{
  const x=vp.x+i*tabW,on=q.id===kind
  const over=hit(x,tY,tabW-6,46,()=>{u.kind=q.id;ctx.tone?.(500,.06,'sine',.03)})
  surface(c,x,tY,tabW-6,46,23,on?pine:over?'#e7f2ea':mint,0)
  text(c,q.label,x+(tabW-6)/2,tY+24,phone?21:21,tabW-20,on?white:pine,'center')
 })
 const top=tY+62
 const leftW=phone?vp.w:Math.floor(vp.w*.56)
 surface(c,vp.x,top,leftW,vp.h-(top-vp.y)-4,24,'#fffdf6',1,'#efe4cc')
 text(c,p.title,vp.x+22,top+34,phone?27:28,leftW-44,ink)
 copy(c,p.help,vp.x+22,top+48,leftW-44,48,phone?20:20,stone)
 copy(c,'“'+p.verse+'”',vp.x+22,top+100,leftW-44,74,phone?21:21,pine)
 text(c,p.ref,vp.x+leftW-22,top+184,18,160,stone,'right','Body')
 text(c,'Start with: '+p.starters[0],vp.x+22,top+210,phone?18:18,leftW-44,stone,'left','Body')
 const by=top+(phone?vp.h-(top-vp.y)-190:vp.h-(top-vp.y)-150)
 btn(ctx,c,hit,vp.x+22,by,phone?leftW-44:210,54,'Write a prayer',()=>openEditor(ctx,kind),'primary',21)
 if(!phone){
  const rightX=vp.x+leftW+22,rightW=vp.w-leftW-24
  surface(c,rightX,top,rightW,vp.h-(top-vp.y)-4,24,'#fffdf6',1,'#efe4cc')
  text(c,'Saved prayers',rightX+20,top+34,phone?24:24,rightW-40,ink)
  const list=f.prayers.slice(-3).reverse()
  if(!list.length)copy(c,'No prayers yet. Write one and it will wait here for you.',rightX+20,top+50,rightW-40,100,20,stone)
  list.forEach((pr,i)=>{
   const y=top+66+i*Math.min(126,(vp.h-(top-vp.y)-100)/3)
   const y2=y,hh=Math.min(112,(vp.h-(top-vp.y)-110)/3)
   surface(c,rightX+14,y2,rightW-28,hh,18,pr.answered?'#e9f4e4':'#f7f1e2',0,'#eee3cb')
   text(c,prayerPrompt(pr.kind).label+'   ·   Day '+pr.day,rightX+28,y2+24,18,rightW-110,pine)
   copy(c,pr.text,rightX+28,y2+34,rightW-56,hh-52,19,ink)
   const ax=rightX+rightW-22,ay=y2+hh-30
   const hot=hit(ax-98,ay-14,98,28,()=>{if(keepPrayerAnswered(s,pr)){ctx.save?.();ctx.tone?.(620,.08,'sine',.04,780);ctx.toast?.(pr.answered?'Marked as answered.':'Answered mark removed.')}})
   surface(c,ax-98,ay-14,98,28,14,pr.answered?'#dff0e2':hot?'#e7f3ea':'#f0eee6',0)
   text(c,pr.answered?'Answered ✓':'Answered?',ax-49,ay,15,86,pr.answered?pine:stone,'center')
  })
 }else{
  const list=f.prayers.slice(-1)
  const sy=by-104,pr=list[0]
  text(c,list.length?'Last prayer · Day '+pr.day:'Saved prayers',vp.x+22,sy,21,330,ink)
  if(pr){
   copy(c,pr.text,vp.x+22,sy+14,vp.w-44,Math.max(30,by-sy-28),20,stone)
   const ax=vp.x+vp.w-170,ay=sy-19
   const hot=hit(ax,ay,146,38,()=>{if(keepPrayerAnswered(s,pr)){ctx.save?.();ctx.tone?.(620,.08,'sine',.04,780);ctx.toast?.(pr.answered?'Marked as answered.':'Answered mark removed.')}})
   surface(c,ax,ay,146,38,19,pr.answered?'#dff0e2':hot?'#e7f3ea':'#f0eee6',0)
   text(c,pr.answered?'Answered ✓':'Mark answered',ax+73,ay+20,16,130,pr.answered?pine:stone,'center')
  }else copy(c,'No prayers yet. Write one and it will wait here for you.',vp.x+22,sy+14,vp.w-44,60,20,stone)
 }
}

function drawNeeds(ctx,c,W,H,hit,phone){
 const s=ctx.state,f=s.faith,vp=viewport(ctx,phone)
 text(c,'Given so far: '+f.giving+' talents. Gifts are never paid back.',vp.x,vp.y+4,phone?21:21,vp.w,stone,'left','Body')
 const top=vp.y+24,avail=vp.h-(top-vp.y)
 const pos=Math.max(0,Math.min(NEEDS.length-1,uPos(ctx)))
 if(phone){
  const u=ctx.modal,n=NEEDS[pos],done=!!f.needs[n.id]
  u.pos=pos
  surface(c,vp.x,top,vp.w,avail-198,24,'#fffdf6',1,'#efe4cc')
  text(c,String(pos+1)+' of '+NEEDS.length+'  ·  '+n.helper,vp.x+22,top+34,21,300,pine)
  text(c,n.title,vp.x+22,top+70,27,vp.w-44,ink)
  copy(c,n.desc,vp.x+22,top+88,vp.w-44,70,22,stone)
  copy(c,'“'+verseFor('Luke 10:37')+'”',vp.x+22,top+166,vp.w-44,66,20,pine)
  text(c,'Luke 10:37',vp.x+vp.w-22,top+232,17,160,stone,'right','Body')
  const msg=done?n.done:(s.money>=n.cost?'Cost: '+n.cost+' talents.':'Cost: '+n.cost+' talents. You have '+s.money+'.')
  text(c,msg,vp.x+22,top+252,20,vp.w-44,done?pine:stone,'left','Body')
  const listY=top+avail-190
  const cw=(vp.w-12)/5
  NEEDS.forEach((q,i)=>{
   const x=vp.x+i*(cw+3),d=!!f.needs[q.id],on=i===pos
   const over=hit(x,listY,cw,64,()=>{u.pos=i;ctx.tone?.(500,.06,'sine',.03)})
   surface(c,x,listY,cw,64,18,on?pine:d?'#dff0e2':over?'#e7f2ea':mint,0)
   text(c,String(i+1),x+cw/2,listY+26,20,cw-8,on?white:pine,'center')
   text(c,d?'Done':q.cost+'',x+cw/2,listY+49,16,cw-8,on?white:stone,'center','Body')
  })
  const again=done&&canGiveAgain(s,n.id)
  if(done&&!again)btn(ctx,c,hit,vp.x,top+avail-64,vp.w,50,'Need met',()=>{},'quiet',21)
  else if(again){
   const ok=s.money>=n.cost
   btn(ctx,c,hit,vp.x,top+avail-64,vp.w,50,ok?'Give again: '+n.cost+' talents':'Need '+(n.cost-s.money)+' more talents',()=>againGift(ctx,s,n),ok?'primary':'secondary',21)
  }else{
   const served=f.serve?.[n.id]===s.day
   btn(ctx,c,hit,vp.x,top+avail-120,vp.w,48,served?'Served today':'Serve: '+n.act,()=>{
    if(serveNeed(s,n.id)){ctx.save?.();ctx.jingle?.();ctx.toast?.(n.serve)}
    else ctx.toast?.('You already helped here today.')
   },served?'quiet':'secondary',20)
   btn(ctx,c,hit,vp.x,top+avail-64,vp.w,50,s.money>=n.cost?'Give '+n.cost+' talents':'Need '+(n.cost-s.money)+' more talents',()=>{
    const r=giveNeed(s,n.id)
    if(r.ok){ctx.save?.();ctx.jingle?.();ctx.toast?.(n.done)}
    else if(r.reason==='funds')ctx.toast?.('You need '+r.short+' more talents.')
   },s.money>=n.cost?'primary':'secondary',21)
  }
  return
 }
 // desktop: five rows
 surface(c,vp.x,vp.y+24,vp.w,vp.h-24-62,24,'#fffdf6',1,'#efe4cc')
 const rowH=(vp.h-24-70)/5
 NEEDS.forEach((n,i)=>{
  const y=vp.y+30+i*rowH,cy=y+rowH/2,done=!!f.needs[n.id],over=hit(vp.x+8,y,300,rowH-4,()=>{ctx.modal.pos=i})
  const again=done&&canGiveAgain(s,n.id)
  if(i===pos)rect(c,vp.x+8,y+2,vp.w-16,rowH-6,'#f4f8ef',18)
  surface(c,vp.x+20,cy-24,48,48,16,done?'#dff0e2':mint,0)
  emblem(c,n.kind,vp.x+44,cy,.66)
  text(c,n.title,vp.x+82,cy-12,26,430,ink)
  text(c,n.helper+'   ·   '+n.cost+' talents'+(done?'   ·   Given Day '+f.needs[n.id]:''),vp.x+82,cy+18,19,466,stone,'left','Body')
  if(done)copy(c,n.done,vp.x+520,cy-28,again?340:470,58,18,pine)
  else copy(c,n.desc,vp.x+520,cy-28,340,56,18,stone)
  if(!done){
   const ok=s.money>=n.cost,served=f.serve?.[n.id]===s.day
   btn(ctx,c,hit,vp.x+890,cy-39,190,36,ok?'Give '+n.cost+' talents':'Need '+(n.cost-s.money)+' more',()=>{
    const r=giveNeed(s,n.id)
    if(r.ok){ctx.save?.();ctx.jingle?.();ctx.toast?.(n.done)}
    else if(r.reason==='funds')ctx.toast?.('You need '+r.short+' more talents.')
   },ok?'primary':'quiet',17)
   btn(ctx,c,hit,vp.x+890,cy+1,190,36,served?'Served today':'Serve: '+n.act,()=>{
    if(serveNeed(s,n.id)){ctx.save?.();ctx.jingle?.();ctx.toast?.(n.serve)}
    else ctx.toast?.('You already helped here today.')
   },served?'quiet':'secondary',17)
  }else if(again){
   const ok=s.money>=n.cost
   btn(ctx,c,hit,vp.x+874,cy-18,196,36,ok?'Give again: '+n.cost+' talents':'Need '+(n.cost-s.money)+' more',()=>againGift(ctx,s,n),ok?'secondary':'quiet',17)
  }
 })
}
// A need that was met once may be met again after a few days. It never pays
// cash; it gives thanks and lights the day's lamp.
function againGift(ctx,s,n){
 const r=giveNeedAgain(s,n.id)
 if(r.ok){ctx.save?.();ctx.jingle?.();ctx.toast?.(r.light?'Another gift shared! A lamp is lit for today.':n.done)}
 else if(r.reason==='funds')ctx.toast?.('You need '+r.short+' more talents.')
 else ctx.toast?.('This need can be met again in a few days.')
}
function uPos(ctx){return ctx.modal.pos||0}

function drawVerses(ctx,c,W,H,hit,phone){
 const s=ctx.state,f=s.faith,u=ctx.modal,vp=viewport(ctx,phone)
 if(u.vsel!=null&&MEMORY_VERSES[u.vsel]){drawVerseDetail(ctx,c,W,H,hit,phone,vp,u.vsel);return}
 const per=phone?6:9,total=MEMORY_VERSES.length,pages=Math.ceil(total/per)
 const page=Math.max(0,Math.min(pages-1,u.vpage||0));u.vpage=page
 text(c,'Verses learned: '+Object.keys(f.verses).length+' of '+total+'.',vp.x,vp.y+4,phone?20:21,vp.w,stone,'left','Body')
 const cols=phone?1:3,rows=phone?6:3,gap=10
 const top=vp.y+20,cw=phone?vp.w:(vp.w-gap*(cols-1))/cols,ch=(vp.h-96-gap*(rows-1))/rows
 const slice=MEMORY_VERSES.slice(page*per,page*per+per)
 slice.forEach((v,i)=>{
  const x=vp.x+(phone?0:i%cols*(cw+gap)),y=top+Math.floor(i/cols)*(ch+gap),learned=!!f.verses[v.key]
  const over=hit(x,y,cw,ch,()=>{u.vsel=page*per+i;u.vmode='read';u.vreveal=false;ctx.tone?.(520,.06,'sine',.03)})
  surface(c,x,y,cw,ch,18,learned?'#e3f4e9':over?'#f1f8ee':'#fffdf6',0,'#efe4cc')
  const big=textScale()>1,refY=y+ch*(big?.25:.28),srcY=y+ch-(big?11:16),prevLen=big?66:84
  text(c,v.ref,x+16,refY,phone?23:21,cw-84,ink)
  const preview=v.verse.length>prevLen?v.verse.slice(0,prevLen).trim()+'…':v.verse
  copy(c,'“'+preview+'”',x+16,refY+15,cw-32,srcY-refY-15-(big?20:6),phone?19:15,stone)
  text(c,v.source+' · '+v.n,x+16,srcY,phone?17:15,cw-80,stone,'left','Body')
  if(learned){oval(c,x+cw-24,refY,13,13,pine);icon(c,'tick',x+cw-24,refY,.8,white)}
 })
 const navY=vp.y+vp.h-48
 btn(ctx,c,hit,vp.x,navY,140,44,'Previous',()=>{u.vpage=Math.max(0,page-1)},'quiet',19)
 btn(ctx,c,hit,vp.x+vp.w-140,navY,140,44,'Next',()=>{u.vpage=Math.min(pages-1,page+1)},'quiet',19)
 text(c,'Page '+(page+1)+' of '+pages,vp.x+vp.w/2,navY+26,19,200,stone,'center','Body')
}
function drawVerseDetail(ctx,c,W,H,hit,phone,vp,i){
 const s=ctx.state,f=s.faith,u=ctx.modal,v=MEMORY_VERSES[i],learned=!!f.verses[v.key]
 const top=vp.y+4
 const backW=120
 btn(ctx,c,hit,vp.x,top,backW,44,'All verses',()=>{u.vsel=null},'quiet',19)
 text(c,v.ref,vp.x+backW+16,top+26,phone?27:29,phone?330:420,ink)
 text(c,v.source,vp.x+vp.w,top+26,19,160,stone,'right','Body')
 surface(c,vp.x,top+58,vp.w,vp.h-58-100,24,'#fffdf6',1,'#efe4cc')
 const ox=vp.x+28,oy=top+92,ow=vp.w-56,oh=vp.h-58-100-84
 let shown=v.verse,label='Bible text'
 if(u.vmode==='first'){
  shown=v.verse.replace(/[A-Za-z’']+/g,w=>w[0]+'·'.repeat(Math.max(1,Math.min(4,w.length-1))))
  label='First letters'
 }else if(u.vmode==='hide'&&!u.vreveal){shown='Try to say the verse from memory. Then tap Show.';label='Hidden'}
 copy(c,shown,ox,oy,ow,oh,phone?24:27,pine)
 text(c,label+'   ·   '+bibleName(),ox,top+58+ (vp.h-58-100) - 18,18,ow,stone,'left','Body')
 const fy=vp.y+vp.h-50
 const modes=[['read','Read'],['first','First letters'],['hide','Hide']]
 modes.forEach(([id,lab],k)=>{
  const w=phone?128:150,x=vp.x+k*(w+8)
  btn(ctx,c,hit,x,fy,w,46,lab,()=>{u.vmode=id;u.vreveal=false},u.vmode===id?'primary':'secondary',19)
 })
 if(u.vmode==='hide')btn(ctx,c,hit,vp.x+vp.w-160,fy-56,160,44,u.vreveal?'Hide again':'Show verse',()=>{u.vreveal=!u.vreveal},'secondary',19)
 if(learned)text(c,'Learned on Day '+f.verses[v.key],vp.x+vp.w,fy+28,19,240,pine,'right','Body')
 else btn(ctx,c,hit,vp.x+vp.w-230,fy,230,46,'Mark as learned',()=>{
  if(markVerseLearned(s,v.key)){ctx.save?.();ctx.jingle?.();ctx.toast?.('Verse marked as learned.')}
 }, 'primary',20)
}

const HYMN_ORDER=[6,0,1,2,3,4,5,7]
function singNote(c,x,y,s,col){
 c.save();c.translate(x,y);c.scale(s,s)
 oval(c,0,4,7,5,col,0)
 line(c,[5,3,5,-16,15,-11],col,3.2)
 oval(c,13,-6,4,3,col,0)
 c.restore()
}
function singMarks(c,x,y,phone){
 if(!hymnNow||!hymnStart)return
 const t=(Date.now()-hymnStart)/1000
 for(let j=0;j<3;j++){
  const bx=x+j*30,by=y+Math.sin(t*5+j*1.7)*7
  singNote(c,bx,by,phone?.9:1.05,j===1?'#e0714b':pine)
 }
}
function drawHymns(ctx,c,W,H,hit,phone){
 const u=ctx.modal,vp=viewport(ctx,phone)
 if(u.hsel!=null){drawHymnDetail(ctx,c,W,H,hit,phone,vp,u.hsel);return}
 const intro='Eight old hymns of the Church. Start with “Jesus Loves Me”, then pick another to read, sing and hear its story.'
 if(phone)copy(c,intro,vp.x,vp.y-2,vp.w,40,16,stone)
 else text(c,intro,vp.x,vp.y+4,21,vp.w,stone,'left','Body')
 const lead=phone?42:20
 const top=vp.y+lead,cols=phone?1:2,rows=phone?8:4,gap=10
 const cw=phone?vp.w:(vp.w-gap)/cols,ch=(vp.h-lead-gap*(rows-1))/rows
 HYMN_ORDER.forEach((i,k)=>{
  const name=HYMN_TITLES[i]
  const x=vp.x+(phone?0:k%cols*(cw+gap)),y=top+Math.floor(k/cols)*(ch+gap)
  const over=hit(x,y,cw,ch,()=>{u.hsel=i;stopHymn(ctx);ctx.tone?.(520,.06,'sine',.03)})
  surface(c,x,y,cw,ch,18,over?'#e3f4e9':'#fffdf6',0,'#efe4cc')
  text(c,name,x+18,y+ch*.42,phone?22:23,cw-110,ink)
  text(c,HYMN_COPY['disc'+i].tune+'   ·   '+HYMN_REFS['disc'+i],x+18,y+ch*.72,phone?17:17,cw-110,stone,'left','Body')
  text(c,String(k+1),x+cw-40,y+ch*.52,24,44,pine,'right')
 })
}
function drawHymnDetail(ctx,c,W,H,hit,phone,vp,i){
 const s=ctx.state,u=ctx.modal,id='disc'+i,h=HYMN_COPY[id],name=HYMN_TITLES[i]
 const stanzas=h.lyrics.length,vi=Math.max(0,Math.min(stanzas-1,u.hverse||0))
 btn(ctx,c,hit,vp.x,vp.y+2,130,44,'All hymns',()=>{stopHymn(ctx);u.hsel=null},'quiet',19)
 text(c,name,vp.x+144,vp.y+30,phone?26:29,vp.w-144,ink)
 if(u.watch)text(c,'Hymn sing together',vp.x+vp.w,vp.y+32,phone?17:19,phone?220:250,pine,'right','Body')
 const top=vp.y+56,bh=vp.h-56-58
 const colW=phone?vp.w:Math.floor(vp.w*.56),rightX=vp.x+colW+16,rightW=vp.w-colW-16
 if(phone){
  const vb=Math.min(bh*.44,64+h.lyrics[vi].length*29+52)
  surface(c,vp.x,top,colW,vb,22,'#fffdf6',1,'#efe4cc')
  text(c,'Verse '+(vi+1)+' of '+stanzas+'   ·   Tune: '+h.tune+'   ·   '+HYMN_REFS[id],vp.x+20,top+28,17,colW-40,stone,'left','Body')
  const sing=hymnNow===id
  if(sing)singMarks(c,vp.x+colW-84,top+28,true)
  const activeLine=sing?Math.floor(((Date.now()-hymnStart)/1000)*1.4)%Math.max(1,Math.min(8,h.lyrics[vi].length)): -1
  h.lyrics[vi].slice(0,8).forEach((ln,k)=>{
   if(k===activeLine)oval(c,vp.x+9,top+56+k*27,4.5,4.5,'#d99a2b')
   text(c,ln,vp.x+20,top+60+k*27,21,colW-40,ink,'left','Body')
  })
  const sy=top+vb+10,sb=bh-vb-10,vh=88
  surface(c,vp.x,sy,colW,sb,22,'#fffdf6',1,'#efe4cc')
  text(c,'The story',vp.x+20,sy+30,23,colW-40,ink)
  copy(c,h.story,vp.x+20,sy+44,colW-40,sb-vh-50,19,stone)
  rect(c,vp.x+20,sy+sb-vh-12,colW-40,1,'#eee4cf')
  copy(c,'“'+verseFor(HYMN_REFS[id])+'”',vp.x+20,sy+sb-vh,colW-40,vh-30,18,pine)
  text(c,HYMN_REFS[id],vp.x+colW-20,sy+sb-14,16,colW-40,stone,'right','Body')
 }else{
  surface(c,vp.x,top,colW,bh,22,'#fffdf6',1,'#efe4cc')
  text(c,'Tune: '+h.tune+'   ·   '+HYMN_REFS[id]+'   ·   Verse '+(vi+1)+' of '+stanzas,vp.x+20,top+30,18,colW-40,stone,'left','Body')
  const sing=hymnNow===id
  if(sing)singMarks(c,vp.x+colW-96,top+34,false)
  const activeLine=sing?Math.floor(((Date.now()-hymnStart)/1000)*1.4)%Math.max(1,Math.min(8,h.lyrics[vi].length)): -1
  h.lyrics[vi].slice(0,8).forEach((ln,k)=>{
   if(k===activeLine){rect(c,vp.x+12,top+56+k*30,colW-24,36,'#fff3d0',12);oval(c,vp.x+18,top+74+k*30,4.5,4.5,'#d99a2b')}
   text(c,ln,vp.x+24,top+64+k*30,23,colW-52,ink,'left','Body')
  })
  surface(c,rightX,top,rightW,bh,22,'#fffdf6',1,'#efe4cc')
  text(c,'The story',rightX+20,top+32,24,rightW-40,ink)
  const noteH=176
  copy(c,h.story,rightX+20,top+46,rightW-40,bh-noteH-56,19,stone)
  rect(c,rightX+20,top+bh-noteH,rightW-40,1,'#eee4cf')
  copy(c,'“'+verseFor(HYMN_REFS[id])+'”',rightX+20,top+bh-noteH+12,rightW-40,noteH-52,18,pine)
  text(c,HYMN_REFS[id],rightX+rightW-20,top+bh-16,17,rightW-40,stone,'right','Body')
 }
 const fy=vp.y+vp.h-46
 btn(ctx,c,hit,vp.x,fy,230,46,hymnNow===id?'Stop singing':'Sing along',()=>singHymn(ctx,id,i),'primary',21)
 if(stanzas>1)btn(ctx,c,hit,vp.x+242,fy,phone?210:200,46,vi+1<stanzas?'Next verse ›':'Verse 1',()=>{u.hverse=(vi+1)%stanzas;ctx.tone?.(520,.06,'sine',.03)},'secondary',20)
}
function drawCalendar(ctx,c,W,H,hit,phone){
 const s=ctx.state,f=s.faith,vp=viewport(ctx,phone)
 text(c,'Walk through the church year. Each feast is short and may be kept on any day.',vp.x,vp.y+4,phone?20:21,vp.w,stone,'left','Body')
 const top=vp.y+20
 if(phone){
  const gap=8,ch=(vp.h-20-gap*4)/5
  FESTIVALS.forEach((fv,i)=>{
   const y=top+i*(ch+gap),done=!!f.events[fv.id]
   const over=hit(vp.x,y,vp.w,ch,()=>go(ctx,'festival',{fsel:i,fstep:0,fdone:false}))
   surface(c,vp.x,y,vp.w,ch,20,over?'#e3f4e9':'#fffdf6',0,'#efe4cc')
   oval(c,vp.x+38,y+ch*.5,21,21,fv.color)
   festMark(c,vp.x+38,y+ch*.5,11,fv)
   text(c,fv.name,vp.x+68,y+ch*.36,24,vp.w-170,ink)
   text(c,fv.season+'  ·  '+fv.tag,vp.x+68,y+ch*.68,18,vp.w-170,stone,'left','Body')
   if(done){oval(c,vp.x+vp.w-28,y+ch*.5,13,13,pine);icon(c,'tick',vp.x+vp.w-28,y+ch*.5,.8,white)}
   else text(c,'Open',vp.x+vp.w-24,y+ch*.5+6,18,60,pine,'right')
  })
  return
 }
 const gap=12,cw=(vp.w-gap*4)/5,ch=vp.h-24
 FESTIVALS.forEach((fv,i)=>{
  const x=vp.x+i*(cw+gap),y=top,done=!!f.events[fv.id]
  const over=hit(x,y,cw,ch,()=>go(ctx,'festival',{fsel:i,fstep:0,fdone:false}))
  surface(c,x,y,cw,ch,22,over?'#e3f4e9':'#fffdf6',over?2:1,'#efe4cc')
  if(!drawCover(c,artFor('fest',fv.id),x+16,y+16,cw-32,86,.5,fv.id==='christmas'?.08:.5,18))festArt(c,x+16,y+16,cw-32,86,fv,5)
  text(c,fv.season,x+cw/2,y+132,20,cw-30,stone,'center','Body')
  text(c,fv.name,x+14,y+166,22,cw-28,ink)
  text(c,fv.tag,x+14,y+192,18,cw-28,pine,'left','Body')
  copy(c,fv.about,x+14,y+214,cw-28,ch-290,18,stone)
  if(done)text(c,'Kept on Day '+f.events[fv.id],x+14,y+ch-42,18,cw-28,pine,'left','Body')
  else text(c,'Open  ›',x+14,y+ch-42,20,cw-28,pine,'left')
 })
}
function festStep(ctx,u){
 const s=ctx.state,fv=FESTIVALS[u.fsel||0],n=FEST_STEPS[fv.id]||4
 if(u.fdone)return
 if((u.fstep||0)+1>=n){
  u.fstep=n;u.fdone=true
  const first=completeFestival(s,fv.id)
  ctx.save?.();ctx.jingle?.()
  if(fv.hymn)singHymn(ctx,fv.hymn,Number(fv.hymn.slice(4)))
  ctx.toast?.(fv.done+(first?'':'  Again, with joy.'))
 }else{u.fstep=(u.fstep||0)+1;ctx.tone?.(520+(u.fstep||0)*40,.07,'sine',.04)}
 ctx.coop?.feastStep?.(u.fsel||0,u.fstep||0,!!u.fdone)
}
function drawFestival(ctx,c,W,H,hit,phone){
 const s=ctx.state,f=s.faith,u=ctx.modal,vp=viewport(ctx,phone)
 const i=u.fsel||0,fv=FESTIVALS[i],n=FEST_STEPS[fv.id]||4,step=Math.min(n,u.fstep||0),done=!!u.fdone
 btn(ctx,c,hit,vp.x,vp.y+2,phone?170:190,44,'All feasts',()=>go(ctx,'calendar'),'quiet',19)
 text(c,fv.season,vp.x+(phone?186:206),vp.y+30,21,220,stone,'left','Body')
 const top=vp.y+56
 const artW=phone?vp.w:Math.floor(vp.w*.46),artH=phone?150:vp.h-56-94
 if(!drawCover(c,artFor('fest',fv.id),vp.x,top,artW,artH,.5,fv.id==='christmas'?.08:.5,18))festArt(c,vp.x,top,artW,artH,fv,Math.max(1,step))
 const tx=phone?vp.x:vp.x+artW+22,ty=phone?top+artH+16:top+6,tw=phone?vp.w:vp.w-artW-22
 if(phone){
  copy(c,fv.about,tx,ty+4,tw,56,21,stone)
  copy(c,'“'+fv.verse+'”',tx,ty+66,tw,66,20,pine)
  text(c,fv.ref,tx+tw,ty+140,18,200,stone,'right','Body')
  text(c,done?'Kept'+(f.events[fv.id]?' on Day '+f.events[fv.id]:'')+'   ·   Step '+step+' of '+n:'Step '+Math.min(n,(u.fstep||0)+1)+' of '+n,tx,ty+176,19,tw,done?pine:stone,'left','Body')
 }else{
  copy(c,fv.about,tx,ty+4,tw,84,22,stone)
  copy(c,'“'+fv.verse+'”',tx,ty+94,tw,112,22,pine)
  text(c,fv.ref,tx+tw,ty+216,19,200,stone,'right','Body')
  copy(c,done?(f.events[fv.id]?'Kept on Day '+f.events[fv.id]+'. You may keep it again.':'Done.'):'Step '+Math.min(n,(u.fstep||0)+1)+' of '+n+'. '+FEST_DO[fv.id]+'.',tx,ty+232,tw,64,20,done?pine:stone)
 }
 const py=vp.y+vp.h-72
 for(let k=0;k<n;k++){
  const on=k<step||(done&&k===step)
  oval(c,vp.x+20+k*25,py+24,on?9.5:7,on?9.5:7,on?pine:'#efe6d4',0,on?'#0b4d40':'#d6c9ad',on?2.2:1.5)
  if(on)icon(c,'tick',vp.x+20+k*25,py+24,.56,white)
 }
 if(done){
  btn(ctx,c,hit,vp.x+vp.w-300,py,280,48,'Back to the church year',()=>go(ctx,'calendar'),'secondary',19)
 }else{
  btn(ctx,c,hit,vp.x+vp.w-230,py,220,48,FEST_DO[fv.id],()=>festStep(ctx,u),'primary',20)
 }
}
function drawCreed(ctx,c,W,H,hit,phone){
 const u=ctx.modal,vp=viewport(ctx,phone),i=Math.max(0,Math.min(CREED.sections.length-1,u.cpage||0))
 u.cpage=i
 const sec=CREED.sections[i]
 text(c,CREED.title,vp.x,vp.y+4,phone?25:26,300,ink)
 text(c,String(i+1)+' of '+CREED.sections.length+'  ·  '+sec.name,vp.x+vp.w,vp.y+4,phone?21:21,300,pine,'right','Body')
 const top=vp.y+26,bh=vp.h-26-70
 if(phone){
  surface(c,vp.x,top,vp.w,bh,22,'#fffdf6',1,'#efe4cc')
  text(c,sec.name,vp.x+20,top+32,25,300,ink)
  copy(c,sec.creed,vp.x+20,top+50,vp.w-40,bh*.58,phone?21:22,ink)
  copy(c,'In plain words: '+sec.plain,vp.x+20,top+bh*.64,vp.w-40,bh*.24,20,pine)
  copy(c,CREED.note,vp.x+20,top+bh*.86,vp.w-40,bh*.12,16,stone)
 }else{
  const cw=Math.floor(vp.w*.58)
  surface(c,vp.x,top,cw,bh,22,'#fffdf6',1,'#efe4cc')
  text(c,sec.name,vp.x+24,top+36,27,400,ink)
  copy(c,sec.creed,vp.x+24,top+58,cw-48,bh-150,23,ink)
  copy(c,CREED.intro,vp.x+24,top+bh-78,cw-48,64,17,stone)
  const rx=vp.x+cw+16,rw=vp.w-cw-16
  surface(c,rx,top,rw,bh,22,'#fffdf6',1,'#efe4cc')
  text(c,'In plain words',rx+22,top+36,24,rw-44,ink)
  copy(c,sec.plain,rx+22,top+56,rw-44,bh*.34,22,pine)
  copy(c,'“'+verseFor(CREED.verseRef)+'”',rx+22,top+bh*.52,rw-44,bh*.18,19,stone)
  text(c,CREED.verseRef,rx+rw-22,top+bh*.72,17,rw-44,stone,'right','Body')
  copy(c,CREED.note,rx+22,top+bh*.77,rw-44,bh*.19,17,stone)
 }
 const fy=vp.y+vp.h-52,last=i>=CREED.sections.length-1
 btn(ctx,c,hit,vp.x,fy,160,46,'Previous',()=>{u.cpage=Math.max(0,i-1)},'quiet',20)
 if(last)btn(ctx,c,hit,vp.x+vp.w-250,fy,250,46,'Back to Meeting House',()=>go(ctx,'hub'),'primary',19)
 else btn(ctx,c,hit,vp.x+vp.w-160,fy,160,46,'Next',()=>{u.cpage=Math.min(CREED.sections.length-1,i+1)},'primary',20)
}

function drawStory(ctx,c,W,H,hit,phone){
 const s=ctx.state,f=s.faith,u=ctx.modal,vp=viewport(ctx,phone)
 if(u.scene){
  const sc=scene(u.scene)
  if(!sc||!sceneUnlocked(s,u.scene)){u.scene=null;return}
  const n=sc.pages.length,sp=Math.max(0,Math.min(n-1,u.sp||0));u.sp=sp
  btn(ctx,c,hit,vp.x,vp.y+2,phone?110:130,44,'All scenes',()=>{u.auto=false;u.scene=null;u.sp=0},'quiet',19)
  text(c,sc.sub,vp.x+vp.w-(u.auto?104:0),vp.y+30,19,u.auto?200:260,stone,'right','Body')
  const top=vp.y+54,bh=vp.h-54-72
  const artH=phone?Math.min(190,bh*.34):Math.floor(bh*.44)
  // The wide desktop banner trims a little of the picture top and bottom.
  // Paid in Full keeps its key and seal low, so look a little lower there.
  const focusY=sc.art==='paid'?.96:.5
  if(!drawCover(c,artFor('scene',sc.art),vp.x,top,vp.w,artH,.5,focusY,20))sceneArt(c,vp.x,top,vp.w,artH,sc.art)
  const ty=top+artH+14,th=bh-artH-20
  const talk=sp===n-1?sc.talk:''
  const ch=phone?Math.min(th,talk?560:240):th
  const cy=ty+Math.round((th-ch)/2)
  surface(c,vp.x,cy,vp.w,ch,22,'#fffdf6',1,'#efe4cc')
  if(talk){
   copy(c,sc.pages[sp],vp.x+26,cy+14,vp.w-52,ch*.48,phone?25:27,ink)
   const ty2=cy+ch*.54
   rect(c,vp.x+26,ty2,vp.w-52,2,'#e8ddc7')
   text(c,'Talk together',vp.x+26,ty2+28,phone?20:22,240,pine)
   copy(c,talk,vp.x+26,ty2+42,vp.w-52,ch*.34,phone?23:23,pine)
  }else copy(c,sc.pages[sp],vp.x+26,cy,vp.w-52,ch,phone?25:27,ink,'left',true)
  const fy=vp.y+vp.h-54
  btn(ctx,c,hit,vp.x,fy,150,48,'Back',()=>sceneNext(ctx,u,-1),'quiet',20)
  text(c,(sp+1)+' of '+n,vp.x+vp.w/2,fy+29,20,120,stone,'center','Body')
  let label='Next'
  if(sp===n-1)label=u.scene==='paid'?'Pray thanks':'Finish story'
  if(u.scene==='thanks'&&sp===n-1)label='Open prayer journal'
  if(u.auto)btn(ctx,c,hit,vp.x+vp.w-96,vp.y+2,96,44,'Skip',ctx.close,'quiet',18)
  btn(ctx,c,hit,vp.x+vp.w-220,fy,220,48,label,()=>{
   if(sp===n-1){
    if(u.scene==='paid')openScene(ctx,'thanks',0)
    else if(u.scene==='thanks'){go(ctx,'prayer',{kind:'thanks'})}
    else if(u.auto)ctx.close()
    else{u.scene=null;u.sp=0}
   }else sceneNext(ctx,u,1)
  },'primary',20)
  return
 }
 text(c,'The valley has a story. These short scenes open as you walk and serve.',vp.x,vp.y+4,phone?20:21,vp.w,stone,'left','Body')
 const top=vp.y+20,gap=10,cols=phone?1:2,rows=phone?STORY_SCENES.length:3
 const cw=phone?vp.w:(vp.w-gap)/cols,ch=Math.min(phone?112:160,(vp.h-20-gap*(rows-1))/rows)
 STORY_SCENES.forEach((sc,i)=>{
  const x=vp.x+(phone?0:i%cols*(cw+gap)),y=top+Math.floor(i/cols)*(ch+gap)
  const seen=!!f.story[sc.id],open=sceneUnlocked(s,sc.id)||seen
  const over=hit(x,y,cw,ch,()=>{
   if(open){openScene(ctx,sc.id,0);ctx.tone?.(520,.06,'sine',.03)}
   else{ctx.toast?.('Locked: '+(STORY_HINTS[sc.id]||'Keep walking and serving.'));ctx.tone?.(360,.07,'sine',.03)}
  })
  surface(c,x,y,cw,ch,18,seen?'#e3f4e9':open?over?'#f1f8ee':'#fffdf6':'#f0ece2',0,'#efe4cc')
  text(c,String(i+1).padStart(2,'0'),x+16,y+ch*.4,18,36,seen?pine:stone)
  text(c,open?sc.title:'A story yet to come',x+50,y+ch*.4,phone?22:23,cw-110,open?ink:stone)
  const hint=seen?'Seen on Day '+f.story[sc.id]:open?sc.sub:(STORY_HINTS[sc.id]||'Keep walking and serving.')
  text(c,hint,x+50,y+ch*.7,17,cw-80,open?stone:'#9a8b78','left','Body')
  if(!open)text(c,'Locked',x+cw-18,y+ch*.5,17,80,'#9a8b78','right','Body')
  else if(seen){oval(c,x+cw-28,y+ch*.5,13,13,pine);icon(c,'tick',x+cw-28,y+ch*.5,.8,white)}
  else if(over&&open){}
 })
}
function drawBody(ctx,c,W,H,hit,phone){
 const u=ctx.modal
 if(u.page==='hub')drawHub(ctx,c,W,H,hit,phone)
 else if(u.page==='worship')drawWorship(ctx,c,W,H,hit,phone)
 else if(u.page==='prayer')drawPrayer(ctx,c,W,H,hit,phone)
 else if(u.page==='needs')drawNeeds(ctx,c,W,H,hit,phone)
 else if(u.page==='verses')drawVerses(ctx,c,W,H,hit,phone)
 else if(u.page==='hymns')drawHymns(ctx,c,W,H,hit,phone)
 else if(u.page==='calendar')drawCalendar(ctx,c,W,H,hit,phone)
 else if(u.page==='festival')drawFestival(ctx,c,W,H,hit,phone)
 else if(u.page==='creed')drawCreed(ctx,c,W,H,hit,phone)
 else if(u.page==='story')drawStory(ctx,c,W,H,hit,phone)
 else if(u.page==='fruit')drawFruit(ctx,c,W,H,hit,phone)
 else if(u.page==='grownups')drawGrownups(ctx,c,W,H,hit,phone)
 else go(ctx,'hub')
}
function drawAll(ctx,c,W,H,phone,hit){
 const u=ctx.modal,s=ctx.state
 if(MAIN_PAGES.has(u.page))lastFaithPage=u.page
 if(!phone)rect(c,0,0,W,H,'#100d22a1')
 else rect(c,0,0,W,H,gradient(c,0,0,0,H,'#fffcf4','#f4ecdc'))
 const titles={hub:'Meeting House',worship:'Worship',prayer:'Prayer journal',needs:'Giving',verses:'Verse memory',hymns:u.watch&&u.hsel!=null?'Hymn sing together':'Hymns',calendar:'Church year',festival:FESTIVALS[u.fsel||0].name,creed:'Nicene Creed',story:u.scene?scene(u.scene).title:'Grace story',fruit:'Fruit of the Spirit',grownups:'For grown-ups'}
 header(ctx,c,W,H,hit,phone,titles[u.page]||'Meeting House',u.page!=='hub')
 drawBody(ctx,c,W,H,hit,phone)
 const key=pageKey(u),f=s.faith
 if(f.readAloud&&voiceMark!==key){
  voiceMark=key
  if(speechReady()){const t=pageSpeech(ctx);if(t)speak(t)}
 }
}
export function faithDraw(ctx,c){
 drawAll(ctx,c,1280,720,false,(x,y,w,h,fn)=>ctx.button(x,y,w,h,fn))
}
export function faithPhone(ctx,c,H,tap){
 drawAll(ctx,c,720,ctx.phoneH||H,true,(x,y,w,h,fn)=>{tap(x,y,w,h,fn);return false})
}
function sceneNext(ctx,u,dir){
 const sc=scene(u.scene);if(!sc)return
 const n=sc.pages.length,sp=u.sp||0
 if(dir<0){u.sp=Math.max(0,sp-1);return}
 if(sp<n-1){u.sp=sp+1;return}
 if(u.scene==='paid'){openScene(ctx,'thanks',0);return}
 if(u.scene==='thanks'){go(ctx,'prayer',{kind:'thanks'});return}
 if(u.auto)ctx.close()
 else{u.scene=null;u.sp=0}
}
export function faithKey(ctx){
 const u=ctx.modal
 if(!u||u.name!=='faith')return
 if(editor)return
 const h=ctx.hit
 if(h('KeyR')){toggleRead(ctx);return}
 if(h('Escape')){
  if(u.page!=='hub'){
   if(u.watch){ctx.close();return}
   if(u.scene){u.scene=null;u.sp=0}else go(ctx,'hub')
   try{ctx.tone(430,.06,'sine',.04,610)}catch{}
  }else ctx.close()
  return
 }
 if(u.page==='story'&&u.scene){
  if(h('Space'))sceneNext(ctx,u,1)
  if(h('KeyA'))sceneNext(ctx,u,-1)
  if(h('KeyD'))sceneNext(ctx,u,1)
 }
 if(u.page==='festival'&&h('Space'))festStep(ctx,u)
 if(u.page==='creed'){
  if(h('KeyA'))u.cpage=Math.max(0,(u.cpage||0)-1)
  if(h('KeyD'))u.cpage=Math.min(CREED.sections.length-1,(u.cpage||0)+1)
 }
 if(u.page==='grownups'){
  const week=Math.max(0,Math.min(WEEKS.length-1,Number.isInteger(u.week)?u.week:0))
  if(h('KeyA')){u.week=(week+WEEKS.length-1)%WEEKS.length;try{ctx.tone?.(430,.06,'sine',.03)}catch{}}
  if(h('KeyD')){u.week=(week+1)%WEEKS.length;try{ctx.tone?.(520,.06,'sine',.03)}catch{}}
  if(h('KeyP')){printGrownupProgress(ctx);return}
  if(h('KeyW')){printCurriculumLesson(ctx,week);return}
  if(h('KeyC')){printCertificate(ctx);return}
  if(h('KeyT')){printFamilyRecap(ctx);return}
  if(h('KeyH')||h('Space')){u.guide=!u.guide;try{ctx.tone?.(520,.06,'sine',.03)}catch{}}
 }
}
export function tickFaith(ctx){
 const s=ctx.state,f=s.faith
 if(!f)return
 if(isLordDay(s.day)&&f.bellDay!==s.day){
  f.bellDay=s.day
  try{ctx.jingle?.()}catch{}
  ctx.toast?.('The Meeting House bell rings across the valley. It is the Lord’s Day.',true)
  ctx.save?.()
 }
 // No grace scene opens on its own, including the first "letter". The HUD
 // shows a small hint card and the player opens it at the Meeting House.
}
