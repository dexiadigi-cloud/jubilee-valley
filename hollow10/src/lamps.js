// Today's call and the valley lamps: wide menus and phone screens.
import {rect,oval,line,icon} from './painter.js'
import {txt} from './ui.js'
import {textScale} from './access.js'
import {tr} from './i18n.js'
import {frame,surface,action,text,copy,emblem,footer,ink,pine,stone,mint,white,gold,rule} from './folio.js'
import {isLordDay,verseFor} from './faithData.mjs'
import {todayCall,offerCalls,LAMP_COST,LAMP_COAL,LAMP_MAX,LAMP_VERSE,nextLampTier,lampsUntilNext,lampCan} from './calls.mjs'

// A small clay lamp post: gold and glowing when lit, grey when dark.
function clayLamp(c,x,y,lit,k=1){
 c.save();c.translate(x,y);c.scale(k,k)
 if(lit){oval(c,0,-30,44,44,'#ffdf7a2e');oval(c,0,-30,28,28,'#ffd45c26')}
 line(c,[0,34,0,4],'#4b4656',5)
 rect(c,-12,-22,24,30,lit?'#ffd45c':'#7b7684',10)
 rect(c,-15,-29,30,8,lit?'#c98a2e':'#5b5663',4)
 if(lit)oval(c,0,-8,5.5,8.5,'#fff6c9')
 else line(c,[-6,8,6,8],'#4b4656',3)
 c.restore()
}

function tierLine(n){
 if(n>=LAMP_MAX)return 'The valley is lit. Every lamp is shining.'
 const left=lampsUntilNext(n)
 return left===1?'One more lamp opens a new kind of call.':left+' more lamps open a new kind of call.'
}

function lampLabel(r){
 if(r.ok)return 'Light today’s lamp · '+LAMP_COST+' talents + '+LAMP_COAL+' coal'
 return {full:'The valley is lit',today:'The lamp is lit for today',call:'Do today’s call first',talents:'Need '+r.short+' more talents',coal:'Need '+r.short+' more coal'}[r.reason]||'Not now'
}

/* ---------- wide: Today's call ---------- */
export function callsPanel(ctx,c){
 const s=ctx.state,u=ctx.modal||{}
 frame(ctx,c,'Today’s call')
 surface(c,75,122,1130,494,28)
 const act=todayCall(s),lord=isLordDay(s.day)
 if(act){
  emblem(c,act.where,140,192,1.2)
  text(c,act.name,196,176,30,700,ink)
  text(c,act.text,196,220,24,940,stone,'left','Body')
  act.legs.forEach((l,i)=>{
   const y=300+i*64,done=(act.made[i]||0)>=l.need
   oval(c,122,y-2,15,15,done?pine:'#f1ece2',0,done?pine:'#d6ccbb',2)
   if(done)icon(c,'tick',122,y-2,.62,white)
   text(c,l.label,152,y,23,760,done?pine:ink,'left','Body')
   text(c,(act.made[i]||0)+' of '+l.need,1150,y,23,110,pine,'right','Body')
  })
  text(c,act.payLine+(act.costLine?'   ·   '+act.costLine:''),122,516,22,780,pine,'left','Body')
  text(c,act.done?'This call is done. Another comes tomorrow.':'Finish it, then light today’s lamp.',122,552,21,780,stone,'left','Body')
  action(ctx,c,822,538,178,46,'Lamps',()=>ctx.open('lamps'),'secondary',20)
  action(ctx,c,1012,538,158,46,'Back',()=>ctx.close(),'secondary',20)
  footer(ctx,c,[['Esc','Close']],'Next call tomorrow. One call a day.')
  return
 }
 if(lord){
  text(c,'The Lord’s Day is a rest day.',122,206,30,900,ink)
  copy(c,'Rest at the cabin, worship at the Meeting House, and say a prayer. Calls come again tomorrow.',122,242,900,120,24,stone)
  action(ctx,c,938,540,240,46,'Back',()=>ctx.close(),'secondary',20)
  footer(ctx,c,[['Esc','Close']],'Next call tomorrow. One call a day.')
  return
 }
 if((s.day||1)<2&&!Object.keys(s.calls?.done||{}).length){
  text(c,'Your first day comes first.',122,206,30,900,ink)
  copy(c,'Follow the gold ring and the welcome steps. The first call comes tomorrow morning.',122,242,900,120,24,stone)
  action(ctx,c,938,540,240,46,'Back',()=>ctx.close(),'secondary',20)
  footer(ctx,c,[['Esc','Close']],'Next call tomorrow. One call a day.')
  return
 }
 const offers=offerCalls(s),focus=Math.max(0,Math.min(1,u.i??0))
 offers.forEach((o,i)=>{
  const x=105+i*540,y=150,w=515,h=390,on=i===focus
  ctx.button(x,y,w,h,()=>{u.i=i;ctx.tone(530,.07)})
  surface(c,x,y,w,h,24,on?'#e6f4ea':'#fffdf7',on?2:1,on?'#8fbfa5':'#efe5d1')
  oval(c,x+58,y+62,38,38,on?pine:mint)
  emblem(c,o.where,x+58,y+62,.9)
  text(c,o.name,x+112,y+54,28,w-144,ink)
  text(c,o.text,x+28,y+122,25,w-56,ink)
  text(c,o.payLine,x+28,y+252,22,w-56,pine,'left','Body')
  if(o.costLine)text(c,o.costLine+(o.cost?.gems&&(s.gems||0)<o.cost.gems?' · You have no gem yet.':''),x+28,y+286,20,w-56,stone,'left','Body')
  text(c,o.tier>=2?'Call '+o.tier:'First call',x+28,y+336,19,w-56,stone,'left','Body')
 })
 action(ctx,c,105,558,330,46,'Take this call',()=>ctx.choose(),'primary',22)
 action(ctx,c,455,558,200,46,'Back',()=>ctx.close(),'secondary',22)
 footer(ctx,c,[['W / S','Pick'],['Space','Take'],['Esc','Close']],'Pick one call for today.')
}

