import * as T from 'three'
import {group,bake,ball,cyl,gem,box,ring} from './geo.js'
import data from './shapes.json'
import {dress,currentLook,hair,LOOK_IDS,TINTS,normLook,defaultHair,HAIR_STYLES,OUTFITS} from './fashion.js'

// ---------------------------------------------------------------------------
// Clay-toy people. All four looks share one builder, one rig and one palette,
// so the boy, girl, man and woman sit together in the same world.
// ---------------------------------------------------------------------------
const SKIN=0xf6aa78,SKIN_D=0xed885f,BLUSH=0xed7d61,LIP=0x542425,TEETH=0xfff9df
const EYE_W=0xfff9e5,IRIS=0x5f493b,PUPIL=0x241821,HAIR=0x69371e,HAIR_L=0x99542b
const CREAM=0xf8e9c7,DENIM=0x507cb1,DENIM_L=0x7da3cc,DENIM_D=0x3e628f
const SHOE=0x6b4a38,SMART_SHOE=0x6b3f2e,RAIN=0xf3c64d,RAIN_D=0xd9a532,GOLD=0xffc754

const RIG={
 boy:{root:.86,head:1.19,torsoW:.43,torsoD:.255,armX:.38,armR:.122,legX:.19,kid:true},
 girl:{root:.79,head:1.25,torsoW:.355,torsoD:.235,armX:.31,armR:.098,legX:.17,kid:true},
 man:{root:1.04,head:.995,torsoW:.50,torsoD:.30,armX:.445,armR:.155,legX:.23,kid:false},
 woman:{root:.95,head:1.0,torsoW:.365,torsoD:.245,armX:.335,armR:.108,legX:.18,kid:false}
}
let playerStyle={look:'boy',hair:0,outfit:0,tint:0}
const humanActors=[]

export function setPlayerStyle(st){
 if(st)playerStyle=cleanStyle(st)
 for(const r of humanActors){
  if(!r.follow)continue
  r.setStyle(playerStyle,r.hatIndex??0)
 }
}
// Kept for old callers. A boolean still maps to the two kid looks.
export function setFemale(v){setPlayerStyle({...playerStyle,look:v?'girl':'boy',hair:defaultHair(v?'girl':'boy')})}
export function getPlayerStyle(){return {...playerStyle}}

function cleanStyle(st={}){
 const look=normLook(st.look)
 const hairN=Number.isInteger(+st.hair)?Math.max(0,Math.min(HAIR_STYLES.length-1,+st.hair)):defaultHair(look)
 const outfit=Number.isInteger(+st.outfit)?Math.max(0,Math.min(OUTFITS.length-1,+st.outfit)):0
 const tint=Number.isInteger(+st.tint)?Math.max(0,Math.min(TINTS.length-1,+st.tint)):0
 return {look,hair:hairN,outfit,tint}
}

function planFor(st){
 const look=normLook(st.look),rig=RIG[look],kid=rig.kid,fem=look==='girl'||look==='woman'
 const outfit=Math.max(0,Math.min(OUTFITS.length-1,st.outfit|0))
 const tint=TINTS[Math.max(0,Math.min(TINTS.length-1,st.tint|0))]
 const p={...rig,look,kid,fem,outfit,tint,longSleeve:false,boots:false,smart:false,
  top:tint.n,topLight:tint.ln,topDark:tint.dn,bottom:DENIM,bottomLight:DENIM_L,
  skirt:null,sash:null,vest:false,apron:false,cape:false,coat:false,hood:false,
  bootColor:0xe7ae37,shorts:kid}
 if(outfit===0){
  p.bottom=kid?DENIM:DENIM
  if(look==='girl'){p.shorts=false;p.skirt={c:DENIM,l:DENIM_L,d:DENIM_D}}
  else p.shorts=kid
 }else if(outfit===1){
  p.top=CREAM;p.topLight=0xfff6dd;p.topDark=0xe8d7b2
  p.bottom=DENIM;p.bottomLight=DENIM_L;p.shorts=kid
 }else if(outfit===2){
  p.smart=true
  if(fem){
   p.top=tint.n;p.topLight=tint.ln;p.topDark=tint.dn
   p.skirt={c:tint.n,l:tint.ln,d:tint.dn}
   p.sash=CREAM;p.shorts=false
  }else{
   p.vest=true;p.topLight=CREAM
   p.bottom=0x46546e;p.bottomLight=0x5e6f8c;p.shorts=false
  }
 }else if(outfit===3){
  p.longSleeve=true
  p.top=tint.n;p.topLight=tint.ln;p.topDark=tint.dn
  p.bottom=0x55657e;p.bottomLight=0x70819b;p.shorts=false
  if(fem)p.skirt={c:0x55657e,l:0x70819b,d:0x3e4b61}
  else p.inner=CREAM
 }else if(outfit===4){
  p.longSleeve=true;p.boots=true;p.coat=true;p.hood=true
  p.top=RAIN;p.topLight=0xffdc7a;p.topDark=RAIN_D
  p.bottom=0x465a78;p.bottomLight=0x5d7391;p.shorts=false
 }else if(outfit===5){
  p.apron=true
  p.bottom=kid?DENIM:0x7a5a44;p.bottomLight=kid?DENIM_L:0x94745c;p.shorts=kid
 }else if(outfit===6){
  p.cape=true;p.top=CREAM;p.topLight=0xfff6dd;p.topDark=0xe8d7b2
  p.capeColor=tint.dn;p.capeLight=tint.n
  p.bottom=0x56627a;p.bottomLight=0x73819b;p.shorts=false
 }
 return p
}

