// Meeting House picture art: the five church-year scenes, their small badges,
// and the six grace-story banners. Drawn with the same clean shapes as the
// Story Hall cards, sized for both the wide screen and the portrait phone.
import {rect,oval,poly,line} from './painter.js'
import {text} from './folio.js'
const PI=Math.PI

function glow(c,x,y,r,col,a='88'){
 const g=c.createRadialGradient(x,y,2,x,y,r)
 g.addColorStop(0,col+a);g.addColorStop(1,col+'00')
 c.fillStyle=g;c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fill()
}
function ridge(c,x,y,w,h,f,col,amp){
 const seed=f*11+col.charCodeAt(1)%7
 c.beginPath();c.moveTo(x,y+h);c.lineTo(x,y+h*f)
 for(let k=0;k<=12;k++)c.lineTo(x+w*k/12,y+h*f+Math.sin(k*1.1+seed)*h*amp)
 c.lineTo(x+w,y+h);c.closePath();c.fillStyle=col;c.fill()
}
// A small keepsake badge for feast cards and the phone church-year list.
export function festMark(c,x,y,r,fv){
 const u=r/14
 if(fv.id==='advent'){
  rect(c,x-5*u,y-5*u,10*u,14*u,fv.accent||'#ffd36a',3*u)
  oval(c,x,y-7*u,3.2*u,4.4*u,'#fff6d8')
  line(c,[x,y-10*u,x,y-13*u],fv.accent||'#ffd36a',2*u)
 }else if(fv.id==='christmas'){
  for(let k=0;k<4;k++){const a=k*Math.PI/4;line(c,[x-Math.cos(a)*13*u,y-Math.sin(a)*13*u,x+Math.cos(a)*13*u,y+Math.sin(a)*13*u],fv.accent||'#ffe08a',k<2?2.6*u:4*u)}
  oval(c,x,y,3.4*u,3.4*u,'#fff6d8')
 }else if(fv.id==='easter'){
  oval(c,x,y+5*u,11*u,4*u,'#3a2a52');oval(c,x-1*u,y+2*u,8*u,4*u,'#fff1c2')
  for(let k=0;k<5;k++){const a=-Math.PI*.5+(k-2)*.42;line(c,[x+Math.cos(a)*9*u,y+2*u+Math.sin(a)*9*u,x+Math.cos(a)*15*u,y+2*u+Math.sin(a)*15*u],'#ffd27a',2.4*u)}
 }else if(fv.id==='harvest'){
  line(c,[x,y+12*u,x,y-6*u],'#8a5a24',2.6*u)
  for(let k=-1;k<=1;k++)oval(c,x+k*3.8*u,y-8*u-(k===0?3*u:0),3*u,4.6*u,'#ffcf64')
  oval(c,x+9*u,y+8*u,5*u,4*u,'#e8a466');oval(c,x-8*u,y+9*u,4.5*u,3.6*u,'#d8c08a')
 }else{
  oval(c,x-4*u,y+6*u,4.6*u,3.6*u,fv.accent||'#ffe39a')
  line(c,[x,y+6*u,x,y-8*u],fv.accent||'#ffe39a',2.4*u)
  line(c,[x,y-8*u,x+5*u,y-5*u,x,y-2*u],fv.accent||'#ffe39a',2.4*u)
  oval(c,x+6*u,y-9*u,2.4*u,2*u,'#fff6d8');line(c,[x+8*u,y-9*u,x+8*u,y-15*u],'#fff6d8',2*u)
 }
}
export function festArt(c,x,y,w,h,fv,step=1){
 c.save();c.beginPath();c.roundRect(x,y,w,h,18);c.clip()
 const u=Math.max(.55,Math.min(1.2,h/220))
 const X=f=>x+w*f,Y=f=>y+h*f
 const stars=n=>{for(let i=0;i<n;i++)oval(c,x+((i*173)%Math.max(1,w-14))+7,y+((i*97)%Math.max(1,h*.55))+7,1.6+((i%3)*.9),1.6+((i%3)*.9),'#fff3d099')}
 if(fv.id==='advent'){
  const g=c.createLinearGradient(x,y,x,y+h);g.addColorStop(0,'#141b46');g.addColorStop(.62,'#334680');g.addColorStop(1,'#5a6aa0')
  rect(c,x,y,w,h,g);stars(26)
  glow(c,X(.86),Y(.24),h*.34,'#ffe08a','66')
  for(const [dx,dy] of [[-10,0],[10,0],[-10,10],[10,10],[-10,-10],[10,-10]])oval(c,X(.86)+dx*u,Y(.24)+dy*u,3*u,3*u,'#fff6d8')
  ridge(c,x,y,w,h,.74,'#1a2145',.04);ridge(c,x,y,w,h,.86,'#12162f',.03)
  poly(c,[X(.36),y+h,X(.64),y+h,X(.56),Y(.82),X(.44),Y(.82)],'#2a315e')
  line(c,[X(.44),Y(.82),X(.36),y+h],'#3a4278',3*u);line(c,[X(.56),Y(.82),X(.64),y+h],'#3a4278',3*u)
  for(let i=0;i<5;i++){
   const f=.1+i*.2,lx=X(f),ly=Y(.84)-(i%2?18:0)*u,lit=i<step
   const top=ly-(60+(i%2)*12)*u
   if(lit){glow(c,lx,top+6*u,h*.3*u,'#ffe08a','aa');glow(c,lx,top+6*u,h*.12*u,'#fff6c8','cc')}
   line(c,[lx,ly,lx,top+16*u],lit?'#c9a05a':'#4a5480',5*u)
   line(c,[lx-13*u,ly,lx+13*u,ly],lit?'#c9a05a':'#4a5480',4*u)
   rect(c,lx-11*u,top,22*u,26*u,lit?'#ffe08a':'#5a6694',6*u,lit?'#c9984a':'#394270',3*u)
   rect(c,lx-9*u,top-5*u,18*u,7*u,lit?'#ffd35f':'#6a76a0',3*u)
   oval(c,lx,top+11*u,5.5*u,7.5*u,lit?'#fffbe8':'#8a96bd')
   if(lit)line(c,[lx,top-8*u,lx,top-14*u],'#ffd35f',3*u)
  }
 }else if(fv.id==='christmas'){
  const g=c.createLinearGradient(x,y,x,y+h);g.addColorStop(0,'#1e1438');g.addColorStop(.6,'#5a2340');g.addColorStop(1,'#8b2f3c')
  rect(c,x,y,w,h,g);stars(Math.min(26,4+step*4))
  const sx=X(.5),sy=Y(.22)
  glow(c,sx,sy,h*.36,'#ffe08a','99')
  for(let k=0;k<8;k++){const a=k*Math.PI/4;line(c,[sx+Math.cos(a)*10*u,sy+Math.sin(a)*10*u,sx+Math.cos(a)*(k%2?24:34)*u,sy+Math.sin(a)*(k%2?24:34)*u],'#ffe08a',k%2?3*u:4.5*u)}
  oval(c,sx,sy,9*u,9*u,'#fff6d8')
  ridge(c,x,y,w,h,.76,'#3a2030',.04);ridge(c,x,y,w,h,.88,'#281523',.03)
  const bx=X(.5),by=Y(.86)
  line(c,[bx-54*u,by,bx-54*u,by-46*u],'#2a1520',5*u);line(c,[bx+54*u,by,bx+54*u,by-46*u],'#2a1520',5*u)
  poly(c,[bx-74*u,by-46*u,bx,by-84*u,bx+74*u,by-46*u],'#1f1018','#2a1520',4*u)
  glow(c,bx,by-18*u,h*.22,'#ffe08a','aa')
  oval(c,bx,by-22*u,30*u,9*u,'#4a2c1c')
  oval(c,bx,by-27*u,20*u,11*u,'#fff6d8');oval(c,bx-2*u,by-29*u,12*u,8*u,'#ffe9b0')
  oval(c,bx-36*u,by-20*u,8*u,6*u,'#d8c7b0')
  line(c,[bx-40*u,by-2*u,bx-32*u,by-2*u],'#2a1520',3*u)
  if(step>1)for(let k=0;k<step-1;k++){const lx=X(.14+k*.16),ly=Y(.8);glow(c,lx,ly,14*u,'#ffe08a','88');oval(c,lx,ly,4.5*u,5.5*u,'#ffe08a')}
 }else if(fv.id==='easter'){
  const g=c.createLinearGradient(x,y,x,y+h);g.addColorStop(0,'#3a2f6e');g.addColorStop(.52,'#b06a8a');g.addColorStop(.8,'#ffb86b');g.addColorStop(1,'#ffe2a8')
  rect(c,x,y,w,h,g)
  const sx=X(.28),sy=Y(.64),k=Math.min(1,step/3)
  glow(c,sx,sy,h*(.3+.2*k),'#ffd27a','cc')
  for(let i=0;i<18;i++){const a=i*Math.PI/9,r0=26*u,r1=(40+26*k)*u;line(c,[sx+Math.cos(a)*r0,sy+Math.sin(a)*r0,sx+Math.cos(a)*r1,sy+Math.sin(a)*r1],'#ffe8a8',4*u)}
  oval(c,sx,sy-4*u,24*u,24*u,'#fff6d8');oval(c,sx,sy-4*u,17*u,17*u,'#ffd36a')
  ridge(c,x,y,w,h,.76,'#5a4678',.05);ridge(c,x,y,w,h,.88,'#4a5a58',.03)
  const tx=X(.7),ty=Y(.86)
  oval(c,tx,ty,88*u,50*u,'#6d5a6f');oval(c,tx+10*u,ty-6*u,70*u,48*u,'#8a7a8a')
  rect(c,tx-22*u,ty-44*u,60*u,46*u,'#8a7a8a',18*u)
  rect(c,tx-8*u,ty-36*u,32*u,40*u,'#2a2038',16*u)
  rect(c,tx-3*u,ty-32*u,22*u,36*u,'#ffd98a',11*u)
  glow(c,tx+8*u,ty-16*u,h*.16,'#fff3c4','cc')
  oval(c,tx-60*u-6*u*k,ty+8*u,34*u,36*u,'#a89a9a',0,'#4a3a52',3*u)
  for(let i=0;i<7;i++){const fx=X(.08+i*.11),fy=Y(.92)+((i*7)%5);line(c,[fx,fy,fx,fy-9*u],'#3f6d52',2.6*u);oval(c,fx,fy-11*u,4*u,4*u,['#fff3c4','#ffc0b0','#ffe08a'][i%3])}
 }else if(fv.id==='harvest'){
  const g=c.createLinearGradient(x,y,x,y+h);g.addColorStop(0,'#f6b95a');g.addColorStop(.6,'#ffe09a');g.addColorStop(1,'#ffeec2')
  rect(c,x,y,w,h,g)
  glow(c,X(.16),Y(.28),h*.42,'#fff6d8','99');oval(c,X(.16),Y(.28),24*u,24*u,'#fff6d8');oval(c,X(.16),Y(.28),17*u,17*u,'#ffd36a')
  ridge(c,x,y,w,h,.74,'#c99a4a',.05);ridge(c,x,y,w,h,.88,'#9a6a2c',.03)
  for(const side of [.07,.93]){
   for(let k=-2;k<=2;k++){
    const wx=X(side)+k*6*u,ty=Y(.3)+Math.abs(k)*16*u
    line(c,[X(side)+k*4*u,y+h*.96,wx,ty],'#b8862e',3*u)
    for(let j=0;j<5;j++)oval(c,wx+(j%2?3*u:-3*u),ty+j*8*u,4*u,5.5*u,'#e8b84a')
   }
  }
  const ty=Y(.82)
  rect(c,X(.3),ty,X(.4),10*u,'#8a5a2c',5*u)
  line(c,[X(.34),ty+10*u,X(.34),ty+26*u],'#8a5a2c',5*u);line(c,[X(.66),ty+10*u,X(.66),ty+26*u],'#8a5a2c',5*u)
  const items=Math.min(5,Math.max(1,step+1))
  const spots=[[.38,'#f0b46a'],[.5,'#e8a65c'],[.62,'#f4c27c'],[.44,'#c94a3f'],[.56,'#c94a3f']]
  for(let i=0;i<items;i++){
   const [f,col]=spots[i],ix=X(f),iy=ty-9*u
   if(i<3){oval(c,ix,iy,17*u,11*u,col,0,'#8a5a2c',2.5*u);oval(c,ix,iy-3*u,14*u,8*u,'#f8cd8a')}
   else{oval(c,ix,iy,13*u,11*u,col,0,'#6a2a1c',2.5*u);line(c,[ix,iy-9*u,ix+2*u,iy-14*u],'#3f7d5e',2.5*u)}
  }
  for(let i=0;i<6;i++){const fx=X(.12+i*.15),fy=Y(.94);oval(c,fx,fy,9*u,4*u,i%2?'#c98a4a':'#8a9a3a',i*.6)}
 }else{
  const g=c.createLinearGradient(x,y,x,y+h);g.addColorStop(0,'#27675f');g.addColorStop(.55,'#4a8a7a');g.addColorStop(1,'#ffe39a')
  rect(c,x,y,w,h,g)
  glow(c,X(.84),Y(.26),h*.42,'#ffe39a','88');oval(c,X(.84),Y(.26),20*u,20*u,'#ffe9a8')
  ridge(c,x,y,w,h,.82,'#1f4f4a',.04);ridge(c,x,y,w,h,.92,'#183f3c',.03)
  const railY=Y(.78)
  rect(c,x,railY,w,7*u,'#7a5434',3*u);line(c,[x,railY+14*u,x+w,railY+14*u],'#5a3a24',5*u)
  const cols=['#c98a54','#f0b46a','#8a6a9a','#b55a4a','#e8c26a']
  for(let i=0;i<Math.min(5,step);i++){
   const bx=X(.22)+i*(w*.14),by=railY-2*u,col=cols[i]
   oval(c,bx,by-20*u,17*u,15*u,col,0,'#3f2a1a',2.5*u)
   oval(c,bx-12*u,by-32*u,11*u,11*u,col,0,'#3f2a1a',2.5*u)
   poly(c,[bx-22*u,by-32*u,bx-30*u,by-30*u,bx-22*u,by-27*u],'#f2a53a','#3f2a1a',2*u)
   oval(c,bx-15*u,by-34*u,2*u,2.2*u,'#2a1c14')
   line(c,[bx-4*u,by-5*u,bx-4*u,by+2*u],'#3f2a1a',2.5*u);line(c,[bx+4*u,by-5*u,bx+4*u,by+2*u],'#3f2a1a',2.5*u)
   poly(c,[bx+14*u,by-20*u,bx+26*u,by-26*u,bx+22*u,by-14*u],col,'#3f2a1a',2*u)
   glow(c,bx+8*u,by-48*u,16*u,'#ffe39a','66')
   oval(c,bx+8*u,by-46*u,3.5*u,2.8*u,'#fff3c4');line(c,[bx+11*u,by-46*u,bx+11*u,by-58*u],'#fff3c4',2.4*u)
  }
 }
 c.restore()
}