/* ---------- wide: Valley lamps ---------- */
export function lampsPanel(ctx,c){
 const s=ctx.state,n=s.lamps||0,r=lampCan(s),t=nextLampTier(n)
 frame(ctx,c,'Valley lamps')
 surface(c,75,122,1130,494,28)
 text(c,'The first lamplighter round in a hundred years. One lamp each day: '+LAMP_COST+' talents, '+LAMP_COAL+' coal, and today’s call done.',105,164,22,1060,stone,'left','Body')
 for(let i=0;i<LAMP_MAX;i++){
  const x=150+i*88,y=296,lit=i<n
  clayLamp(c,x,y,lit,1.05)
  text(c,String(i+1),x,y+66,18,40,lit?pine:stone,'center','Body')
  if(t===i)line(c,[x-28,272,x+28,272],gold,4)
 }
 const full=n>=LAMP_MAX
 text(c,'Lamps lit: '+n+' of '+LAMP_MAX,105,404,26,520,pine)
 text(c,tierLine(n),1175,404,22,440,full?pine:stone,'right','Body')
 const vs='“'+verseFor(LAMP_VERSE)+'”   '+LAMP_VERSE
 copy(c,vs,105,432,1060,54,20,pine)
 const label=lampLabel(r)
 action(ctx,c,105,556,440,48,label,()=>{ctx.modal.i=0;ctx.choose()},r.ok?'primary':'quiet',20)
 action(ctx,c,565,556,240,48,'Today’s call',()=>ctx.open('calls'),'secondary',20)
 action(ctx,c,825,556,180,48,'Back',()=>ctx.close(),'secondary',20)
 footer(ctx,c,[['Esc','Close']],'Gifts and calls light the lamps of the valley.')
}