function bakedPart(pivot,build){
 const raw=group(null);build(raw);bake(raw)
 const mesh=raw.children.find(c=>c.isMesh)
 const g=group(null,pivot[0],pivot[1],pivot[2])
 if(mesh){mesh.geometry.translate(-pivot[0],-pivot[1],-pivot[2]);g.add(mesh)}
 return g
}
function patch(raw,x,y,z,w,h,d,col,b=.02,rz=0){
 const m=box(raw,x,y,z,w,h,d,col,b)
 if(rz)m.rotation.z=rz
 return m
}

function buildHead(raw,p){
 const {look}=p,man=look==='man',woman=look==='woman',girl=look==='girl',boy=look==='boy'
 // Ears
 for(const s of [-1,1]){
  ball(raw,s*.49,-.01,.02,.095,.12,.075,SKIN,12)
  ball(raw,s*.50,-.01,.065,.05,.06,.03,0xe4815d,8)
 }
 // Face: one soft clay shape, with a small difference for each look.
 if(man){
  ball(raw,0,-.005,.01,.525,.455,.465,SKIN,22)
  ball(raw,0,-.20,.06,.44,.30,.34,SKIN,14) // square jaw
 }else if(woman){
  ball(raw,0,-.01,.01,.475,.46,.435,SKIN,22)
  for(const s of [-1,1])ball(raw,s*.497,-.06,.06,.036,.036,.022,GOLD,8) // small gold studs
 }else ball(raw,0,-.01,.01,.505,.468,.458,SKIN,22)
 // Eyes: bright on the two kids, narrower on the man, soft lashes on the woman and girl.
 const es=girl?1.09:boy?1.03:woman?1:.92,eyeY=man ? .05:.058
 for(const s of [-1,1]){
  ball(raw,s*.19,eyeY,.405,.092*es,.12*es,.045,EYE_W,14)
  ball(raw,s*.19,eyeY-.005,.448,.066*es,.093*es,.03,0x6b4a2a,14)
  ball(raw,s*.19,eyeY-.005,.468,.048*es,.068*es,.024,PUPIL,12)
  ball(raw,s*.165,eyeY+.031,.482,.025*es,.027*es,.016,'#ffffff',8)
  ball(raw,s*.214,eyeY-.037,.482,.012*es,.012*es,.008,'#ffffff',6)
  if(woman||girl){
   const lash=ball(raw,s*.272,eyeY+.062,.43,.058,.021,.022,HAIR,8);lash.rotation.z=s*.36
   ball(raw,s*.242,eyeY+.087,.432,.028,.014,.018,HAIR,8)
  }
  const bw=man ? .132:woman ? .096:girl ? .094:.113,bh=man ? .047:woman ? .028:girl ? .03:.034
  const br=ball(raw,s*.195,man ? .208:.222,.415,bw,bh,.033,HAIR,10);br.rotation.z=man?s*.11:woman?-s*.16:girl?-s*.18:-s*.10
  const bl=man?0xee9a72:woman?0xf0958a:girl?0xf2887c:BLUSH
  const bs=man?[.06,.036,.02]:woman?[.078,.046,.025]:girl?[.09,.055,.027]:[.075,.05,.025]
  ball(raw,s*.32,-.105,.345,bs[0],bs[1],bs[2],bl,10)
 }
 if(boy)for(const s of [-1,1])for(const [dx,dy] of [[-.035,-.008],[.022,-.03]])
  ball(raw,s*.30+dx,-.075+dy,.365,.013,.013,.01,0xc9784f,6)
 // Nose and smile
 ball(raw,0,-.045,man ? .50:.49,man ? .084:woman ? .062:.068,man ? .066:woman ? .054:.06,man ? .082:woman ? .062:.07,SKIN_D,12)
 const lip=man||boy?LIP:0xa8475a
 const lw=man ? .102:woman ? .096:girl ? .088:.09,lh=man ? .044:woman ? .056:girl ? .052:.048
 ball(raw,0,-.205,.448,lw,lh,.024,lip,12)
 ball(raw,0,-.198,.462,.058,.022,.014,TEETH,8)
 for(const s of [-1,1])ball(raw,s*(lw*.9),-.191,.44,.03,.022,.012,lip,8)
 // Base hair: short curls behind every hat and hair style.
 ball(raw,0,.205,-.07,.535,.32,.50,HAIR,18)
 ball(raw,0,.00,-.23,.47,.33,.29,HAIR,16)
 for(const s of [-1,1]){
  ball(raw,s*.44,.055,.05,.125,.21,.17,HAIR,12)
  if(!man)ball(raw,s*.39,.245,.19,.165,.155,.15,HAIR_L,12)
 }
 if(man){
  // A short side part with a swept top and sideburns.
  const quiff=ball(raw,.10,.43,.20,.32,.125,.23,HAIR,12);quiff.rotation.z=-.26
  ball(raw,-.20,.375,.22,.22,.10,.19,HAIR,12)
  ball(raw,.27,.40,.20,.17,.09,.15,HAIR_L,10)
  ball(raw,-.33,.30,.34,.085,.075,.065,HAIR,8);ball(raw,.33,.30,.34,.085,.075,.065,HAIR,8)
  for(const s of [-1,1])ball(raw,s*.452,.035,.10,.066,.18,.115,HAIR,10)
 }else if(girl||woman){
  // Smooth side fringe. Long hair or braids sit on top of it.
  const f1=ball(raw,-.19,.37,.31,.245,.092,.15,HAIR,12);f1.rotation.z=.28
  const f2=ball(raw,.17,.38,.30,.22,.082,.14,HAIR_L,12);f2.rotation.z=-.22
  for(const [x,y,z,rx,ry,rz,c] of [[-.31,.40,.21,.14,.10,.11,HAIR],[.31,.40,.21,.14,.10,.11,HAIR],[0,.42,.28,.15,.095,.085,HAIR_L]])
   ball(raw,x,y,z,rx,ry,rz,c,10)
 }else{
  for(const [x,y,z,rx,ry,rz,c] of [
   [-.31,.39,.22,.15,.105,.115,HAIR],[.31,.39,.22,.15,.105,.115,HAIR],
   [-.11,.43,.26,.16,.11,.12,HAIR_L],[.11,.44,.26,.155,.105,.115,HAIR],
   [0,.405,.35,.15,.09,.075,HAIR_L],
   [-.26,.30,.36,.085,.075,.065,HAIR],[.26,.30,.36,.085,.075,.065,HAIR]
  ])ball(raw,x,y,z,rx,ry,rz,c,10)
  // The boy keeps the tousled curls and a small cowlick at the crown.
  const tuft=ball(raw,.13,.515,.03,.085,.15,.085,HAIR_L,10);tuft.rotation.z=-.42
  const tuft2=ball(raw,.21,.495,-.01,.065,.11,.07,HAIR,8);tuft2.rotation.z=-.52
 }
}

