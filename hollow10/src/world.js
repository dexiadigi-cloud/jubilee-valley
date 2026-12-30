import {porchTown} from './porchTown.js'
import {valeGate,entry} from './valeGate.js'
import {emberCrown} from './vale.js'
import {field} from './field.js'
import {fete} from './fete.js'
import {weather} from './weather.js'
import {companion,record} from './guide.js'
import * as T from 'three'
import {group,box,ball,gem,cyl,rod,ring,label,bake,shadow,lights} from './geo.js'
import {sites,site,villagers,roads,lake,hills,outline,caches,farmplots,zone,START} from './places.js'
import {buildScenery} from './terrain.js'
import {newFriend} from './newfolk.js'
import {orchards} from './places.js'
import {dress,defaultHair} from './fashion.js'
import {makeRidge} from './ridge.js'
import {makeSquare} from './square.js'
import {makeLower} from './lower.js'
import {petModel} from './rescue.js'
import {actor} from './actors.js'
import {reduceMotion} from './access.js'
import {LAMP_MAX} from './calls.mjs'
const {PI,abs,min,max,hypot,sin,cos,atan2}=Math
const approach=(a,b,k)=>a+(b-a)*k
function crop(parent,x,z){
 let q=group(parent,x,0,z)
 for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++){
  let a=i*.655,b=j*.619
  ball(q,a,.372,b,.257,.235,.244,'#ffe3bd',8)
  for(let s of [-1,1])gem(q,a+s*.084,.663,b,.132,.245,.12,i>0?'#b7dc2b':'#7cb939').rotation.z=-s*.475
 }
 return bake(q)
}
export function outside(ctx){
 const scene=new T.Scene(),camera=new T.PerspectiveCamera(38,16/9,.09,95),lt=lights(scene)
 const map=buildScenery(scene),s=ctx.state,sky=new T.Color(0x95dded),night=new T.Color(0x46497d),sunset=new T.Color(0xffc38c)
 scene.background=new T.Color();scene.fog=new T.Fog(0x95dded,19,43)
 const low=makeLower(scene,s),square=makeSquare(scene,s),ridge=makeRidge(scene,s),player=actor()
 const pets=[0,1,2,3].map(i=>{let m=petModel(i);shadow(m,0,0,.61,.43,.538,.037);scene.add(m);return m})
 function height(x,z){return abs(x-62)<6.024?.114:abs(x-300)<3.34&&[-9,2,15].some(a=>abs(z-a)<2.1)?.102:0}
 scene.add(player)
 shadow(player,0,0,1.21,.825,.413,.027)
 const title=fete(scene),atmosphere=weather(scene),porches=porchTown(map,s)
 let folk=villagers.map((v,i)=>{
  let n=i>=6?newFriend(v.kind):actor(v.kind);scene.add(n);shadow(n,0,0,.91,.663,.418,.026)
  return {...v,n,origin:site(v.home)}
 })
 let garden=farmplots.map(pair=>crop(scene,...pair))
 let beacon=group(scene,38,5.4,35)
 for(let i=0;i<2;i++){
  let cone=new T.Mesh(new T.ConeGeometry(1.18,9,10,1,true),new T.MeshBasicMaterial({color:0xffeca4,transparent:true,opacity:.198,depthWrite:false,blending:T.AdditiveBlending}))
  cone.rotation.z=i?1.57:-1.57;cone.position.x=i?4.5:-4.5;beacon.add(cone)
 }
 let halo=new T.Mesh(new T.SphereGeometry(1.148,12,7),new T.MeshBasicMaterial({color:0xfff6bf}))
 beacon.add(halo)
 let trail=[]
 const friends=new Map()
 let yaw=-.26,walk=0,t=0,zoom=1,desiredZoom=1,cx=s.x,cz=s.z,near=null,task=null,jumping=false,jumpY=0,jumpV=0,inputMove=false,trainStart=null
 function jump(){
  if(ctx.intro||jumping)return
  if(!s.flags.jumped)s.flags.jumped=true
  jumping=true;jumpV=reduceMotion()?1.55:4.25;ctx.tone?.(392,.08,'sine',.035,585)
 }
 const can=(x,z)=>{
  if(x>600)return ridge.can(x-700,z)
  if(x>400)return square.can(x-500,z)
  if(x>200)return low.can(x-300,z)
  if(x<outline[0]||x>outline[1]||z<outline[2]||z>outline[3]||hypot((x-lake[0])/lake[2],(z-lake[1])/lake[3])<1.017)return false
  return map.east.can(x,z,s.projects)&&!map.collide.some(a=>abs(a[0]-x)<a[2]+.317&&abs(a[1]-z)<a[3]+.317)
 }
 let catchNote=null
 function warp(id){
  catchNote=null
  let p=site(id)
  if(p){s.x=p.x;s.z=p.y;yaw=PI}
  if(!can(s.x,s.z)){s.x=START.x;s.z=START.z}
  cx=s.x;cz=s.z;near=null;walk=0;trail=[]
 }
 warp()
 const aim=new T.Vector3(),guideF=new T.Vector3(),guideV=new T.Vector3()
 let goalGuide=null
 function syncFriends(list){
  const live=new Set()
  for(const p of list||[]){
   live.add(p.id)
   let f=friends.get(p.id)
   if(!f){
    const n=actor(p.look||'boy');n.visible=false;scene.add(n);shadow(n,0,0,.82,.60,.418,.026)
    f={n,x:p.x,z:p.z,tx:p.x,tz:p.z,yaw:p.yaw||0,gy:p.yaw||0,pose:-1,walk:0,phase:friends.size*1.7,styleKey:''}
    friends.set(p.id,f)
   }
   const style={look:p.look||'boy',hair:p.hair??defaultHair(p.look),outfit:p.outfit??0,tint:p.tint??0}
   const key=[style.look,style.hair,style.outfit,style.tint,p.hat??0].join('/')
   if(f.styleKey!==key){f.n.setStyle(style,p.hat??0);f.styleKey=key}
   f.tx=p.x;f.tz=p.z;f.gy=p.yaw||0
   f.pose=Number.isInteger(p.pose)?p.pose:-1
  }
  for(const [id,f] of friends){
   if(!live.has(id)){scene.remove(f.n);friends.delete(id)}
  }
 }
 const crown=emberCrown(scene),gate=valeGate(scene)
 const net=field(scene,player,s,can),wisp=companion(scene)
 // A soft golden ring and beam mark the current "Up next" place.
 const GIFT=[3.6,1.2],KITCHEN=[-3.6,1.6]
 const DEPOT=[site('station').x+4.4,site('station').y]
 const beaconGoal=group(scene,0,0,0)
 const goalRing=new T.Mesh(new T.RingGeometry(.78,1.08,36),new T.MeshBasicMaterial({color:0xffd258,transparent:true,opacity:.82,depthWrite:false,side:T.DoubleSide}))
 goalRing.rotation.x=-Math.PI/2;goalRing.position.y=.07;beaconGoal.add(goalRing)
 const goalBeam=new T.Mesh(new T.CylinderGeometry(.08,.36,5.4,12,1,true),new T.MeshBasicMaterial({color:0xffe9a0,transparent:true,opacity:.24,depthWrite:false,blending:T.AdditiveBlending}))
 goalBeam.position.y=2.7;beaconGoal.add(goalBeam)
 const giftBox=group(scene,GIFT[0],0,GIFT[1])
 box(giftBox,0,.22,0,.5,.44,.46,'#f4a24a',.08);box(giftBox,0,.45,0,.55,.07,.5,'#ffd258',.03)
 box(giftBox,0,.22,0,.09,.48,.5,'#e44a5a',.03);box(giftBox,0,.22,0,.53,.48,.1,'#e44a5a',.03)
 const table=group(scene,KITCHEN[0],0,KITCHEN[1])
 box(table,0,.62,0,1.5,.12,.86,'#c9854d',.06)
 for(const [dx,dz] of [[-.62,-.32],[.62,-.32],[-.62,.32],[.62,.32]])box(table,dx,.31,dz,.1,.6,.1,'#8a5a3a',.03)
 ball(table,0,.76,0,.27,.13,.27,'#f0c37c',12);ball(table,-.4,.71,.1,.11,.11,.11,'#d94a3d',10);ball(table,.42,.72,-.08,.1,.1,.1,'#e7624b',10)
 const platform=group(scene,DEPOT[0],0,DEPOT[1])
 box(platform,0,.07,0,2.6,.14,1.1,'#d9c39a',.05);box(platform,0,.5,.42,.12,.86,.12,'#7a5a4a',.04);ball(platform,0,.98,.42,.15,.15,.15,'#ffe27a',12)
 // The valley lamps: twelve posts along the east road. Each one lights up
 // when the player lights it at the Meeting House or the lamps page.
 const lampPosts=Array.from({length:LAMP_MAX},(_,i)=>{
  const lx=60+i*4,lz=-4.2,g=group(scene,lx,height(lx,lz),lz)
  cyl(g,0,.86,0,.045,.07,1.72,'#3f3b47',8)
  box(g,0,1.74,0,.3,.06,.3,'#2f2b36',.02)
  ball(g,0,1.62,0,.105,.125,.105,'#7d7986',10)
  const flame=ball(g,0,1.62,0,.13,.155,.13,'#ffe27a',10)
  flame.visible=false
  return {g,flame}
 })
 // Warm light from the lamps on the east road. It shows at dusk and early
 // morning only, and grows as more lamps are lit. Four lights cover the row.
 const lampLights=[[60,0],[76,3],[92,6],[104,9]].map(([lx,from])=>{
  const l=new T.PointLight(0xffbe63,0,13,1.55)
  l.position.set(lx,height(lx,-4.2)+2,-4.2);l.visible=false;scene.add(l)
  return {l,from}
 })
 function placeProps(){
  giftBox.position.y=height(GIFT[0],GIFT[1]);table.position.y=height(KITCHEN[0],KITCHEN[1]);platform.position.y=height(DEPOT[0],DEPOT[1])
 }
 function project(x,y,z){
  aim.set(x,y,z).project(camera)
  return {x:640+640*aim.x,y:360-aim.y*360,inside:abs(aim.x)<1&&abs(aim.y)<1&&aim.z<1&&aim.z>0}
 }
 function update(dt,menu=false){
  t+=dt
  if(camera.view?.enabled)camera.clearViewOffset()
  camera.aspect=16/9
  const intro=ctx.intro
  if(!intro&&!menu&&!ctx.modal){
   ctx.elapse(dt/36)
   let dx=Number(ctx.held('KeyD'))-Number(ctx.held('KeyA')),dz=Number(ctx.held('KeyS'))-Number(ctx.held('KeyW'))
   const analog=ctx.axis
   if(analog){dx=analog.x;dz=analog.z}
   let len=hypot(dx,dz);inputMove=len>.1
   let speed=(ctx.held('ShiftLeft')||ctx.held('ShiftRight')||ctx.touch?7.88:5.44)*(s.forge.boots?1.22:1)*dt/(analog?1:len||1)
   walk=approach(walk,len?.995:0,1-Math.exp(-dt*19))
   if(jumping){
    jumpV-=16*dt;jumpY+=jumpV*dt
    if(jumpY<=0){jumpY=0;jumping=false;ctx.tone?.(196,.06,'sine',.03,140)}
   }
   if(len){
    if(!s.flags.moved)s.flags.moved=true
    let ax=atan2(dx,dz)-yaw;yaw+=atan2(sin(ax),cos(ax))*(1-Math.exp(-dt*17))
    if(can(s.x+dx*speed,s.z))s.x+=dx*speed
    if(can(s.x,s.z+dz*speed))s.z+=dz*speed
   }
  }
  if(zoom!==desiredZoom){
   zoom=approach(zoom,desiredZoom,1-Math.exp(-dt*14))
   if(abs(zoom-desiredZoom)<.0001)zoom=desiredZoom
  }
  let x=s.x,z=s.z,photo=ctx.modal?.name==='photo'?ctx.modal:null
  for(let pet of pets)pet.visible=false
  dress(player,s.hat);player.position.set(x,height(x,z),z);player.rotation.y=yaw
  if(player.inner)player.inner.position.y=jumpY
  player.tick(t*1.13,menu?0:walk,min(1,(s.coal+s.gems)/22))
  gate(x,z,t,intro)
  crown(player.position,t,!intro&&s.vale.crown)
  ridge.p.visible=!intro&&x>600
  player.visible=!intro;title.root.visible=intro
  for(const f of friends.values()){
   const k=1-Math.exp(-dt*11)
   const ox=f.x,oz=f.z
   f.x=approach(f.x,f.tx,k);f.z=approach(f.z,f.tz,k)
   const moving=hypot(f.x-ox,f.z-oz)>.0006
   f.walk=approach(f.walk,moving?.92:0,1-Math.exp(-dt*15))
   const dy=atan2(sin(f.gy-f.yaw),cos(f.gy-f.yaw));f.yaw+=dy*(1-Math.exp(-dt*12))
   const poses=[-.2,.69,PI-.56,0,.73,-.62],po=f.pose>=0?f.pose%poses.length:-1
   f.n.position.set(f.x,height(f.x,f.z),f.z);f.n.rotation.y=po>=0?f.yaw+poses[po]:f.yaw
   f.n.visible=!intro&&abs(x-f.x)<24&&abs(z-f.z)<25
   if(f.n.visible){
    if(po>=0){if(po===3)f.n.position.y+=.409;f.n.tick(t+f.phase,po===3||po===4?1:0,po===2?1:.34,po===1?.55:po===4?1:po===5?.35:0)}
    else f.n.tick(t+f.phase,menu?0:f.walk)
   }
  }
  if(intro){
   porches(t,true)
   atmosphere(t,x,z,s,lt,true,null,map);title.update(t,camera,s,ctx.phoneH)
   if(ctx.portrait){
    const wide=ctx.phoneH/720
    const span=Math.min(856,Math.max(656,1334/wide))
    camera.setViewOffset(1280,720,954-span/2,350-span*wide*.5,span,span*wide)
   }
   scene.background.setHex(0x17224d);scene.fog.color.setHex(0x393367);scene.fog.near=10;scene.fog.far=34
   lt.sky.color.setHex(0xffecfd);lt.sky.groundColor.setHex(0xf2a6be);lt.sky.intensity=1.55
   lt.sun.color.setHex(0xffda96);lt.sun.intensity=1.3;lt.rim.color.setHex(0x64deff);lt.rim.intensity=2.3
   low.p.visible=square.p.visible=false
   camera.updateProjectionMatrix();camera.updateMatrixWorld()
   near=null;return
  }else if(photo){
   let d=6.04*photo.zoom,r=photo.yaw
   camera.position.set(x+sin(r)*d,2.465+d*.067,z+cos(r)*d)
   camera.lookAt(x,1.31,z);camera.fov=39
   const poses=[-.2,.69,PI-.56,0,.73,-.62]
   player.rotation.y=r+poses[photo.pose%poses.length]
   player.position.y+=photo.pose===3?.409:0
   player.tick(t,photo.pose===3?1:photo.pose===4?1:0,photo.pose===2?1:.34,photo.pose===1?.55:photo.pose===4?1:photo.pose===5?.35:0)
  }else{
   cx=approach(cx,x,1-Math.exp(-dt*9.6));cz=approach(cz,z,1-Math.exp(-dt*9.6))
   const lower=x>200&&x<400
   camera.position.set(cx,9.4*zoom+.86,cz+12.83*zoom)
   camera.lookAt(cx,lower?1.25:.86,cz-(lower?1.45:.74));camera.fov=39
   if(x>600){
    camera.position.set(cx,8.8*zoom+.88,cz+14.2*zoom)
    camera.lookAt(cx,1.58,cz-1.82);camera.fov=42
   }
  }
  if(ctx.portrait){
   camera.aspect=720/ctx.phoneH
   camera.fov=photo?Math.min(84,Math.max(52,36*ctx.phoneH/720)):Math.min(59,Math.max(44,28*ctx.phoneH/720))
   if(!photo)camera.setViewOffset(720,ctx.phoneH,0,-ctx.phoneH*.043,720,ctx.phoneH)
  }
  camera.updateProjectionMatrix();camera.updateMatrixWorld()
  const h=intro?10:s.hour,dim=h>18?min(1,(h-18)/2.1):h<7?min(1,(7-h)/2.1):0
  let warmth=sin(dim*PI)
  map.dusk(dim);map.animate?.(t,x,z,dim);map.east.update(t,x,z,s,intro)
  scene.background.copy(sky).lerp(night,dim).lerp(sunset,warmth*.83)
  scene.fog.near=intro?9:17;scene.fog.far=intro?32:39
  scene.fog.color.copy(scene.background)
  lt.sky.intensity=2.06-.868*dim;lt.sun.intensity=2.09-1.283*dim
  lt.sky.groundColor.set(0xebc8d1).lerp(night,dim*.779)
  lt.sky.color.set(0xfff5ee).lerp(night,.65*dim)
  lt.sun.color.set(0xfff1cb).lerp(sunset,warmth*.78).lerp(sky,dim*.724)
  low.update(t,x>400?0:x,z,intro,photo,camera)
  square.p.visible=x>400&&x<600
  if(square.p.visible)square.update(t,x-500,z,intro,photo)
  if(x>200){
   scene.background.set(0x302451);scene.fog.color.set(0x3e306d);const pullBack=photo?0:max(0,zoom-1)*16
   scene.fog.near=15.7+pullBack;scene.fog.far=36.7+pullBack
   if(x>400){scene.background.set(0x372456);scene.fog.color.set(0x68416d);scene.fog.near=15;scene.fog.far=38}
   lt.sky.intensity=1.92;lt.sky.color.set(0xedeaff);lt.sky.groundColor.set(0xc997cb)
   lt.sun.color.set(0xffe1b9);lt.sun.intensity=2.26;lt.rim.color.set(0x7cd4ff);lt.rim.intensity=1.36
  }else{lt.rim.color.set(0xb9dcff);lt.rim.intensity=.78}
  if(ridge.p.visible)ridge.update(t,x-700,z,intro,photo,camera)
  for(let b of map.blocks){
   let dz=b.z-z,dx=abs(b.x-x),d=b.depth
   let blocked=d===1.67?dz>0&&dz<8*b.radius&&dx<2.12*b.radius:d===4?dz>0&&dz<2.5*b.radius&&dx<b.radius*1.27:dz>0&&dz<11&&dx<4
   b.g.visible=dx<34&&dz>-36&&dz<14&&(intro?dz<0:!blocked)
  }
  porches(t,false)
  // Hold the Jubilee Express off the start path until the child has walked,
  // so the train does not hide the first view of the valley.
  if(intro)trainStart=null
  else if(trainStart===null&&s.flags.moved)trainStart=t
  const trainT=trainStart===null?0:t-trainStart
  map.train.position.x=-70+(trainT*6.61+44)%210
  map.train.visible=(!ctx.portrait||z>3.6||z<-9)&&(abs(z-10.35)>1.45||abs(map.train.position.x-4-x)>6.7)
  const litLamps=Math.min(LAMP_MAX,s.lamps||0)
  lampPosts.forEach((l,i)=>{l.flame.visible=i<litLamps})
  const glow=dim>0?Math.min(1,dim*1.25):0
  lampLights.forEach(o=>{
   o.l.intensity=glow*Math.max(0,Math.min(1,(litLamps-o.from)/3))*26
   o.l.visible=o.l.intensity>0.05
  })
  beacon.visible=!!s.flags.light;beacon.rotation.y=t*1.47;map.water.position.x=.32*sin(t*.9);map.ducks.position.x=-41+3*sin(t*.36);map.ducks.rotation.y=1.5*cos(t*.36)
  for(let [m,a,b,j] of map.smoke){
   let f=(t*.33+j/4)%1;m.position.set(a-1.83+f*f*.9,4.99+f*2.06,b-.33+f*.23);m.scale.setScalar(.25*sin(PI*f))
   m.visible=abs(a-x)<18&&b-z<.5
  }
  let dist=Infinity;near=null
  function candidate(a,b,range,text,id,extra=0,kind='site',weight=0){
   let d=hypot(a-x,b-z)
   if(d<range&&d+weight<dist){dist=d+weight;near={a,b,text,id,extra,kind}}
  }
  candidate(entry[0],entry[1]+1.12,2.8,'Enter Shadow Vale','vale')
  for(let p of sites){
   let a=ctx.actions[p.id]
   candidate(p.x,p.y,3.05,a,p.id)
  }
  if(s.broadcast.live)candidate(2.06,-2.76,2.1,'Play Porch Sing','porch',0,'porch')
  if(!intro&&(s.buddy||s.pets.active!=null)){
   let last=trail.at(-1)
   if(last&&hypot(x-last.x,z-last.z)>4)trail=[]
   if(!last||!trail.length||hypot(x-last.x,z-last.z)>.094){
    trail.push({x,z});if(trail.length>34)trail.shift()
   }
  }else trail=[]
  if(!intro&&s.pets.active!=null){
   let pet=pets[s.pets.active],d=0,l=trail.length-1
   while(l>0&&d<1.127){d+=hypot(trail[l].x-trail[l-1].x,trail[l].z-trail[l-1].z);l--}
   let a=trail[l]?.x??x,b=trail[l]?.z??z
   if(d<.81)for(let [ax,bz] of [[1.16,.48],[0,1.21],[-1.21,0],[0,-1.21]]){
    if(can(x+ax,z+bz)){a=x+ax;b=z+bz;break}
   }
   if(photo){a=x+1.08*cos(photo.yaw)+.44*sin(photo.yaw);b=z+.44*cos(photo.yaw)-1.08*sin(photo.yaw)}
   pet.position.set(a,height(a,b),b);pet.visible=true;pet.rotation.y=photo?photo.yaw-.28:walk>.25?atan2(x-a,z-b):-.41
   pet.setBow?.(!!s.pets.bow?.[s.pets.active])
   pet.tick(t,menu?0:walk)
  }
  for(let [i,v] of folk.entries()){
   let a=v.origin.x+(i===3?1:-1)*(3.23+sin(t*.55+i)*1.05),b=v.origin.y+1.53+.77*sin(t*.39+2*i)
   if(i===1){a=-6.58+cos(t*.29)*3.7;b=-.21+.46*sin(t*.71)}
   if(i===0){a=8.317+cos(t*.39)*1.327;b=-1.21+.66*cos(t*.47)}
   if(i>=6){a=v.origin.x+(i%2===0?1:-1)*(3.1+.897*cos(.472*t+i));b=v.origin.y+1.017+sin(.537*t+i)*.5}
   let follows=s.buddy===v.kind
   if(follows){
    let l=trail.length-1,dist=0
    while(l>0&&dist<2.14){dist+=hypot(trail[l].x-trail[l-1].x,trail[l].z-trail[l-1].z);l--}
    a=trail[l]?.x??x;b=trail[l]?.z??z
    if(dist<1.33)for(let [ox,oz] of [[-1.755,0],[1.755,0],[0,1.814],[0,-1.814]]){
     if(can(x+ox,z+oz)){a=x+ox;b=z+oz;break}
    }
   }
   if(follows&&photo){a=x-1.7*cos(photo.yaw);b=z+1.7*sin(photo.yaw)}
   v.n.position.set(a,height(a,b),b);v.n.visible=!intro&&abs(x-a)<18&&abs(z-b)<19
   if(!v.n.visible)continue
   let q=hypot(x-a,z-b)
   v.n.rotation.y=follows&&photo?photo.yaw+.34:q<3.85?atan2(x-a,z-b):sin(i+t*.44)
   v.n.tick(t+i,follows?walk:q<3?.04:.29)
   candidate(a,b,2.78,'Talk to '+v.name,v.kind,i,'villager',.141)
  }
  caches.forEach(([a,b],i)=>{
   let q=map.crates[i];q.visible=!s.cache[i]
   if(q.visible){q.position.y=.088+.049*sin(t*3+i);candidate(a,b,2.3,'Open lost lunchbox','cache',i,'cache')}
  })
  giftBox.visible=!intro&&s.giftDay!==s.day
  if(giftBox.visible){giftBox.rotation.y=sin(t*.9)*.19;candidate(GIFT[0],GIFT[1],2.3,'Open today’s gift','gift',0,'gift')}
  candidate(KITCHEN[0],KITCHEN[1],2.6,'Bake a pie or have tea','kitchen',0,'kitchen')
  candidate(DEPOT[0],DEPOT[1],2.8,'Ride the Jubilee Express','train',0,'train')
  placeProps()
  const goalNow=ctx.goalView?.()||ctx.goal?.()
  const goalSite=goalNow&&site(goalNow[1])
  if(goalSite&&!photo&&!intro){
   const gy=height(goalSite.x,goalSite.y)
   beaconGoal.visible=true;beaconGoal.position.set(goalSite.x,gy+.02,goalSite.y)
   const pulse=.5+.5*sin(t*2.6)
   goalRing.scale.setScalar(.94+.12*pulse);goalRing.material.opacity=.52+.3*pulse
   goalBeam.material.opacity=.16+.14*pulse
   // Screen direction for the HUD goal arrow when the ring is off screen.
   camera.getWorldDirection(guideF)
   guideV.set(goalSite.x-camera.position.x,gy+1.2-camera.position.y,goalSite.y-camera.position.z)
   const behind=guideV.dot(guideF)<0
   aim.set(goalSite.x,gy+1.2,goalSite.y).project(camera)
   const nx=behind?-aim.x:aim.x,ny=behind?-aim.y:aim.y
   goalGuide={x:640+640*nx,y:360-360*ny,on:!behind&&abs(aim.x)<.72&&abs(aim.y)<.62}
  }else{goalGuide=null;beaconGoal.visible=false}
  if(s.projects.orchard)orchards.forEach(([a,b],i)=>candidate(a,b,2.3,s.apples[i]===s.day?'Check tree':'Pick an apple','apple',i,'apple'))
  farmplots.forEach(([a,b],i)=>{
   let planted=s.crops[i],ready=planted&&planted<s.day
   garden[i].visible=!!planted;garden[i].scale.y=ready?1:.48
   candidate(a,b,2.02,ready?'Harvest turnips':planted?'Check turnips':'Plant turnips','crop',i,'crop')
  })
  if(intro)near=null
  else if(!menu&&ctx.hit('Space')){if(near&&!inputMove)ctx.act(near);else jump()}
  task=zone(x,z)
  atmosphere(t,x,z,s,lt,intro,photo,map)
  if(photo||intro)beaconGoal.visible=false
  if(photo)giftBox.visible=false
  wisp(player.position,t,s,photo)
  if(catchNote&&(catchNote.ttl-=dt)<=0)catchNote=null
  const wasBusy=net.busy,swing=ctx.hit('KeyB')
  const caught=net.update(t,dt,!menu&&!ctx.modal&&player.visible,!!swing)
  if(Number.isInteger(caught)&&caught>=0&&caught<16)catchNote=record(ctx,caught)
  else if(swing&&!wasBusy&&!menu&&!ctx.modal&&!net.target){
   ctx.tone(264,.178,'sine',.033,92)
   if(!catchNote)ctx.toast('Get closer to a critter, then swing.')
  }
 }
 return {scene,camera,map,can,folk,player,project,update,warp,net,syncFriends,jump,get jumping(){return jumping},get friends(){return friends},get yaw(){return yaw},get catchNote(){return catchNote},setZoom(d,smooth=false){desiredZoom=max(.681,min(1.375,desiredZoom+d));if(!smooth)zoom=desiredZoom},get near(){return near},get zone(){return task},get goalGuide(){return goalGuide},get time(){return t}}
}