/* ---------- wide: night card ---------- */
function nightTiles(n){
 return [[n.call,n.call===1?'Call done':'Calls done'],[n.lamp,n.lamp===1?'Lamp lit':'Lamps lit'],[n.gifts,n.gifts===1?'Gift shared':'Gifts shared']]
}
function nightTeaser(n){
 return n.lord?'Tomorrow is the Lord’s Day. Rest at the cabin, worship at the Meeting House, and say a prayer.':'Tomorrow’s callers: '+n.callers.join(' and ')+'.'
}
export function nightPanel(ctx,c){
 const n=(ctx.modal||{}).snap||{day:1,call:0,lamp:0,gifts:0,callers:[],lord:false}
 frame(ctx,c,'Day '+n.day+' in your valley')
 surface(c,75,122,1130,494,28)
 text(c,'Here is how your day went.',122,176,24,1000,stone,'left','Body')
 nightTiles(n).forEach(([v,label],i)=>{
  const x=122+i*330,y=204,w=300,h=150
  surface(c,x,y,w,h,22,'#fff8e8',1,'#efe1c6')
  text(c,String(v),x+w/2,y+62,54,w-20,pine,'center')
  text(c,label,x+w/2,y+116,22,w-20,ink,'center','Body')
 })
 copy(c,nightTeaser(n),122,396,1000,64,24,stone)
 action(ctx,c,105,556,360,48,'See today’s call',()=>ctx.choose(),'primary',21)
 action(ctx,c,480,556,180,48,'Back',()=>ctx.close(),'secondary',20)
 footer(ctx,c,[['Space','Open calls'],['Esc','Close']],'Pick one call for today.')
}

/* ---------- phone helpers ---------- */
function pt(c,str,x,y,size,limit,col=ink,align='left',font='Fat'){
 const s=tr(String(str));c.font=(size*textScale())+'px '+font+',sans-serif'
 txt(c,s,x,y,Math.min(size,size*limit/Math.max(1,c.measureText(s).width)),col,align,font)
}
function pwrap(c,str,x,y,w,h,size,col=stone){
 const s=tr(String(str)),ts=textScale();c.font=(size*ts)+'px Body,sans-serif'
 const rows=['']
 for(const wd of s.split(/\s+/)){
  const i=rows.length-1,nx=rows[i]?rows[i]+' '+wd:wd
  if(rows[i]&&c.measureText(nx).width>w)rows.push(wd);else rows[i]=nx
 }
 const step=size*ts*1.25,top=y+(h-rows.length*step)/2
 rows.forEach((row,i)=>txt(c,row,x,top+(i+.5)*step,Math.min(size,600/Math.max(1,rows.length)),col,'left','Body'))
}
function pbtn(c,tap,x,y,w,h,label,fn,primary=true){
 rect(c,x,y+5,w,h,primary?'#0c5045':'#c2d9ba',h/2)
 rect(c,x,y,w,h,primary?pine:'#d8eed0',h/2)
 pt(c,label,x+w/2,y+h/2,32,w-50,primary?white:pine,'center')
 tap(x,y-2,w,h+7,fn)
}

