// Family keepsake album, coloring pages and printable family sheets.
// Postcards are saved as place + day in the save file; the album draws a
// postcard for each one. Coloring pages are made from the Story Hall clay-toy
// pictures at print time, so no extra pictures are stored in the game.
import {frame,surface,text as ftext,copy as fcopy,action,footer,emblem,gradient,ink,paper,pine,stone,rule,white,gold} from './folio.js'
import {rect,oval,line,icon,poly} from './painter.js'
import {txt,panel} from './ui.js'
import {textScale} from './access.js'
import {FESTIVALS,NEEDS,verseFor,bibleName} from './faithData.mjs'
import {petName} from './rescue.js'
import {artFor,drawCover} from './artImg.js'
import {cards as STORY_CARDS} from './cinema.js'
import {trHtml} from './i18n.js'

const moss='#116a58'
// The album reopens on the last postcard and coloring story the player saw.
let lastAlbum=0,lastColor=0,lastAlbumModal=null
function resumeAlbum(u,cards,stories){
 if(lastAlbumModal===u)return
 lastAlbumModal=u
 if(cards.length)u.i=clamp(lastAlbum,0,cards.length-1)
 if(stories.length)u.ci=clamp(lastColor,0,stories.length-1)
}
const ZONE_MARK={
 'Jubilee':'home','Cedar Falls':'falls','Market Square':'market','Milltown':'mine','Beacon Ridge':'radio',
 'Stillwater Lake':'fish','Gullwing Coast':'coast','Harvest Hill':'race','Lamplight Row':'bowl','Open Fields':'farm',
 'Cedar Grove':'grove','Lantern Ridge':'light','Fairgrounds':'fair','Museum Row':'museum','Keepsake Ridge':'hall',
 'Jubilee Pier':'wheel','Market Row':'market','Cedar Springs':'lodge','Jubilee Express':'station','Stillwater boat':'fish'
}
const ZONE_TINTS=['#e2f1e8','#e9f1df','#f7ecd8','#e3eef7','#f4e9f0']

function zoneMark(zone){
 const z=String(zone||'Jubilee Valley')
 if(ZONE_MARK[z])return ZONE_MARK[z]
 if(/^Valley Kitchen/.test(z))return 'orchard'
 return 'home'
}
function zoneTint(zone){
 let h=0
 for(const ch of String(zone||'Jubilee Valley'))h=(h*31+ch.charCodeAt(0))>>>0
 return ZONE_TINTS[h%ZONE_TINTS.length]
}
function storiesFor(ctx){
 const list=ctx?.storyCards?.()
 return Array.isArray(list)&&list.length?list:STORY_CARDS
}
function clamp(n,lo,hi){return Math.max(lo,Math.min(hi,n))}
function cardWindow(n,sel,max){
 const start=clamp(sel-Math.floor(max/2),0,Math.max(0,n-max))
 return {start,end:Math.min(n,start+max)}
}
function prayerKind(kind){
 return ({praise:'Praise',thanks:'Thank you',sorry:'I am sorry',help:'Please help'})[kind]||'Prayer'
}
function petListText(s){
 const ids=s.pets?.owned||[]
 if(!ids.length)return 'None yet'
 return ids.map(id=>petName(s.pets,id)+(s.pets?.bond?.[id]?' '+(s.pets.bond[id]||0)+'♥':'')).join(', ')
}

// A postcard drawn on screen. Same card for the wide album and the phone.
function postcardCard(c,card,x,y,w,h,compact=false){
 const zone=card?.zone||'Jubilee Valley',day=card?.day??1
 surface(c,x,y,w,h,22,'#fffdf6',1,'#e0d1b4')
 const pad=12,band=compact?82:96
 const sx=x+pad,sy=y+pad,sw=w-pad*2,sh=h-pad*2-band
 rect(c,sx,sy,sw,sh,zoneTint(zone),16)
 c.save()
 c.beginPath();c.roundRect(sx,sy,sw,sh,16);c.clip()
 const mark=zoneMark(zone)
 const k=Math.min(sw/(compact?330:250),sh/118)
 emblem(c,mark,x+w/2,sy+sh/2,k)
 c.restore()
 rect(c,sx+sw-56,sy+12,42,50,'#fff9e9e8',7,'#d9c7a5',1.5)
 icon(c,'star',sx+sw-35,sy+31,1.1,'#d99a3a')
 for(let i=0;i<3;i++)line(c,[sx+sw-104+i*12,sy+38-i*5,sx+sw-74+i*12,sy+36-i*5],'#ffffff99',2)
 rect(c,sx+14,sy+14,compact?142:154,30,'#ffffffe6',15)
 txt(c,'Jubilee Valley',sx+(compact?85:91),sy+29,16,pine)
 const nameY=sy+sh+band*.38
 ftext(c,zone,x+w/2,nameY,compact?25:30,w-44,ink,'center','Fat')
 ftext(c,'Day '+day+'  ·  Saved in your keepsake album',x+w/2,sy+sh+band*.74,compact?15:18,w-44,stone,'center','Body')
}