export function sceneArt(c,x,y,w,h,id){
 c.save();c.beginPath();c.roundRect(x,y,w,h,20);c.clip()
 const u=Math.max(.7,Math.min(1.15,h/170))
 const X=f=>x+w*f,Y=f=>y+h*f
 const stars=n=>{for(let k=0;k<n;k++)oval(c,x+(k*173)%w,y+((k*79)%Math.max(1,h*.6)),1.6+((k%2)*.7),1.6+((k%2)*.7),k%4?'#fff3d099':'#ffe79acc')}
 const hillsAt=(f,col,amp=.04)=>{c.beginPath();c.moveTo(x,y+h);c.lineTo(x,y+h*f);for(let k=0;k<=16;k++)c.lineTo(x+w*k/16,y+h*f+Math.sin(k*.8+id.length)*h*amp);c.lineTo(x+w,y+h);c.closePath();c.fillStyle=col;c.fill()}
 const sky=(a,b2,d2)=>{const g=c.createLinearGradient(x,y,x+w,y+h);g.addColorStop(0,a);g.addColorStop(b2?.6:b2||.6,d2||b2);return g}
 if(id==='letter'){
  rect(c,x,y,w,h,sky('#1b2551','#3a3a78','#c98a7a'));stars(22)
  glow(c,X(.5),Y(.72),w*.3,'#ffd9a0','33')
  hillsAt(.68,'#3a3358',.03);hillsAt(.84,'#1a1636',.03)
  // lamp at the station
  const lx=X(.13),ly=Y(.84)
  line(c,[lx,ly,lx,ly-52*u],'#14102a',4*u);glow(c,lx,ly-56*u,40*u,'#ffd36a','88')
  rect(c,lx-8*u,ly-66*u,16*u,15*u,'#ffd36a',5*u,'#14102a',2.5*u)
  // warm cabin on the hill
  const cx=X(.85),cy=Y(.8)
  rect(c,cx-30*u,cy-28*u,60*u,28*u,'#241a30',5*u)
  poly(c,[cx-38*u,cy-28*u,cx,cy-52*u,cx+38*u,cy-28*u],'#2f2542','#14102a',3*u)
  rect(c,cx-9*u,cy-16*u,18*u,14*u,'#ffd36a',3*u);glow(c,cx,cy-9*u,40*u,'#ffd36a','99')
  // envelope
  const ex=X(.5),ey=Y(.5),ew=180*u,eh=112*u
  rect(c,ex-ew/2+5*u,ey-eh/2+7*u,ew,eh,'#1a163666',8*u)
  rect(c,ex-ew/2,ey-eh/2,ew,eh,'#fff6de',8*u,'#d8c7a5',3.5*u)
  line(c,[ex-ew/2,ey-eh/2,ex,ey+14*u,ex+ew/2,ey-eh/2],'#b79a78',4*u)
  oval(c,ex,ey+16*u,15*u,15*u,'#c93b3b');oval(c,ex-4*u,ey+12*u,4*u,4*u,'#f7c2c2')
 }else if(id==='loaf'){
  const g=c.createLinearGradient(x,y,x,y+h);g.addColorStop(0,'#ffd98a');g.addColorStop(.6,'#ffe6a8');g.addColorStop(1,'#f4d79a')
  rect(c,x,y,w,h,g)
  glow(c,X(.12),Y(.3),h*.7,'#fff6d8','99');oval(c,X(.12),Y(.3),26*u,26*u,'#fff6d8');oval(c,X(.12),Y(.3),18*u,18*u,'#ffd36a')
  hillsAt(.68,'#b8d08a',.04);hillsAt(.84,'#7c9c6a',.03)
  // cabin with warm window
  const cx=X(.84),cy=Y(.84)
  rect(c,cx-52*u,cy-54*u,104*u,54*u,'#8a5a3c',6*u,'#5a3a22',3*u)
  poly(c,[cx-64*u,cy-54*u,cx,cy-92*u,cx+64*u,cy-54*u],'#ad5a44','#6a3a2a',4*u)
  rect(c,cx-34*u,cy-38*u,24*u,22*u,'#ffd98a',5*u,'#5a3a22',2.5*u)
  rect(c,cx+8*u,cy-42*u,26*u,42*u,'#6a422a',4*u)
  glow(c,cx-22*u,cy-27*u,36*u,'#ffd36a','88')
  poly(c,[X(.7),y+h,X(.78),y+h,X(.86),Y(.84),X(.8),Y(.83)],'#e2cf9f')
  for(let i=0;i<5;i++){const fx=X(.22+i*.07),fy=Y(.9)+((i*5)%4);line(c,[fx,fy,fx,fy-10*u],'#3f7d5e',2.6*u);oval(c,fx,fy-12*u,4*u,4*u,['#ffe08a','#ffb0a0','#fff4ce'][i%3])}
  // loaf on a plate with steam
  const lx=X(.5),ly=Y(.72)
  oval(c,lx,ly+14*u,96*u,24*u,'#c98a54');oval(c,lx,ly+8*u,86*u,20*u,'#f4e6c8',0,'#d8c7a5',2.5*u)
  oval(c,lx,ly-8*u,68*u,36*u,'#e8a65c',0,'#8a5a3c',3.5*u)
  oval(c,lx,ly-14*u,60*u,28*u,'#f4bc76')
  for(const k of [-1,0,1])line(c,[lx+k*22*u,ly-30*u,lx+k*15*u,ly+2*u],'#a8663a',4*u)
  for(const k of [-1,0,1]){c.beginPath();c.moveTo(lx+k*26*u,ly-40*u);c.quadraticCurveTo(lx+k*26*u+12*u,ly-54*u,lx+k*22*u,ly-66*u);c.lineWidth=3.5*u;c.strokeStyle='#fffdf0cc';c.stroke()}
  oval(c,lx-84*u,ly+2*u,18*u,13*u,'#f0b46a',0,'#8a5a3c',2.5*u)
  oval(c,lx+86*u,ly+4*u,16*u,12*u,'#f0b46a',0,'#8a5a3c',2.5*u)
 }else if(id==='redline'){
  const g=c.createLinearGradient(x,y,x,y+h);g.addColorStop(0,'#4a3238');g.addColorStop(.55,'#8a5a44');g.addColorStop(1,'#b57a4c')
  rect(c,x,y,w,h,g)
  for(let k=1;k<7;k++)line(c,[x+w*k/7,y,x+w*k/7,y+h],'#3a2626aa',3*u)
  // hanging lamp
  const hx=X(.14);line(c,[hx,y,hx,Y(.32)],'#2a1c1c',4*u);glow(c,hx,Y(.42),h*.55,'#ffd36a','77')
  poly(c,[hx-20*u,Y(.32),hx+20*u,Y(.32),hx+12*u,Y(.44),hx-12*u,Y(.44)],'#e8c26a','#6a4a2a',3*u)
  // counter
  rect(c,x,Y(.82),w,h,'#6a4430');rect(c,x,Y(.78),w,h*.05,'#c98a54')
  // open ledger
  const cx=X(.54),cy=Y(.56)
  poly(c,[cx-190*u,cy-38*u,cx-6*u,cy-52*u,cx-6*u,cy+64*u,cx-180*u,cy+76*u],'#fff6de','#8a6a4a',3.5*u)
  poly(c,[cx-6*u,cy-52*u,cx+178*u,cy-38*u,cx+168*u,cy+76*u,cx-6*u,cy+64*u],'#fffdf0','#8a6a4a',3.5*u)
  line(c,[cx-6*u,cy-52*u,cx-6*u,cy+64*u],'#c8b596',3*u)
  for(let k=0;k<5;k++)line(c,[cx-166*u,cy-20*u+k*16*u,cx-40*u,cy-30*u+k*16*u],'#c8b596',2.6*u)
  for(let k=0;k<4;k++)line(c,[cx+22*u,cy-22*u+k*18*u,cx+140*u,cy-12*u+k*18*u],'#c8b596',2.6*u)
  // the red line through the whole account
  line(c,[cx-168*u,cy+22*u,cx-10*u,cy-4*u,cx+150*u,cy-30*u],'#c93b3b',7.5*u)
  text(c,'Paid in full',cx+74*u,cy+24*u,24*u,150*u,'#a22f2f','center','Title')
  // ink pot and quill
  const ix=X(.2),iy=Y(.76)
  rect(c,ix-20*u,iy-14*u,40*u,28*u,'#2a2340',8*u,'#14102a',3*u)
  line(c,[ix+2*u,iy-14*u,ix+38*u,iy-66*u],'#fff6de',5*u)
  poly(c,[ix+30*u,iy-56*u,ix+54*u,iy-72*u,ix+44*u,iy-42*u],'#fff6de','#c8b596',2.5*u)
 }else if(id==='invitation'){
  rect(c,x,y,w,h,sky('#141b46','#2c3f74','#5a6a9c'))
  stars(30)
  glow(c,X(.84),Y(.2),h*.3,'#ffe08a','55');oval(c,X(.84),Y(.2),14*u,14*u,'#fff6d8');oval(c,X(.86),Y(.19),12*u,12*u,'#2c3f74')
  hillsAt(.82,'#1a2145',.04)
  // Story Hall with lit marquee
  const cx=X(.56),base=Y(.88)
  rect(c,cx-150*u,base-94*u,300*u,94*u,'#3a2a52',10*u,'#241834',3.5*u)
  poly(c,[cx-164*u,base-94*u,cx,base-134*u,cx+164*u,base-94*u],'#4a3468','#241834',4*u)
  rect(c,cx-118*u,base-118*u,236*u,28*u,'#ffd36a',9*u,'#8a5a2a',3*u)
  for(let k=0;k<9;k++)oval(c,cx-104*u+k*26*u,base-104*u,3.6*u,3.6*u,k%2?'#fffbe0':'#b23b4b')
  glow(c,cx,base-38*u,86*u,'#ffe6a4','88')
  c.beginPath();c.moveTo(cx-32*u,base);c.lineTo(cx-32*u,base-34*u)
  c.arc(cx,base-34*u,32*u,PI,0);c.lineTo(cx+32*u,base);c.closePath()
  c.fillStyle='#ffe6a4';c.fill();c.lineWidth=3.5*u;c.strokeStyle='#8a5a2a';c.stroke()
  line(c,[cx-17*u,base,cx-17*u,base-34*u],'#e8c26a',2.5*u)
  line(c,[cx+17*u,base,cx+17*u,base-34*u],'#e8c26a',2.5*u)
  for(const wx of [-116,-88,88,116]){rect(c,cx+wx*u-10*u,base-60*u,20*u,28*u,'#ffd98a',10*u,'#8a5a2a',2.5*u)}
  poly(c,[cx-30*u,base,cx+30*u,base,cx+58*u,y+h,cx-58*u,y+h],'#b23b4b')
  line(c,[cx-54*u,y+h,cx-20*u,base],'#ffd36a',3*u);line(c,[cx+54*u,y+h,cx+20*u,base],'#ffd36a',3*u)
  // path lanterns
  for(const [f,yy] of [[.18,.82],[.3,.76],[.82,.82],[.94,.78]]){
   const lx=X(f),ly=Y(yy)
   line(c,[lx,ly,lx,ly-34*u],'#14102a',3.5*u);glow(c,lx,ly-38*u,26*u,'#ffd36a','88')
   rect(c,lx-7*u,ly-48*u,14*u,14*u,'#ffd36a',5*u,'#14102a',2.5*u)
  }
 }else if(id==='paid'){
  const g=c.createLinearGradient(x,y,x,y+h);g.addColorStop(0,'#3a3362');g.addColorStop(.55,'#c9787e');g.addColorStop(1,'#ffd9a0')
  rect(c,x,y,w,h,g)
  glow(c,X(.72),Y(.64),w*.34,'#ffe6a4','99')
  for(let k=0;k<14;k++){const a=-Math.PI*.85+k*Math.PI*.13;line(c,[X(.72)+Math.cos(a)*40*u,Y(.66)+Math.sin(a)*40*u,X(.72)+Math.cos(a)*w*.3,Y(.66)+Math.sin(a)*w*.3],'#ffe9b0aa',4*u)}
  hillsAt(.72,'#6a5a6e',.04);hillsAt(.86,'#4a3f5a',.03)
  // open tomb on the hill
  const tx=X(.76),ty=Y(.86)
  oval(c,tx,ty,74*u,44*u,'#3a2f52');oval(c,tx+6*u,ty-4*u,58*u,42*u,'#54466a')
  rect(c,tx-18*u,ty-38*u,48*u,40*u,'#54466a',16*u)
  rect(c,tx-6*u,ty-32*u,26*u,34*u,'#2a2038',13*u)
  rect(c,tx-2*u,ty-28*u,18*u,30*u,'#ffd98a',9*u)
  glow(c,tx+6*u,ty-14*u,h*.22,'#fff3c4','cc')
  oval(c,tx-50*u,ty+6*u,28*u,30*u,'#a89a9a',0,'#3a2f52',3*u)
  // the deed
  const dx2=X(.3),dy=Y(.5)
  c.save();c.translate(dx2,dy);c.rotate(-.05)
  rect(c,-112*u+5*u,-64*u+7*u,224*u,128*u,'#1a163055',10*u)
  rect(c,-112*u,-64*u,224*u,128*u,'#fff6de',10*u,'#d8c7a5',3.5*u)
  text(c,'PAID IN FULL',0,-34*u,24*u,190*u,'#a23a3a','center','Title')
  for(let k=0;k<3;k++)line(c,[-80*u,-8*u+k*20*u,40*u,-8*u+k*20*u],'#c8b596',4*u)
  oval(c,74*u,30*u,17*u,17*u,'#c93b3b');oval(c,70*u,26*u,5*u,5*u,'#f7c2c2')
  line(c,[60*u,42*u,50*u,58*u],'#c93b3b',5*u);line(c,[88*u,42*u,98*u,58*u],'#c93b3b',5*u)
  c.restore()
  for(let k=0;k<3;k++){const bx=X(.5+k*.06),by=Y(.28-k*.03);line(c,[bx-12*u,by,bx,by-7*u,bx+12*u,by],'#fff6de',3*u)}
 }else{
  // Thanks: a sunrise and a figure with open hands
  const g=c.createLinearGradient(x,y,x,y+h);g.addColorStop(0,'#ffd36a');g.addColorStop(.55,'#ffe6a4');g.addColorStop(1,'#fff8e0')
  rect(c,x,y,w,h,g)
  const sx=X(.5),sy=Y(.46)
  glow(c,sx,sy,h*1.05,'#fff8d6','cc')
  for(let i=0;i<16;i++){const a=i*Math.PI/8;line(c,[sx+Math.cos(a)*70*u,sy+Math.sin(a)*70*u,sx+Math.cos(a)*104*u,sy+Math.sin(a)*104*u],'#ffe9a0',5*u)}
  oval(c,sx,sy,52*u,52*u,'#fff8e0');oval(c,sx,sy,38*u,38*u,'#ffd35f')
  hillsAt(.74,'#d8b878',.04);hillsAt(.88,'#9ab886',.03)
  // figure on the hill, seen from behind, hands raised
  const fx=X(.5),fy=Y(.9)
  line(c,[fx-30*u,fy-92*u,fx-64*u,fy-128*u],'#3a2d52',10*u)
  line(c,[fx+30*u,fy-92*u,fx+64*u,fy-128*u],'#3a2d52',10*u)
  oval(c,fx,fy-112*u,16*u,18*u,'#3a2d52')
  poly(c,[fx-26*u,fy-94*u,fx+26*u,fy-94*u,fx+44*u,fy,fx-44*u,fy],'#3a2d52')
  for(let i=0;i<7;i++){const qx=X(.12+i*.125),qy=Y(.88)+((i*7)%5);line(c,[qx,qy,qx,qy-8*u],'#4a7a5a',2.4*u);oval(c,qx,qy-10*u,3.6*u,3.6*u,['#fff6d8','#ffc0a0','#ffe08a'][i%3])}
  for(let i=0;i<5;i++){const bx=X(.2+i*.15),by=Y(.2+((i*3)%3)*.08);line(c,[bx-8*u,by,bx,by-5*u,bx+8*u,by],'#fffdf0',2.6*u)}
 }
 c.restore()
}