/* ---------- phone: Today's call ---------- */
export function callsPhone(ctx,c,H,tap){
 const s=ctx.state,u=ctx.modal||{},top=118
 const act=todayCall(s),lord=isLordDay(s.day)
 if(act){
  emblem(c,act.where,92,top+52,1.1)
  pt(c,act.name,150,top+40,30,360,ink)
  pwrap(c,act.text,40,top+86,640,80,25,ink)
  act.legs.forEach((l,i)=>{
   const y=top+196+i*66,done=(act.made[i]||0)>=l.need
   oval(c,58,y-2,16,16,done?pine:'#f1ece2',0,done?pine:'#d6ccbb',2)
   if(done)icon(c,'tick',58,y-2,.66,white)
   pt(c,l.label,90,y,24,420,done?pine:ink,'left','Body')
   pt(c,(act.made[i]||0)+' of '+l.need,640,y,24,110,pine,'right','Body')
  })
  pwrap(c,act.payLine+(act.costLine?' · '+act.costLine:''),40,top+196+act.legs.length*66+6,640,60,22,pine)
  pwrap(c,act.done?'This call is done. Another comes tomorrow.':'Finish it, then light today’s lamp.',40,top+296+act.legs.length*66,640,70,21,stone)
  pbtn(c,tap,42,H-270,636,86,'Lamps',()=>ctx.open('lamps'),false)
  pbtn(c,tap,42,H-160,636,86,'Back',()=>ctx.close(),false)
  return
 }
 if(lord){
  pwrap(c,'The Lord’s Day is a rest day.',40,top+20,640,50,30,ink)
  pwrap(c,'Rest at the cabin, worship at the Meeting House, and say a prayer. Calls come again tomorrow.',40,top+90,640,180,24,stone)
  pbtn(c,tap,42,H-160,636,86,'Back',()=>ctx.close(),false)
  return
 }
 if((s.day||1)<2&&!Object.keys(s.calls?.done||{}).length){
  pwrap(c,'Your first day comes first.',40,top+20,640,50,30,ink)
  pwrap(c,'Follow the gold ring and the welcome steps. The first call comes tomorrow morning.',40,top+90,640,180,24,stone)
  pbtn(c,tap,42,H-160,636,86,'Back',()=>ctx.close(),false)
  return
 }
 const offers=offerCalls(s),focus=Math.max(0,Math.min(1,u.i??0))
 offers.forEach((o,i)=>{
  const x=34,y=top+i*310,w=652,h=290,on=i===focus
  rect(c,x,y,w,h,on?'#e6f4ea':'#fffdf6',26,on?'#8fbfa5':'#efe4cc',on?3:2)
  emblem(c,o.where,x+62,y+60,.95)
  pt(c,o.name,x+116,y+48,31,w-150,ink)
  pt(c,o.text,x+26,y+112,25,w-52,ink)
  pt(c,o.payLine,x+26,y+212,22,w-52,pine,'left','Body')
  if(o.costLine)pt(c,o.costLine+(o.cost?.gems&&(s.gems||0)<o.cost.gems?' · You have no gem yet.':''),x+26,y+246,19,w-52,stone,'left','Body')
  tap(x,y,w,h,()=>{u.i=i;ctx.tone?.(530,.07)})
 })
 pbtn(c,tap,42,H-260,636,86,'Take this call',()=>{u.i=focus;ctx.choose()})
 pbtn(c,tap,42,H-150,636,86,'Back',()=>ctx.close(),false)
}

/* ---------- phone: Valley lamps ---------- */
export function lampsPhone(ctx,c,H,tap){
 const s=ctx.state,n=s.lamps||0,r=lampCan(s),t=nextLampTier(n)
 pwrap(c,'The first lamplighter round in a hundred years. One lamp each day: '+LAMP_COST+' talents, '+LAMP_COAL+' coal, and today’s call done.',40,116,640,96,21,stone)
 for(let i=0;i<LAMP_MAX;i++){
  const x=98+i%6*105,y=300+Math.floor(i/6)*140,lit=i<n
  clayLamp(c,x,y,lit,1.05)
  pt(c,String(i+1),x,y+64,18,40,lit?pine:stone,'center','Body')
  if(t===i)line(c,[x-26,y-24,x+26,y-24],'#e0a13c',4)
 }
 pt(c,'Lamps lit: '+n+' of '+LAMP_MAX,40,548,26,330,pine)
 pwrap(c,tierLine(n),40,568,640,56,21,n>=LAMP_MAX?pine:stone)
 pwrap(c,'“'+verseFor(LAMP_VERSE)+'”   '+LAMP_VERSE,40,626,640,84,20,pine)
 pbtn(c,tap,42,H-270,636,86,lampLabel(r),()=>{ctx.modal.i=0;ctx.choose()},r.ok)
 pbtn(c,tap,42,H-160,636,86,'Back',()=>ctx.close(),false)
}

/* ---------- phone: night card ---------- */
export function nightPhone(ctx,c,H,tap){
 const n=(ctx.modal||{}).snap||{day:1,call:0,lamp:0,gifts:0,callers:[],lord:false}
 const top=118
 pwrap(c,'Here is how your day went.',40,top,640,50,25,stone)
 nightTiles(n).forEach(([v,label],i)=>{
  const y=top+64+i*148
  rect(c,40,y,640,132,'#fff8e8',24,'#efe1c6',2)
  pt(c,String(v),72,y+68,52,120,pine)
  pt(c,label,210,y+68,30,440,ink)
 })
 pwrap(c,nightTeaser(n),40,top+64+3*148+6,640,90,23,stone)
 pbtn(c,tap,42,H-270,636,86,'See today’s call',()=>{ctx.choose()},true)
 pbtn(c,tap,42,H-160,636,86,'Back',()=>ctx.close(),false)
}