function albumSummaryRows(s){
 const f=s.faith||{},ans=(f.prayers||[]).filter(p=>p.answered).length
 const feasts=FESTIVALS.filter(fv=>f.events?.[fv.id]).length
 return [
  ['Answered prayers',String(ans)],
  ['Feast cards',feasts+' of '+FESTIVALS.length],
  ['Pets',petListText(s)],
  ['Verses learned',String(Object.keys(f.verses||{}).length)]
 ]
}

// ---------------------------------------------------------------------------
// Wide-screen album and coloring picker
// ---------------------------------------------------------------------------
export function keepsakeDraw(ctx,c){
 const u=ctx.modal
 if(!u||u.name!=='album')return
 const s=ctx.state||{},f=s.faith||{},cards=Array.isArray(f.postcards)?f.postcards:[],stories=storiesFor(ctx)
 resumeAlbum(u,cards,stories)
 if(u.pick)return drawPickerWide(ctx,c,u,stories)
 frame(ctx,c,'Family album','home')
 surface(c,75,122,570,494,28)
 if(cards.length){
  const sel=clamp(u.i|0,0,cards.length-1);u.i=sel;lastAlbum=sel
  postcardCard(c,cards[sel],98,142,524,344,false)
  fcopy(c,'Every photo you take becomes a postcard here. A / D flips through the album.',108,512,504,84,20,stone)
 }else{
  u.i=0
  rect(c,98,142,524,344,'#fbf6ea',22,'#e5d6bb',1.5)
  c.save();c.globalAlpha=.5;emblem(c,'home',360,292,1.65);c.restore()
  ftext(c,'No postcards yet',360,398,34,470,ink,'center')
  fcopy(c,'Take photos with P in the valley to fill your album. Feast cards, answered prayers and pets show on the right.',360,424,464,108,21,stone,'center',true)
 }
 surface(c,665,122,540,494,28)
 const rx=685,rw=500
 ftext(c,'Keepsakes',rx,154,25,240,pine)
 ftext(c,cards.length?((clamp(u.i|0,0,cards.length-1)+1)+' of '+cards.length+(cards.length===1?' postcard':' postcards')):'0 postcards',1185,154,18,220,stone,'right','Body')
 if(cards.length){
  const sel=u.i|0,rows=cardWindow(cards.length,sel,6)
  let y=176
  for(let i=rows.start;i<rows.end;i++){
   const pc=cards[i],on=i===sel
   const hot=ctx.button(rx,y,rw,42,()=>{u.i=i;ctx.tone?.(482,.05,'sine',.03)})
   if(on||hot)rect(c,rx,y,rw,42,on?'#dff1e6':'#f6f3ea',13,on?'#9ecfb5':'#e7dfd0',1.4)
   else line(c,[rx+12,y+42,rx+rw-12,y+42],rule,1)
   ftext(c,pc.zone||'Jubilee Valley',rx+14,y+21,20,rw-120,on?pine:ink,'left','Fat')
   ftext(c,'Day '+pc.day,rx+rw-14,y+21,17,100,stone,'right','Body')
   y+=44
  }
 }
 const rows=albumSummaryRows(s),sy0=cards.length?462:250
 rows.forEach(([label,val],i)=>{
  const y=sy0+i*25
  if(i)line(c,[rx+4,y-14,rx+rw-4,y-14],rule,1)
  ftext(c,label,rx+4,y,19,150,stone,'left','Body')
  ftext(c,val,rx+rw-4,y,19,330,ink,'right','Body')
 })
 const by=564
 action(ctx,c,rx,by,119,42,'Print album',()=>printAlbum(ctx),'secondary',15)
 action(ctx,c,rx+125,by,119,42,'Coloring',()=>{u.pick=true;u.ci=0},'secondary',15)
 action(ctx,c,rx+250,by,119,42,'Week sheet',()=>printWeek(ctx),'secondary',15)
 action(ctx,c,rx+375,by,125,42,'Back',ctx.close,'secondary',15)
 footer(ctx,c,[['A / D','Postcard'],['P','Print album'],['C','Coloring'],['W','Week sheet']],'Keepsakes stay in your save file.')
}

