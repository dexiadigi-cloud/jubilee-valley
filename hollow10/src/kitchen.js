// Valley Kitchen: one-button shared activities (pie bake, tea party, lantern
// walk, picnic lunch, star walk). Every step is one press. In Co-op Valley all
// players step together.
// Alone, the player picks a recipe first and earns a daily talent reward.
import * as T from 'three'
import {txt} from './ui.js'
import {rect,oval,poly,line} from './painter.js'
const {sin,cos,min,max,PI}=Math
const ink='#3b2a3a',cream='#fff6dd',gold='#ffd258',teal='#2f8f86',paper='#fffaf0'
const KINDS=[
  {id:'pie',name:'Apple pie',icon:'pie',color:'#c8563f',accent:'#ffd98a',title:'Valley Kitchen',done:'The pie is warm and the whole street can smell it. Share a slice!',
   steps:['Pick the apples','Roll the dough','Fill the pie','Bake it warm','Share a slice']},
  {id:'tea',name:'Tea party',icon:'tea',color:'#3a8c84',accent:'#ffe3a0',title:'Tea party',done:'The tea is poured and every cup is full. Come and sit down!',
   steps:['Fill the kettle','Warm the cups','Set the table','Pour the tea','Share a biscuit']},
  {id:'lantern',name:'Lantern walk',icon:'lantern',color:'#334680',accent:'#ffd36a',title:'Lantern walk',done:'The lanterns glow all down the lane. Walk home in the light.',
   steps:['Light the lanterns','Open the gate','Walk the lane','Sing a carol','Share the light']},
  {id:'picnic',name:'Picnic lunch',icon:'picnic',color:'#4f9b62',accent:'#ffe3a0',title:'Picnic lunch',done:'The blanket is spread and the basket is open. Everyone has a plate!',
   steps:['Spread the blanket','Open the basket','Share the sandwiches','Pour the lemonade','Save a biscuit for later']},
  {id:'stars',name:'Star walk',icon:'stars',color:'#2f3f7a',accent:'#ffe08a',title:'Star walk',done:'The stars are out over the ridge. Walk home under the sky.',
   steps:['Wait for the stars','Light a torch','Climb the ridge','Name a bright star','Walk home together']}
]
const DAILY_TALENTS=20
export function kitchenKind(id){return KINDS.find(k=>k.id===id)||KINDS[0]}
export function create(ctx){
  const s=ctx.state
  const inv=ctx.kitchenInvite||{id:'pie'}
  ctx.kitchenInvite=null
  const party=!!inv.party
  let sel=max(0,KINDS.findIndex(k=>k.id===inv.id))
  let kind=kitchenKind(inv.id)
  let picking=!party
  const steps=()=>kind.steps.length
  const scene=new T.Scene();scene.background=new T.Color('#3a2a45')
  const camera=new T.OrthographicCamera(-1,1,1,-1,0,1)
  let step=Math.max(0,Math.min(steps()-1,Number.isInteger(inv.step)?inv.step:0)),stepT=0,t=0,done=false,age=0
  function send(st,dn){
    const c=ctx.coop
    if(party&&c&&c.status==='connected'&&c.together)c.togetherStep(kind.id,st,dn)
  }
  function finish(quiet){
    if(done)return
    done=true;age=0
    s.flags.kitchen=(s.flags.kitchen||0)+1
    let bonus=0
    if(s.flags.kitchenDay!==s.day){s.flags.kitchenDay=s.day;s.money=(s.money||0)+DAILY_TALENTS;bonus=DAILY_TALENTS}
    const f=s.faith
    if(f){
      f.postcards=f.postcards||[]
      const zone='Valley Kitchen · '+kind.name
      if(f.postcards.length<60&&!f.postcards.some(p=>p.zone===zone&&p.day===s.day))f.postcards.push({zone,day:s.day})
    }
    ctx.save?.()
    if(!quiet)ctx.celebrate?.(kind.done+(bonus?'   +'+bonus+' talents':''))
    else{
      ctx.tone?.(660,.09,'sine',.05,880)
      if(bonus)ctx.toast?.(kind.name+' is ready!   +'+bonus+' talents')
    }
  }
  function pick(i){
    sel=(i+KINDS.length)%KINDS.length;kind=KINDS[sel]
    if(!picking)return
    picking=false;step=0;stepT=0;done=false;age=0
    ctx.tone?.(520,.09,'sine',.05,700)
    ctx.toast?.(kind.name+': press Space for each step.')
  }
  function advance(){
    if(done){ctx.exit();return}
    const n=steps(),nxt=step+1
    if(nxt>=n){
      step=n-1;stepT=0
      send(nxt,true)
      finish(false)
    }else{
      step=nxt;stepT=0
      ctx.tone(520+nxt*70,.09,'sine',.05,740+nxt*70)
      send(nxt,false)
    }
  }
  function applyTogether(ev){
    if(!ev||ev.id!==kind.id)return
    const n=steps()
    const st=Math.max(0,Math.min(n-1,Number(ev.step)|0))
    if(st>=step){step=st;stepT=0}
    if(ev.done)finish(true)
    age=0
  }
  function update(dt){
    t+=dt;age+=dt
    if(picking){
      if(ctx.hit('Escape')){ctx.exit();return}
      const d=(ctx.hit('KeyD')?1:0)-(ctx.hit('KeyA')?1:0)
      if(d){sel=(sel+d+KINDS.length)%KINDS.length;ctx.tone(430+d*80,.07,'sine',.04,620)}
      if(ctx.hit('Space'))pick(sel)
      return
    }
    stepT=Math.min(1,stepT+dt*3)
    if(ctx.hit('Escape')){ctx.exit();return}
    if(ctx.hit('Space'))advance()
  }
  function drawPie(c,cx,cy,stage){
    if(stage===0){
      for(let i=0;i<5;i++){const x=cx-110+i*55,y=cy+18+sin(i*2.1)*10;oval(c,x,y+24,22,8,'#8a5a44');oval(c,x,y,20,20,i%2?'#d94a3d':'#e7624b');rect(c,x-2,y-22,4,8,'#6d4a33',2)}
    }else if(stage===1){
      oval(c,cx,cy+26,120,20,'#d9b374');oval(c,cx,cy,112,64,'#f3d79a');oval(c,cx,cy-6,90,42,'#ffe9b8')
      rect(c,cx-100,cy-42,200,14,'#c99455',7)
    }else if(stage===2){
      oval(c,cx,cy+26,112,20,'#b2664a',0,'#7f4030',3)
      oval(c,cx,cy,104,58,'#e0904e')
      for(let i=0;i<7;i++){const a=i*PI*2/7;oval(c,cx+cos(a)*54,cy+sin(a)*26,10,7,'#ffd9a0')}
    }else if(stage===3){
      oval(c,cx,cy+34,144,24,'#2f2b3a');rect(c,cx-128,cy-64,256,100,'#5a4a66',26);rect(c,cx-104,cy-40,208,54,'#ffb24d',14);oval(c,cx,cy-12,92,44,'#ffe08a');oval(c,cx,cy-12,70,30,'#ffc35e')
      for(let i=0;i<3;i++)oval(c,cx-40+i*40,cy-84-12*((t*1.4+i*.3)%1),12,8,'#ffffff70')
    }else{
      oval(c,cx,cy+22,132,22,'#e6d2b0');oval(c,cx,cy,110,54,'#f0c37c');
      poly(c,[cx,cy-4,cx-96,cy-22,cx-96,cy+20],'#f6cf8a');poly(c,[cx,cy-4,cx+96,cy-22,cx+96,cy+20],'#f6cf8a')
      oval(c,cx-52,cy+4,30,12,'#c8563f');oval(c,cx+52,cy+4,30,12,'#c8563f');oval(c,cx,cy-8,34,14,'#c8563f')
    }
  }
  function drawKindOf(c,k,cx,cy,stage){
    if(k.icon==='pie'){drawPie(c,cx,cy,stage);return}
    if(k.icon==='tea'){
      rect(c,cx-120,cy+18,240,46,'#8a5a44',16)
      for(let i=0;i<3;i++){
        const x=cx-78+i*78,on=i<=stage
        oval(c,x,cy+16,28,9,'#fff0d0');rect(c,x-22,cy-30+i*4,44,40,on?'#3a8c84':'#e8e2d6',12)
        if(on)for(let m=0;m<2;m++)oval(c,x-8+m*16,cy-48-14*((t*1.2+m*.4)%1),7,5,'#ffffff8a')
      }
      if(stage>=0)oval(c,cx,cy-18,34,26,'#e7d7bb');oval(c,cx,cy-78,16,12,'#4a3a48')
      return
    }
    if(k.icon==='picnic'){
      // Blanket, basket, plates and cups appear one step at a time.
      oval(c,cx,cy+50,172,38,'#e97a6a',0,'#b9544a',3)
      for(let i=0;i<5;i++)line(c,[cx-136+i*68,cy+20,cx-104+i*68,cy+78],'#ffe9cf',5)
      if(stage>=1){
        rect(c,cx-34,cy-40,116,78,'#c98a4a',16,'#8a5a2b',4)
        line(c,[cx-26,cy-10,cx+74,cy-10],'#e6b273',5)
        oval(c,cx-34,cy-32,32,28,'#a96f38')
      }
      if(stage>=2)for(let i=0;i<3;i++){const x=cx-100+i*28;oval(c,x,cy+2,23,13,'#ffe9b8',0,'#c9a36b',2);oval(c,x,cy-4,18,9,'#f6cf8a')}
      if(stage>=3)for(let i=0;i<2;i++){const x=cx+84+i*30;rect(c,x-9,cy-10,18,30,'#fff0d0',6,'#c9a36b',2);line(c,[x,cy-10,x+5,cy-38],'#3a8c84',4)}
      if(stage>=4){oval(c,cx-72,cy+40,25,13,'#e6b273',0,'#b97131',2);for(let i=0;i<3;i++)oval(c,cx-84+i*12,cy+36,6,5,'#b97131')}
      return
    }
    if(k.icon==='stars'){
      // A ridge under a dark sky. The stars come out one by one.
      oval(c,cx,cy+52,176,40,'#2f3a68')
      oval(c,cx-62,cy+42,116,62,'#43508a')
      for(let i=0;i<5;i++){
        const x=cx-124+i*62,y=cy-78-Math.abs(i-2)*9,on=stage>=0&&i<=stage+2
        poly(c,[x,y-12,x+4,y-2,x+14,y,x+4,y+3,x,y+12,x-4,y+3,x-14,y,x-4,y-2],on?'#ffe08a':'#6b6280')
      }
      if(stage>=1){rect(c,cx+42,cy-8,15,54,'#8a5a44',6);oval(c,cx+50,cy-18,19,17,stage>=1?'#ffb24d':'#7d6c8c',0,ink,3)}
      if(stage>=2)for(let i=0;i<3;i++)rect(c,cx-146+i*32,cy+28+i*9,30,12,'#6b4a3a',4)
      if(stage>=3)poly(c,[cx-34,cy+14,cx+32,cy-28,cx+50,cy-4,cx-16,cy+24],'#8fd0e6',ink,3)
      if(stage>=4){oval(c,cx-46,cy+38,17,27,'#f6aa78');oval(c,cx-46,cy+14,14,14,'#f6aa78');for(const d of [-1,1])oval(c,cx-46+d*5,cy+13,2,3,'#2c1b25')}
      return
    }
    for(let i=0;i<3;i++){
      const x=cx-82+i*82,on=stage>=2||i<=stage
      rect(c,x-2,cy-12,4,72,'#6b4a3a',2)
      oval(c,x,cy-36,30,38,on?'#ffd36a':'#8d8296',0,ink,3)
      oval(c,x,cy-58,12,7,ink);rect(c,x-12,cy-34,24,26,on?'#fff2b0':'#6b6280',8)
      if(on)oval(c,x,cy-36,48,48,'#ffd36a33')
    }
    if(stage>=1){rect(c,cx-164,cy+18,328,14,'#7a5a4a',7);for(const d of [-1,1])rect(c,cx+d*144-6,cy+18,12,68,'#7a5a4a',5)}
    oval(c,cx,cy+74,170,18,'#221a30')
  }
  function room(c){
    const W=1280,H=720
    const g=c.createLinearGradient(0,0,0,H)
    g.addColorStop(0,'#3b2a50');g.addColorStop(.65,'#6a4569');g.addColorStop(1,'#b57a62')
    c.fillStyle=g;c.fillRect(0,0,W,H)
    // Warm room: shelves, window and hanging bulbs.
    rect(c,72,150,250,300,'#5b3b57',22)
    for(let i=0;i<3;i++){rect(c,92,205+i*82,210,14,'#7c5472',7);for(let k=0;k<5;k++){const h=34+((i*3+k*2)%3)*14;rect(c,104+k*38,205+i*82-h,24,h,['#e6a24e','#d76a5a','#7fbf8f','#f2d18a','#b488c7'][(i+k)%5],7)}}
    rect(c,900,130,250,220,'#2b3a63',22);rect(c,918,148,214,184,'#6ea7cf',16)
    oval(c,1080,200,30,30,'#fff1b0');for(let i=0;i<6;i++)oval(c,940+(i*67)%190,160+(i*47)%150,2.4,2.4,'#fff6d0')
    line(c,[1025,130,1025,350],'#c9a36a',5);line(c,[900,240,1150,240],'#c9a36a',5)
    rect(c,72,520,1136,200,'#7a4a3a');rect(c,72,520,1136,22,'#a76a4a',8)
    for(let i=0;i<14;i++){const x=110+i*82;oval(c,x,96,9,9,i%2?gold:'#ffb7a0');rect(c,x-2,26,4,66,'#3a2a3a',2)}
  }
  function drawPicker(c){
    const W=1280,n=KINDS.length,top0=164
    rect(c,26,20,310,62,'#221e34d9',24)
    txt(c,'Valley Kitchen',52,45,24,cream,'left','Fat')
    txt(c,'Pick a recipe',52,69,16,'#cfc6dd','left','Body')
    txt(c,'What shall we make today?',640,128,36,cream)
    // Cards shrink and share the row evenly so every recipe fits on screen.
    const gap=min(310,Math.floor(960/n)),cw=min(290,gap-16),k=cw/290
    for(let i=0;i<n;i++){
      const kind=KINDS[i],cx=640+(i-(n-1)/2)*gap,left=cx-cw/2,top=top0,hot=ctx.button(left,top,cw,356,()=>{sel=i;pick(i)})
      const on=i===sel
      rect(c,left,top,cw,356,on?'#fffaf0':'#3a2c4e',26,on||hot?gold:'#7d6c8c',on?5:3)
      c.save();c.translate(cx,top+128);c.scale(k,k)
      oval(c,0,0,112,112,on?'#ffe9c2':'#4c3a63')
      drawKindOf(c,kind,0,0,4)
      c.restore()
      txt(c,kind.name,cx,top+270,min(30,30*k),on?ink:cream,'center','Fat')
      txt(c,kind.steps.length+' steps',cx,top+304,min(18,max(13,18*k)),on?teal:'#c3b5d6','center','Body')
      if(on)txt(c,'Ready',cx,top+336,16,'#8a5a20','center','Fat')
    }
    const over=ctx.button(420,590,440,64,()=>pick(sel))
    rect(c,420,590,440,64,over?gold:'#ffd258',32,'#8a5a20',3)
    txt(c,ctx.touch?'Tap a recipe to start':'Space   Start  '+KINDS[sel].name,640,622,24,ink)
    rect(c,0,676,W,44,'#1e1830cc')
    txt(c,ctx.touch?'Tap a recipe':'A / D   Change recipe',70,700,19,cream,'left','Body')
    if(!ctx.touch)txt(c,'Esc   Leave',1210,700,19,cream,'right','Body')
  }
  function draw(c){
    const W=1280
    room(c)
    if(picking){drawPicker(c);return}
    const n=steps()
    // Title and step dots.
    rect(c,26,20,310,62,'#221e34d9',24)
    txt(c,kind.name,52,45,24,cream,'left','Fat')
    txt(c,party?'Together with friends':'Valley Kitchen',52,69,16,'#cfc6dd','left','Body')
    rect(c,884,20,370,62,'#221e34d9',24)
    txt(c,step<n?kind.steps[step]:'All done!',1069,51,min(24,320/kind.steps[step].length*1.8),gold)
    for(let i=0;i<n;i++){
      const x=640-(n-1)*30+i*60
      oval(c,x,52,17,17,i<=step?gold:'#4a3a58',0,i<=step?ink:'#7d6c8c',2.5)
      if(i<step||done)line(c,[x-6,52,x-1,57,x+7,47],ink,3)
    }
    // The activity scene sits on the table.
    oval(c,640,586,330,56,'#5a3a45')
    drawKindOf(c,kind,640,430,step)
    // Step label and button.
    rect(c,352,600,548,66,paper,28,'#c9a36b',3)
    txt(c,done?kind.done:kind.steps[step],640,633,done?min(22,530/(kind.done.length/1.75)):26,ink)
    if(party){
      const count=(ctx.coop?.peers?.length||0)+1
      const names=(ctx.coop?.players||[]).map(p=>p.label).filter(Boolean)
      txt(c,names.length>1?names.join(' · '):count+' players at the table',640,564,19,'#ffe9bd','center','Body')
    }
    rect(c,0,676,W,44,'#1e1830cc')
    const over=ctx.button(455,600,370,66,advance)
    const hint=done?'Space   Back to the valley':(ctx.touch?'Tap the big card':'Space   '+kind.steps[step])
    rect(c,900,606,320,54,over?gold:'#ffd258',26)
    txt(c,hint,1060,634,min(22,300/hint.length*2.2),ink)
    if(!ctx.touch)txt(c,'Esc   Leave',70,700,19,cream,'left','Body')
    if(!done)txt(c,'One press each step',640,700,18,'#f0dcc0')
  }
  return {scene,camera,update,draw,leave(){},applyTogether,get kind(){return kind.id},get step(){return step},get done(){return done},get party(){return party},get mode(){return 'kitchen'},get picking(){return picking},get sel(){return sel}}
}