function buildTorso(raw,p){
 const {look,outfit,tint,kid,fem}=p,w=p.torsoW,d=p.torsoD
 const man=look==='man',woman=look==='woman'
 const top=p.top
 // Hips, torso, shoulders and neck. Each look has its own simple shape.
 ball(raw,0,.735,0,w*(woman?1.05:man ? .92:.96),.205,d*(woman?1.02:.98),p.skirt?p.skirt.c:p.bottom,16)
 if(woman)ball(raw,0,.92,0,w*.85,.26,d*.9,top,16)
 ball(raw,0,1.03,0,w,.40,d*(woman ? .94:1),top,18)
 ball(raw,0,1.285,0,w*(man?1.14:woman ? .93:1.01),.15,d*(woman ? .9:.94),top,14)
 ball(raw,0,1.455,.005,.135,.14,.12,SKIN,12)
 ring(raw,0,1.385,.008,.16,.045,CREAM)
 for(let j=0;j<4;j++)ball(raw,0,1.29+j*.13,.02,.022,.075,.03,CREAM,8) // faint clay seam
 if(outfit===0){
  patch(raw,w*.42,1.145,d*.83,.15,.16,.035,p.topLight,.02)
  ball(raw,w*.42,1.22,d*.86,.03,.03,.02,GOLD,8)
 }
 if(outfit===1){
  // Denim bib and straps over a cream tee.
  patch(raw,0,1.075,d*.87,w*.80,.44,.07,DENIM,.035)
  patch(raw,0,1.16,d*.94,.24,.17,.03,DENIM_D,.02)
  for(const s of [-1,1]){
   patch(raw,s*w*.52,1.24,d*.80,.10,.40,.045,DENIM,.02,s*.04)
   ball(raw,s*w*.46,1.265,d*.885,.048,.048,.03,GOLD,8)
  }
  ball(raw,0,1.06,d*.94,.028,.028,.02,GOLD,8)
 }
 if(outfit===2){
  if(p.skirt){
   cyl(raw,0,.585,0,w*.88,w*1.42,.39,p.skirt.c,22)
   cyl(raw,0,.398,0,w*1.40,w*1.45,.055,p.skirt.l,22)
   cyl(raw,0,.785,0,w*1.00,w*1.03,.075,p.sash||CREAM,22)
   for(const s of [-1,1])patch(raw,s*w*.34,1.18,d*.72,.09,.10,.05,p.topLight,.02,s*.18)
   patch(raw,0,1.13,d*.90,.26,.20,.03,CREAM,.02)
   for(let j=0;j<2;j++)ball(raw,0,1.10+j*.10,d*.96,.028,.028,.018,GOLD,8)
  }else{
   // Sunday shirt with a contrast waistcoat.
   patch(raw,0,1.03,d*.92,.11,.60,.045,CREAM,.02)
   for(const s of [-1,1])patch(raw,s*w*.55,1.12,d*.88,.16,.34,.04,p.topDark,.03)
   for(let j=0;j<4;j++)ball(raw,0,.84+j*.135,d*.955,.03,.03,.02,GOLD,8)
   patch(raw,0,.82,d*.80,w*2.0,.075,.05,p.topDark,.02)
  }
 }
 if(outfit===3){
  if(p.skirt){
   cyl(raw,0,.585,0,w*.88,w*1.40,.39,p.skirt.c,22)
   cyl(raw,0,.398,0,w*1.38,w*1.43,.05,p.skirt.l,22)
  }
  patch(raw,0,1.03,d*.945,.105,.64,.045,CREAM,.02)
  for(let j=0;j<4;j++)ball(raw,0,.82+j*.13,d*.982,.034,.034,.022,0x8a5a3a,8)
  for(const s of [-1,1])patch(raw,s*w*.58,1.09,d*.88,.13,.24,.04,p.topDark,.03)
 }
 if(outfit===4){
  // Long hooded raincoat with a placket, pockets and toggles.
  cyl(raw,0,.61,0,w*1.00,w*1.16,.46,RAIN,22)
  cyl(raw,0,.395,0,w*1.13,w*1.18,.045,RAIN_D,22)
  patch(raw,0,1.03,d*.965,.105,.62,.035,RAIN_D,.02)
  for(let j=0;j<4;j++){
   ball(raw,0,.80+j*.15,d*1.0,.036,.036,.025,0x5b4632,8)
   patch(raw,-.056,.80+j*.15,d*.995,.055,.02,.02,0x5b4632,.01)
  }
  for(const s of [-1,1])patch(raw,s*w*.56,.80,d*.92,.16,.15,.045,0xe4b23a,.03)
  ball(raw,0,1.36,-d*.62,w*.64,.19,.24,RAIN,14)
  ball(raw,0,1.42,-d*.44,w*.42,.10,.16,RAIN_D,12)
 }
 if(outfit===5){
  // Baker apron over the outfit.
  patch(raw,0,1.085,d*.93,w*.68,.40,.06,CREAM,.03)
  patch(raw,0,.735,d*.98,w*.98,.38,.07,CREAM,.04)
  patch(raw,0,.82,d*1.01,w*1.02,.075,.035,0xb8845a,.015)
  for(const s of [-1,1])patch(raw,s*w*.34,1.22,d*.84,.07,.22,.04,0xb8845a,.015,s*.06)
  patch(raw,0,.70,d*1.03,.24,.16,.025,0xead2a8,.02)
  patch(raw,0,.86,d*1.04,.18,.025,.02,0xb8845a,.01)
 }
 if(outfit===6){
  // A warm trail cape and clasp.
  patch(raw,0,1.00,-d-.10,w*1.72,.86,.09,p.capeColor,.06)
  ball(raw,0,1.32,-.06,w*1.15,.12,d*.98,p.capeColor,16)
  patch(raw,0,1.02,d*.965,.10,.66,.035,p.capeLight,.02)
  gem(raw,0,1.34,d+.04,.075,.075,.045,GOLD)
  for(const s of [-1,1])ball(raw,s*w*.70,1.30,-.02,.12,.10,.12,GOLD,10)
 }
 if(outfit===3&&!p.skirt){
  // Cardigan hem and buttons are on the front already.
 }
}

