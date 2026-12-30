// "Today in your valley": a short, clear path for young players.
// Everything here is derived from the existing save, so old saves work.
import {frame,surface,text,copy,action,footer,ink,stone,pine,white,mint} from './folio.js'
import {oval,icon} from './painter.js'
import {site,sites} from './places.js'
import {NEEDS,isLordDay} from './faithData.mjs'
import {todayCall} from './calls.mjs'

// Plain directions from the "Up next" goal id to a place and a button.
const HOW={
 cinema:'Press C outdoors, or press M, pick The Story Hall, and press E.',
 union:'Press M, pick Meeting House, and press E.',
 smith:'Press M, pick Caleb’s Forge, and press E.',
 mine:'Press M, pick Salt Mine, and press E at the gate.',
 popcorn:'Press M, pick Popcorn Cart, and press E.',
 radio:'Press M, pick Beacon Tower, and press E.',
 vinyl:'Press M, pick Hymn Drop, and press E.',
 glide:'Press M, pick Kite Bluff, and press E.',
 stars:'Press M, pick Stargazer Ridge, and press E.',
 clock:'Press M, pick Mill Clock, and press E.',
 golf:'Press M, pick Glow Putt, and press E.',
 pinball:'Press M, pick Lantern Ball, and press E.',
 freight:'Press M, pick Valley Freight, and press E.',
 stage:'Press M, pick Lamplight Hall, and press E.',
 rescue:'Press M, pick Lantern Rescue, and press E.',
 shop:'Press M, pick The Mercantile, and press E.',
 cart:'Press M, pick Rail Run, and press E.',
 diner:'Press M, pick The Welcome Table, and press E.',
 fish:'Press M, pick Stillwater Lake, and press E, then Space to cast.',
 home:'Press M, pick Home, and press E at the door.',
 forest:'Press M, pick Boaz’s cabin, and press E.',
 light:'Press M, pick Lantern Point, and press E.',
 deep:'Press M, pick Stillwater Cave, and press E.',
 farm:'Press M, pick Open Fields, and press E.',
 hall:'Press M, pick Heritage Hall, and press E.'
}
// The same directions in touch words for the portrait phone.
const HOW_TAP={
 cinema:'Tap the map button at the top. Pick The Story Hall, then tap Travel here. Tap A at its doors.',
 union:'Tap the map button at the top. Pick Meeting House, then tap Travel here. Tap A.',
 smith:'Tap the map button at the top. Pick Caleb’s Forge, then tap Travel here. Tap A.',
 mine:'Tap the map button at the top. Pick Salt Mine, then tap Travel here. Tap A at the gate.',
 popcorn:'Tap the map button at the top. Pick Popcorn Cart, then tap Travel here. Tap A.',
 radio:'Tap the map button at the top. Pick Beacon Tower, then tap Travel here. Tap A.',
 vinyl:'Tap the map button at the top. Pick Hymn Drop, then tap Travel here. Tap A.',
 glide:'Tap the map button at the top. Pick Kite Bluff, then tap Travel here. Tap A.',
 stars:'Tap the map button at the top. Pick Stargazer Ridge, then tap Travel here. Tap A.',
 clock:'Tap the map button at the top. Pick Mill Clock, then tap Travel here. Tap A.',
 golf:'Tap the map button at the top. Pick Glow Putt, then tap Travel here. Tap A.',
 pinball:'Tap the map button at the top. Pick Lantern Ball, then tap Travel here. Tap A.',
 freight:'Tap the map button at the top. Pick Valley Freight, then tap Travel here. Tap A.',
 stage:'Tap the map button at the top. Pick Lamplight Hall, then tap Travel here. Tap A.',
 rescue:'Tap the map button at the top. Pick Lantern Rescue, then tap Travel here. Tap A.',
 shop:'Tap the map button at the top. Pick The Mercantile, then tap Travel here. Tap A.',
 cart:'Tap the map button at the top. Pick Rail Run, then tap Travel here. Tap A.',
 diner:'Tap the map button at the top. Pick The Welcome Table, then tap Travel here. Tap A.',
 fish:'Tap the map button at the top. Pick Stillwater Lake, then tap Travel here. Tap Cast.',
 home:'Tap the map button at the top. Pick Home, then tap Travel here. Tap A at the door.',
 forest:'Tap the map button at the top. Pick Boaz’s cabin, then tap Travel here. Tap A.',
 light:'Tap the map button at the top. Pick Lantern Point, then tap Travel here. Tap A.',
 deep:'Tap the map button at the top. Pick Stillwater Cave, then tap Travel here. Tap A.',
 farm:'Tap the map button at the top. Pick Open Fields, then tap Travel here. Tap A.',
 hall:'Tap the map button at the top. Pick Heritage Hall, then tap Travel here. Tap A.'
}
const TAP_DEFAULT='Tap the map button at the top. Pick the place on the map, then tap Travel here.'
export function goalHelp(id,touch=false){
 let place='the next stop'
 try{place=site(id).name}catch{}
 const how=touch?(HOW_TAP[id]||TAP_DEFAULT):(HOW[id]||('Press M for the map, choose '+place+', and press E at the door.'))
 return {place,how}
}
// First-day steps. The HUD card shows them until all four are done.
export function firstDay(s){
 const steps=[
  {id:'moved',text:'Walk with W A S D',done:!!s.flags?.moved},
  {id:'jumped',text:'Jump with Space',done:!!s.flags?.jumped},
  {id:'hello',text:'Say hello to a neighbour',done:Object.keys(s.friends||{}).length>0},
  {id:'story',text:'Hear a story at the Story Hall',done:Object.keys(s.show?.seen||{}).length>0}
 ]
 const left=steps.filter(a=>!a.done).length
 return {steps,left,total:steps.length}
}
function doneToday(pred,list){return (list||[]).some(pred)}
// Three simple items for today: the next goal, a step of faith, and a joy.
// On the phone (touch) the sub lines use touch words, not keys.
export function todayList(s,g,touch=false){
 const goalNow=g||['Explore the valley','home']
 const f=s.faith||{}
 const lord=isLordDay(s.day),attended=f.lastWorshipDay===s.day
 const prayed=doneToday(p=>p.day===s.day,f.prayers)
 let faith
 if(lord&&!attended)faith={text:'Worship at the Meeting House',sub:touch?'Walk to Meeting House in Cedar Falls and tap A.':'Walk to Meeting House in Cedar Falls and press E.',done:false}
 else if(prayed)faith={text:'You prayed today',sub: touch?'Say another prayer or sing a hymn any time.':'Say another prayer or sing a hymn any time.',done:true}
 else faith={text:'Say a prayer today',sub:touch?'Tap the pocket button, open Meeting House, and pick Prayer.':'Press I, open Meeting House, and pick Prayer.',done:false}
 const postcards=f.postcards||[],seen=s.show?.seen||{}
 const pick=s.day%3
 let joy
 if(pick===0)joy={text:'Take a photo for your album',sub:touch?'Tap the camera button to take a photo.':'Press P outdoors, or tap the camera button.',done:postcards.some(p=>p.day===s.day)}
 else if(pick===1)joy={text:'Hear a Bible story',sub:touch?'Walk to the Story Hall and tap A at its doors.':'Press C outdoors, or walk to the Story Hall.',done:Object.values(seen).some(d=>d===s.day)}
 else joy={text:'Have a family night',sub:touch?'Tap the pocket button, open Meeting House, and pick Family night.':'Press I, open Meeting House, and pick Family night.',done:s.flags?.familyNightDay===s.day}
 const call=todayCall(s)
 const help=goalHelp(call?call.where:goalNow[1],touch)
 const first=call
  ?{text:(call.done?'Call done: ':'Today’s call: ')+call.text,sub:help.place+' · '+help.how,done:call.done,goal:call.where}
  :{text:goalNow[0],sub:help.place+' · '+help.how,done:false,goal:goalNow[1]}
 return [
  first,
  faith,
  joy
 ]
}
export function todayRows(s,g){
 return todayList(s,g).map((it,i)=>[(i===0?'Up next':i===1?'Faith step':'Joy step')+(it.done?' ✓':''),it.text+' — '+it.sub])
}
function itemCard(c,x,y,w,h,i,it,phone){
 surface(c,x,y,w,h,18,it.done?'#e6f4ea':'#fffdf7',1,'#efe5d1')
 oval(c,x+28,y+30,16,16,it.done?pine:mint)
 if(it.done)icon(c,'tick',x+28,y+30,.6,white)
 else text(c,String(i+1),x+28,y+31,17,24,it.done?white:pine,'center')
 text(c,it.text,x+54,y+34,phone?24:21,w-72,ink)
 copy(c,it.sub,x+22,y+52,w-44,h-56,phone?20:17,it.done?pine:stone,'left')
}
export function todayPanel(ctx,c,x,y,w,h){
 const list=todayList(ctx.state,ctx.goal())
 const gap=8,ch=(h-gap*2)/3
 list.forEach((it,i)=>itemCard(c,x,y+i*(ch+gap),w,ch,i,it,false))
}
export function todayDraw(ctx,c){
 const s=ctx.state
 frame(ctx,c,'Today in your valley')
 surface(c,75,122,1130,494,28)
 text(c,'Three simple steps for Day '+s.day+'. You can do them in any order.',105,164,22,1060,stone,'left','Body')
 const list=todayList(s,ctx.goal()),w=(1010-2*16)/3
 list.forEach((it,i)=>{
  const x=105+i*(w+16)
  surface(c,x,190,w,292,22,it.done?'#e6f4ea':'#fffaf0',1,'#e6dcc8')
  oval(c,x+34,232,20,20,it.done?pine:mint)
  if(it.done)icon(c,'tick',x+34,232,.7,white)
  else text(c,String(i+1),x+34,233,20,28,it.done?white:pine,'center')
  copy(c,it.text,x+24,270,w-48,84,26,ink,'left')
  copy(c,it.sub,x+24,360,w-48,108,21,stone)
 })
 action(ctx,c,240,558,210,46,'Today’s call',()=>ctx.open('calls'),'secondary',20)
 action(ctx,c,470,558,200,46,'Back',()=>ctx.close(),'secondary',20)
 action(ctx,c,690,558,300,46,'Things to do',()=>ctx.open('todo'),'secondary',20)
 footer(ctx,c,[['Esc','Close']],'Small steps grow a kind heart.')
}
function pbtn(ctx,c,tap,x,y,w,h,label,fn,kind='secondary'){
 const fill=kind==='primary'?pine:mint
 surface(c,x,y,w,h,h/2,fill,kind==='primary'?1:0,kind==='primary'?'#0e6757':null)
 text(c,label,x+w/2,y+h/2+1,24,w-28,kind==='primary'?white:pine,'center')
 tap(x,y,w,h,fn)
}
export function todayPhone(ctx,c,H,tap){
 const s=ctx.state,list=todayList(s,ctx.goal(),true),top=124,ch=Math.min(116,(H-top-280)/3),gap=18
 text(c,'Three simple steps for Day '+s.day+'.',360,top-16,21,640,stone,'center','Body')
 list.forEach((it,i)=>{
  const y=top+i*(ch+gap)
  itemCard(c,30,y,660,ch,i,it,true)
  if(it.goal)tap(30,y,660,ch,()=>{ctx.close();ctx.open('map',Math.max(0,sites.indexOf(site(it.goal))))})
 })
 pbtn(ctx,c,tap,42,H-200,636,78,'Today’s call',()=>ctx.open('calls'))
 pbtn(ctx,c,tap,42,H-110,636,78,'Back',()=>ctx.close())
}