function drawPickerWide(ctx,c,u,stories){
 frame(ctx,c,'Coloring pages','cinema')
 surface(c,75,122,570,494,28)
 if(stories.length){
  const ci=clamp(u.ci|0,0,stories.length-1);u.ci=ci;lastColor=ci
  const d=stories[ci],img=artFor('story',d.art)
  if(img)drawCover(c,img,98,142,524,160,.5,.5,18)
  else{
   rect(c,98,142,524,160,gradient(c,98,142,524,160,'#2e6b80','#a8cdb5'),18)
   emblem(c,'cinema',360,222,1.25)
  }
  ftext(c,d.title,360,332,34,500,ink,'center','Title')
  ftext(c,d.ref+(d.passage?'  ·  Passage '+d.passage:''),360,368,20,500,stone,'center','Body')
  fcopy(c,'Print a black-and-white coloring page for this story. Each page has the story picture as outlines, the title and one question to talk about.',112,398,496,104,21,ink)
  ftext(c,'A / D   Choose a story    ·    Space or P   Print',360,548,19,500,pine,'center')
 }else{
  ftext(c,'No stories yet',360,320,32,480,ink)
  fcopy(c,'The coloring pages use the Story Hall pictures.',130,360,460,80,21,stone,'center')
  u.ci=0
 }
 surface(c,665,122,540,494,28)
 const rx=685,rw=500
 ftext(c,'Choose a story',rx,154,25,320,pine)
 ftext(c,stories.length?((u.ci|0)+1)+' of '+stories.length:'',1185,154,18,150,stone,'right','Body')
 if(stories.length){
  const rows=cardWindow(stories.length,u.ci|0,8)
  let y=176
  for(let i=rows.start;i<rows.end;i++){
   const d=stories[i],on=i===u.ci
   const hot=ctx.button(rx,y,rw,42,()=>{u.ci=i;ctx.tone?.(482,.05,'sine',.03)})
   if(on||hot)rect(c,rx,y,rw,42,on?'#dff1e6':'#f6f3ea',13,on?'#9ecfb5':'#e7dfd0',1.4)
   else line(c,[rx+12,y+42,rx+rw-12,y+42],rule,1)
   ftext(c,String(i+1).padStart(2,'0')+'  '+d.title,rx+14,y+21,19,rw-160,on?pine:ink,'left','Fat')
   ftext(c,d.ref,rx+rw-14,y+21,15,130,stone,'right','Body')
   y+=44
  }
  action(ctx,c,rx,566,320,40,'Print coloring page',()=>printColoring(ctx,u.ci),'primary',17)
  action(ctx,c,rx+330,566,170,40,'Back',()=>{u.pick=false},'secondary',17)
 }
 footer(ctx,c,[['A / D','Story'],['Space','Print coloring page'],['Esc','Album']],'Coloring pages print in black and white on one sheet.')
}

// Key handling for modal name 'album'. Buffy calls this from main.js.
export function keepsakeKey(ctx){
 const u=ctx.modal
 if(!u||u.name!=='album')return
 const h=ctx.hit,stories=storiesFor(ctx),cards=ctx.state?.faith?.postcards||[]
 if(u.pick){
  if(h('Escape')){u.pick=false;ctx.tone?.(430,.06,'sine',.04,610);return}
  if(stories.length){
   const d=(h('KeyD')?1:0)-(h('KeyA')?1:0)
   if(d){u.ci=(clamp(u.ci|0,0,stories.length-1)+d+stories.length)%stories.length;ctx.tone?.(430,.05,'sine',.03,600)}
   if(h('Space')||h('KeyP'))printColoring(ctx,u.ci|0)
  }
  return
 }
 if(h('Escape')){ctx.close();return}
 if(cards.length){
  const d=(h('KeyD')?1:0)-(h('KeyA')?1:0)
  if(d){u.i=(clamp(u.i|0,0,cards.length-1)+d+cards.length)%cards.length;ctx.tone?.(482,.05,'sine',.03)}
 }
 if(h('KeyP'))printAlbum(ctx)
 if(h('KeyC')){u.pick=true;u.ci=0;ctx.tone?.(520,.06,'sine',.03)}
 if(h('KeyW'))printWeek(ctx)
}

