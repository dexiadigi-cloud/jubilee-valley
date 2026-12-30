import {radioMark} from './airArt.js'
import {mark,face,honey,paper,mint} from './touchart.js'
import {txt,setBindingLabels,getBindingLabels} from './ui.js'
import {textScale} from './access.js'
import {rect,poly,line,icon,oval} from './painter.js'
import {bugs} from './insects.js'
import {sites,site} from './places.js'
import {forecast} from './weather.js'
import {text,copy,white} from './folio.js'
import {isLordDay,readyStory,verseToday} from './faithData.mjs'
import {firstDay} from './today.js'
import {tr} from './i18n.js'
const {min,max,sin}=Math
const glass='#221e34db',ivory='#fffbf0f6',ink='#272336',pine='#116a58'
function chip(c,x,y,w,h,fill=ivory,r=h/2){
 face(c,x,y,w,h,fill,r,4)
 rect(c,x+.65,y+.65,w-1.3,h-1.3,'transparent',r-.65,'#ffffff4f',1.3)
}
export function coalie(c,x,y,k=1){
 c.save();c.translate(x,y);c.scale(k,k)
 for(let d of [-1,1]){
  oval(c,d*8,-15,6,11,d>0?'#81eac2':'#55bd8a',d*.85)
  oval(c,d*12,13,7,7,'#50355c')
  oval(c,d*15,-5,7,8,ink)
 }
 oval(c,0,2,19,17,ink)
 oval(c,0,-1,16,12,'#493958')
 oval(c,0,4,14,11,ink)
 for(let d of [-1,1]){
  oval(c,d*7,1,4.8,6.8,paper);oval(c,d*7,3,2.7,3.7,ink)
  oval(c,d*12,8,3.6,1.8,'#ff8a5e')
 }
 oval(c,0,8,2,2,honey);c.restore()
}
export function controls(ctx,c){
 const v=ctx.state.vale,bind=getBindingLabels()
 // Show each key and button with its real name, not the active controller label.
 setBindingLabels(null)
 const u=ctx.modal||{},alt=!!u.alt
 // The game picks the help for this device. A button shows the other one.
 const touchMode=ctx.touch?!alt:alt
 const device=ctx.touch?'phone or tablet':'computer'
 rect(c,0,0,1280,720,'#120e26a1')
 chip(c,88,46,1104,628,ivory,40)
 txt(c,'Controls',132,106,42,ink,'left')
 txt(c,touchMode?'Phone or tablet: touch screen':'Computer: keyboard, mouse or controller',1074,107,'#635864','right','Body')
 const close=ctx.button(1092,76,66,60,ctx.close)
 oval(c,1125,106,24,24,close?honey:'#ede8de');mark(c,'close',1125,106,31)
 if(touchMode){
  txt(c,'Phone & tablet',132,164,24,pine,'left')
  const items=[['Left pad','Walk'],['A button','Use, talk, dig'],['Net button','Swing net'],['Radio button','Valley Radio'],['Map button','County rail'],['Grid button','My pocket'],['Top-left panel','Journal and day'],['Back arrow','Close or go back']]
  items.forEach(([k,name],i)=>{
   const x=132+(i%2)*278,y=212+Math.floor(i/2)*46
   rect(c,x,y-16,96,32,'#eae5d9',11);txt(c,k,x+48,y,15,ink)
   txt(c,name,x+108,y,18,ink,'left','Body')
  })
  copy(c,'Tap the screen to act. Drag the left side to walk. Each button shows its label when you tap it.',132,424,505,46,21,'#70615e')
  copy(c,'Stages also show a Back or Exit button on the screen.',132,492,505,40,19,'#635864')
 }else{
  txt(c,'Keyboard & mouse',132,164,24,pine,'left')
  const kb=[['W A S D','Move'],['Shift','Run'],['Space','Jump / use'],['E','Talk or use'],['B','Swing net'],['G','Field guide'],['M','Map'],['I','Journal'],['Q','Friends'],['P','Camera'],['C','Stories'],['L','Flight'],['R','Radio'],['V','Shadow Vale'],['H','Controls'],['Esc','Close'],['Click','Buttons and prompts'],['Wheel','Zoom the view']]
  kb.forEach(([k,name],i)=>{
   const x=132+(i%2)*278,y=204+Math.floor(i/2)*36
   rect(c,x,y-15,74,30,'#eae5d9',11);txt(c,k,x+37,y,15,ink)
   txt(c,name,x+86,y,18,ink,'left','Body')
  })
  txt(c,'Controller',688,164,24,pine,'left')
  const pad=[['LS','Move'],['RB','Run'],['A','Jump / use'],['X','Swing net'],['LB','Field guide'],['Y','Map'],['View','Journal'],['L3','Friends'],['LT','Camera'],['Menu','Radio'],['RS','Zoom'],['R3','Controls'],['B','Back'],['D-pad','Browse menus']]
  pad.forEach(([k,name],i)=>{
   const x=688+(i%2)*240,y=204+Math.floor(i/2)*36,label=ctx.padActive?ctx.padLabel(k):k
   rect(c,x,y-15,72,30,'#eae5d9',11);txt(c,label,x+36,y,15,ink)
   txt(c,name,x+82,y,18,ink,'left','Body')
  })
  txt(c,'A controller works at the same time as the keyboard.',688,444,16,'#635864','left','Body')
  const hot=ctx.button(688,466,470,88,ctx.vale)
  rect(c,688,466,470,88,hot?'#306e65':ink,27)
  coalie(c,730,510,1.25)
  txt(c,'Shadow Vale',772,494,25,paper,'left')
  text(c,v.wins?'Best time   '+v.best.toFixed(1)+'s     ·     '+v.wins+(v.wins===1?' win':' wins'):ctx.padActive?'Small action game  ·  '+ctx.padLabel('A')+' pulse, '+ctx.padLabel('B')+' dodge':'Small action game  ·  Space pulse, Shift dodge',772,528,17,356,mint,'left','Body')
  rect(c,1082,494,44,38,'#ffffff29',13);txt(c,ctx.padActive?ctx.padLabel('A'):'V',1104,513,21,honey)
  if(v.wins){
   const hot2=ctx.button(808,570,350,40,()=>{v.crown=!v.crown;ctx.save()})
   txt(c,(ctx.padActive?ctx.padLabel('X')+'   ':'')+(v.crown?'Remove ember crown':'Wear ember crown'),983,590,20,hot2?ink:pine)
  }
 }
 // Show which device this is, with a button for the other device's help.
 txt(c,tr('This device')+': '+tr(device),132,556,19,ink,'left','Body')
 const tg=ctx.button(132,574,330,46,()=>{if(ctx.modal)ctx.modal.alt=!alt;ctx.tone(520,.06,'sine',.04)})
 rect(c,132,574,330,46,tg?pine:'#eae5d9',23)
 txt(c,touchMode?'Show computer controls':'Show phone controls',297,598,18,tg?paper:ink)
 setBindingLabels(bind)
}
export function hud(ctx,c){
 const s=ctx.state,w=ctx.world,n=w.near,h=s.hour,t=w.time
 const fd=firstDay(s),opening=fd.left>0&&s.day===1
 const time=(Math.floor(h)%12||12)+':'+String(Math.floor(h*60)%60).padStart(2,'0')+(h<12?' AM':' PM')
 const forecastText=forecast(s.day,h),outside=s.x<200||s.x>600
 const card=ctx.button(24,22,263,80,()=>ctx.open('journal'))
 chip(c,24,22,263,80,card?'#ffefbc':ivory,31)
 mark(c,/rain|shower/.test(forecastText)?'rain':!outside||h>=19||h<6?'moon':'sun',62,62,43)
 text(c,w.zone||'Jubilee Valley',96,48,26,172)
 text(c,'Day '+s.day+(isLordDay(s.day)?'   ·   Lord’s Day':'')+'   ·   '+time,96,78,18,173,'#635864','left','Body')
 let tooltip=card&&[158,113,'Journal   ·   I'+(outside?'     '+forecastText:'')]
 function hot(x,y,txt){tooltip=[x,y,txt]}
 // A waiting grace story, including the first letter, opens from this card.
 const waiting=readyStory(s)
 if(waiting&&!opening){
  const hx=299,hy=22,hw=282,hh=57,sx=ctx.button(hx,hy,hw,hh,()=>ctx.open('faith',{page:'story',scene:waiting}))
  chip(c,hx,hy,hw,hh,sx?'#ffe898':ivory)
  oval(c,hx+24,hy+hh/2,9,9,sx?pine:honey,0,white,2)
  text(c,'A story is ready',hx+44,hy+22,20,hw-58,pine,'left')
  text(c,'At the Meeting House',hx+44,hy+42,15,hw-56,'#635864','left','Body')
 }
 // One verse for the whole day. Tap it to open that verse in Verse memory.
 // It sits under the story hint slot and right of the day and goal column.
 if(!opening){
  const vt=verseToday(s)
  const vs=ctx.button(299,88,282,42,()=>ctx.open('faith',{page:'verses',vsel:vt.index,vpage:0,vmode:'read',vreveal:false}))
  chip(c,299,88,282,42,vs?'#ffe898':ivory,21)
  oval(c,322,109,8,8,vs?pine:honey,0,white,2)
  text(c,'Verse for today',338,110,15,146,pine,'left')
  text(c,vt.ref,568,110,13,142,'#635864','right','Body')
  if(vs)hot(440,136,'Verse for today   ·   '+vt.ref)
 }
 const fm=ctx.button(597,19,154,63,()=>ctx.radio())
 chip(c,600,22,148,57,fm?honey:ivory)
 radioMark(c,632,50,.8)
 text(c,ctx.padActive?'Radio':'Radio  ·  R',655,51,20,81)
 if(fm)hot(672,92,'Valley Radio   ·   Beacon Ridge')
 const bag=ctx.button(758,22,232,57,()=>ctx.open('journal'))
 chip(c,758,22,232,57,bag?'#ffefbc':ivory)
 if(bag)hot(878,93,'Talents, coal and gems')
 for(const [id,num,x,size] of [['talents',s.money,785,54],['coal',s.coal,877,34],['gem',s.gems,941,29]]){
  icon(c,id,x,50,.87)
  text(c,num,x+19,51,21,size)
 }
 const worldMap=()=>ctx.open('map',s.x>600?34:s.x>400?31:s.x>200?23:s.x>=56?16:0)
 for(let [x,id,label,fn] of [[1025,'camera','Camera   ·   P',ctx.photo],[1094,'map','Map   ·   M',worldMap],[1163,'journal','Journal   ·   I',()=>ctx.open('journal')],[1232,s.muted?'mute':'sound',s.muted?'Sound on':'Mute',ctx.mute]]){
  const over=ctx.button(x-32,19,64,63,fn)
  chip(c,x-28,22,56,56,over?honey:ivory)
  mark(c,id,x,50,35)
  if(over)hot(x,92,label)
 }
 const [task,id]=ctx.goalView?.()||ctx.goal(),p=site(id)
 c.font=(20*textScale())+'px Body';let width=min(321,c.measureText(task).width+61)
 const focus=ctx.button(24,114,width,42,()=>ctx.open('map',sites.indexOf(p)))
 chip(c,24,114,width,42,focus?pine:glass)
 c.save();c.translate(46,135);c.rotate(Math.atan2(p.y-s.z,p.x-s.x));poly(c,[10,0,-8,-8,-5,0,-8,8],honey);c.restore()
 text(c,task,65,135,20,width-55,paper,'left','Body')
 // A gold arrow on the screen edge points to the goal when its ring is off screen.
 const gg=w.goalGuide
 if(gg&&!gg.on&&!ctx.inTour&&!ctx.tourOpen){
  let dx=gg.x-640,dy=gg.y-360
  const len=Math.hypot(dx,dy)||1;dx/=len;dy/=len
  let tt=Infinity
  if(dx>1e-4)tt=Math.min(tt,(1206-640)/dx)
  if(dx<-1e-4)tt=Math.min(tt,(330-640)/dx)
  if(dy>1e-4)tt=Math.min(tt,(598-360)/dy)
  if(dy<-1e-4)tt=Math.min(tt,(150-360)/dy)
  const ax=640+dx*tt,ay=360+dy*tt,r=29+2.5*sin(6*t)
  const over=ctx.button(ax-r-4,ay-r-4,r*2+8,r*2+8,()=>ctx.open('map',sites.indexOf(p)))
  oval(c,ax,ay,r,r,over?'#ffe898':'#ffc94d',0,'#fff6dc',3)
  c.save();c.translate(ax,ay);c.rotate(Math.atan2(dy,dx));poly(c,[13,0,-10,-10,-6,0,-10,10],ink);c.restore()
  if(over)hot(ax,ay-46,p.name+'   ·   Map   ·   M')
 }
 for(let v of w.folk){
  const pos=v.n.position
  if(!v.n.visible||Math.hypot(pos.x-s.x,pos.z-s.z)>5.35||v.kind===n?.id)continue
  let {x,y,inside}=w.project(pos.x,v.kind==='rat'?1.48:3.12,pos.z)
  if(!inside||y<115||y>610||x<318&&y<175)continue
  c.font=(18*textScale())+'px Fat';let width=c.measureText(v.name).width+25
  rect(c,x-width/2,y-14,width,28,glass,14)
  txt(c,v.name,x,y,18,s.favors[v.kind]?honey:paper)
 }
 const z=ctx.button(25,636,58,62,()=>ctx.open('controls'))
 chip(c,25,638,56,56,z?honey:ivory)
 txt(c,ctx.padActive?'R3':'?',53,667,ctx.padActive?20:30,ink)
 if(z)hot(105,578,'Controls   ·   H')
 const vale=ctx.button(92,636,176,61,ctx.vale)
 chip(c,93,638,172,56,vale?'#366258':glass)
 coalie(c,124,666,.89)
 txt(c,'Shadow Vale',148,667,20,paper,'left')
 if(vale)hot(185,578,'Combat   ·   V')
 const guide=ctx.button(1003,636,180,61,()=>ctx.enter('guide'))
 chip(c,1007,638,176,56,guide?honey:ivory)
 mark(c,'butterfly',1037,666,37)
 txt(c,'Field guide',1064,667,21,ink,'left')
 if(guide)hot(1083,578,s.fire.book.filter(Boolean).length+' of 16   ·   G')
 const target=w.net.target,net=ctx.button(1192,629,69,73,()=>ctx.press('KeyB'))
 if(target){
  const r=38+4*sin(6*t)
  oval(c,1225,666,r,r,'#ffe98977')
  const a=w.project(target.x,target.y+.86,target.z)
  if(a.inside&&a.y>179&&a.y<574){
   let label=bugs[target.id].name,x=max(133,min(1140,a.x)),y=a.y-27
   c.font=(19*textScale())+'px Fat'
   const length=c.measureText(label).width+61
   chip(c,x-length/2,y-19,length,38,glass)
   mark(c,'net',x-length/2+23,y,26,paper)
   txt(c,label,x+11,y,19,paper)
   ctx.button(x-length/2,y-20,length,67,()=>ctx.press('KeyB'))
  }
 }
 chip(c,1194,635,62,62,target||net?honey:ivory);mark(c,'net',1225,666,39)
 if(net)hot(1174,578,'Swing net   ·   B')
 if(fd.left>0&&s.day<=7){
  const fx=24,fy=166,fw=292,fh=46+fd.steps.length*32
  chip(c,fx,fy,fw,fh,ivory,22)
  text(c,'Your first day',fx+18,fy+29,21,fw-36,pine)
  fd.steps.forEach((step,i)=>{
   const y=fy+46+i*32+12
   oval(c,fx+27,y-5,11,11,step.done?pine:'#f4f0e9',0,step.done?pine:'#cfc6b6',2)
   if(step.done)icon(c,'tick',fx+27,y-5,.5,white)
   text(c,step.text,fx+46,y,17,fw-62,step.done?pine:ink,'left','Body')
  })
 }
 if(n){
  let a=w.project(n.a,n.kind==='villager'?(n.id==='rat'?1.51:2.92):n.kind==='site'?3.34:1.48,n.b)
  if(a.inside&&a.y>119&&a.y<581){
   let x=a.x,y=a.y-13+sin(t*4)*3
   line(c,[x-8,y-4,x,y+3,x+8,y-4],ink,10);line(c,[x-8,y-4,x,y+3,x+8,y-4],honey,5.5)
  }
  c.font=(26*textScale())+'px Fat'
  let width=c.measureText(n.text).width+94,x=640-width/2
  let over=ctx.button(x,628,width,68,()=>ctx.act(n))
  chip(c,x,632,width,62,over?'#ffe193':honey)
  rect(c,x+13,645,36,36,ink,11);txt(c,ctx.padActive?ctx.padLabel('A'):'E',x+31,664,21,paper)
  txt(c,n.text,657,664,26,ink)
 }else if((t<10||ctx.padActive||ctx.time<ctx.hintUntil||!s.flags.used)&&!w.catchNote){
  const over=ctx.button(400,641,480,51,()=>ctx.open('controls'))
  chip(c,400,641,480,51,over?pine:glass)
  const note=ctx.padActive?ctx.padLabel('Y')+'  Map     '+ctx.padLabel('X')+'  Net     '+ctx.padLabel('Menu')+'  Radio':'WASD   Move     Shift   Run     Space   Jump / Use'
  text(c,note,640,667,19,455,paper,'center','Body')
 }
 if(w.catchNote){
  const a=w.catchNote,name=bugs[a.id].name
  c.save();c.globalAlpha=min(1,a.ttl/.25)
  chip(c,468,95,344,79,glass,30)
  mark(c,'butterfly',504,135,41)
  text(c,(a.fresh?'New   ':'')+name,537,119,23,184,paper)
  text(c,'+'+a.prize,784,119,21,75,honey,'right')
  text(c,a.unlock?'Glow buddy unlocked!':a.n+' of 16   ·   Open field guide',537,150,19,246,mint,'left','Body')
  ctx.button(468,95,344,79,()=>ctx.enter('guide'))
  c.restore()
 }
 if(tooltip){
  let [x,y,txt1]=tooltip
  c.font=(19*textScale())+'px Fat';const width=c.measureText(txt1).width+37
  x=min(1256-width,max(24,x-width/2))
  chip(c,x,y,width,42,glass);txt(c,txt1,x+width/2,y+21,19,paper)
 }
}