function buildLeg(raw,s,p){
 const x=s*p.legX
 if(p.skirt){
  ball(raw,x,.37,0,.13,.24,.145,SKIN,12)
  ball(raw,x,.19,0,.105,.16,.11,SKIN,12)
  cyl(raw,x,.135,0,.112,.112,.11,CREAM,12)
  if(p.smart){
   ball(raw,x,.088,.05,.165,.088,.235,SMART_SHOE,14)
   patch(raw,x,.145,.075,.24,.035,.11,SMART_SHOE,.012)
  }else{
   ball(raw,x,.088,.05,.165,.088,.235,CREAM,14)
   ball(raw,x,.045,.055,.17,.04,.24,p.topDark,14)
   patch(raw,x,.13,.09,.18,.03,.07,p.topLight,.01)
  }
  return
 }
 if(p.shorts){
  ball(raw,x,.39,0,.128,.19,.14,SKIN,12)
  ball(raw,x,.19,0,.102,.16,.11,SKIN,12)
  cyl(raw,x,.14,0,.108,.108,.10,CREAM,12)
  ball(raw,x,.585,0,.172,.16,.185,p.bottom,14)
  cyl(raw,x,.525,0,.165,.18,.08,p.bottomLight,16)
  ball(raw,x,.088,.05,.165,.088,.235,CREAM,14)
  ball(raw,x,.045,.055,.17,.04,.24,p.topDark,14)
  patch(raw,x,.132,.09,.19,.03,.10,p.topDark,.01)
  return
 }
 // Long trousers
 ball(raw,x,.46,0,.162,.28,.168,p.bottom,14)
 ball(raw,x,.225,0,.13,.22,.142,p.bottom,14)
 if(p.boots){
  cyl(raw,x,.20,0,.152,.172,.36,p.bootColor,16)
  cyl(raw,x,.375,0,.172,.178,.06,0xf6c94f,16)
  ball(raw,x,.088,.055,.175,.09,.26,p.bootColor,14)
  ball(raw,x,.04,.06,.178,.04,.262,0x8f6a24,14)
 }else{
  ball(raw,x,.088,.05,.165,.09,.24,p.smart?SMART_SHOE:SHOE,14)
  ball(raw,x,.043,.055,.17,.04,.245,0x40282c,14)
  if(p.smart)patch(raw,x,.155,.07,.25,.045,.12,SMART_SHOE,.012)
  else patch(raw,x,.135,.11,.19,.032,.10,CREAM,.01)
 }
}