// ---------------------------------------------------------------------------
// Phone album and coloring picker
// ---------------------------------------------------------------------------
function ptext(c,str,x,y,size,limit,col=ink,align='center',font='Fat'){
 c.font=(size*textScale())+'px '+font+',sans-serif'
 const wid=c.measureText(str).width,fs=Math.min(size,size*limit/Math.max(1,wid))
 txt(c,str,x,y,fs,col,align,font)
}
function ppara(c,str,x,y,w,h,size=21,col=stone,align='left'){
 if(h<20)return
 const ts=textScale()
 let lines=[],step
 do{
  lines=[''];step=size*ts*1.18;c.font=(size*ts)+'px Body,sans-serif'
  for(const word of String(str).split(' ')){
   const n=lines.length-1,a=(lines[n]?lines[n]+' ':'')+word
   if(c.measureText(a).width<=w||!lines[n])lines[n]=a
   else lines.push(word)
  }
  if(lines.length*step<=h||size<=16)break
  size--
 }while(size>15)
 if(lines.length*step>h)return
 const tx=align==='center'?x+w/2:x
 lines.forEach((t,i)=>txt(c,t,tx,y+h*.5+(i-(lines.length-1)*.5)*step,size,col,align,'Body'))
}
function pbtn(ctx,c,tap,x,y,w,h,label,fn,kind='secondary'){
 rect(c,x,y+4,w,h,kind==='primary'?'#0c5045':'#c2d9ba',h/2)
 rect(c,x,y,w,h,kind==='primary'?moss:'#d8eed0',h/2)
 ptext(c,label,x+w/2,y+h/2,28,w-34,kind==='primary'?white:moss)
 tap(x,y-2,w,h+7,fn)
}
export function keepsakePhone(ctx,c,H,tap){
 const u=ctx.modal
 if(!u||u.name!=='album')return
 c.save();c.lineJoin=c.lineCap='round'
 const s=ctx.state||{},f=s.faith||{},cards=Array.isArray(f.postcards)?f.postcards:[],stories=storiesFor(ctx)
 resumeAlbum(u,cards,stories)
 const x=34,w=652
 if(u.pick){phonePicker(ctx,c,u,H,tap,stories,x,w);c.restore();return}
 const top=118,ch=Math.min(320,Math.max(210,Math.round(H*.25)))
 if(cards.length){
  const sel=clamp(u.i|0,0,cards.length-1);u.i=sel;lastAlbum=sel
  postcardCard(c,cards[sel],x,top,w,ch,true)
  const py=top+ch+12
  pbtn(ctx,c,tap,x,py,150,54,'‹ Earlier',()=>{u.i=(sel-1+cards.length)%cards.length},'secondary')
  pbtn(ctx,c,tap,x+w-150,py,150,54,'Later ›',()=>{u.i=(sel+1)%cards.length},'secondary')
  ptext(c,(sel+1)+' of '+cards.length,360,py+27,21,200,moss,'center','Body')
 }else{
  rect(c,x,top,w,ch,'#fbf6ea',22,'#e5d6bb',2)
  c.save();c.globalAlpha=.5;emblem(c,'home',360,top+ch*.36,Math.min(1.45,ch/240));c.restore()
  ptext(c,'No postcards yet',360,top+ch*.68,28,w-60,ink)
  ppara(c,'Take photos with the camera button in the valley to fill your album.',x+20,top+ch*.68+22,w-40,Math.max(50,ch*.2),20,stone,'center')
 }
 let y=top+ch+(cards.length?86:16)
 const rows=albumSummaryRows(s)
 rows.forEach(([label,val],i)=>{
  const ry=y+i*32
  line(c,[x+4,ry+16,x+w-4,ry+16],rule,2)
  ptext(c,label,x+10,ry+2,21,300,ink,'left','Body')
  ptext(c,val,x+w-10,ry+2,21,300,moss,'right','Body')
 })
 const by=H-312
 pbtn(ctx,c,tap,x,by,317,88,'Print album',()=>printAlbum(ctx),'primary')
 pbtn(ctx,c,tap,x+335,by,317,88,'Coloring pages',()=>{u.pick=true;u.ci=0},'secondary')
 pbtn(ctx,c,tap,x,by+100,317,88,'Week sheet',()=>printWeek(ctx),'secondary')
 pbtn(ctx,c,tap,x+335,by+100,317,88,'Back',ctx.close,'secondary')
 c.restore()
}
function phonePicker(ctx,c,u,H,tap,stories,x,w){
 const backY=H-238
 ptext(c,'Coloring pages',360,150,34,w-40,ink)
 if(!stories.length){
  ppara(c,'No stories to color yet.',x,H*.4,w,80,24,stone,'center')
  pbtn(ctx,c,tap,x,backY,w,88,'Back',()=>{u.pick=false},'secondary')
  return
 }
 const ci=clamp(u.ci|0,0,stories.length-1);u.ci=ci;lastColor=ci
 const d=stories[ci],img=artFor('story',d.art),top=182
 const ih=Math.min(214,Math.round(w/(img?img.naturalWidth/img.naturalHeight:3.27)),Math.max(110,H-720))
 if(img)drawCover(c,img,x,top,w,ih,.5,.5,18)
 else{rect(c,x,top,w,ih,gradient(c,x,top,w,ih,'#2e6b80','#a8cdb5'),18);emblem(c,'cinema',360,top+ih/2,1.3)}
 let y=top+ih+30
 ptext(c,d.title,360,y,32,w-50,ink);y+=34
 ptext(c,d.ref+(d.passage?'  ·  Passage '+d.passage:''),360,y,20,w-50,stone,'center','Body');y+=28
 ppara(c,'Print a black-and-white coloring page for this story. Each page has the story picture as outlines, the title and one question to talk about.',x+10,y+22,w-20,84,21,ink,'center')
 const ay=top+ih+216
 pbtn(ctx,c,tap,x,ay,150,56,'‹ Earlier',()=>{u.ci=(ci-1+stories.length)%stories.length},'secondary')
 pbtn(ctx,c,tap,x+w-150,ay,150,56,'Later ›',()=>{u.ci=(ci+1)%stories.length},'secondary')
 ptext(c,(ci+1)+' of '+stories.length,360,ay+28,21,220,moss,'center','Body')
 pbtn(ctx,c,tap,x,H-238,w,88,'Print coloring page',()=>printColoring(ctx,ci),'primary')
 pbtn(ctx,c,tap,x,H-140,w,88,'Back',()=>{u.pick=false},'secondary')
}

