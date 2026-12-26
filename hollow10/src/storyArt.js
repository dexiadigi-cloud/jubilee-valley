// Story Hall picture art. Every card is drawn for the visible band above the
// paper text panel (y 70 to 392), so the main subject is never covered.
import {rect,oval,poly,line} from './painter.js'
const {sin,cos,PI}=Math

// Turn a stored BSB verse into a clean quoted line. Some verses start or end
// mid-sentence, so orphaned quote marks are dropped for display only. No word
// of the stored text is changed.
export function quote(v){
 let t=String(v||'').trim()
 if(t.startsWith('‘')){
  t=t.slice(1)
  const k=t.indexOf('’')
  if(k>=0)t=t.slice(0,k)+t.slice(k+1)
 }
 if(!t.includes('‘'))t=t.replace(/([.!?,])’/g,'$1')
 let out='',open=0
 for(const ch of t){
  if(ch==='“'){open++;out+=ch}
  else if(ch==='”'){if(open>0){open--;out+=ch}}
  else out+=ch
 }
 t=out.trim()
 if(t)t=t[0].toUpperCase()+t.slice(1)
 return '“'+t+'”'
}

function glowAt(c,x,y,r,col,a='cc'){
 const g=c.createRadialGradient(x,y,2,x,y,r)
 g.addColorStop(0,col+a);g.addColorStop(1,col+'00')
 c.fillStyle=g;c.fillRect(x-r,y-r,r*2,r*2)
}
function cloud(c,x,y,s,col='#fff9e9'){
 oval(c,x,y,38*s,16*s,col);oval(c,x-26*s,y+6*s,24*s,12*s,col);oval(c,x+26*s,y+5*s,26*s,13*s,col)
}
function bird(c,x,y,s,col='#fff9e9',w=3){
 line(c,[x-14*s,y,x,y-7*s,x+14*s,y],col,w*s)
}
function tree(c,x,y,s,leaf='#4f8b4f',trunk='#7a5434',dark='#3d7040'){
 rect(c,x-6*s,y-48*s,12*s,48*s,trunk,5*s)
 oval(c,x,y-66*s,34*s,28*s,leaf);oval(c,x-24*s,y-54*s,24*s,18*s,leaf);oval(c,x+24*s,y-54*s,24*s,18*s,leaf);oval(c,x,y-80*s,22*s,18*s,dark)
}
function sun(c,x,y,r,core='#fff8d6',mid='#ffd35f'){
 glowAt(c,x,y,r*2.1,'#ffe08a','88')
 for(let i=0;i<16;i++){
  const a=i*PI/8
  line(c,[x+cos(a)*(r+22),y+sin(a)*(r+22),x+cos(a)*(r+42),y+sin(a)*(r+42)],'#fff4c9',6)
 }
 oval(c,x,y,r,r,core);oval(c,x,y,r*.76,r*.76,mid)
}
function sheep(c,x,y,s,wool='#fff6e4',out='#6d5a3f',face='#e2c9a6'){
 line(c,[x-16*s,y+22*s,x-16*s,y+38*s],out,5*s)
 line(c,[x+16*s,y+22*s,x+16*s,y+38*s],out,5*s)
 oval(c,x,y,42*s,28*s,wool,0,out,3*s)
 oval(c,x-30*s,y-14*s,24*s,20*s,wool,0,out,3*s)
 oval(c,x-14*s,y+6*s,18*s,14*s,wool)
 oval(c,x+26*s,y+6*s,20*s,15*s,wool)
 oval(c,x-54*s,y-16*s,15*s,12*s,face,0,out,2.5*s)
 oval(c,x-66*s,y-22*s,6*s,4*s,face,0,out,2*s)
 oval(c,x-42*s,y-24*s,6*s,4*s,face,0,out,2*s)
 oval(c,x-60*s,y-18*s,2.2*s,2.4*s,'#5a4a35')
}
function lion(c,x,y,s){
 oval(c,x+34*s,y+6*s,60*s,34*s,'#c58a4c')
 oval(c,x,y-10*s,40*s,36*s,'#b06a34')
 oval(c,x-6*s,y-12*s,26*s,24*s,'#e8b870')
 oval(c,x-30*s,y-30*s,9*s,9*s,'#c58a4c');oval(c,x+16*s,y-32*s,9*s,9*s,'#c58a4c')
 oval(c,x-14*s,y-16*s,3.4*s,3.8*s,'#4a2c1c');oval(c,x+2*s,y-16*s,3.4*s,3.8*s,'#4a2c1c')
 oval(c,x-6*s,y-2*s,10*s,6*s,'#f4d7a8')
 oval(c,x-6*s,y-2*s,3*s,2.4*s,'#5a3a22')
 line(c,[x+80*s,y+14*s,x+112*s,y-8*s,x+104*s,y-24*s],'#c58a4c',9*s)
 line(c,[x+30*s,y+38*s,x+56*s,y+38*s],'#c58a4c',9*s)
}
function hills(c,y,col,base=1){
 c.beginPath();c.moveTo(0,720)
 for(let x=0;x<=1280;x+=40)c.lineTo(x,y+sin(x*.006*base)*46+sin(x*.017)*17)
 c.lineTo(1280,720);c.closePath();c.fillStyle=col;c.fill()
}
export function art(d,c){
 const type=d.art
 if(type==='sun'){
  sun(c,640,205,86)
  cloud(c,250,150,1);cloud(c,1010,132,.85)
  bird(c,360,120,.8);bird(c,420,104,.62);bird(c,900,110,.72)
  hills(c,300,'#7fb070');hills(c,346,d.ground,1.55)
  tree(c,170,352,1.15,'#4f8b4f');tree(c,1110,350,1.05,'#5c9a58')
  for(let i=0;i<7;i++){const fx=300+i*110,fy=360+((i*37)%14);line(c,[fx,fy,fx,fy-12],'#3f7d5e',3);oval(c,fx,fy-14,5,5,['#ffe08a','#ff9a7a','#fff4ce'][i%3])}
  sheep(c,520,344,.62)
 }else if(type==='tree'){
  sun(c,220,160,46)
  cloud(c,1010,140,.9);bird(c,560,120,.7)
  hills(c,300,'#92bd7a');hills(c,350,d.ground,1.55)
  rect(c,748,214,26,148,'#7a5434',8,'#5a3a22',3)
  line(c,[761,290,720,238],'#7a5434',10)
  oval(c,760,180,106,84,'#4f8b4f');oval(c,664,214,66,54,'#5c9a58');oval(c,856,214,66,54,'#5c9a58');oval(c,760,130,62,48,'#69a762')
  for(const [fx,fy] of [[700,176],[760,124],[826,172],[760,222],[880,196],[660,196]]){oval(c,fx,fy+4,11,11,'#c94a3f');oval(c,fx-3,fy,4,4,'#ffd9a8')}
  tree(c,300,352,1,'#69a24f','#7a5434','#4f8b4f')
  for(let i=0;i<6;i++){const fx=380+i*80;line(c,[fx,372,fx,362],'#3f7d5e',3);oval(c,fx,360,5,5,i%2?'#ffe08a':'#ffb0a0')}
  poly(c,[0,392,120,392,430,352,380,344],'#e2cf9f')
  bird(c,1040,110,.6)
 }else if(type==='ark'){
  for(const [rr,col] of [[250,'#e8746a'],[232,'#f2a557'],[214,'#f3d35b'],[196,'#8fc98a'],[178,'#78a9d8']]){
   c.beginPath();c.arc(640,430,rr,PI*1.08,PI*1.92);c.lineWidth=12;c.strokeStyle=col;c.stroke()
  }
  cloud(c,180,150,.9);cloud(c,1100,150,.9);cloud(c,900,108,.6)
  bird(c,330,152,.7);bird(c,1000,190,.6)
  const g=c.createLinearGradient(0,322,0,392);g.addColorStop(0,'#5aa7b8');g.addColorStop(1,'#2f7f96')
  rect(c,0,326,1280,66,g)
  poly(c,[452,306,828,306,790,368,492,368],'#9a6238','#4a2c1c',5)
  line(c,[478,330,812,330],'#7a4a28',3);line(c,[492,350,792,350],'#7a4a28',3)
  rect(c,512,236,256,72,'#c58a4c',8,'#4a2c1c',4)
  rect(c,496,222,288,20,'#8a5a34',7,'#4a2c1c',3)
  for(const wx of [534,617,700])rect(c,wx,256,44,34,'#ffd98a',6,'#4a2c1c',3)
  rect(c,592,184,96,40,'#c58a4c',6,'#4a2c1c',3)
  rect(c,620,192,40,24,'#ffd98a',5,'#4a2c1c',2.5)
  for(let x=-20;x<1300;x+=62)line(c,[x,374,x+20,364,x+38,374,x+56,364],'#e9f7f2',4)
  for(const [x,y] of [[130,300],[180,316],[1070,300],[1130,314]])line(c,[x-16,y,x,y-8,x+16,y],'#e9f7f2',4)
  oval(c,760,150,9,11,'#fff9e9');line(c,[768,156,790,144],'#69a24f',3)
 }else if(type==='stars'){
  for(let i=0;i<96;i++){
   const x=(i*211)%1256+12,y=(i*131)%292+82,r=1.6+(i%4)*.9
   oval(c,x,y,r,r,i%6===0?'#ffe79a':'#fff6d8')
  }
  for(const [x,y,s] of [[210,132,1.2],[430,104,.9],[880,124,1.1],[1090,160,.8],[620,96,.75]]){
   line(c,[x-s*14,y,x+s*14,y],'#fff6d8',2.4);line(c,[x,y-s*14,x,y+s*14],'#fff6d8',2.4);oval(c,x,y,s*3.4,s*3.4,'#fffbe8')
  }
  glowAt(c,430,150,150,'#ffe79a','44')
  hills(c,318,'#3b4a6b');hills(c,358,'#2b3854',1.5)
  poly(c,[920,356,1004,262,1088,356],'#c8a06a','#6d4f33',4)
  poly(c,[1004,286,1038,356,970,356],'#5a4632')
  line(c,[920,356,896,376],'#c8a06a',4);line(c,[1088,356,1112,376],'#c8a06a',4)
  oval(c,548,244,16,18,'#d8b088',0,'#5a3a22',2.5)
  c.beginPath();c.arc(548,240,17.5,PI*1.05,PI*1.95);c.closePath();c.fillStyle='#5a3a22';c.fill()
  poly(c,[524,270,572,270,584,354,512,354],'#8a6a9a','#4a3a5a',3)
  line(c,[566,278,608,240],'#d8b088',9);line(c,[524,282,500,314],'#d8b088',9)
  sheep(c,350,344,.62);sheep(c,790,352,.5);sheep(c,214,352,.46)
 }else if(type==='sea'){
  glowAt(c,640,220,230,'#fff2b0','66')
  oval(c,640,196,58,58,'#fff4cd')
  for(const side of [-1,1]){
   const s=side
   const g=c.createLinearGradient(640+s*200,130,640+s*200,392)
   g.addColorStop(0,'#9ad9ea');g.addColorStop(.55,'#4a9db8');g.addColorStop(1,'#1f6480')
   c.beginPath();c.moveTo(640+s*470,392)
   c.lineTo(640+s*170,392)
   c.quadraticCurveTo(640+s*180,300,640+s*226,238)
   c.quadraticCurveTo(640+s*262,178,640+s*318,150)
   c.quadraticCurveTo(640+s*392,120,640+s*560,136)
   c.closePath();c.fillStyle=g;c.fill();c.lineWidth=4;c.strokeStyle='#1d5f7a';c.stroke()
   for(let k=0;k<5;k++){
    const fx=640+s*(300+k*36),fy=170+k*38
    oval(c,fx,fy,11,7,'#bfe8f2',s*.5)
    oval(c,fx-18*s,fy+6,4,4,'#e8f8fc')
   }
   for(const [fx,fy] of [[232,326],[268,282],[210,244],[262,202]]){
    line(c,[640+s*fx,fy,640+s*fx+22*s,fy-18,640+s*fx+46*s,fy],'#e8f8fc',5)
    line(c,[640+s*fx+8*s,fy+14,640+s*fx+30*s,fy-2,640+s*fx+54*s,fy+14],'#bfe8f2',4)
   }
  }
  // Moses at the shore, hand stretched over the sea
  oval(c,352,290,15,17,'#e0b088',0,'#5a3a22',2.5)
  c.beginPath();c.arc(352,286,16.5,PI*1.05,PI*1.95);c.closePath();c.fillStyle='#d8d0c0';c.fill()
  poly(c,[330,312,376,312,390,368,316,368],'#8a6a4a','#4a3222',3)
  line(c,[372,322,430,318],'#e0b088',9)
  line(c,[446,368,446,240],'#7a5a34',7)
  for(const fx of [552,600])line(c,[fx,372,fx+10,372],'#5a3a22',4)
  poly(c,[430,392,510,314,640,296,770,314,850,392],'#e8cf9a')
  poly(c,[560,392,590,320,640,312,690,320,720,392],'#f4e3ba')
  for(const [px,py,col] of [[592,306,'#b55a4a'],[628,300,'#5a7a9a'],[664,302,'#8a6a4a'],[700,308,'#4a8a7a']]){
   oval(c,px,py,8,9,'#e0b088');rect(c,px-9,py+8,18,30,col,7)
   line(c,[px-9,py+38,px-9,py+46],'#5a3a22',4);line(c,[px+9,py+38,px+9,py+46],'#5a3a22',4)
  }
  bird(c,900,150,.7);bird(c,360,180,.55)
 }else if(type==='stone'){
  sun(c,1060,160,42)
  cloud(c,760,120,.7);bird(c,560,130,.65)
  hills(c,312,'#c9ab74');hills(c,352,d.ground,1.55)
  oval(c,290,258,16,18,'#e0b088',0,'#5a3a22',2.5)
  c.beginPath();c.arc(290,254,17.5,PI*1.05,PI*1.95);c.closePath();c.fillStyle='#6a4a2a';c.fill()
  poly(c,[270,286,310,286,322,352,258,352],'#b55a4a','#5a3a22',3)
  line(c,[310,294,356,312],'#e0b088',9)
  c.beginPath();c.arc(344,306,30,.35,2.5);c.lineWidth=4;c.strokeStyle='#6d5a3f';c.stroke()
  oval(c,370,296,8,8,'#cfc2a4',0,'#6d5a3f',2.5)
  line(c,[266,292,236,318],'#e0b088',9)
  for(let i=0;i<5;i++)oval(c,390+i*26,356-i*3,8,6,'#cfc2a4',0,'#6d5a3f',2)
  oval(c,910,186,25,27,'#3c2c24')
  poly(c,[890,164,922,148,930,174,898,180],'#3c2c24')
  poly(c,[856,212,966,212,944,318,880,318],'#3c2c24')
  poly(c,[856,212,880,212,864,262],'#4a382c')
  rect(c,880,310,24,58,'#3c2c24',9);rect(c,922,310,24,58,'#3c2c24',9)
  oval(c,852,262,22,36,'#4a382c',0,'#2a1c16',3)
  line(c,[982,160,990,360],'#3c2c24',6)
  poly(c,[968,150,1004,114,1010,166],'#3c2c24')
  line(c,[972,226,994,258],'#3c2c24',12)
  sheep(c,140,348,.6)
 }else if(type==='lion'){
  rect(c,0,70,378,322,'#2a2340');rect(c,902,70,378,322,'#2a2340')
  for(const [bx,by,bw,bh] of [[20,110,120,70],[170,140,110,58],[40,220,160,64],[220,250,120,54],[950,110,130,66],[1100,140,120,60],[1020,226,150,60],[900,270,100,50]])
   rect(c,bx,by,bw,bh,'#3c3358',10)
  rect(c,378,70,524,322,'#4a3b58')
  c.save();c.beginPath();c.rect(378,70,524,322);c.clip()
  glowAt(c,640,310,250,'#ffca78','66')
  rect(c,378,344,524,48,'#6b5237')
  oval(c,566,268,15,17,'#d8b088',0,'#5a3a22',2.5)
  c.beginPath();c.arc(566,264,16.5,PI*1.05,PI*1.95);c.closePath();c.fillStyle='#4a3a2a';c.fill()
  poly(c,[544,292,592,292,604,356,530,356],'#7a9a8a','#3a5a52',3)
  line(c,[566,312,590,330],'#d8b088',8);line(c,[568,312,544,330],'#d8b088',8)
  lion(c,770,304,.9)
  c.restore()
  rect(c,56,188,52,74,'#e8c26a',10,'#8a6a3a',4)
  glowAt(c,82,172,70,'#ffd36a','88');oval(c,82,168,13,18,'#ffe08a')
  for(let i=0;i<5;i++)oval(c,560+i*40,116,2.2,2.2,'#fff3d0')
 }else if(type==='fish'){
  const g=c.createLinearGradient(0,70,0,392);g.addColorStop(0,'#8fd3e4');g.addColorStop(.45,'#3f8ca8');g.addColorStop(1,'#164a66')
  rect(c,0,70,1280,322,g)
  line(c,[236,250,236,136],'#4a2c1c',7)
  poly(c,[242,142,326,222,242,236],'#fff1d6','#c9a87a',3)
  poly(c,[150,250,330,250,300,300,180,300],'#9a6238','#4a2c1c',5)
  line(c,[174,272,306,272],'#7a4a28',3)
  poly(c,[950,300,1080,238,1046,304,1082,364],'#2c4d63','#1b3446',5)
  oval(c,820,300,172,74,'#2c4d63',0,'#1b3446',6)
  oval(c,800,334,130,30,'#3f6a84')
  oval(c,684,280,14,14,'#e9f4f8');oval(c,686,282,7,7,'#1b3446')
  line(c,[652,312,684,324,706,316],'#1b3446',5)
  c.beginPath();c.arc(760,296,34,-1.1,.8);c.lineWidth=5;c.strokeStyle='#1b3446';c.stroke()
  poly(c,[790,226,832,196,842,238],'#2c4d63','#1b3446',4)
  poly(c,[790,372,838,392,842,362],'#2c4d63','#1b3446',4)
  for(let i=0;i<5;i++)oval(c,596-i*22,286+i*4,6,6,'#d8f0f7')
  for(let x=-20;x<1300;x+=80)line(c,[x,362,x+26,352,x+52,362],'#bfe4ef',4)
  for(let i=0;i<3;i++)oval(c,360+i*54,330,6,6,'#bfe4ef')
 }else if(type==='staff'){
  sun(c,210,158,52)
  cloud(c,1010,138,.85);bird(c,700,112,.65)
  hills(c,308,'#8fc07a');hills(c,348,'#5c8f52',1.5)
  oval(c,432,236,17,19,'#e0b088',0,'#5a3a22',2.5)
  c.beginPath();c.arc(432,232,18.5,PI*1.05,PI*1.95);c.closePath();c.fillStyle='#5a3a22';c.fill()
  poly(c,[408,258,456,258,472,360,392,360],'#5a8a8a','#335a5a',3)
  line(c,[452,270,488,300],'#e0b088',9)
  line(c,[478,360,478,222],'#7a5a34',7)
  c.beginPath();c.arc(490,220,18,PI*.95,PI*2.1);c.lineWidth=7;c.strokeStyle='#7a5a34';c.stroke()
  sheep(c,770,310,1);sheep(c,900,336,.62)
  poly(c,[490,392,640,366,900,356,1150,366,1170,382,900,374,640,382,520,392],'#7fc8d8')
  line(c,[560,378,700,366,900,362,1060,368],'#d8f4fb',4)
  line(c,[680,378,840,372,980,372],'#bfe8f2',3)
  for(let i=0;i<5;i++){const fx=560+i*110;line(c,[fx,366,fx,356],'#3f7d5e',3);oval(c,fx,354,5,5,'#ffe08a')}
 }else if(type==='lamb'){
  sun(c,220,158,48)
  cloud(c,1000,140,.85);bird(c,840,120,.6)
  hills(c,306,'#8fc07a');hills(c,346,d.ground,1.5)
  oval(c,250,250,13,15,'#e0b088',0,'#5a3a22',2)
  poly(c,[232,268,268,268,278,332,222,332],'#5a8a8a','#335a5a',2.5)
  line(c,[266,332,280,224],'#7a5a34',5)
  c.beginPath();c.arc(288,224,13,PI*.95,PI*2.1);c.lineWidth=5;c.strokeStyle='#7a5a34';c.stroke()
  for(let i=0;i<5;i++)oval(c,380+i*34,296+((i*7)%6),15,10,'#fff6e4',0,'#6d5a3f',2)
  glowAt(c,700,300,180,'#fff2b0','55')
  sheep(c,720,304,1.28)
  sheep(c,940,344,.55)
  oval(c,1080,340,66,52,'#3d7040');oval(c,1030,350,44,36,'#4f8b4f');oval(c,1130,350,44,36,'#4f8b4f')
  for(let i=0;i<6;i++){const fx=470+i*96;line(c,[fx,376,fx,366],'#3f7d5e',3);oval(c,fx,364,5,5,['#ffe08a','#ffb0a0','#fff4ce'][i%3])}
 }else if(type==='cross'){
  const g=c.createLinearGradient(0,70,0,392);g.addColorStop(0,'#2b2742');g.addColorStop(1,'#8a6068')
  rect(c,0,70,1280,322,g)
  for(let i=0;i<40;i++)oval(c,(i*227)%1240+20,((i*151)%230)+84,1.8+(i%3)*.7,1.8+(i%3)*.7,'#fff3d0aa')
  glowAt(c,640,240,230,'#ffd9a8','33')
  hills(c,296,'#4a3f58');hills(c,344,d.ground,1.5)
  for(const [x,h] of [[470,92],[640,132],[810,92]]){
   rect(c,x-8,372-h,16,h,'#1c141b',5)
   rect(c,x-42,372-h+26,84,16,'#1c141b',5)
  }
  cloud(c,260,160,1,'#4a4462');cloud(c,1020,140,.9,'#4a4462')
 }else if(type==='tomb'){
  sun(c,240,196,56)
  cloud(c,980,140,.85);bird(c,520,124,.7);bird(c,580,106,.55)
  hills(c,300,'#a8c08a');hills(c,346,d.ground,1.55)
  oval(c,900,340,170,120,'#a08e72')
  oval(c,860,318,150,118,'#b8a686')
  rect(c,780,248,150,144,'#a08e72',40)
  rect(c,818,270,82,122,'#3a2c30',40)
  const g2=c.createLinearGradient(0,270,0,392);g2.addColorStop(0,'#fffdf0');g2.addColorStop(1,'#ffd98a')
  rect(c,826,278,66,114,g2,32)
  glowAt(c,860,340,120,'#fff3c4','77')
  oval(c,700,352,56,56,'#b8ab90',0,'#6d5a3f',5)
  line(c,[672,368,720,346],'#8a7a5f',4)
  rect(c,840,352,34,10,'#fff9e9',4)
  line(c,[150,380,166,286],'#7a5434',9)
  for(const [dx,dy] of [[-48,-6],[-26,-24],[2,-30],[30,-24],[50,-4]])oval(c,166+dx,286+dy,34,12,'#4f8b4f',dx*.012)
  for(const [px,py,col] of [[360,322,'#8a6a9a'],[414,328,'#b55a4a'],[468,336,'#5a8a8a']]){
   oval(c,px,py,10,12,'#d8a878',0,'#5a3a22',2)
   c.beginPath();c.arc(px,py-2,11,PI*1.05,PI*1.95);c.closePath();c.fillStyle='#4a3a2a';c.fill()
   poly(c,[px-13,py+14,px+13,py+14,px+20,py+58,px-20,py+58],col,'#3a2a2a',2)
  }
  for(let i=0;i<6;i++){const fx=540+i*54;line(c,[fx,364,fx,354],'#3f7d5e',3);oval(c,fx,352,5,5,['#ffe08a','#ffb0a0'][i%2])}
 }else if(type==='samaritan'){
  sun(c,250,160,54)
  cloud(c,980,140,.85);bird(c,700,112,.65)
  hills(c,310,'#c9ab74');hills(c,350,d.ground,1.55)
  poly(c,[0,392,330,392,800,308,720,292,60,392],'#e2cf9f')
  oval(c,930,326,46,26,'#a8947a',0,'#6a5a4a',3)
  oval(c,972,286,17,14,'#a8947a',0,'#6a5a4a',3)
  line(c,[962,276,958,262],'#6a5a4a',5);line(c,[980,274,986,260],'#6a5a4a',5)
  for(const dx of [-26,-8,22,38])line(c,[930+dx,344,930+dx,376],'#6a5a4a',7)
  line(c,[884,322,864,344],'#6a5a4a',5)
  oval(c,498,352,16,15,'#c98a54',0,'#5a3a22',2.5)
  oval(c,556,360,58,16,'#8a5a3c',0,'#4a2c1c',3)
  rect(c,512,342,70,26,'#b55a4a',12,'#5a3a22',3)
  line(c,[584,362,632,376],'#8a5a3c',10)
  oval(c,676,270,17,19,'#d8a878',0,'#5a3a22',2.5)
  c.beginPath();c.arc(676,266,18.5,PI*1.05,PI*1.95);c.closePath();c.fillStyle='#3a2a22';c.fill()
  poly(c,[652,292,702,292,716,372,640,372],'#d8a04e','#7a5a2a',3)
  line(c,[654,306,614,332],'#d8a878',10)
  line(c,[696,308,724,346],'#d8a878',10)
  rect(c,592,336,14,20,'#9a6a4a',6,'#5a3a22',2);oval(c,599,330,6,6,'#d8b088',0,'#5a3a22',2)
 }else if(type==='prodigal'){
  sun(c,250,160,52)
  cloud(c,900,130,.8);bird(c,560,116,.6)
  hills(c,310,'#9ab886');hills(c,350,d.ground,1.55)
  rect(c,902,232,190,140,'#f4e6c8',8,'#8a6a4a',4)
  poly(c,[880,238,996,158,1114,238],'#ad5a44','#6a3a2a',5)
  rect(c,1030,170,24,48,'#caa07a',5,'#6a3a2a',3)
  rect(c,968,288,54,84,'#8a5a3c',24,'#5a3a22',3)
  glowAt(c,995,326,70,'#ffd36a','55')
  for(const wx of [922,1054])rect(c,wx,262,34,34,'#ffd98a',6,'#6a3a2a',3)
  glowAt(c,650,290,130,'#fff2b0','55')
  oval(c,616,272,16,18,'#d8a878',0,'#5a3a22',2.5)
  c.beginPath();c.arc(616,268,17.5,PI*1.05,PI*1.95);c.closePath();c.fillStyle='#5a3a22';c.fill()
  poly(c,[596,292,640,292,654,360,578,360],'#5a7a9a','#33505a',3)
  oval(c,694,254,17,19,'#e0b088',0,'#5a3a22',2.5)
  c.beginPath();c.arc(694,250,18.5,PI*1.05,PI*1.95);c.closePath();c.fillStyle='#6a5a4a';c.fill()
  poly(c,[670,276,718,276,734,362,654,362],'#b55a4a','#6a3a2a',3)
  line(c,[674,292,624,306],'#e0b088',10);line(c,[714,292,648,320],'#e0b088',10)
  tree(c,240,352,1.05,'#5c9a58')
  for(let i=0;i<6;i++){const fx=380+i*92;line(c,[fx,378,fx,368],'#3f7d5e',3);oval(c,fx,366,5,5,['#ffe08a','#ffb0a0','#fff4ce'][i%3])}
  for(let i=0;i<5;i++)oval(c,850+i*12,376-i*6,13,8,'#d8c39a',0,'#b8a17a',2)
 }else if(type==='supper'){
  const g=c.createLinearGradient(0,70,0,392);g.addColorStop(0,'#3a2a3e');g.addColorStop(1,'#6a4a4a')
  rect(c,0,70,1280,322,g)
  rect(c,552,96,176,118,'#2a3a66',28,'#8a6a3a',6)
  for(let i=0;i<12;i++)oval(c,576+((i*47)%124),116+((i*31)%76),2,2,'#fff3d0')
  line(c,[640,96,640,214],'#8a6a3a',5);line(c,[552,154,728,154],'#8a6a3a',5)
  rect(c,0,372,1280,20,'#4a3238')
  rect(c,290,296,700,28,'#b57a4c',12,'#4a2c1c',4)
  rect(c,330,324,42,66,'#6a422a',8);rect(c,908,324,42,66,'#6a422a',8)
  rect(c,520,292,250,12,'#fff9e9',5)
  oval(c,574,286,52,14,'#fff6dc',0,'#c9b99a',3)
  oval(c,574,270,40,20,'#f0b46a',0,'#8a5a3c',3)
  for(let k=-1;k<=1;k++)line(c,[574+k*16,256,570+k*13,276],'#a8663a',3)
  rect(c,806,238,44,52,'#e8c26a',14,'#8a6a3a',4)
  oval(c,828,238,26,9,'#ffd35f',0,'#8a6a3a',3)
  line(c,[828,290,828,304],'#8a6a3a',6);oval(c,828,308,22,6,'#e8c26a',0,'#8a6a3a',3)
  oval(c,706,270,22,30,'#c98a54',0,'#8a5a3c',3);rect(c,696,236,20,16,'#c98a54',5,'#8a5a3c',3)
  c.beginPath();c.arc(732,264,15,-1.2,1.2);c.lineWidth=5;c.strokeStyle='#8a5a3c';c.stroke()
  for(let i=0;i<7;i++)oval(c,912+(i%3)*10,304+Math.abs(i-3)*4,6,6,'#8a4a9a')
  line(c,[920,296,930,286],'#4f8b4f',3)
  line(c,[998,236,998,176],'#8a6a3a',4)
  glowAt(c,998,178,90,'#ffd36a','55')
  oval(c,998,178,12,16,'#ffe08a');rect(c,982,192,32,10,'#e8c26a',4,'#8a6a3a',2)
 }else if(type==='storm'){
  const g=c.createLinearGradient(0,70,0,392);g.addColorStop(0,'#1c2844');g.addColorStop(.6,'#33465e');g.addColorStop(1,'#1f4a5c')
  rect(c,0,70,1280,322,g)
  for(const [cx,cy,cr] of [[220,150,90],[420,120,110],[680,132,120],[940,118,100],[1140,150,88]])oval(c,cx,cy,cr*1.35,cr*.6,'#26324e')
  for(let i=0;i<10;i++){const rx=110+i*120,ry=160+((i*41)%70);line(c,[rx,ry+26,rx+34,ry+8],'#a8c0d0',3)}
  for(let i=0;i<36;i++){const rx=(i*193)%1260+14,ry=110+((i*97)%150);line(c,[rx,ry,rx-10,ry+22],'#c8d6e0aa',2.6)}
  glowAt(c,640,258,190,'#fff2b0','44')
  for(let k=0;k<3;k++){
   c.beginPath();c.moveTo(-40,318+k*26)
   for(let x=0;x<=1320;x+=70)c.lineTo(x,318+k*26+sin(x*.022+k*1.3)*16+(k*8))
   c.lineTo(1320,392);c.lineTo(-40,392);c.closePath();c.fillStyle=['#2a7186','#1f5a6e','#174b60'][k];c.fill()
  }
  for(let i=0;i<7;i++){const wx=80+i*180;line(c,[wx,338,wx+26,328,wx+52,338],'#d8f0f7',4)}
  poly(c,[470,300,810,300,756,356,524,356],'#9a6238','#4a2c1c',5)
  line(c,[500,328,780,328],'#7a4a28',3)
  line(c,[640,300,640,164],'#4a2c1c',8)
  poly(c,[646,170,772,238,646,256],'#f4e6c8','#8a6a4a',3)
  for(const [px,py,col] of [[556,288,'#5a7a9a'],[610,280,'#b55a4a'],[690,282,'#8a6a4a']]){oval(c,px,py-16,13,14,'#e0b088',0,'#5a3a22',2);rect(c,px-15,py-4,30,34,col,10)}
  line(c,[730,296,750,262],'#e0b088',8)
  for(let i=0;i<6;i++){const sx=(i<3?480:790)+((i%3)*14);oval(c,sx,352+((i%3)*8),10,5,'#e9f7fb')}
 }else if(type==='commission'){
  sun(c,220,158,50)
  cloud(c,1020,138,.85);bird(c,900,112,.6);bird(c,360,112,.55)
  hills(c,314,'#9ab886');hills(c,352,d.ground,1.55)
  glowAt(c,640,262,150,'#fff2b0','99')
  for(let k=0;k<14;k++){const a=k*PI/7;line(c,[640+cos(a)*70,250+sin(a)*70,640+cos(a)*112,250+sin(a)*112],'#fff2b0',5)}
  oval(c,640,238,16,18,'#f2d9a8',0,'#c9a87a',2)
  c.beginPath();c.arc(640,234,17.5,PI*1.05,PI*1.95);c.closePath();c.fillStyle='#8a6a4a';c.fill()
  poly(c,[612,260,668,260,682,350,598,350],'#fffaf0','#d8c7a5',3)
  line(c,[612,278,584,300],'#fffaf0',10);line(c,[668,278,696,300],'#fffaf0',10)
  const ds=[[476,294,'#b55a4a'],[538,300,'#5a7a9a'],[604,318,'#7a9a8a'],[716,312,'#8a6a4a'],[778,300,'#4a8a7a'],[840,292,'#c98a54']]
  ds.forEach(([px,py,col],k)=>{
   oval(c,px,py-16,13,15,'#d8a878',0,'#5a3a22',2)
   c.beginPath();c.arc(px,py-19,14,PI*1.05,PI*1.95);c.closePath();c.fillStyle=['#4a3a2a','#6a4a2a','#3a2a22'][k%3];c.fill()
   poly(c,[px-15,py,px+15,py,px+24,py+56,px-24,py+56],col,'#3a2a2a',2.5)
  })
  for(let i=0;i<6;i++){const fx=420+i*88;line(c,[fx,378,fx,368],'#3f7d5e',3);oval(c,fx,366,5,5,['#ffe08a','#ffb0a0'][i%2])}
 }else if(type==='new'){
  const g=c.createLinearGradient(0,70,0,392);g.addColorStop(0,'#ffe08a');g.addColorStop(.55,'#ffe9b0');g.addColorStop(1,'#fff6dc')
  rect(c,0,70,1280,322,g)
  glowAt(c,640,206,220,'#fff8d6','cc')
  for(let k=0;k<16;k++){const a=k*PI/8;line(c,[640+cos(a)*84,206+sin(a)*84,640+cos(a)*150,206+sin(a)*150],'#ffd36a',6)}
  oval(c,640,206,62,62,'#fff8d6');oval(c,640,206,42,42,'#ffd35f')
  for(const tx of [352,928]){
   rect(c,tx-4,236,48,136,'#f7e4b4',8,'#b98a4a',4)
   poly(c,[tx-12,238,tx+20,200,tx+52,238],'#e6b86a','#b98a4a',4)
   rect(c,tx+10,258,20,28,'#ffd98a',6,'#b98a4a',2.5)
   glowAt(c,tx+20,272,34,'#ffd98a','77')
  }
  rect(c,388,298,504,74,'#f2d79a',10,'#b98a4a',4)
  for(let i=0;i<13;i++)rect(c,392+i*38,286,22,14,'#f7e4b4',4,'#b98a4a',2.5)
  const jewels=['#e8746a','#f2a557','#f3d35b','#8fc98a','#78a9d8','#b08ad8']
  for(let i=0;i<13;i++)rect(c,398+i*38,358,16,8,jewels[i%6],3)
  for(const gx of [470,810]){
   rect(c,gx-23,312,46,60,'#fffdf0',23,'#c9a45c',4)
   glowAt(c,gx,344,46,'#fff8d6','88')
   c.beginPath();c.arc(gx,344,12,PI,0);c.lineWidth=3.5;c.strokeStyle='#e6cf94';c.stroke()
  }
  rect(c,588,304,104,68,'#fffdf0',52,'#c9a45c',4.5)
  glowAt(c,640,346,90,'#fff8d6','aa')
  c.beginPath();c.arc(640,344,36,PI,0);c.lineWidth=4.5;c.strokeStyle='#e6cf94';c.stroke()
  line(c,[640,308,640,372],'#e6cf94',4)
  for(let i=0;i<7;i++){const a=PI+i*PI/6;oval(c,640+cos(a)*46,344+sin(a)*46,4.6,4.6,'#fff9e9')}
  const rg=c.createLinearGradient(0,366,0,392);rg.addColorStop(0,'#bfe6f2');rg.addColorStop(1,'#7ec4dc')
  poly(c,[600,392,630,362,650,362,680,392],rg)
  for(let i=0;i<4;i++)line(c,[640-22+i*10,386-i*6,640+10+i*10,382-i*6],'#ffffff',2.4)
  for(const tx of [220,1060]){
   rect(c,tx-8,300,16,80,'#8a6a3a',5)
   oval(c,tx,268,62,50,'#6aae6a');oval(c,tx-38,290,36,28,'#7cbc74');oval(c,tx+38,290,36,28,'#7cbc74')
   for(const [dx,dy] of [[-22,-6],[16,-14],[30,12],[-6,16],[8,-34]])oval(c,tx+dx,268+dy,7,7,'#e2574a')
  }
  for(let i=0;i<8;i++){const fx=340+i*100;line(c,[fx,384,fx,374],'#3f7d5e',3);oval(c,fx,372,5,5,['#ffe08a','#ffb0a0','#fff4ce'][i%3])}
  bird(c,420,148,.7);bird(c,860,132,.65)
 }else if(type==='coin'){
  // A woman lights a lamp and sweeps for her lost coin. Warm clay room.
  const g=c.createLinearGradient(0,70,0,392);g.addColorStop(0,'#6a4a3e');g.addColorStop(1,'#c98a5a')
  rect(c,0,70,1280,322,g)
  rect(c,0,70,1280,44,'#4a322c')
  for(let i=0;i<9;i++)rect(c,40+i*148,114,10,242,'#8a5a3a',4)
  rect(c,0,356,1280,36,'#9a6a44')
  rect(c,930,120,220,140,'#2c3a62',14,'#8a6a4a',8)
  for(const [wx,wy] of [[948,138],[1042,138],[948,200],[1042,200]])rect(c,wx,wy,84,wy<180?50:42,'#3c4e82',8)
  rect(c,120,236,260,18,'#b57a4c',8);rect(c,150,254,16,104,'#8a5a3a',5);rect(c,334,254,16,104,'#8a5a3a',5)
  for(const [dx,col] of [[-70,'#c8563f'],[-20,'#3a8c84'],[30,'#e0a53a'],[80,'#7d6bc4']])oval(c,250+dx,220,18,16,col)
  glowAt(c,700,200,170,'#ffe08a','88')
  // Woman in a headscarf, seen from behind and side, sweeping.
  poly(c,[650,356,736,356,722,256,664,256],'#8a6aa0','#4a3a6a',4)
  oval(c,692,232,30,32,'#e6b288',0,'#6a4a3a',3)
  oval(c,692,206,34,24,'#c8563f');poly(c,[656,214,728,214,728,238,656,238],'#c8563f')
  line(c,[724,268,772,246],'#e6b288',12)
  rect(c,760,212,38,42,'#ffe08a',12,'#b8862f',3);oval(c,779,200,10,14,'#fff3b0');line(c,[779,216,779,250],'#6a4a3a',4)
  line(c,[648,246,588,356],'#8a5a3a',8);poly(c,[572,354,606,346,598,384,556,384],'#e8c26a','#8a5a3a',3)
  // The found coin shines on the floor.
  glowAt(c,520,342,64,'#ffe08a','bb');oval(c,520,346,22,12,'#ffd35f',0,'#b8862f',3);oval(c,520,344,14,8,'#fff1b0')
  for(const [x,y] of [[468,316],[562,324],[500,302]]){line(c,[x-8,y,x+8,y],'#fff3b0',3);line(c,[x,y-8,x,y+8],'#fff3b0',3)}
 }else if(type==='builders'){
  // Two houses, one on rock and one on sand, under the same storm.
  const g=c.createLinearGradient(0,70,0,392);g.addColorStop(0,'#5a6a86');g.addColorStop(1,'#a8b0a0')
  rect(c,0,70,1280,322,g)
  for(const [cx,cy,r] of [[260,132,70],[520,108,84],[820,122,80],[1080,138,70]])oval(c,cx,cy,r*1.5,r*.62,'#3e4a66')
  for(let i=0;i<26;i++){const rx=40+i*47,ry=150+((i*53)%80);line(c,[rx,ry,rx-10,ry+26],'#c8d6e0aa',3)}
  poly(c,[60,392,130,260,300,226,470,280,560,392],'#8a8478','#5a544a',5)
  poly(c,[150,392,210,300,390,292,430,392],'#6f665a')
  rect(c,170,224,180,80,'#f4e6c8',10,'#8a6a4a',5)
  poly(c,[150,232,260,160,370,232],'#b55a4a','#6a3a2a',5)
  rect(c,238,258,46,46,'#8a5a3c',8,'#5a3a22',3)
  rect(c,188,244,34,32,'#ffd98a',6,'#6a3a2a',3);rect(c,300,244,34,32,'#ffd98a',6,'#6a3a2a',3)
  poly(c,[700,392,780,338,930,330,1120,342,1220,392],'#e2cf9f','#b8a17a',4)
  c.save();c.translate(960,332);c.rotate(.24)
  rect(c,-84,-76,168,76,'#f4e6c8',9,'#8a6a4a',5)
  poly(c,[-100,-70,0,-134,100,-70],'#b55a4a','#6a3a2a',5)
  rect(c,-22,-42,44,42,'#8a5a3c',7,'#5a3a22',3)
  rect(c,-66,-56,30,28,'#ffd98a',5,'#6a3a2a',2.5)
  c.restore()
  for(const [px,py,col] of [[610,302,'#5a7a9a'],[688,308,'#c98a54']]){
   oval(c,px,py-46,17,18,'#e0b088',0,'#5a3a22',2.5);c.beginPath();c.arc(px,py-50,18,PI*1.05,PI*1.95);c.closePath();c.fillStyle='#4a3a2a';c.fill()
   poly(c,[px-20,py-26,px+20,py-26,px+28,py+50,px-28,py+50],col,'#3a2a2a',3)
  }
  for(let i=0;i<5;i++)line(c,[680+i*28,168+i*4,664+i*28,192+i*4],'#c8d6e0aa',3)
 }else if(type==='servant'){
  // The forgiven servant and his fellow servant, with the king's kind gift.
  const g=c.createLinearGradient(0,70,0,392);g.addColorStop(0,'#f2c27a');g.addColorStop(1,'#e2a86a')
  rect(c,0,70,1280,322,g)
  for(const x of [80,170,260]){rect(c,x,110,44,270,'#e8dcc0',10,'#b8a17a',4);rect(c,x-10,104,64,20,'#d8c8a4',8,'#b8a17a',3)}
  rect(c,40,92,300,24,'#c9a36a',8,'#8a6a4a',4)
  rect(c,0,356,1280,36,'#b58a62')
  glowAt(c,420,190,150,'#fff2b0','88')
  rect(c,330,150,160,120,'#fff6e0',12,'#b8862f',5)
  for(let i=0;i<4;i++)line(c,[356,180+i*22,462,180+i*22],'#c9a36a',5)
  line(c,[336,156,486,264],'#c8563f',9)
  oval(c,610,222,30,32,'#d8a878',0,'#5a3a22',3);c.beginPath();c.arc(610,216,32,PI*1.02,PI*1.98);c.closePath();c.fillStyle='#3a2a22';c.fill()
  poly(c,[574,254,646,254,664,352,556,352],'#3a8c84','#274a52',3)
  poly(c,[682,278,762,286,748,342,676,336],'#e8c26a','#8a6a3a',4);line(c,[688,288,746,294],'#b8862f',4)
  line(c,[642,270,684,292],'#d8a878',11)
  glowAt(c,960,270,130,'#ffe08a','55')
  oval(c,990,256,26,28,'#d8a878',0,'#5a3a22',3);c.beginPath();c.arc(990,250,28,PI*1.02,PI*1.98);c.closePath();c.fillStyle='#6a4a2a';c.fill()
  poly(c,[960,286,1022,286,1040,356,944,356],'#8a6a9a','#4a3a5a',3)
  line(c,[956,300,918,282],'#d8a878',10);line(c,[1024,300,1062,280],'#d8a878',10)
  oval(c,838,336,36,28,'#b8862f',0,'#6a4a2a',3)
  for(const [dx,dy] of [[-12,-6],[8,-10],[16,6],[-6,8]])oval(c,838+dx,336+dy,13,8,'#ffd35f',0,'#b8862f',2)
 }else if(type==='vineyard'){
  // Rows of vines and the landowner's generous pay.
  sun(c,220,158,52);cloud(c,1020,138,.85);bird(c,690,112,.62)
  hills(c,304,'#9ec07a');hills(c,348,d.ground,1.5)
  for(let r=0;r<3;r++){
   const y=296+r*32
   for(let i=0;i<6;i++){
    const x=470+i*124+r*16
    rect(c,x-4,y-70,8,74,'#8a5a3a',3)
    line(c,[x-34,y-58,x+34,y-54],'#8a5a3a',4)
    oval(c,x-30,y-66,26,16,'#4f8b4f');oval(c,x,y-72,28,17,'#5c9a58');oval(c,x+30,y-64,24,15,'#4f8b4f')
    for(const [dx,dy] of [[-24,-68],[4,-76],[28,-62]])oval(c,x+dx,y+dy,6,6,'#8a4a9a')
   }
  }
  rect(c,120,286,170,16,'#b57a4c',8);rect(c,140,302,14,62,'#8a5a3a',4);rect(c,256,302,14,62,'#8a5a3a',4)
  for(const [cx,cy] of [[170,274],[198,280],[228,274]])oval(c,cx,cy,12,9,'#ffd35f',0,'#b8862f',2)
  for(const [px,py,col] of [[350,254,'#b55a4a'],[428,248,'#5a8a8a']]){
   oval(c,px,py-42,16,17,'#e0b088',0,'#5a3a22',2.5);c.beginPath();c.arc(px,py-46,17,PI*1.05,PI*1.95);c.closePath();c.fillStyle='#4a3a2a';c.fill()
   poly(c,[px-18,py-24,px+18,py-24,px+26,py+60,px-26,py+60],col,'#3a2a2a',3)
   line(c,[px-18,py-10,px-44,py+2],'#e0b088',9)
  }
  for(let i=0;i<5;i++){const fx=560+i*100;line(c,[fx,378,fx,368],'#3f7d5e',3);oval(c,fx,366,5,5,i%2?'#ffe08a':'#ffb0a0')}
 }else if(type==='mustard'){
  // A tiny seed becomes a large tree where the birds rest.
  sun(c,220,158,50);cloud(c,1000,138,.85);bird(c,420,120,.62);bird(c,1040,100,.5)
  hills(c,310,'#9ec07a');hills(c,350,d.ground,1.5)
  rect(c,760,236,34,128,'#7a5434',9,'#5a3a22',4)
  line(c,[776,290,720,244],'#7a5434',12);line(c,[776,284,842,236],'#7a5434',12)
  oval(c,776,188,128,86,'#4f8b4f');oval(c,664,224,70,54,'#5c9a58');oval(c,890,224,72,56,'#5c9a58');oval(c,776,134,78,54,'#69a762');oval(c,700,152,56,42,'#5c9a58');oval(c,856,154,58,42,'#69a762')
  for(const [nx,ny] of [[732,224],[862,202]])oval(c,nx,ny,16,12,'#8a6a4a',0,'#5a3a22',2.5)
  for(const [bx,by] of [[692,236],[842,216],[790,160]]){oval(c,bx,by,14,10,'#ffd98a',0,'#b8862f',2.5);oval(c,bx+12,by-8,8,8,'#ffd98a',0,'#b8862f',2.5);poly(c,[bx-13,by,bx-24,by-6,bx-22,by+6],'#b8862f')}
  poly(c,[150,392,230,300,360,300,430,392],'#8a7448')
  for(const [sx,sy] of [[250,318],[330,310],[410,322]]){line(c,[sx,sy,sx,sy-22],'#4f8b4f',4);oval(c,sx-8,sy-24,10,6,'#69a762');oval(c,sx+8,sy-26,10,6,'#69a762')}
  oval(c,180,300,34,20,'#e0b088',0,'#5a3a22',3);oval(c,214,308,14,10,'#e0b088',0,'#5a3a22',2.5)
  glowAt(c,172,286,44,'#fff2b0','77');oval(c,172,286,9,8,'#7a5434',0,'#4a2c1c',2.5)
  bird(c,520,160,.6);bird(c,570,140,.48)
 }else{
  sun(c,640,196,70)
  hills(c,316,'#9ab886');hills(c,352,d.ground,1.55)
 }
}
