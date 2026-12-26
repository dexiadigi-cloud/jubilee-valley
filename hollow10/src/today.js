// "Today in your valley": a short, clear path for young players.
// Everything here is derived from the existing save, so old saves work.
import {frame,surface,text,copy,action,footer,ink,stone,pine,white,mint} from './folio.js'
import {oval,icon} from './painter.js'
import {site,sites} from './places.js'
import {NEEDS,isLordDay} from './faithData.mjs'

// Plain directions from the "Up next" goal id to a place and a button.
const HOW={
 cinema:'Press C outdoors, or E at the Story Hall doors.',
 union:'Walk to Meeting House in Cedar Falls and press E.',
 smith:'Walk to the forge by the Story Hall and press E.',
 mine:'Walk to Salt Mine and press E at the gate.',
 popcorn:'Walk to the popcorn cart and press E.',
 radio:'Press M, ride to Beacon Tower, and press E.',
 vinyl:'Press M, ride to Beacon Tower, and press E.',
 glide:'Press M, ride to Cloudline, and press E.',
 stars:'Press M, ride to Stargazer Ridge, and press E.',
 clock:'Press M, ride to Cedar Falls, and press E at the clock.',
 golf:'Press M, ride to Cedar Falls, and press E at Glow Putt.',
 pinball:'Press M, ride to Cedar Falls, and press E at Lantern Ball.',
 freight:'Press M, ride to Cedar Falls, and press E at the depot.',
 stage:'Press M, ride to Market Row, and press E at Lamplight Hall.',
 rescue:'Press M, ride to Lantern Rescue, and press E at the door.',
 shop:'Walk to The Mercantile on Market Row and press E.',
 cart:'Press M, ride to Cedar Falls, and press E at the rail cart.',
 diner:'Press M, ride to Market Row, and press E at Welcome Table.',
 fish:'Walk to Stillwater Lake and press E, then Space to cast.',
 home:'Walk to your cabin and press E at the door.',
 forest:'Press M, ride to the forest, and press E at Boaz’s cabin.',
 light:'Press M, ride to Lantern Point, and press E.',
 deep:'Walk to Stillwater Cave and press E.',
 farm:'Walk to the turnip plots east of your cabin and press E.',
 hall:'Press M, ride to Market Row, and press E at Heritage Hall.'
}
export function goalHelp(id){
 let place='the next stop'
 try{place=site(id).name}catch{}
 const how=HOW[id]||('Press M for the map, choose '+place+', and press E at the door.')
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
export function todayList(s,g){
 const goalNow=g||['Explore the valley','home']
 const f=s.faith||{}
 const lord=isLordDay(s.day),attended=f.lastWorshipDay===s.day
 const prayed=doneToday(p=>p.day===s.day,f.prayers)
 let faith
 if(lord&&!attended)faith={text:'Worship at the Meeting House',sub:'Walk to Meeting House in Cedar Falls and press E.',done:false}
 else if(prayed)faith={text:'You prayed today',sub:'Say another prayer or sing a hymn any time.',done:true}
 else faith={text:'Say a prayer today',sub:'Meeting House → Prayer, or press I to open your journal.',done:false}
 const postcards=f.postcards||[],seen=s.show?.seen||{}
 const pick=s.day%3
 let joy
 if(pick===0)joy={text:'Take a photo for your album',sub:'Press P outdoors, or tap the camera button.',done:postcards.some(p=>p.day===s.day)}
 else if(pick===1)joy={text:'Hear a Bible story',sub:'Press C outdoors, or walk to the Story Hall.',done:Object.values(seen).some(d=>d===s.day)}
 else joy={text:'Have a family night',sub:'Press I, open Meeting House, and pick Family night.',done:s.flags?.familyNightDay===s.day}
 return [
  {text:goalNow[0],sub:goalHelp(goalNow[1]).place+' · '+goalHelp(goalNow[1]).how,done:false,goal:goalNow[1]},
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
 text(c,it.text,x+54,y+36,phone?24:21,w-72,ink)
 copy(c,it.sub,x+22,y+58,w-44,h-64,phone?20:17,it.done?pine:stone,'left')
}
export function todayPanel(ctx,c,x,y,w,h){
 const list=todayList(ctx.state,ctx.goal())
 const gap=10,ch=(h-gap*2)/3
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
 const s=ctx.state,list=todayList(s,ctx.goal()),top=124,ch=Math.min(116,(H-top-280)/3),gap=18
 text(c,'Three simple steps for Day '+s.day+'.',360,top-16,21,640,stone,'center','Body')
 list.forEach((it,i)=>{
  const y=top+i*(ch+gap)
  itemCard(c,30,y,660,ch,i,it,true)
  if(it.goal)tap(30,y,660,ch,()=>{ctx.close();ctx.open('map',Math.max(0,sites.indexOf(site(it.goal))))})
 })
 pbtn(ctx,c,tap,42,H-110,636,78,'Back',()=>ctx.close())
}