function buildArm(raw,s,p){
 const x=s*p.armX,r=p.armR
 const sleeve=p.longSleeve?p.top:p.top
 ball(raw,x,1.25,.01,r*1.22,.16,.17,sleeve,12)
 if(p.longSleeve){
  ball(raw,x+s*.045,1.17,0,r*1.06,.15,.145,sleeve,12)
  ball(raw,x+s*.11,.99,.01,r*.97,.16,.13,sleeve,12)
  ball(raw,x+s*.16,.82,.03,r*.87,.13,.115,sleeve,12)
  ball(raw,x+s*.185,.755,.06,.105,.09,.10,CREAM,10)
  ball(raw,x+s*.215,.72,.08,.105,.115,.10,SKIN,12)
  ball(raw,x+s*.26,.70,.12,.05,.055,.05,SKIN,10)
 }else{
  ball(raw,x+s*.038,1.17,0,r*1.12,.145,.15,sleeve,12)
  ball(raw,x+s*.078,1.06,0,r*.96,.15,.13,SKIN,12)
  ball(raw,x+s*.125,.95,.015,r*.85,.13,.115,SKIN,12)
  ball(raw,x+s*.165,.845,.035,r*.79,.12,.105,SKIN,12)
  ball(raw,x+s*.205,.76,.07,.105,.12,.11,SKIN,12)
  ball(raw,x+s*.25,.745,.115,.05,.055,.05,SKIN,10)
 }
}

