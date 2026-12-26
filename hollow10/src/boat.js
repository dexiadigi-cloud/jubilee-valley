// Stillwater boat: the live shared stage game for Co-op Valley. Every player
// has a line in the same lake. Cast, wait for the bite, and reel in when the
// bobber dips. Every catch adds to the one shared boat total.
import * as T from 'three'
import {txt} from './ui.js'
import {rect,oval,poly,line} from './painter.js'
const {sin,cos,min,max,PI}=Math
const ink='#3b2a3a',cream='#fff6dd',gold='#ffd258',teal='#1f7a8a',paper='#fffaf0',water='#2f7f96'
const LAKE_Y=330,BOBBER_Y=556,WAIT_MIN=.95,WAIT_VAR=.95,BITE_TIME=.9,REST_TIME=.42
const PALETTE=['#2f8f86','#d96e78','#e0a53a','#7d6bc4']
const SKIN=['#f4b58a','#e8a97c','#f7c39b','#dc9a72']
const HAIR=['#5a3524','#3e2c24','#7a4a2a','#2f2a3a']

export function create(ctx){
  const s=ctx.state
  const inv=ctx.boatInvite||{goal:4,caught:{},done:false}
  ctx.boatInvite=null
  const scene=new T.Scene();scene.background=new T.Color('#20364a')
  const camera=new T.OrthographicCamera(-1,1,1,-1,0,1)
  let goal=max(1,Number.isInteger(inv.goal)?inv.goal:4)
  let caught={...(inv.caught||{})}
  let done=!!inv.done,doneT=0,age=0,t=0,bonusAwarded=null
  let phase='ready',wait=0,bite=0,rest=0,cast=0,msg='',msgT=0
  let splashes=[]

  function players(){
    const list=ctx.coop?.players
    if(Array.isArray(list)&&list.length)return list
    return [{id:'you',label:'You',color:PALETTE[0],you:true}]
  }
  function myId(){return ctx.coop?.players?.[0]?.id||players()[0].id||'you'}
  function total(){return Object.values(caught).reduce((a,n)=>a+(Number(n)||0),0)}
  function seatXs(n){
    const gap=n<=1?0:n===2?190:n===3?162:140
    return Array.from({length:n},(_,i)=>640+(i-(n-1)/2)*gap)
  }
  function myLaneX(){
    const xs=seatXs(players().length)
    return xs[0]??640
  }
  function finish(){
    if(done)return
    done=true;doneT=0;phase='ready'
    s.flags=s.flags||{}
    s.flags.boat=(s.flags.boat||0)+1
    let bonus=0
    if(s.flags.boatDay!==s.day){s.flags.boatDay=s.day;s.money=(s.money||0)+20;bonus=20}
    bonusAwarded=bonus
    const f=s.faith
    if(f){
      f.postcards=f.postcards||[]
      const zone='Stillwater boat'
      if(f.postcards.length<60&&!f.postcards.some(p=>p.zone===zone&&p.day===s.day))f.postcards.push({zone,day:s.day})
    }
    ctx.save?.()
    if(bonus)ctx.celebrate?.('The boat is full!   +'+bonus+' talents')
    else{ctx.tone?.(660,.09,'sine',.05,880);ctx.toast?.('The boat is full! A postcard for your album.')}
  }
  function applyBoat(b){
    if(!b||typeof b!=='object')return
    if(Number.isInteger(b.goal)&&b.goal>0)goal=b.goal
    if(b.caught&&typeof b.caught==='object'){
      const next={}
      for(const [id,n] of Object.entries(b.caught)){const v=max(0,Math.floor(Number(n)||0));if(v>0)next[id]=v}
      caught=next
    }
    if(b.done&&!done)finish()
  }
  function ownCatch(){
    if(done)return
    const c=ctx.coop
    if(c&&c.status==='connected'&&c.boat){
      c.boatCatch()
      return
    }
    const id=myId()
    caught={...caught,[id]:(Number(caught[id])||0)+1}
    if(total()>=goal)finish()
  }
  function act(){
    if(done){
      if(doneT>.5)ctx.exit()
      return
    }
    if(phase==='ready'){
      phase='wait';wait=WAIT_MIN+Math.random()*WAIT_VAR;cast=.3
      ctx.tone?.(360,.08,'sine',.05,520)
      splashes.push({x:myLaneX(),y:BOBBER_Y,age:0,ring:true})
      msg='Cast the line. Wait for the bite.';msgT=1.2
    }else if(phase==='bite'){
      phase='rest';rest=.55;cast=0
      splashes.push({x:myLaneX(),y:BOBBER_Y,age:0,fish:true})
      msg='Caught one!';msgT=1.05
      ctx.tone?.(880,.1,'triangle',.06,1180)
      ownCatch()
    }else if(phase==='wait'){
      msg='Wait for the bite…';msgT=.8
    }
  }
  function update(dt){
    t+=dt;age+=dt;msgT=max(0,msgT-dt)
    for(const sp of splashes)sp.age+=dt
    splashes=splashes.filter(sp=>sp.age<1.1)
    if(cast>0)cast=max(0,cast-dt)
    if(done){
      doneT+=dt
      if(ctx.hit('Escape')){ctx.exit();return}
      if(ctx.hit('Space')&&doneT>.5){ctx.exit();return}
      return
    }
    if(ctx.hit('Escape')){ctx.exit();return}
    if(ctx.hit('Space')){act();return}
    if(phase==='wait'){
      wait-=dt
      if(wait<=0){phase='bite';bite=BITE_TIME;ctx.tone?.(740,.09,'sine',.06,900)}
    }else if(phase==='bite'){
      bite-=dt
      if(bite<=0){phase='rest';rest=REST_TIME;msg='It got away. Try again!';msgT=1.2;ctx.tone?.(240,.12,'sine',.04,180)}
    }else if(phase==='rest'){
      rest-=dt
      if(rest<=0){phase='ready';cast=0}
    }
  }
  function ring(c,x,y,rx,ry,col,w){
    c.save();c.beginPath();c.ellipse(x,y,rx,ry,0,0,PI*2);c.strokeStyle=col;c.lineWidth=w;c.stroke();c.restore()
  }
  function cloud(c,x,y,s,col='#fffaf0'){
    oval(c,x,y,42*s,17*s,col);oval(c,x-28*s,y+7*s,26*s,13*s,col);oval(c,x+30*s,y+6*s,28*s,14*s,col)
  }
  function pine(c,x,y,k,tone='#3f7d5e'){
    rect(c,x-3*k,y-18*k,6*k,18*k,'#7a5434',3*k)
    poly(c,[x-19*k,y-12*k,x,y-52*k,x+19*k,y-12*k],tone)
    poly(c,[x-14*k,y-30*k,x,y-66*k,x+14*k,y-30*k],tone)
  }
  function fishShape(c,x,y,k,col,flip=1){
    c.save();c.translate(x,y);c.scale(k*flip,k)
    oval(c,0,0,25,14,col)
    poly(c,[-20,0,-40,-14,-36,14],col)
    oval(c,12,-3,4,4,'#fff9e9');oval(c,13,-3,2,2,ink)
    oval(c,-4,-9,11,5,'#ffffff55',-.4)
    c.restore()
  }
  function room(c){
    const g=c.createLinearGradient(0,0,0,LAKE_Y+40)
    g.addColorStop(0,'#ffe3ae');g.addColorStop(.55,'#a9dcea');g.addColorStop(1,'#8fd0dc')
    rect(c,0,0,1280,LAKE_Y+40,g)
    // Low morning sun and soft clay clouds.
    const sunx=1040,suny=132
    const sg=c.createRadialGradient(sunx,suny,8,sunx,suny,180)
    sg.addColorStop(0,'#fff5c888');sg.addColorStop(1,'#fff5c800')
    c.fillStyle=sg;c.fillRect(sunx-190,suny-190,380,380)
    oval(c,sunx,suny,58,58,'#fff2b4');oval(c,sunx,suny,44,44,'#ffd66a')
    cloud(c,210,112,1.1);cloud(c,560,92,.8);cloud(c,820,140,.7);cloud(c,1180,170,.9)
    for(const [bx,by,k] of [[330,120,.8],[420,140,.55],[700,110,.65]])line(c,[bx-13*k,by,bx,by-8*k,bx+13*k,by],'#fffaf0',3*k)
    // Far hills and pines.
    c.beginPath();c.moveTo(0,LAKE_Y)
    for(let x=0;x<=1280;x+=40)c.lineTo(x,LAKE_Y-38+sin(x*.006+1.3)*26+sin(x*.017)*9)
    c.lineTo(1280,LAKE_Y);c.closePath();c.fillStyle='#7fb08c';c.fill()
    c.beginPath();c.moveTo(0,LAKE_Y)
    for(let x=0;x<=1280;x+=40)c.lineTo(x,LAKE_Y-16+sin(x*.008+.4)*18)
    c.lineTo(1280,LAKE_Y);c.closePath();c.fillStyle='#568f66';c.fill()
    for(const [px,py,k] of [[70,LAKE_Y-22,1.1],[130,LAKE_Y-16,.85],[1160,LAKE_Y-22,1.2],[1210,LAKE_Y-16,.9],[1060,LAKE_Y-14,.75],[240,LAKE_Y-14,.7]])pine(c,px,py,k)
    // The lake.
    const wg=c.createLinearGradient(0,LAKE_Y,0,720)
    wg.addColorStop(0,'#96d5de');wg.addColorStop(.32,'#4b9db0');wg.addColorStop(1,'#1f5f78')
    rect(c,0,LAKE_Y,1280,720-LAKE_Y,wg)
    line(c,[0,LAKE_Y,1280,LAKE_Y],'#d8f2f6',3)
    for(let k=0;k<9;k++){
      const y=LAKE_Y+34+k*38
      c.save();c.globalAlpha=.16+.05*sin(k*1.7)
      c.beginPath();c.moveTo(0,y)
      for(let x=0;x<=1280;x+=40)c.lineTo(x,y+sin(x*.02+t*.6+k)*4)
      c.lineWidth=4;c.strokeStyle='#eaf8fb';c.stroke();c.restore()
    }
    // Warm sun reflection.
    for(let k=0;k<7;k++){
      const y=LAKE_Y+28+k*30,w=90-k*7+sin(t*1.2+k)*8
      c.save();c.globalAlpha=.22-.012*k;oval(c,sunx-40-k*18,y,w,4.5,'#ffe9a0');c.restore()
    }
    // Lily pads and reeds at the edges.
    for(const [x,y,r] of [[130,522,32],[176,548,24],[1212,540,30],[1166,566,22],[120,640,26],[1234,632,28]]){
      oval(c,x,y,r,r*.42,'#3d8f6a',0,'#2a6a52',3)
      oval(c,x-6,y-4,r*.55,r*.22,'#63b37c')
      if((x+y)%3===0)oval(c,x+8,y-8,7,7,'#ffd7e0');oval(c,x+8,y-10,3,3,'#ffd258')
    }
    for(const [x,y,s] of [[58,600,1],[1248,594,1],[92,566,.75],[1214,520,.7]]){
      for(const d of [-14,0,16]){
        line(c,[x+d*s,y,x+d*s+6*s,y-72*s],'#5c9a58',5*s)
        oval(c,x+d*s+6*s,y-74*s,6*s,16*s,'#8a6a3a',.2)
      }
    }
    // A wooden jetty at the bottom right for depth.
    poly(c,[1010,720,1080,652,1240,652,1280,690,1280,720],'#8a5a3a')
    for(let k=0;k<5;k++)line(c,[1030+k*56,720,1092+k*44,656],'#6d4429',3)
    line(c,[1076,652,1244,652],'#c58a54',7)
  }
  function fisher(c,cx,cy,p,i,isMe){
    const body=p.color||PALETTE[i%PALETTE.length]
    const bob=sin(t*1.6+i*.9)*2
    const y=cy+bob
    // Little clay fisher: round head, hair cap, jumper in player color.
    c.save();c.translate(cx,y)
    oval(c,0,44,34,11,'#1c4a5e55')
    rect(c,-25,-14,50,54,body,20)
    rect(c,-24,-12,48,14,body,8)
    oval(c,-11,-32,5,5,'#ffffff55')
    // Arms.
    line(c,[-22,2,-38,20],body,13);line(c,[22,2,34,12],body,13)
    oval(c,-40,21,8,8,SKIN[i%SKIN.length]);oval(c,36,13,8,8,SKIN[i%SKIN.length])
    // Head.
    oval(c,0,-32,23,22,SKIN[i%SKIN.length])
    oval(c,-23,-32,5,6,SKIN[i%SKIN.length]);oval(c,23,-32,5,6,SKIN[i%SKIN.length])
    // Hair cap or small cap in a darker player color.
    c.beginPath();c.arc(0,-36,24,PI*1.04,PI*1.96);c.closePath();c.fillStyle=HAIR[i%HAIR.length];c.fill()
    oval(c,-19,-47,11,8,HAIR[i%HAIR.length],-.3);oval(c,17,-48,10,7,HAIR[i%HAIR.length],.3)
    // Face.
    oval(c,-8,-29,3.2,4.2,ink);oval(c,8,-29,3.2,4.2,ink)
    oval(c,-13,-23,4.5,3,'#f08a7a88');oval(c,13,-23,4.5,3,'#f08a7a88')
    c.strokeStyle='#8a3d3d';c.lineWidth=2.2;c.beginPath();c.arc(0,-24,5,.2,PI-.2);c.stroke()
    c.restore()
    // Fishing rod and line to the bobber.
    const rodY=y-8,x0=cx+30,ex=cx+92,ey=y-92
    line(c,[cx+18,y+8,ex,ey],'#6d4429',5)
    line(c,[ex,ey,cx,BOBBER_Y],'#e9e2d2aa',1.8)
  }
  function bobber(c,x,i,isMe){
    let by=BOBBER_Y+sin(t*2.2+i*1.1)*2
    let dip=0
    if(isMe&&phase==='bite')dip=sin(t*22)*7+7
    if(isMe&&phase==='wait')dip=sin(t*4)*1.5
    if(isMe&&phase==='rest')by=BOBBER_Y
    oval(c,x,BOBBER_Y+6,18,6,'#16465b55')
    line(c,[x,by-16,x,by],'#fffaf0',2.5)
    oval(c,x,by+dip,9,9,'#e84f4f',0,'#fffaf0',2.5)
    oval(c,x,by+dip-4,7,4,'#fffaf0')
    oval(c,x,by+dip+7,5,3,'#b83434')
    if(isMe&&phase==='bite'){
      const r=16+6*sin(t*14)
      ring(c,x,by+dip+8,r*2.4,r*.7,'#ffe27a88',3)
      oval(c,x,by+dip-32,15,15,gold,0,ink,3)
      txt(c,'!',x,by+dip-32,24,ink)
    }else if(isMe&&phase==='wait'){
      ring(c,x,by+14,18+3*sin(t*3),5,'#d8f4fb66',2)
    }
  }
  function label(c,cx,topY,p,n,i,isMe){
    const name=isMe?'You':(p.label||'Friend')
    const text=name+' · '+n
    c.save();c.font='19px Fat,sans-serif'
    const w=c.measureText(text).width+46
    rect(c,cx-w/2,topY,w,34,'#221e34d9',17,'#ffffff45',1.5)
    oval(c,cx-w/2+17,topY+17,6,6,p.color||PALETTE[i%PALETTE.length])
    txt(c,text,cx+8,topY+17,19,cream)
    c.restore()
  }
  function boat(c){
    const ps=players(),n=ps.length,xs=seatXs(n)
    const half=(n<=1?150:(n-1)*(xs[1]-xs[0])/2+112)
    const bx=640-half,by=474,bw=half*2,bh=104
    // Hull.
    poly(c,[bx-18,by-8,bx+bw+18,by-8,bx+bw-16,by+72,bx+26,by+88,bx+6,by+66],'#b5743f',ink,5)
    poly(c,[bx+8,by+12,bx+bw-8,by+12,bx+bw-22,by+62,bx+30,by+74],'#cf8d4f')
    for(let k=0;k<5;k++)line(c,[bx+44+k*80,by+30,bx+30+k*80,by+66],'#a8683a',4)
    rect(c,bx-20,by-20,bw+40,20,'#8a5a36',10,ink,4)
    rect(c,bx+12,by-8,bw-24,10,'#e0a869',5)
    // Seats, fishers, rods and bobbers behind the near gunwale.
    ps.forEach((p,i)=>{
      const isMe=i===0||!!p.you
      fisher(c,xs[i],by-40,p,i,isMe)
      label(c,xs[i],by-158,p,Number(caught[p.id])||0,i,isMe)
    })
    // Near gunwale in front of the fishers.
    rect(c,bx-16,by+20,bw+32,18,'#d99b5c',9,ink,4)
    rect(c,bx-8,by+22,bw+16,5,'#f0b97b',2)
    ps.forEach((p,i)=>{
      const isMe=i===0||!!p.you
      bobber(c,xs[i],i,isMe)
    })
  }
  function splashesDraw(c){
    for(const sp of splashes){
      const u=sp.age/1.1
      if(sp.ring){
        c.save();c.globalAlpha=max(0,1-u)
        ring(c,sp.x,sp.y+4,20+u*70,6+u*22,'#eaf8fb',3)
        ring(c,sp.x,sp.y+4,10+u*44,3+u*13,'#eaf8fb88',2)
        c.restore()
      }
      if(sp.fish){
        const fy=sp.y-(50*sin(u*PI)||0)
        c.save();c.globalAlpha=u<.85?1:(1-u)/.15
        fishShape(c,sp.x,fy,1+sin(u*PI)*.25,'#ffb04d',1)
        ring(c,sp.x,sp.y+4,22+u*90,7+u*30,'#eaf8fb',3)
        c.restore()
      }
    }
  }
  function drawScore(c){
    rect(c,24,20,330,70,'#221e34d9',24)
    txt(c,'Stillwater boat',51,45,25,cream,'left','Fat')
    txt(c,'Co-op Valley · fill the boat together',51,70,15,'#cfc6dd','left','Body')
    rect(c,806,20,386,70,'#fffaf0f2',24,'#e6d5ae',2)
    // One fish mark per needed catch.
    const n=min(goal,12),startX=842,dotGap=min(26,184/Math.max(1,n))
    for(let i=0;i<n;i++){
      const on=i<total()
      oval(c,startX+i*dotGap,55,9,9,on?teal:'#efe4cc',0,on?teal:'#cdbc9b',2)
      if(on)oval(c,startX+i*dotGap-2,53,3,3,'#ffffff88')
    }
    txt(c,total()+' of '+goal+' fish',1176,55,24,ink,'right','Fat')
  }
  function drawDone(c){
    rect(c,0,0,1280,720,'#12203066')
    rect(c,250,128,780,470,paper,32,'#e6cf9f',4)
    txt(c,'The boat is full!',640,196,50,ink,'center','Title')
    fishShape(c,545,250,1.35,'#ffb04d');fishShape(c,640,250,1.6,'#4bb3c4',-1);fishShape(c,735,250,1.35,'#f08a7a')
    const ps=players(),n=ps.length,top=300,rowH=min(48,190/n)
    ps.forEach((p,i)=>{
      const isMe=i===0||!!p.you
      rect(c,350,top+i*rowH,580,rowH-8,'#f7eedb',14)
      oval(c,382,top+i*rowH+(rowH-8)/2,9,9,p.color||PALETTE[i%PALETTE.length])
      txt(c,isMe?'You':p.label||'Friend',404,top+i*rowH+(rowH-8)/2,24,ink,'left','Fat')
      txt(c,(Number(caught[p.id])||0)+(Number(caught[p.id])===1?' fish':' fish'),900,top+i*rowH+(rowH-8)/2,23,teal,'right','Fat')
    })
    const note=bonusAwarded?'+20 talents today · A postcard for your album':'A postcard for your album · +20 talents again tomorrow'
    txt(c,note,640,top+n*rowH+32,21,'#6c5b4a','center','Body')
    const hover=ctx.button(450,512,380,60,act)
    rect(c,450,512,380,60,hover?gold:'#ffd258',30,'#8a5a20',3)
    txt(c,doneT>.5?(ctx.touch?'Tap to go back':'Space   Back to the valley'):'Well done!',640,543,25,ink)
    txt(c,'Each press moves the same boat for everyone.',640,643,20,'#eaf4f8','center','Body')
  }
  function draw(c){
    if(ctx.portrait)return
    room(c)
    boat(c)
    splashesDraw(c)
    drawScore(c)
    if(done){drawDone(c);return}
    if(msgT>0&&msg)txt(c,msg,640,612,23,cream,'center','Fat',5,'#12303d')
    // Wave hint over the water.
    txt(c,'Cast, wait for the bite, then reel in!',640,86,24,cream,'center','Fat',5,'#17465a')
    const n=players().length,counts=players().map(p=>(Number(caught[p.id])||0))
    const mineCount=counts[0]||0
    if(mineCount)txt(c,'Your line: '+mineCount+' caught',40,632,18,cream,'left','Body')
    rect(c,0,650,1280,70,'#16323ecc')
    const hot=phase==='bite'
    const label=phase==='ready'?(ctx.touch?'Tap to cast the line':'Space   Cast the line'):phase==='wait'?'Wait for the bite…':phase==='bite'?(ctx.touch?'Tap now! Reel it in!':'Now!  Reel it in!'):'Nice try — get ready'
    const over=ctx.button(400,658,480,56,act)
    const btnFill=hot?(sin(t*10)>0?gold:'#ffe28a'):phase==='ready'?(over?'#ffe28a':'#ffd258'):'#f5e9d2'
    rect(c,400,658,480,56,btnFill,28,'#8a5a20',3)
    txt(c,label,640,687,24,ink)
    if(!ctx.touch)txt(c,'Space or click: cast, then reel when it bites.',40,688,18,cream,'left','Body')
    if(!ctx.touch)txt(c,'Esc   Leave',1240,688,18,cream,'right','Body')
  }
  return {scene,camera,update,draw,leave(){done=true},applyBoat,
    get done(){return done},get caught(){return {...caught}},get goal(){return goal},
    get phase(){return phase},get mode(){return 'boat'},get party(){return true}}
}
