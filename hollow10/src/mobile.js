// A touch viewport uses the game's own 3D camera. Actions and hit regions are
// registered together in logical pixels, independent of the render resolution.
import {txt} from './ui.js'
import {rect,oval,line,icon,wrap,speechStrip} from './painter.js'
import {textScale} from './access.js'
import {caption} from './voice.js'
import {phoneMenu,fullMenu} from './pocket.js'
import {porch,roam,bag,toast} from './roam.js'
import {disk,shade,face,mark,chip,dusk,paper,honey,mint,pine} from './touchart.js'
const {max,min,hypot,PI}=Math
const titles={
 credits:['Credits','A Jubilee Valley game built on an open foundation.','Back'],
 keepsakes:['Keepsakes','Answered prayers, feast cards and postcards.','Back'],
 controls:['Controls','Tap, drag and use the buttons on the screen.','Back'],
 grove:['Chop or Stop','Chop a log when it lands. Leave the little chicks alone.','Chop'],museum:['Aquarium','Browse with the pad or toss a snack to your fish.','Feed'],lodge:['Hot Springs','Warm water and a quiet rest at Cedar Springs.','Soak'],market:['Market Row','Browse hats with left and right. Spin the model with up and down.','Choose'],wheel:['Jubilee Pier','Change who rides with you and light up the sky.','Spark'],hall:['Heritage Hall','Choose a shelf, then drag the specimen to turn it around.','Inspect'],diner:['The Welcome Table','Choose an ingredient and add it to the stack.','Start'],
 flight:['Lantern Flight','Steer through the glowing hoops.','Launch'],mine:['Salt Mine','Walk toward a seam. Hold Dig to break through.','Dig'],fish:['Stillwater Lake','Tap at the bite. Hold to reel, release to ease tension.','Cast'],coast:['Gullwing Pier','Tap at the bite. Hold to reel, release to ease tension.','Cast'],deep:['Stillwater Cave','Tap at the bite. Hold to reel, release to ease tension.','Cast'],stage:['Lamplight Hall','Pick a soloist and tap the beat.','Dance'],race:['Harvest Hill','Steer with the pad. Use turbo on the straightaways.','Turbo'],pinball:['Lantern Ball','Use the left and right arrows or tap to flip both.','Flip'],karaoke:['Sing along','Watch the rings and tap to the beat.','Sing'],fair:['Picnic grounds','Tap as each note meets the gold ring.','Sing'],bowl:['Lamplight Lanes','Choose a direction, set spin and time your throw.','Roll'],home:['Home sweet home','Choose a row, preview styles and confirm.','Select'],cart:['Rail Run','Change tracks with the pad. Tap to jump.','Jump'],popcorn:['Popcorn Cart','Steer the tub with the pad or drag on the screen.','Play'],golf:['Glow Putt','Left and right aim. Up and down adjust power.','Putt'],smith:['Caleb’s Forge','Help Caleb build his projector. Follow the work order.','Select'],cinema:['The Story Hall','Choose a Bible story and read it together.','Read'],clock:['Last Punch Clock','Choose a part and follow the clue.','Select'],freight:['Valley Freight','Select a switch and tap to flip it. Choose Send to depart.','Flip'],foundry:['Moonstone Forge','Heat the stone and strike on the gold marks.','Strike'],rescue:['Lantern Rescue','Select a friend and decide who joins your walk.','Select'],
 journal:['Miner’s journal','Switch pages with the arrows or save a copy below.','Close'],neighbors:['Neighbors','Choose a neighbor and tap to visit or walk together.','Visit'],projects:['Meeting House','Choose a town project and check the cost.','Build'],shop:['The Mercantile','Choose a sale or an upgrade with the pad.','Select'],photo:['Postcard studio','Turn with left and right. Zoom with up and down.','Save'],chat:['Around town','Tap to continue the conversation.','Next']
}
export function handheld(ctx,renderer,autoWidth,canvas,pointers,hit,reset){
 const main=canvas.parentElement,gl=renderer.domElement
 let W=720,H=1280,portrait=false,last='',points=[],free=true,x=0,y=0,stickX=0,stickY=0,radius=0,frameTop=0
 const media=matchMedia('(pointer:coarse)')
 const key='jubilee.graphics.1',modes=['Auto','HD','Ultra']
 const gpu=renderer.getContext()
 const limit=min(gpu.getParameter(gpu.MAX_RENDERBUFFER_SIZE),...gpu.getParameter(gpu.MAX_VIEWPORT_DIMS))
 let quality=0,normal=0
 try{quality=max(0,modes.indexOf(localStorage.getItem(key)))}catch{}
 function setQuality(index){
  quality=index;level=samples=elapsed=0;last=''
  try{localStorage.setItem(key,modes[index])}catch{}
  resolution()
 }
 function qualityNext(){
  setQuality((quality+1)%modes.length)
  ctx.tone(540+quality*110,.08,'sine',.045,695+quality*110)
  if(!ctx.intro)ctx.toast('Graphics   ·   '+modes[quality])
 }
 // A driver which runs out of memory should not keep retrying Ultra on boot.
 gl.addEventListener('webglcontextlost',()=>{if(quality)setQuality(0)})
 // Change the 3D resolution only after a sustained change in frame time.
 // The overlay and its hit targets always keep their own resolution.
 let stick=null,frameHeight=405,signature='',level=0,samples=0,elapsed=0
 function pace(dt){
  if(quality||!ctx.touch||ctx.modal||document.hidden||!dt||dt>.25){
   samples=elapsed=0;return
  }
  elapsed+=dt
  if(++samples<42)return
  const average=elapsed/samples
  if(average>.038&&level<2)level++
  else if(average<.020&&level>0)level--
  samples=elapsed=0
 }
 function measure(){
  const sig=innerWidth+'/'+innerHeight+'/'+media.matches+'/'+ctx.touch+'/'+devicePixelRatio
  if(sig===signature)return
  signature=sig
  portrait=(media.matches||ctx.touch||innerWidth<=600)&&innerHeight>innerWidth
  ctx.portrait=portrait
  if(portrait)ctx.touch=true
  document.body.classList.toggle('hand',portrait)
  const b=main.getBoundingClientRect()
  H=ctx.phoneH=Math.round(W*b.height/b.width)
  if(!portrait)H=ctx.phoneH=720
  normal=autoWidth()
  resolution()
  points=[];clear();reset();last=''
 }
 function resolution(){
  // Lettering and the touch layer retain their resolution when the 3D
  // buffer steps down. Match HiDPI displays up to the selected pixel budget.
  const width=portrait?W:1280,cap=quality===2?(ctx.touch?2:3):1.65
  const scale=max(1,min(cap,main.getBoundingClientRect().width*devicePixelRatio/width))
  const w=Math.round(width*scale),h=Math.round(H*scale)
  if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h}
  canvas.getContext('2d').setTransform(canvas.width/width,0,0,canvas.height/H,0,0)
 }
 function layout(){
  const name=ctx.modal?.name||ctx.activity
  free=!name||['guide','photo','chat','pocket'].includes(name)||fullMenu(name)||!!ctx.stage?.portrait
  ctx.stage?.portrait?.layout(portrait?720:1280,portrait?H:720)
  const f=ctx.stage,theater=name==='cinema',hall=portrait&&theater&&!f.flat&&H>970
  const key=portrait+'/'+H+'/'+free+'/'+level+'/'+theater+'/'+hall
  if(theater){
   const cam=f.camera
   if(hall){
    const span=f.mode==='movie'&&f.seat===2?1090:1000
    frameHeight=Math.min(885,Math.round(H*.561))
    cam.setViewOffset(1280,720,(1280-span)/2,-170,span,frameHeight*span/720)
   }else if(cam.view?.enabled)cam.clearViewOffset()
  }
  if(last!==key){
   last=key
   const tall=portrait&&free
   frameTop=portrait&&!free?max(90,min(228,Math.round((H-690)*.237))):0
   if(hall)frameTop=0
   else frameHeight=405
   gl.style.top=frameTop/H*100+'%'
   gl.style.height=portrait&&!free?(frameHeight/H*100)+'%':'100%'
   const ratio=tall?H/W:portrait?frameHeight/720:9/16
   // Keep mobile costs bounded even in a tall cinema or split-screen window.
   // Landscape HD and Ultra are 1080p and 2160p (1440p on touch displays).
   const wide=quality===1?1920:ctx.touch?2560:3840
   const target=quality?(tall?(quality===1?1080:1296):wide):(tall?min(780,normal):normal)*[1,.82,.68][level]
   const budget=ctx.touch?2560*1440:3840*2160
   const cap=min(Math.sqrt(budget/ratio),limit,limit/ratio)
   const renderW=max(2,2*min(Math.round(target/2),Math.floor(cap/2)))
   const renderH=Math.round(renderW*ratio)
   if(gl.width!==renderW||gl.height!==renderH)renderer.setSize(renderW,renderH,false)
  }
  ctx.theaterH=hall?frameHeight*16/9:720
  if(ctx.activity==='guide')ctx.stage.position()
 }
 function coords(e){
  const b=canvas.getBoundingClientRect()
  x=(e.clientX-b.left)*(portrait?W:1280)/b.width;y=(e.clientY-b.top)*H/b.height
 }
 function locate(e){
  coords(e);ctx.pointer.x=free?x:x*16/9;ctx.pointer.y=free?y:(y-frameTop)*16/9
 }
 function clear(){
  stick=null;ctx.axis=null;points=[]
 }
 function walking(){return !ctx.modal&&!ctx.activity&&!ctx.intro}
 function owns(){return portrait||ctx.touch&&(walking()||ctx.modal?.name==='pocket'||ctx.activity==='vale')}
 function axes(e){
  if(!stick||stick.id!==e.pointerId)return
  const {r}=stick
  let dx=x-stick.x,dz=y-stick.y,d=hypot(dx,dz)
  if(d>r*1.3&&stick.free){
   stick.x=x-dx*r/d;stick.y=y-dz*r/d
   dx=x-stick.x;dz=y-stick.y;d=r
  }
  const a=['stick']
  stick.dx=dx/max(d,r);stick.dy=dz/max(d,r)
  if(stick.free){
   const scale=min(1,max(0,(d/r-.11)/.79))/(d||1)
   ctx.axis={x:dx*scale,z:dz*scale}
  }else if(d>r*.16){
   if(Math.abs(dx)>d*.36)a.push(dx>0?'KeyD':'KeyA')
   if(Math.abs(dz)>d*.36)a.push(dz>0?'KeyS':'KeyW')
   for(let k of a)if(k!=='stick'&&!pointers.get(e.pointerId)?.includes(k))hit.add(k)
  }
  pointers.set(e.pointerId,a)
 }
 function press(e){
  if(!owns()||ctx.radioOpen)return false
  coords(e)
  for(let j=points.length-1;j>=0;j--){
   const [a,b,w,h,fn]=points[j]
   if(x<a||y<b||x>=a+w||y>=b+h)continue
   if(fn==='stick'){
    if(!stick){stick={id:e.pointerId,x:stickX,y:stickY,r:radius,free:false};axes(e)}
   }else if(typeof fn==='string'){
    hit.add(fn);pointers.set(e.pointerId,[fn])
   }else fn()
   return true
  }
  if(walking()||ctx.activity==='vale'&&['ready','play'].includes(ctx.stage.mode)){
   if(!stick){stick={id:e.pointerId,x,y,r:90,free:true};axes(e)}
   return true
  }
  if(ctx.activity==='guide'||ctx.stage?.portrait)return false
  return free||y<frameTop||y>frameTop+frameHeight
 }
 function move(e){
  if(!stick||stick.id!==e.pointerId)return false
  coords(e);axes(e);return true
 }
 function release(e){
  if(stick?.id===e.pointerId){stick=null;ctx.axis=null}
 }
 function begin(c){if(!free){c.translate(0,frameTop);c.scale(.5625,.5625)}}
 function draw(c,flash){
  drawPhone(c,flash)
  if(!(portrait&&ctx.activity==='cinema'))speechStrip(c,caption(),portrait?360:640,portrait?H-26:700,portrait?640:900)
 }
 function drawPhone(c,flash){
  points=[]
  const s=ctx.state,w=ctx.world,name=ctx.modal?.name||ctx.activity,f=ctx.stage,width=portrait?720:1280
  const tap=(x,y,w,h,fn)=>{points.push([x,y,w,h,fn]);return false}
  const pill=(x,y,w,h,t,fn,fill=paper,size=29,fg=dusk,g='')=>{
   chip(c,x,y,w,h,t,fill,size,fg,g);tap(x,y,w,h,fn)
  }
  function round(x,y,r,id,fn,col=paper,fg=dusk){
   disk(c,x,y,r,id,col,fg)
   const rr=max(r+7,45)
   tap(x-rr,y-rr,rr*2,rr*2,fn)
  }
  function header(title='',cy=68){
   round(66,cy,38,'back','Escape')
   round(654,cy,38,s.muted?'mute':'sound',name==='cinema'?f.mute:ctx.mute)
   if(title){
    c.save();c.shadowColor='#21152caa';c.shadowBlur=7;c.shadowOffsetY=3
    txt(c,title,360,cy+1,min(36,718/title.length),paper);c.restore()
   }
  }
  function thumb(cx,cy,r,fixed){
   const active=stick&&!!stick.free!==!!fixed
   if(!fixed&&active){cx=stick.x;cy=stick.y}
   c.save()
   c.globalAlpha=active?1:fixed?.94:.58
   const dx=active?stick.dx:0,dy=active?stick.dy:0
   oval(c,cx,cy,r,r,'#201b3460',0,'#fff6dcab',3.5)
   if(active||fixed)for(let i=0;i<4;i++){
    c.save();c.translate(cx,cy);c.rotate(Math.PI*.5*i)
    line(c,[r*.69,-10,r*.78,0,r*.69,10],paper,5)
    c.restore()
   }
   oval(c,cx+dx*r*.55,cy+dy*r*.55,r*.392,r*.392,active?honey:'#fff8e2df',0,'#fff6dcaf',2)
   c.restore()
   if(fixed){
    stickX=cx;stickY=cy;radius=r
    tap(cx-r-20,cy-r-20,r*2+40,r*2+40,'stick')
   }
  }
  function controls(cy,r,label){
   thumb(143,cy,r,true)
   const size=r*.78,pressed=ctx.held('Space'),y=cy+(pressed?4:0)
   face(c,577-size,y-size+6,size*2,size*2,'#bf6a33',size,5)
   oval(c,577,y,size,size,pressed?mint:honey)
   oval(c,577,y-4,size-6,size-8,pressed?'#a9f1d9':'#ffdc80')
   txt(c,label,577,y+1,min(size*.54,size*2.62/label.length),dusk)
   tap(577-size-14,cy-size-14,size*2+28,size*2+28,'Space')
  }
  if(ctx.intro&&!fullMenu(name)){porch(ctx,c,H,tap);return}
  if(['glide','stars','vinyl','porch','onAir'].includes(name)){f.portrait.draw(c,tap);return}
  if(name==='vale'){f.portrait.draw(c,tap,thumb);return}
  if(name==='guide')return
  if(name==='pocket'){c.save();c.globalAlpha=ctx.menuOpacity();bag(ctx,c,width,H,tap);c.restore();return}
  if(fullMenu(name)){
   phoneMenu(ctx,c,H,pill,tap)
   if(flash&&!flash.hint)toast(c,720,H-207,flash.text)
   return
  }
  if(!name){
   roam(ctx,c,width,H,tap,flash,()=>thumb(132,H-140,78,false),ctx.held)
   return
  }
  if(f?.portrait){
   f.portrait.draw(c,tap)
   if(f.water)return
   const isMine=name==='mine',lens=isMine&&f.lensStep>=0
   const label=isMine?(lens?'Enoch’s lens':f.amber?'Amber pocket':'Gallery '+(s.mine.depth+1)):titles[name][0]
   header(['pinball','flight'].includes(name)?'':label)
   if(isMine&&!f.amber&&!lens)controls(H-155,103,f.actionLabel)
  }else if(name==='chat'){
   const u=ctx.modal,acts=u.actions?.length?u.actions:null
   const fs=min(32,max(25,H*.031)),lines=Math.ceil(u.text.length*fs*.55/580)
   const h=min(H-64,max(acts?470:330,(acts?430:225)+lines*fs*1.29))
   shade(c,H-h-150,150+h,'#211b3600','#211b3690')
   face(c,26,H-h,668,h-32,paper,52,8)
   txt(c,u.title,75,H-h+70,41,pine,'left')
   if(u.pages?.length)txt(c,(u.i+1)+' of '+u.pages.length,640,H-h+70,24,pine,'right','Body')
   wrap(c,u.text,76,H-h+140,560,fs,dusk,fs*1.23)
   if(acts){
    const by=H-32-2*72-18
    face(c,70,by,580,72,acts.length>1?honey:pine,36,4)
    txt(c,acts[0].label,360,by+37,min(30,760/Math.max(8,acts[0].label.length)),acts.length>1?dusk:paper)
    tap(60,by-6,600,84,acts[0].fn)
    if(acts.length>1){
     const by2=H-32-72-12
     face(c,70,by2,580,72,paper,36,3)
     txt(c,acts[1].label,360,by2+37,30,dusk)
     tap(60,by2-6,600,84,acts[1].fn)
    }
   }else{
    disk(c,613,H-106,39,'next',honey)
    tap(0,0,720,H,ctx.choose)
   }
  }else if(name==='photo'){
   const u=ctx.modal
   shade(c,H-328,222,'#19152e00','#19152e7d')
   round(66,68,38,'back','Escape')
   round(654,68,38,'frame','KeyF',u.frame?honey:paper)
   for(let [x,k,angle] of [[116,'KeyA',0],[608,'KeyD',PI],[360,'KeyW',PI*.5],[360,'KeyS',-PI*.5]]){
    const y=x===360?(k==='KeyW'?184:H-337):H*.53
    c.save();c.translate(x,y);c.rotate(angle);disk(c,0,0,37,'back','#2418316d',paper);c.restore()
    tap(x-48,y-48,96,96,k)
   }
   pill(54,H-232,167,73,'Pose','KeyQ')
   pill(499,H-232,167,73,'Reset',()=>{u.yaw=0;u.zoom=1;u.pose=0})
   oval(c,360,H-196,76,76,'#fff5ec53',0,paper,6)
   oval(c,360,H-196,61,61,paper)
   tap(277,H-279,166,166,'Space')
  }else{
   const top=frameTop,below=top+frameHeight,space=H-below
   const info=titles[name]||['Jubilee Valley','Tap the scene to play.','Select']
   const theater=name==='cinema'
   const topHue=theater?'#421a31':'#2a2945',under=theater?'#241322':'#201c36'
   // Extend the color of the stage into the control area, using a tiny
   // cached thumbnail as a backdrop. Keep the actual play surface sharp.
   if(theater){
    if(top)shade(c,0,top,under,topHue)
    else shade(c,0,137,'#1a0d23ca','#1a0d2300')
    shade(c,below,space,topHue,under)
    if(!top)shade(c,below-100,100,'#421a3100',topHue)
   }else{
    if(!f.reflection){
     const v=document.createElement('canvas');v.width=16;v.height=9
     v.getContext('2d').drawImage(gl,0,0,16,9);f.reflection=v
    }
    c.save();c.beginPath();c.rect(0,0,720,top);c.rect(0,below,720,space);c.clip()
    c.drawImage(f.reflection,0,0,720,H)
    shade(c,0,H,'#171426a6','#191529ea');c.restore()
   }
   header(info[0],top?top/2:68)
   if(theater)showtime(c,ctx,below,H,pill,tap,round)
   else{
    const r=min(110,space*.268),cy=H-r-48,avail=space-r*2-54
    const middle=below+avail/2
    if(name==='diner'&&f.phase==='play'&&avail>224){
     const bh=min(111,(avail-45)/2)
     for(let i=0;i<4;i++)pill(37+331*(i%2),middle-bh-5+(bh+12)*Math.floor(i/2),315,bh,['Patty','Cheese','Tomato','Lettuce'][i],()=>f.serveItem(i),i===f.tray?honey:paper)
    }else{
     if(avail>116){
      const t=info[1],extra=name==='home'&&s.show.premiere
      const lines= t.length>34?2:1
      const sz=min(34,max(25,avail*.177))
      const arr=[],words=t.split(' ')
      c.font=(sz*textScale())+'px Body,sans-serif'
      let row=''
      for(const a of words){if(c.measureText(row+' '+a).width>566){arr.push(row);row=''}row+=row?' '+a:a}
      if(row)arr.push(row)
      arr.forEach((a,i)=>txt(c,a,360,middle+(i-(arr.length-1)/2)*sz*1.2-(extra?46:0),sz,paper,'center','Body'))
      if(extra&&avail>164)pill(179,middle+18,362,72,'Story room','KeyC',mint,28,dusk,'cinema')
     }
    }
    controls(cy,r,name==='diner'&&f.phase==='play'?'Stack':info[2])
   }
  }
  if(flash&&!flash.hint)toast(c,720,H*.25,flash.text)
 }
 return {measure,pace,layout,press,move,locate,begin,draw,release,clear,owns,qualityNext,get quality(){return modes[quality]}}
}
function showtime(c,ctx,top,H,pill,tap,round){
 const f=ctx.stage,m=f.mode,d=f.deck,h=H-top,short=h<420
 const show=d.hint||''
 if(m==='lobby'){
  const items=[['Creation','Genesis 1:1','sun',()=>f.playItem(0)],['Noah and the ark','Genesis 9:13','rain',()=>f.playItem(2)],['Abraham and the stars','Genesis 15:5','moon',()=>f.playItem(3)]]
  const extra=!ctx.state.show.premiere,built=ctx.state.show.built,dueN=f.reviewDue||0
  const bar=short?0:76
  const rows=items.length+(extra?.74:0)+(built?.8:0)
  const rh=min(137,(h-(short?38:93)-bar)/rows)
  const y=top+(h-rows*rh-bar)/2
  face(c,43,y,634,rh*items.length,paper,38)
  items.forEach(([label,ref,ic,fn],i)=>{
   const a=y+rh*i,mid=a+rh/2
   if(i)line(c,[75,a,645,a],'#dac6b7',2)
   mark(c,ic,106,mid,min(53,.52*rh))
   txt(c,label,162,mid-9,min(34,rh*.4),dusk,'left')
   txt(c,ref,162,mid+19,min(24,rh*.31),'#815854','left','Body')
   mark(c,'next',628,mid,31)
   tap(44,a,632,rh,fn)
  })
  if(extra){
   const base=y+rh*items.length
   txt(c,'Visit Caleb’s forge   ›',360,base+rh*.51,28,honey)
   tap(155,base+2,410,rh,()=>ctx.ride('smith'))
  }
  if(built){
   const base=y+rh*(items.length+(extra?.74:0))
   pill(44,base+4,632,rh*.74,'Story shelf   ›',()=>f.openShelf(),mint,min(30,rh*.31),dusk)
  }
  if(!short){
   const by=y+rows*rh+6
   pill(44,by,300,min(64,bar-12),'Print sheet',()=>f.printStory(f.index??0),paper,24)
   pill(370,by,306,min(64,bar-12),dueN?'Remember  ('+dueN+')':'Remember',()=>f.openReview(),dueN?honey:paper,24)
  }
 }else if(m==='review'){
  const d=f.reviewCard
  txt(c,'REMEMBER THIS VERSE',360,top+52,min(30,h*.05),honey,'center','Title')
  if(d){
   txt(c,d.title,360,top+110,min(38,h*.062),honey,'center','Title')
   txt(c,d.ref,360,top+152,min(25,h*.041),'#ffe9b0','center','Body')
   const words=d.verse.split(' '),cut=Math.ceil(words.length*.42)
   const shown=f.reviewShow?d.verse:words.map((w,i)=>i<cut?w:(w.length<=3?'·':'_____')).join(' ')
   wrap(c,'“'+shown+'”',72,top+h*.32,576,min(28,h*.044),paper,min(38,h*.058))
   if(!f.reviewShow)pill(80,H-206,560,min(88,h*.2),'Show the verse',()=>f.revealReview(),honey,28)
   else{
    pill(44,H-206,300,min(88,h*.2),'Again tomorrow',()=>f.finishReview(false),paper,23)
    pill(376,H-206,300,min(88,h*.2),'I remembered it',()=>f.finishReview(true),honey,24)
   }
   if(f.reviewLeft>1)txt(c,f.reviewLeft+' verses left today',360,H-82,22,'#ffe9b0','center','Body')
  }
 }else if(m==='shelf'){
  const all=f.cards||[],pages=Math.ceil(all.length/10),pg=Math.min(pages-1,f.shelfPage||0)
  const list=all.slice(pg*10,pg*10+10),cols=h>520?2:3,rows=Math.ceil(list.length/cols),gh=min(pages>1?96:118,(h-(pages>1?196:124))/rows)
  txt(c,'STORY SHELF',360,top+42,min(40,h*.07),honey,'center','Title')
  txt(c,'Tap a story to read it again.',360,top+76,min(24,h*.042),paper,'center','Body')
  const cw=676/cols,gy=top+100
  list.forEach((d,k)=>{
   const i=pg*10+k,x=22+(k%cols)*cw,y=gy+Math.floor(k/cols)*gh,w=cw-12
   rect(c,x,y+3,w,gh-10,'#2e2140',16,'#7f6a8f',2)
   txt(c,String(i+1).padStart(2,'0'),x+14,y+gh*.34,min(16,gh*.19),'#d7b7d6','left','Body')
   c.font=(24*textScale())+'px Fat,sans-serif'
   const avail=w-64,sz=Math.min(24,Math.max(13,Math.floor(24*avail/c.measureText(d.title).width)))
   txt(c,d.title,x+48,y+gh*.34,sz,paper,'left','Fat')
   txt(c,d.ref,x+48,y+gh*.63,min(19,gh*.23),'#c3a9c9','left','Body')
   tap(x,y+3,w,gh-10,()=>f.playItem(i))
  })
  if(pages>1){
   txt(c,'Page '+(pg+1)+' of '+pages,360,H-108,min(22,h*.045),paper,'center','Body')
   pill(24,H-84,150,62,'‹  Earlier',()=>f.turnShelf(-1),paper,24)
   pill(546,H-84,150,62,'Later  ›',()=>f.turnShelf(1),paper,24)
  }
 }else if(m==='movie'){
  const center=top+h*.40
  const r=min(62,h*.14)
  if(h>390)txt(c,d.title?.slice(0,32)||'The Story Hall',360,top+h*.1,min(34,h*.1),paper)
  const vt=String(d.verse||'').trim()
  const verse=(vt.startsWith('“')?'':'“')+vt+(vt.endsWith('”')?'':'”')
  if(h>330)wrap(c,verse,96,top+h*.51,528,min(22,h*.026),paper,min(28,h*.034))
  const bar=top+h*.72
  rect(c,140,bar,440,6,'#70526c',3)
  const part=max(0,min(1,(d.progress||0)/12))
  rect(c,140,bar,440*part,6,honey,3)
  txt(c,d.seconds||'',86,bar,21,paper,'right','Body');txt(c,d.length||'',634,bar,21,paper,'left','Body')
  txt(c,d.ref||'',360,bar+29,22,'#f0dcc4','center','Body')
  round(360,center,r,'next',f.choose,honey)
  round(176,center,min(44,r),'back',()=>{if(f.index>0)f.playItem(f.index-1)},'#ffffff21',paper)
  round(544,center,min(44,r),'next',()=>f.playItem(f.index+1),'#ffffff21',paper)
  const by=H-min(129,h*.236),bh=min(83,h*.196),gp=5,pw=(656-6*gp)/7
  pill(32,by,pw,bh,'Stories','Escape',paper,17)
  pill(32+pw+gp,by,pw,bh,'Read',()=>f.readCard(),paper,17)
  pill(32+2*(pw+gp),by,pw,bh,'Notes',()=>f.toggleNotes(),f.notes?honey:paper,17)
  pill(32+3*(pw+gp),by,pw,bh,'Print',()=>f.printStory(f.index??0),paper,17)
  pill(32+4*(pw+gp),by,pw,bh,'Verse',()=>f.practice(),paper,17)
  pill(32+5*(pw+gp),by,pw,bh,f.flat?'Seats':'Screen','KeyB',honey,17)
  pill(32+6*(pw+gp),by,pw,bh,'Cheer',()=>ctx.hit('KeyC'),paper,17)
  if(h>430)speechStrip(c,caption(),360,top+26,640)
 }else if(m==='award'){
  txt(c,'PAID IN FULL',360,top+h*.13,min(50,h*.12),honey,'center','Title')
  wrap(c,'Every seat is full. On the step you find your deed. Across it: Paid in full.',64,top+h*.25,592,min(25,h*.031),paper,min(33,h*.04))
  wrap(c,'“But God proves His love for us in this: While we were still sinners, Christ died for us.” Romans 5:8',64,top+h*.45,592,min(21,h*.026),'#ffe9b0',min(29,h*.035))
  pill(80,top+h*.7,560,min(88,h*.24),'See the stories',f.choose,honey)
 }else{
  txt(c,'FIRST LIGHT',360,top+h*.31,65,honey,'center','Title')
 }
 if(show)toast(c,720,top-49,show)
}
const coralCol='#e9614d'