function buildHuman(r,st){
 const p=planFor(st)
 const inner=group(r);inner.scale.setScalar(p.root)
 const upper=group(inner)
 const parts={}
 const body=bakedPart([0,0,0],raw=>buildTorso(raw,p));upper.add(body);parts.body=body
 const headG=group(upper,0,1.868,0);headG.scale.setScalar(p.head)
 const rawHead=group(null);buildHead(rawHead,p);bake(rawHead)
 const hm=rawHead.children.find(c=>c.isMesh)
 if(hm)headG.add(hm)
 parts.head=headG
 for(const s of [-1,1]){
  const arm=bakedPart([s*p.armX,1.25,0],raw=>buildArm(raw,s,p));upper.add(arm);parts['arm'+s]=arm
  const leg=bakedPart([s*p.legX,.66,0],raw=>buildLeg(raw,s,p));leg.userData.baseY=.66;inner.add(leg);parts['leg'+s]=leg
 }
 r.parts=parts;r.upper=upper;r.inner=inner
}
function humanTick(r){
 return (t,walk=0,load=0,swing=0)=>{
  if(!r.upper)return
  const a=Math.sin(t*11),h=Math.cos(t*11),b=Math.sin(swing*Math.PI),breath=.022*Math.sin(t*3),bounce=.105*walk*Math.abs(h)
  r.upper.position.y=breath+bounce-.058*b;r.upper.rotation.z=a*walk*.047
  if(r.parts.head)r.parts.head.rotation.set(-.075+.06*Math.sin(3*t)+b*.2,.06*Math.cos(2*t),-.05*Math.cos(t*3.65))
  for(const i of [-1,1]){
   const leg=r.parts['leg'+i],arm=r.parts['arm'+i]
   if(leg){leg.rotation.x=i*a*.76*walk;leg.position.y=(leg.userData.baseY||.66)+.075*walk*Math.max(0,i*h)}
   if(arm){arm.rotation.x=-.06-i*a*.77*walk-b*1.54;arm.rotation.z=i*(.026*Math.sin(t*3)+b*.15)}
  }
 }
}
function applyHuman(r,style,hat){
 const st=cleanStyle(style)
 const key=[st.look,st.hair,st.outfit,st.tint].join('/')
 r.look=st.look;r.hairStyle=st.hair;r.outfit=st.outfit;r.tint=st.tint;r.styleKey=key
 if(r._styleKey===key&&r.parts.head){dress(r,hat);return}
 r._styleKey=key
 while(r.children.length)r.remove(r.children[0])
 r.parts={};r.upper=null;r.inner=null;r.bonnet=null;r.hairPiece=null;r.hatIndex=undefined
 buildHuman(r,st)
 hair(r,st.hair,st.look)
 dress(r,hat??0)
}