// ---------------------------------------------------------------------------
// Printing helpers
// ---------------------------------------------------------------------------
function sheetEl(){
 let el=document.getElementById('print-sheet')
 if(!el){el=document.createElement('div');el.id='print-sheet';el.setAttribute('aria-hidden','true')}
 // The print CSS hides everything under <main>, so the sheet must sit on body.
 if(el.parentElement!==document.body)document.body.append(el)
 return el
}
function esc(t){
 return String(t??'').replace(/[&<>"]/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[m]))
}
function doPrint(ctx,html){
 sheetEl().innerHTML=trHtml(html)
 ctx.tone?.(520,.06,'sine',.03)
 try{window.print()}catch{}
}
function profileOf(ctx){
 try{return ctx.slotLetter?.()||'A'}catch{return 'A'}
}

export function printAlbum(ctx){
 const s=ctx.state||{},f=s.faith||{},cards=Array.isArray(f.postcards)?f.postcards:[]
 const newest=cards.slice().reverse()
 const ans=(f.prayers||[]).filter(p=>p.answered).slice().reverse()
 const feasts=FESTIVALS.filter(fv=>f.events?.[fv.id])
 const pets=s.pets?.owned||[]
 let html='<h1>Our keepsake album</h1><div class="ps-ref">Profile '+esc(profileOf(ctx))+' &middot; Day '+esc(s.day||1)+' &middot; Jubilee Valley</div>'
 html+='<h2>Postcards</h2>'
 if(newest.length){
  const show=newest.slice(0,18)
  html+='<div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:9px;margin:6px 0 2px">'
  for(const pc of show){
   html+='<div style="border:1.5px solid #c9b792;border-radius:9px;padding:8px 10px;background:#fffdf7;break-inside:avoid"><div style="font-weight:bold;font-size:16px">'+esc(pc.zone)+'</div><div style="font-size:13px;color:#555">Jubilee Valley &middot; Day '+esc(pc.day)+'</div></div>'
  }
  html+='</div>'
  if(newest.length>show.length)html+='<p style="font-size:13px;color:#555">Showing the newest '+show.length+' of '+newest.length+' postcards.</p>'
 }else html+='<p>No postcards yet. Take photos in the valley with P to add them.</p>'
 html+='<h2>Answered prayers</h2>'
 if(ans.length){
  html+='<ul style="margin:4px 0 0;padding-left:20px">'
  for(const p of ans.slice(0,12))html+='<li style="margin-bottom:4px"><span style="color:#555;font-size:13px">Day '+esc(p.answered)+' &middot; '+esc(prayerKind(p.kind))+'</span><br>&ldquo;'+esc(p.text)+'&rdquo;</li>'
  html+='</ul>'
  if(ans.length>12)html+='<p style="font-size:13px;color:#555">Showing the newest 12 answered prayers.</p>'
 }else html+='<p>No answered prayers marked yet.</p>'
 html+='<h2>Feast cards</h2>'
 if(feasts.length){
  html+='<ul style="margin:4px 0 0;padding-left:20px">'
  for(const fv of feasts)html+='<li>'+esc(fv.name)+' &middot; kept on Day '+esc(f.events[fv.id])+'</li>'
  html+='</ul>'
 }else html+='<p>No feast cards yet. Keep a feast in the Meeting House.</p>'
 html+='<h2>Pets and verses</h2><p>'+esc(petListText(s))+'</p><p>Memory verses learned: '+esc(Object.keys(f.verses||{}).length)+'</p>'
 html+='<div class="ps-foot">Jubilee Valley &middot; Keepsakes stay on this device.</div>'
 doPrint(ctx,html)
}

// Turn a Story Hall clay-toy picture into a black-and-white coloring page.
// A small k-means color simplification finds the main shapes, then the
// borders between shapes become thick outlines. Deterministic and local.
export function lineArt(img){
 const W2=1100,H2=Math.max(220,Math.round(W2*img.naturalHeight/Math.max(1,img.naturalWidth)))
 const W=320,H=Math.max(58,Math.round(W*img.naturalHeight/Math.max(1,img.naturalWidth))),K=7
 const sm=document.createElement('canvas');sm.width=W;sm.height=H
 const sg=sm.getContext('2d',{willReadFrequently:true})
 sg.imageSmoothingEnabled=true;sg.imageSmoothingQuality='high'
 sg.drawImage(img,0,0,W,H)
 const d=sg.getImageData(0,0,W,H).data,N=W*H,px=new Float32Array(N*3)
 for(let i=0;i<N;i++){px[i*3]=d[i*4]/255;px[i*3+1]=d[i*4+1]/255;px[i*3+2]=d[i*4+2]/255}
 // Farthest-point start, so the same picture always gives the same page.
 const cen=new Float32Array(K*3)
 let avg=[0,0,0]
 for(let i=0;i<N;i++){avg[0]+=px[i*3];avg[1]+=px[i*3+1];avg[2]+=px[i*3+2]}
 avg=avg.map(v=>v/N)
 let best=0,bd=-1
 for(let i=0;i<N;i++){const dd=(px[i*3]-avg[0])**2+(px[i*3+1]-avg[1])**2+(px[i*3+2]-avg[2])**2;if(dd>bd){bd=dd;best=i}}
 for(let k=0;k<K;k++){
  cen[k*3]=px[best*3];cen[k*3+1]=px[best*3+1];cen[k*3+2]=px[best*3+2]
  if(k<K-1){
   let bi=0,md=-1
   for(let i=0;i<N;i++){
    let m=1e9
    for(let j=0;j<=k;j++){const dd=(px[i*3]-cen[j*3])**2+(px[i*3+1]-cen[j*3+1])**2+(px[i*3+2]-cen[j*3+2])**2;if(dd<m)m=dd}
    if(m>md){md=m;bi=i}
   }
   best=bi
  }
 }
 const lab=new Uint8Array(N)
 for(let it=0;it<16;it++){
  const sum=new Float32Array(K*3),cnt=new Uint32Array(K)
  for(let i=0;i<N;i++){
   let bj=0,bm=1e9
   for(let j=0;j<K;j++){const dd=(px[i*3]-cen[j*3])**2+(px[i*3+1]-cen[j*3+1])**2+(px[i*3+2]-cen[j*3+2])**2;if(dd<bm){bm=dd;bj=j}}
   lab[i]=bj;sum[bj*3]+=px[i*3];sum[bj*3+1]+=px[i*3+1];sum[bj*3+2]+=px[i*3+2];cnt[bj]++
  }
  for(let j=0;j<K;j++)if(cnt[j]){cen[j*3]=sum[j*3]/cnt[j];cen[j*3+1]=sum[j*3+1]/cnt[j];cen[j*3+2]=sum[j*3+2]/cnt[j]}
 }
 // Smooth away clay texture and tiny islands.
 for(let p=0;p<4;p++){
  const out=lab.slice(),cnt=new Int16Array(K)
  for(let y=1;y<H-1;y++)for(let x=1;x<W-1;x++){
   const i=y*W+x;cnt.fill(0)
   for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++)cnt[lab[i+dy*W+dx]]++
   let bl=lab[i],bc=0
   for(let l=0;l<K;l++)if(cnt[l]>bc){bc=cnt[l];bl=l}
   out[i]=bl
  }
  lab.set(out)
 }
 const at=(x,y)=>lab[Math.min(H-1,Math.max(0,Math.floor(y*H/H2)))*W+Math.min(W-1,Math.max(0,Math.floor(x*W/W2)))]
 const edge=new Uint8Array(W2*H2)
 for(let y=0;y<H2;y++)for(let x=0;x<W2;x++){
  const l=at(x,y)
  if(l!==at(x+1,y)||l!==at(x,y+1))edge[y*W2+x]=1
 }
 // Thicken the outlines (radius 2) so the lines print bold.
 const inkMap=new Uint8Array(W2*H2),offs=[]
 for(let dy=-2;dy<=2;dy++)for(let dx=-2;dx<=2;dx++)if(dx*dx+dy*dy<=5)offs.push([dx,dy])
 for(let y=0;y<H2;y++)for(let x=0;x<W2;x++){
  if(!edge[y*W2+x])continue
  for(const [dx,dy] of offs){const xx=x+dx,yy=y+dy;if(xx>=0&&yy>=0&&xx<W2&&yy<H2)inkMap[yy*W2+xx]=1}
 }
 // Drop tiny specks (small connected islands of ink).
 const seen=new Uint8Array(W2*H2),stack=new Int32Array(W2*H2),comp=[]
 for(let start=0;start<W2*H2;start++){
  if(!inkMap[start]||seen[start])continue
  let sp=0;stack[sp++]=start;seen[start]=1;comp.length=0
  while(sp){
   const i=stack[--sp];comp.push(i)
   const x=i%W2,y=(i-x)/W2
   if(x>0&&inkMap[i-1]&&!seen[i-1]){seen[i-1]=1;stack[sp++]=i-1}
   if(x<W2-1&&inkMap[i+1]&&!seen[i+1]){seen[i+1]=1;stack[sp++]=i+1}
   if(y>0&&inkMap[i-W2]&&!seen[i-W2]){seen[i-W2]=1;stack[sp++]=i-W2}
   if(y<H2-1&&inkMap[i+W2]&&!seen[i+W2]){seen[i+W2]=1;stack[sp++]=i+W2}
  }
  if(comp.length<70)for(const i of comp)inkMap[i]=0
 }
 const cv=document.createElement('canvas');cv.width=W2;cv.height=H2
 const oc=cv.getContext('2d'),id=oc.createImageData(W2,H2),od=id.data
 for(let i=0;i<W2*H2;i++){
  const v=inkMap[i]?0:255
  od[i*4]=v;od[i*4+1]=v;od[i*4+2]=v;od[i*4+3]=255
 }
 oc.putImageData(id,0,0)
 return cv
}

export function printColoring(ctx,index){
 const stories=storiesFor(ctx)
 if(!stories.length){doPrint(ctx,'<h1>Color the story</h1><p>No stories yet.</p>');return}
 const d=stories[((index|0)%stories.length+stories.length)%stories.length]
 const img=artFor('story',d.art)
 let artHtml='<div style="border:1.5px dashed #aaa;border-radius:12px;height:260px;display:flex;align-items:center;justify-content:center;margin:10px 0 8px;color:#777;font-size:17px">Draw the story here</div>'
 if(img&&img.naturalWidth){
  try{
   const cv=lineArt(img)
   artHtml='<img alt="Coloring page: '+esc(d.title)+'" src="'+cv.toDataURL('image/png')+'" style="display:block;width:100%;height:auto;margin:10px 0 8px;border:1px solid #d8d2c6;border-radius:4px">'
  }catch{}
 }
 const q=(d.questions||[])[0]||'What does this story show about God?'
 const html='<h1>Color the story</h1>'+
  '<div class="ps-ref">'+esc(d.title)+' &middot; '+esc(d.ref)+(d.passage?' &middot; Passage: '+esc(d.passage):'')+' &middot; '+esc(bibleName())+'</div>'+
  artHtml+
  '<p style="margin:6px 0 0;font-size:15px"><b>Talk about it:</b> '+esc(q)+'</p>'+
  '<div class="ps-foot">Jubilee Valley &middot; The Story Hall &middot; Coloring page</div>'
 doPrint(ctx,html)
}

export function printWeek(ctx){
 const s=ctx.state||{},f=s.faith||{},stories=storiesFor(ctx),day=s.day||1
 const seen=s.show?.seen||{},weekStart=Math.max(1,day-6)
 const readWeek=Object.keys(seen).map(Number).filter(i=>Number.isInteger(i)&&stories[i]&&(+seen[i]>=weekStart)).sort((a,b)=>(+seen[b])-(+seen[a]))
 const nextIdx=stories.findIndex((c,i)=>!seen[i])
 const nextCard=nextIdx>=0?stories[nextIdx]:null
 const focus=readWeek.length?stories[readWeek[0]]:(nextCard||stories[0])
 const verses=Object.entries(f.verses||{}).filter(([,d])=>+d>=weekStart).map(([k])=>k)
 const needs=NEEDS.filter(n=>+((f.needs||{})[n.id]||0)>=weekStart).map(n=>n.title)
 const served=NEEDS.filter(n=>+((f.serve||{})[n.id]||0)>=weekStart).map(n=>n.title)
 let html='<h1>A week in the valley</h1><div class="ps-ref">Profile '+esc(profileOf(ctx))+' &middot; Day '+esc(day)+' &middot; Jubilee Valley</div>'
 html+='<h2>Stories we read'+(readWeek.length?' ('+readWeek.length+')':'')+'</h2>'
 if(readWeek.length){
  html+='<ul style="margin:4px 0 0;padding-left:20px">'
  for(const i of readWeek)html+='<li>'+esc(stories[i].title)+' &middot; Day '+esc(seen[i])+'</li>'
  html+='</ul>'
 }else{
  html+='<p>No new stories yet this week.'+(nextCard?' Next up: <b>'+esc(nextCard.title)+'</b> ('+esc(nextCard.ref)+').':'')+'</p>'
 }
 html+='<h2>Verses we remembered</h2>'
 if(verses.length){
  html+='<ul style="margin:4px 0 0;padding-left:20px">'
  for(const ref of verses.slice(0,12))html+='<li>'+esc(ref)+'</li>'
  html+='</ul>'
 }else html+='<p>No verses reviewed yet this week. Open the Story Hall and press T to remember one.</p>'
 if(focus){
  const verse=verseFor(focus.ref)||focus.verse||''
  const qs=focus.questions||['What does this story show about God?','What does it show about people?','What will you do about it this week?']
  html+='<h2>Talk together: '+esc(focus.title)+'</h2>'
  html+='<div class="ps-ref">'+esc(focus.ref)+(focus.passage?' &middot; Passage: '+esc(focus.passage):'')+' &middot; '+esc(bibleName())+'</div>'
  if(verse)html+='<div class="ps-verse">&ldquo;'+esc(verse)+'&rdquo;</div>'
  html+='<ol style="margin:4px 0 0">'+qs.map(q=>'<li>'+esc(q)+'</li>').join('')+'</ol>'
  if(focus.prayer)html+='<p style="margin:8px 0 0"><b>Pray:</b> '+esc(focus.prayer)+'</p>'
  if(focus.context)html+='<p style="font-size:13px;color:#555;margin:4px 0 0">'+esc(focus.context)+'</p>'
 }
 html+='<h2>Gifts and kindness</h2><ul style="margin:4px 0 0;padding-left:20px">'+
  '<li>Valley needs given: '+esc(Object.keys(f.needs||{}).length)+' of '+esc(NEEDS.length)+(needs.length?' (this week: '+esc(needs.join(', '))+')':'')+'</li>'+
  '<li>Times served at a need this week: '+esc(served.length)+'</li>'+
  '<li>Neighbours helped (favours): '+esc(Object.keys(s.favors||{}).length)+' of 10</li>'+
  '<li>Town projects built: '+esc(Object.keys(s.projects||{}).length)+' of 4</li>'+
  '<li>Family nights: '+esc(s.flags?.familyNights||0)+'</li></ul>'
 html+='<h2>Next week</h2><p>'+(nextCard?'Next story: <b>'+esc(nextCard.title)+'</b> ('+esc(nextCard.ref)+').':'Read a favourite story again and invite someone to listen.')+'</p>'
 html+='<div class="ps-foot">Jubilee Valley &middot; Print this sheet for home or class.</div>'
 doPrint(ctx,html)
}
