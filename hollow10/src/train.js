// The Jubilee Express: a short one-button train ride to any of four stops.
// The rider, the pet and the chosen stop show in the carriage window.
// A child can also drive the county line: a short, gentle 3-track drive that
// gathers coins on the way to the chosen stop. No fail state.
import * as T from 'three'
import {txt} from './ui.js'
import {rect,oval,poly,line,icon} from './painter.js'
import {petNames} from './rescue.js'
import {reduceMotion} from './access.js'
const {sin,cos,min,max,round,floor,PI,abs}=Math
const stops=[
  {name:'Jubilee Valley',site:'station',note:'The old rail depot'},
  {name:'Cedar Falls',site:'union',note:'Meeting House and falls'},
  {name:'Milltown',site:'rescue',note:'Lantern Rescue and lifts'},
  {name:'Beacon Ridge',site:'radio',note:'Tower and stargazing'}
]
const PET_COLORS=['#8d7bd6','#6f6a86','#c99a68','#f29db6']
const ink='#3b2a3a',cream='#fff6dd',gold='#ffd258',teal='#2f8f86',paper='#fffaf0'
const DRIVE_TIME=21 // seconds at normal speed from Jubilee Valley to the far stop
const HORIZON=330, NEAR_Y=720, FAR_OFF=44, NEAR_OFF=480
// Two gentle routes for the county-line drive. The valley line is the
// original run; the creekside line is longer and crosses a small trestle.
const ROUTES={
  valley:{name:'Valley line',dur:DRIVE_TIME,bonus:5,N:16,step:.055,bumps:[3,7,11,14]},
  creek:{name:'Creekside line',dur:26,bonus:7,N:22,step:.04,bumps:[3,8,13,18]}
}
function laneX(lane,y){
  const d=max(0,min(1,(y-HORIZON)/(NEAR_Y-HORIZON)))
  return 640+(lane-1)*(FAR_OFF+(NEAR_OFF-FAR_OFF)*d)
}
export function create(ctx){
  const s=ctx.state
  const scene=new T.Scene();scene.background=new T.Color('#7cc2dc')
  const camera=new T.OrthographicCamera(-1,1,1,-1,0,1)
  let sel=0,t=0,scrolled=0,age=0,gone=false,msg='',msgT=0
  // county line drive
  let phase='choose',prog=0,coins=0,lane=1,trainX=640,items=[],slow=0,shake=0,arriveT=0,driveScroll=0,boostOn=false,route='valley',driveDur=DRIVE_TIME
  function pick(d){
    sel=(sel+d+stops.length)%stops.length
    age=0;ctx.tone(430+d*70,.07,'sine',.04,620)
  }
  function grantRide(st){
    const first=!s.flags.express
    s.flags.express=true
    s.flags.expressRides=(s.flags.expressRides||0)+1
    ctx.callHook?.('train',1,{creek:route==='creek'})
    const f=s.faith
    if(first&&f){
      f.postcards=f.postcards||[]
      if(f.postcards.length<60&&!f.postcards.some(p=>p.zone==='Jubilee Express'))f.postcards.push({zone:'Jubilee Express',day:s.day})
      s.money+=20
    }
    return first
  }
  function hop(){
    if(gone)return
    gone=true
    const st=stops[sel]
    const first=grantRide(st)
    ctx.save?.()
    ctx.celebrate?.('All aboard for '+st.name+'!'+(first?'   +20 talents':''))
    ctx.ride(st.site)
  }
  function flipRoute(){
    if(phase!=='choose'||gone)return
    route=route==='valley'?'creek':'valley'
    ctx.tone(route==='creek'?470:420,.07,'sine',.04,620)
  }
  function startDrive(){
    if(gone||phase!=='choose')return
    const cfg=ROUTES[route]||ROUTES.valley
    phase='drive';prog=0;coins=0;lane=1;slow=0;shake=0;arriveT=0;driveScroll=0;msg='';msgT=0
    driveDur=cfg.dur
    trainX=laneX(1,560)
    items=[]
    for(let i=0;i<cfg.N;i++){
      const at=0.07+i*cfg.step
      items.push({at,lane:(i*2+sel)%3,kind:'coin',done:false})
    }
    for(const i of cfg.bumps){
      items.push({at:0.07+i*cfg.step+0.02,lane:(i*2+sel+1)%3,kind:'bump',done:false})
    }
    ctx.tone(420,.09,'triangle',.06,640);ctx.tone(640,.12,'sine',.04,860,.1)
  }
  function moveLane(d){
    if(phase!=='drive'||gone)return
    const n=max(0,min(2,lane+d))
    if(n!==lane){lane=n;ctx.tone(430+d*60,.05,'sine',.035,600)}
  }
  function finishDrive(){
    if(gone)return
    gone=true
    const st=stops[sel],cfg=ROUTES[route]||ROUTES.valley,bonus=coins+cfg.bonus
    s.money+=bonus
    const first=grantRide(st)
    // The first creekside run adds a keepsake postcard for the album.
    if(route==='creek'&&!s.flags.expressCreek){
      s.flags.expressCreek=true
      const f=s.faith
      if(f){
        f.postcards=f.postcards||[]
        if(f.postcards.length<60&&!f.postcards.some(p=>p.zone==='Creekside line'))f.postcards.push({zone:'Creekside line',day:s.day})
      }
    }
    ctx.save?.()
    ctx.celebrate?.('County line to '+st.name+'!   •   '+coins+' coins   •   +'+bonus+' talents'+(first?'   •   +20 first ride':''))
    ctx.ride(st.site)
  }
  function update(dt){
    t+=dt;age+=dt
    if(msgT>0)msgT-=dt
    if(shake>0)shake=max(0,shake-dt)
    if(ctx.hit('Escape')){ctx.exit();return}
    if(phase==='choose'){
      if(ctx.hit('KeyA'))pick(-1)
      if(ctx.hit('KeyD'))pick(1)
      if(ctx.hit('KeyR'))flipRoute()
      if(ctx.hit('Space')){hop();return}
      if(ctx.hit('KeyT')){startDrive();return}
      scrolled+=dt*170
      return
    }
    if(phase==='arrived'){
      arriveT-=dt
      if(arriveT<=0)finishDrive()
      return
    }
    // Driving the county line.
    if(ctx.hit('KeyA'))moveLane(-1)
    if(ctx.hit('KeyD'))moveLane(1)
    boostOn=!!ctx.held('Space')
    if(slow>0)slow=max(0,slow-dt)
    const factor=(slow>0?.42:1)*(boostOn?1.28:1)
    driveScroll+=dt*260*factor
    prog+=dt/driveDur*factor
    const target=laneX(lane,560)
    trainX+=(target-trainX)*min(1,dt*9)
    for(const it of items){
      if(it.done)continue
      if(prog>=it.at){
        it.done=true
        if(it.lane===lane){
          if(it.kind==='coin'){
            coins++;ctx.tone(880,.07,'sine',.05,1320);ctx.tone(1175,.08,'sine',.035,1568,.05)
          }else{
            slow=.9;shake=.28;msg='Bump! Slowing down.';msgT=1.1
            ctx.tone(130,.18,'triangle',.07,70)
          }
        }
      }
    }
    if(prog>=1){phase='arrived';arriveT=.85;prog=1;ctx.jingle()}
  }
  function rider(c,x,y,scale){
    const look=s.look||'boy',kid=look==='boy'||look==='girl',fem=look==='girl'||look==='woman'
    const tint=['#3f8f86','#d96e6f','#e0a53a','#6d7fd6','#7d6bc4'][s.tint|0]||'#3f8f86'
    c.save();c.translate(x,y);c.scale(scale,scale)
    oval(c,0,10,72,17,'#e8c998')
    rect(c,-46,-112,92,118,tint,30)
    oval(c,0,-124,50,46,'#f6aa78')
    oval(c,-50,-122,9,11,'#f6aa78');oval(c,50,-122,9,11,'#f6aa78')
    c.fillStyle='#69371e';c.beginPath();c.arc(0,-128,51,PI*1.04,PI*1.96);c.closePath();c.fill()
    if(kid){oval(c,-34,-146,17,12,'#99542b');oval(c,0,-150,18,12,'#99542b');oval(c,34,-146,17,12,'#99542b')}
    if(fem&&!kid)oval(c,0,-178,27,24,'#69371e')
    for(const d of [-1,1]){
      oval(c,d*18,-126,8,10,'#fff9e5');oval(c,d*18,-126,5,7,'#2c1b25');oval(c,d*17,-129,2,2.4,'#fff')
      oval(c,d*31,-111,7,4.4,'#ef8f7f')
    }
    oval(c,0,-112,6,4.6,'#e78a63')
    c.strokeStyle='#8d3d44';c.lineWidth=3;c.beginPath();c.arc(0,-112,9,0.2,PI-0.2);c.stroke()
    if(s.hat===9||s.hat===10||s.hat===8){
      oval(c,0,-170,46,24,'#2f6f9d');rect(c,-36,-172,72,11,'#215277',5)
    }else if(s.hat===12){
      for(const d of [-1,1]){oval(c,d*28,-172,18,13,'#e66b8e');oval(c,d*27,-172,8,6,'#c84f73')}
    }
    c.restore()
  }
  function petSpot(c,x,y,scale){
    const id=s.pets?.active
    if(id==null)return
    const col=PET_COLORS[id]||PET_COLORS[0]
    c.save();c.translate(x,y);c.scale(scale,scale)
    oval(c,0,4,54,15,'#e8c998')
    oval(c,0,-28,42,40,col)
    for(const d of [-1,1])oval(c,d*30,-62,15,19,col)
    for(const d of [-1,1]){
      oval(c,d*15,-32,8,10,'#fff8e6');oval(c,d*15,-31,5,7,'#2a1c28')
      oval(c,d*27,-17,7,4,'#ff9a94')
    }
    oval(c,0,-21,5,4,'#2a1c28')
    if(s.pets?.bow?.[id]){oval(c,-12,-66,9,7,'#ff6f91',-.4);oval(c,6,-66,9,7,'#ff6f91',.4);oval(c,-3,-63,5,5,'#e04f76')}
    c.restore()
  }
  // Creekside line scenery: soft morning hills, a willow creek and a timber
  // trestle bridge that passes under the line once a journey.
  function paintCreek(c,W,H,scroll,skyH=H){
    const sky=c.createLinearGradient(0,0,0,skyH)
    sky.addColorStop(0,'#8fc9d6');sky.addColorStop(.55,'#cbe9d8');sky.addColorStop(1,'#f3f1c9')
    c.fillStyle=sky;c.fillRect(0,0,W,skyH)
    oval(c,1030,140,58,58,'#fff6c4');oval(c,1030,140,88,88,'#fff6c455')
    for(let i=0;i<5;i++){
      const cx=((i*353-scroll*.12)%1680+1680)%1680-160,cy=96+i*37%130
      oval(c,cx,cy,108-i*7,30-i*2,'#ffffff7a');oval(c,cx+58,cy-14,58,28,'#ffffff70')
    }
    for(let layer=0;layer<2;layer++){
      const speed=[.24,.46][layer],base=[440,492][layer],col=['#9ec7ae','#7cb693'][layer]
      c.fillStyle=col;c.beginPath();c.moveTo(0,H)
      for(let x=0;x<=W;x+=40){
        const wx=x+scroll*speed*.3
        c.lineTo(x,base+sin(wx*.0034+layer*2.1)*30+sin(wx*.009+layer)*10)
      }
      c.lineTo(W,H);c.closePath();c.fill()
    }
    // The creek runs beside the line with glints and reeds.
    const cy=556
    c.fillStyle='#7ec4d6';c.fillRect(0,cy,W,40)
    c.fillStyle='#a7dbe6';c.fillRect(0,cy+6,W,8)
    for(let i=0;i<14;i++){
      const x=((i*137-scroll*.7)%1480+1480)%1480-100,w=26+18*sin(i*2.3)
      c.fillStyle='#ffffffb0';c.beginPath();c.roundRect(x,cy+14+8*sin(i*1.7+t*2.2),w,3.4,2);c.fill()
    }
    const bank=c.createLinearGradient(0,590,0,H)
    bank.addColorStop(0,'#8dbb86');bank.addColorStop(1,'#4f8f6c')
    c.fillStyle=bank;c.beginPath();c.moveTo(0,596)
    for(let x=0;x<=W;x+=32)c.lineTo(x,590+sin((x+scroll*.5)*.012)*8)
    c.lineTo(W,H);c.lineTo(0,H);c.closePath();c.fill()
    for(let i=0;i<7;i++){
      const span=1620,sx=((i*263-scroll*.5)%span+span)%span-170
      rect(c,sx-13,520,26,82,'#7c5a44',6)
      oval(c,sx,512,54,40,'#5f9a68')
      for(let k=-2;k<=2;k++){
        const sway=8*sin(t*1.6+i+k*.7)
        line(c,[sx+k*17,516,sx+k*22+sway,586],'#4f8a5c',3)
        oval(c,sx+k*22+sway,588,5,7,'#6fae72')
      }
    }
    for(let i=0;i<10;i++){
      const span=1360,sx=((i*173-scroll*1.1)%span+span)%span-80
      for(let k=-1;k<=1;k++)line(c,[sx+k*5,604,sx+k*7+4*sin(t+i),564+abs(k)*6],'#4a7d52',2.4)
      oval(c,sx,560,4.4,7,'#a9704a')
    }
    const span=1180,off=((scroll*.92)%span+span)%span,bx=off-span*.5
    if(bx>-340&&bx<W+340){
      const by=534
      rect(c,bx-250,by,500,16,'#b98a63',5)
      rect(c,bx-250,by+13,500,7,'#8a5f42',3)
      for(const px of [-210,-70,70,210]){
        line(c,[bx+px,by+18,bx+px,596],'#8a5f42',7)
        line(c,[bx+px-3,by+18,bx+px-3,596],'#c69a6e',2)
        line(c,[bx+px-46,by+34,bx+px,by+16,bx+px+46,by+34],'#8a5f42',4)
      }
    }
    for(let i=0;i<12;i++){
      const span=1500,sx=((i*241-scroll*1.25)%span+span)%span-100
      const gy=596+sin((sx+scroll*.5)*.012)*8-4
      if(i%3===0)rect(c,sx-18,gy-22,36,26,'#b9a68a',5)
      else{oval(c,sx,gy-10,7,7,i%2?'#ffd76a':'#ff9db4');rect(c,sx-1.6,gy-8,3.2,14,'#4f8f6c')}
    }
  }
  function paintLand(c,W,H,scroll,skyH=H){
    const evening=s.hour>=18||s.hour<6
    const sky=c.createLinearGradient(0,0,0,skyH)
    sky.addColorStop(0,evening?'#2f3a6e':'#7cc2dc');sky.addColorStop(.62,evening?'#e28b6e':'#ffe3ad');sky.addColorStop(1,evening?'#f0b184':'#f6e3b7')
    c.fillStyle=sky;c.fillRect(0,0,W,skyH)
    oval(c,1040,148,64,64,evening?'#ffd9a0':'#fff3b0')
    for(let i=0;i<5;i++){
      const cx=((i*317-scroll*.16)%1560+1560)%1560-140,cy=118+i*31%120
      oval(c,cx,cy,98-i*6,34-i*2,'#ffffff86');oval(c,cx+52,cy-17,64,31,'#ffffff80')
    }
    for(let layer=0;layer<3;layer++){
      const speed=[.32,.58,.92][layer],base=[470,512,548][layer],col=['#8fb09a','#6f9d7d','#4f8564'][layer]
      c.fillStyle=col;c.beginPath();c.moveTo(0,H)
      for(let x=0;x<=W;x+=40){
        const wx=x+scroll*speed*.32
        c.lineTo(x,base+sin(wx*.004+layer*1.7)*34+sin(wx*.011+layer)*12)
      }
      c.lineTo(W,H);c.closePath();c.fill()
      for(let i=0;i<7;i++){
        const span=1720,sx=((i*247-scroll*speed)%span+span)%span-160
        const gy=base+sin((sx+scroll*speed*.32)*.004+layer*1.7)*34
        if(layer===0){rect(c,sx-16,gy-58,32,60,'#8c5b45',5);oval(c,sx,gy-70,30,38,'#5a9260')}
        else if(layer===1){rect(c,sx-26,gy-42,52,44,'#f4dfba',6);poly(c,[sx-36,gy-42,sx,gy-78,sx+36,gy-42],'#b0544c');rect(c,sx-8,gy-22,16,24,'#8a5a44',3)}
        else{const f=i%3;oval(c,sx,gy-18,8,8,f?'#ff8fa3':'#ffe27a');rect(c,sx-2,gy-14,4,16,'#4f8564')}
      }
    }
  }
  // The choose screen: pick a stop, hop off at once, or drive the county line.
  function drawChoose(c){
    const W=1280,H=720
    paintLand(c,W,H,scrolled)
    // Track.
    rect(c,0,596,W,16,'#7d5a4a');rect(c,0,612,W,108,'#57805a')
    for(let x=-80;x<W+80;x+=64){const px=((x-scrolled*1.4)%(W+160)+(W+160))%(W+160)-80;rect(c,px,589,26,10,'#b98a63',3)}
    rect(c,0,586,W,8,'#5c5652');rect(c,0,598,W,5,'#3f3b3e')
    // Train carriage with the window.
    const bob=reduceMotion()?0:sin(t*6.2)*2
    const tx=274,ty=356+bob
    oval(c,tx+372,594,372,18,'#2e2b3e40')
    rect(c,tx+486,ty-32,92,64,'#3f3b52',14);rect(c,tx+560,ty-20,64,46,'#2f2c44',12)
    oval(c,tx+620,ty+2,14,14,'#ffe27a')
    rect(c,tx,ty,640,196,'#c8443f',32,'#7e2a34',5)
    rect(c,tx+14,ty+128,612,34,gold,16)
    rect(c,tx+14,ty+174,612,18,'#7e2a34',9)
    // Window.
    rect(c,tx+92,ty+28,236,108,'#fff6dd',18,'#7e2a34',5)
    rect(c,tx+98,ty+34,224,96,'#8fd0e6',14)
    rider(c,tx+186,ty+122,.53)
    petSpot(c,tx+276,ty+116,.46)
    txt(c,'JUBILEE EXPRESS',tx+436,ty+62,26,cream,'left','Fat')
    for(let i=0;i<5;i++)rect(c,tx+110+i*88,ty+154,54,14,'#ffe6a6',7)
    for(const wx of [tx+110,tx+530]){
      oval(c,wx,578,34,34,'#3a3548');oval(c,wx,578,15,15,gold);oval(c,wx,578,6,6,'#3a3548')
    }
    // Station sign for the chosen stop.
    const st=stops[sel]
    rect(c,492,86,296,86,paper,22,'#7e2a34',4)
    rect(c,510,100,260,24,teal,12)
    txt(c,'NEXT STOP',640,113,15,paper)
    txt(c,st.name,640,148,min(30,240/st.name.length*1.3),ink)
    txt(c,st.note,640,196,18,'#6b5a52','center','Body')
    // Header and arrows.
    rect(c,24,22,288,62,'#221e34d9',24)
    icon(c,'talents',60,53,.82)
    txt(c,'Jubilee Express',96,48,25,cream,'left','Fat')
    txt(c,(s.flags.expressRides||0)+' rides so far',96,70,16,'#cfc6dd','left','Body')
    const prev=ctx.button(360,101,66,58,()=>pick(-1))
    oval(c,393,130,28,28,prev?gold:paper,0,'#ffffffaa',2)
    txt(c,'‹',393,133,34,ink)
    const next=ctx.button(854,101,66,58,()=>pick(1))
    oval(c,887,130,28,28,next?gold:paper,0,'#ffffffaa',2)
    txt(c,'›',887,133,34,ink)
    // Platform buttons for each stop.
    stops.forEach((sp,i)=>{
      const bx=282+i*182,by=214
      const hot=ctx.button(bx,by,168,40,()=>{if(i!==sel)pick(i-sel)})
      rect(c,bx,by,168,40,i===sel?gold:'#fff6dde8',19,i===sel?ink:'#b39b80',i===sel?3:1.6)
      txt(c,sp.name,bx+84,by+20,min(17,148/sp.name.length*1.5),ink)
    })
    // Bottom bar: choose, leave, drive the line, hop off.
    rect(c,0,650,W,70,'#221e34dc')
    txt(c,ctx.touch?'Tap a stop or arrow':'A / D   Choose a stop',42,686,19,cream,'left','Body')
    if(!ctx.touch)txt(c,'Esc   Leave',280,686,18,cream,'left','Body')
    // Route picker: Valley line (original) or Creekside line.
    const rb=ctx.button(962,22,294,58,flipRoute)
    rect(c,962,22,294,58,rb?gold:'#221e34d9',24,'#ffffff45',1.6)
    if(!ctx.touch){
      rect(c,978,35,32,32,'#fffaf026',9,'#ffffff60',1.2)
      txt(c,'R',994,52,19,rb?ink:cream)
      txt(c,ROUTES[route].name,1026,51,21,rb?ink:cream,'left','Fat')
    }else txt(c,ROUTES[route].name,1096,51,22,rb?ink:cream)
    txt(c,'›',1228,50,27,rb?ink:cream)
    const drv=ctx.button(470,658,390,56,startDrive)
    rect(c,470,658,390,56,drv?'#3aa695':'#2f8f86',26,'#ffffff55',2)
    txt(c,ctx.touch?'Drive the county line':'T   Drive the county line',665,687,21,paper)
    const go=ctx.button(880,658,352,56,hop)
    rect(c,880,658,352,56,go?'#ffcf64':'#ffd258',26)
    txt(c,(ctx.touch?'Tap':'Space')+'   Hop off at '+st.name,1056,687,min(23,330/(st.name.length+13)*2),ink)
  }
  function drawDrive(c){
    const W=1280,H=720,st=stops[sel]
    const sh=shake>0&&!reduceMotion()?sin(t*70)*5*shake:0
    c.save();c.translate(sh,0)
    // Grass ground first, then the scenery paints its sky above the horizon
    // and its hills, creek, trees and bridge over the grass.
    const grass=c.createLinearGradient(0,HORIZON,0,H)
    if(route==='creek'){grass.addColorStop(0,'#8dbb86');grass.addColorStop(1,'#4f8f6c')}
    else{grass.addColorStop(0,'#8fb09a');grass.addColorStop(1,'#4f8564')}
    c.fillStyle=grass;c.fillRect(0,HORIZON,W,H-HORIZON)
    if(route==='creek')paintCreek(c,W,H,driveScroll,HORIZON);else paintLand(c,W,H,driveScroll,HORIZON)
    // Three tracks that narrow toward the horizon.
    // Soft cloud band on the horizon.
    rect(c,0,HORIZON-6,W,12,'#ffffff40')
    for(let l=0;l<3;l++){
      // Track bed and ties.
      const ties=18
      for(let i=0;i<ties;i++){
        const d=((i/ties-driveScroll*.0022)%1+1)%1
        const y=HORIZON+d*(H-HORIZON)
        const cx=laneX(l,y),w=3+d*39
        line(c,[cx-w,y,cx+w,y],'#7d5a4a',1+d*4.5)
        line(c,[cx-w,y-1,cx+w,y-1],'#b98a63',max(.6,d*1.6))
      }
      // Rails.
      for(const side of [-1,1]){
        const pts=[]
        for(let k=0;k<=8;k++){
          const y=HORIZON+(H-HORIZON)*k/8,d=k/8,w=2+d*43
          pts.push(laneX(l,y)+side*w,y-4-d*3)
        }
        line(c,pts,'#4a4448',5)
        line(c,pts.map((v,i)=>i%2?v-3:v),'#b8b2b4',1.6)
      }
    }
    // Items on the tracks.
    for(const it of items){
      if(it.done&&it.kind==='coin')continue
      const rel=(prog-(it.at-.16))/.16
      if(rel<0||rel>1.18)continue
      const d=max(0,min(1,rel*.77))
      const y=HORIZON+d*(H-HORIZON),x=laneX(it.lane,y),sc=.5+d*1.25
      if(it.kind==='coin'){
        if(it.done)continue
        const r=24*sc
        oval(c,x,y,r,r,gold,0,'#9f6a1c',max(1.4,r*.16))
        oval(c,x,y,r*.68,r*.68,'#ffe88f',0,'#d69a2c',max(1,r*.1))
        oval(c,x-r*.22,y-r*.28,r*.16,r*.12,'#fffbe0')
      }else{
        if(it.done&&rel>1)continue
        if(route==='creek'){
          // A soft log beside the creek: slows the train, never a fail.
          oval(c,x-20*sc,y+1*sc,9*sc,11*sc,'#d9a870',0,'#8a5a2b',max(1,1.8*sc))
          rect(c,x-16*sc,y-11*sc,44*sc,22*sc,'#b07a4a',11*sc,'#8a5a2b',max(1.4,2.2*sc))
          for(const dx of [-.2,.18])line(c,[x+dx*44*sc,y-9*sc,x+dx*44*sc,y+9*sc],'#8a5a2b',max(1,1.8*sc))
        }else{
          rect(c,x-23*sc,y-15*sc,46*sc,30*sc,'#c98a4a',6*sc,'#8a5a2b',max(1.4,2.6*sc))
          for(const dx of [-.45,0,.45])line(c,[x+dx*46*sc,y-13*sc,x+dx*46*sc,y+13*sc],'#8a5a2b',max(1,2*sc))
          line(c,[x-21*sc,y-1*sc,x+21*sc,y-1*sc],'#e6b273',max(1,2.4*sc))
        }
      }
    }
    // Our train from behind, with the rider and pet in the rear windows.
    const bob=reduceMotion()?0:sin(t*11)*2.2
    const ty=540+bob
    oval(c,trainX,600,102,16,'#20302c55')
    for(const side of [-1,1])for(const dx of [-58,58]){
      const wx=trainX+dx+(side<0?0:0)
      oval(c,wx,590,27,27,'#332e42');oval(c,wx,590,12,12,gold);oval(c,wx,590,5,5,'#332e42')
    }
    rect(c,trainX-96,ty-112,192,120,'#c8443f',26,'#7e2a34',5)
    rect(c,trainX-88,ty-104,176,26,'#a63636',11)
    rect(c,trainX-82,ty-8,164,16,gold,8)
    rect(c,trainX-78,ty-88,68,52,'#fff6dd',12,'#7e2a34',3)
    rect(c,trainX-74,ty-84,60,44,'#8fd0e6',9)
    rect(c,trainX+10,ty-88,68,52,'#fff6dd',12,'#7e2a34',3)
    rect(c,trainX+14,ty-84,60,44,'#8fd0e6',9)
    c.save();c.beginPath();c.rect(trainX-74,ty-84,60,44);c.clip();rider(c,trainX-44,ty-46,.24);c.restore()
    c.save();c.beginPath();c.rect(trainX+14,ty-84,60,44);c.clip();petSpot(c,trainX+46,ty-46,.28);c.restore()
    // Chimney and steam.
    rect(c,trainX-15,ty-136,30,28,'#3f3b52',9)
    for(let i=0;i<4;i++){
      const k=((t*(boostOn?2.6:1.6)+i*.25)%1+1)%1
      oval(c,trainX-15+sin(t*3+i)*10,ty-140-k*54,11+k*12,9+k*9,`rgba(255,255,255,${.5*(1-k)})`)
    }
    // Headlamp glow between the tracks.
    oval(c,trainX,ty-128,12,12,'#ffcf64',0,'#fff5c4',3)
    c.restore()

    // Top HUD: county line title, destination, coins, journey bar.
    rect(c,24,20,310,64,'#221e34d9',24)
    txt(c,ROUTES[route].name,58,44,24,cream,'left','Fat')
    txt(c,'To '+st.name,58,68,17,'#cfc6dd','left','Body')
    icon(c,'talents',978,46,.86)
    rect(c,990,20,150,52,'#221e34d9',24)
    txt(c,String(coins),1046,47,27,cream,'left','Fat')
    txt(c,coins===1?'coin':'coins',1104,48,16,'#cfc6dd','left','Body')
    // Coin pill ends before the sound button at the top right.
    // Journey bar.
    const bx=366,bw=560,by=32
    rect(c,bx-14,18,bw+28,62,'#221e34d9',22)
    rect(c,bx,by,bw,14,'#3b3354',7,'#ffffff45',1.3)
    rect(c,bx,by,max(10,bw*min(1,prog)),14,teal,7)
    const mx=bx+bw*min(1,prog)
    oval(c,mx,by+7,11,11,gold,0,ink,2)
    txt(c,'Jubilee Valley',bx,by+40,14,'#cfc6dd','left','Body')
    txt(c,st.name,bx+bw,by+40,14,cream,'right','Body')
    txt(c,round(prog*100)+'%',640,by+9,13,paper)
    if(msgT>0){
      rect(c,480,88,320,38,'#221e34e8',19,'#ffd258aa',2)
      txt(c,msg,640,107,18,cream)
    }
    // Touch / mouse lane arrows.
    const lb=ctx.button(26,512,84,76,()=>moveLane(-1))
    oval(c,68,550,34,34,lb?gold:'#fffaf0e6',0,'#ffffff99',2)
    txt(c,'‹',68,553,40,ink)
    const rb=ctx.button(1170,512,84,76,()=>moveLane(1))
    oval(c,1212,550,34,34,rb?gold:'#fffaf0e6',0,'#ffffff99',2)
    txt(c,'›',1212,553,40,ink)
    // Bottom bar.
    rect(c,0,650,W,70,'#221e34dc')
    txt(c,ctx.touch?'Tap arrows to switch tracks':'A / D   Switch track     •     Space   Full steam',400,686,19,cream,'left','Body')
    if(!ctx.touch)txt(c,'Esc   Leave',930,686,18,cream,'left','Body')
    if(boostOn&&prog<1)txt(c,'Full steam!',640,622,22,gold)
  }
  function draw(c){
    if(phase==='choose')drawChoose(c)
    else drawDrive(c)
    if(phase==='arrived'){
      const st=stops[sel],creek=route==='creek'
      rect(c,0,0,1280,720,'#120e2670')
      rect(c,390,creek?232:250,500,creek?192:170,paper,30,'#7e2a34',5)
      txt(c,'Here we are!',640,creek?288:306,34,ink)
      txt(c,st.name,640,creek?332:354,36,teal)
      txt(c,'+'+coins+' coins picked up',640,creek?368:394,20,'#6b5a52','center','Body')
      if(creek)txt(c,ROUTES[route].name,640,400,18,teal,'center','Fat')
    }
  }
  return {scene,camera,update,draw,leave(){},get stop(){return stops[sel]},get index(){return sel},get mode(){return 'ride'},get phase(){return phase},get coins(){return coins},get lane(){return lane},get progress(){return prog},get boost(){return boostOn},get route(){return route},get line(){return ROUTES[route].name}}
}