function isHumanKind(k){return k==='theo'||LOOK_IDS.includes(k)}

// ---------------------------------------------------------------------------
// Original animal rigs from shapes.json.
// ---------------------------------------------------------------------------
const cache={}
function pivot(k,part){
 let dir=part.endsWith('-1')?-1:1
 if(part==='head')return [0,k==='rat'?.73:1.812,0]
 if(part.startsWith('leg'))return [dir*.211,.673,0]
 if(part.startsWith('arm'))return [dir*.38,1.264,0]
 if(part.startsWith('cheek'))return [dir*.373,.74,-.29]
 return [0,0,0]
}
function segment(k,part){
 const name=k+'-'+part
 if(cache[name])return cache[name].clone()
 const r=group(null),pos=pivot(k,part)
 for(const [kind,col,a] of data[k][part]){
  const mc=new T.Matrix4().fromArray([...a.slice(0,3),0,...a.slice(3,6),0,...a.slice(6,9),0,...a.slice(9,12),1])
  let m=kind==='box'?box(r,0,0,0,1,1,1,col):kind==='gem'?gem(r,0,0,0,1,1,1,col):kind[0]==='rod'?cyl(r,0,.5,0,kind[2],1,1,col,kind[1]):kind[0]==='ring'?ring(r,0,0,0,1,kind[1],col):ball(r,0,0,0,1,1,1,col,kind==='ball'?12:8)
  m.updateMatrix();m.matrix.premultiply(mc);m.matrix.elements[12]-=pos[0];m.matrix.elements[13]-=pos[1];m.matrix.elements[14]-=pos[2];m.matrixAutoUpdate=false
 }
 bake(r);r.traverse(o=>{if(o.geometry)o.geometry.userData.shared=true});cache[name]=r;return r.clone()
}
export function head(k='theo'){
 if(isHumanKind(k)){
  const follow=k==='theo'
  const st=follow?playerStyle:{...cleanStyle({look:k}),hair:defaultHair(k)}
  const p=planFor(st)
  const hg=group(null)
  const raw=group(null);buildHead(raw,p);bake(raw)
  const hm=raw.children.find(c=>c.isMesh)
  if(hm)hg.add(hm)
  if(st.hair){const fake={parts:{head:hg}};hair(fake,st.hair,st.look)}
  return hg
 }
 return segment(k,'head')
}
export function actor(k='theo'){
 if(isHumanKind(k)){
  const follow=k==='theo'
  const st=follow?playerStyle:cleanStyle({look:k})
  const r=group(null)
  r.kind=k;r.follow=follow;r.parts={}
  r.tick=humanTick(r)
  r.setStyle=(style,hat)=>{applyHuman(r,style,hat)}
  applyHuman(r,st,follow?currentLook():0)
  if(follow)humanActors.push(r)
  return r
 }
 let r=group(null),upper=group(r),parts={}
 for(let key in data[k]){
  let g=segment(k,key);g.position.set(...pivot(k,key));parts[key]=g;(key.startsWith('leg')?r:upper).add(g)
 }
 r.parts=parts;r.tick=(t,walk=0,load=0,swing=0)=>{
  let a=Math.sin(t*11),h=Math.cos(t*11),b=Math.sin(swing*Math.PI),breath=.023*Math.sin(t*3),bounce=.116*walk*Math.abs(h)
  upper.position.y=breath+bounce-.072*b;upper.rotation.z=a*walk*.047
  parts.head.rotation.set(-.088+.066*Math.sin(3*t)+b*.2,.066*Math.cos(2*t),-.054*Math.cos(t*3.65))
  if(k==='rat')return
  for(let i of [-1,1]){
   let l=parts['leg'+i],arm=parts['arm'+i]
   l.rotation.x=i*a*.76*walk;l.position.y=.673+.08*walk*Math.max(0,i*h)
   arm.rotation.x=-.06-i*a*.77*walk-b*1.54;arm.rotation.z=i*(.026*Math.sin(t*3)+b*.15)
   let g=parts['cheek'+i]
   if(g){let size=.62*(1+load*.12);g.scale.set(size,size*.88+.12+.057*h*i*walk,size);g.position.set(i*.373*size+.053*a*walk,.74+.066*i*h*walk,-.29*size)}
  }
 }
 return r
}
