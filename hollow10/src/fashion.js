import {ball,box,group,bake,gem,cyl,ring,rod} from './geo.js'
let k=0
export function newLook(j){k=j}
export function currentLook(){return k}
export const LOOKS=[['boy','Boy'],['girl','Girl'],['man','Man'],['woman','Woman']]
export const LOOK_IDS=LOOKS.map(x=>x[0])
export const LOOK_NAMES=Object.fromEntries(LOOKS)
export const HAIR_STYLES=['Short','Long','Ponytail','Braids','Bun']
export const OUTFITS=['Valley tee','Blue overalls','Sunday best','Cozy cardigan','Raincoat','Baker apron','Trail cape']
export const TINTS=[
 {name:'Teal',c:'#2f8f86',n:0x2f8f86,d:'#1e6b66',dn:0x1e6b66,l:'#64bfae',ln:0x64bfae},
 {name:'Berry',c:'#c2556b',n:0xc2556b,d:'#8f3648',dn:0x8f3648,l:'#ec8fa0',ln:0xec8fa0},
 {name:'Sunflower',c:'#eeb444',n:0xeeb444,d:'#b97f1d',dn:0xb97f1d,l:'#ffdc7a',ln:0xffdc7a},
 {name:'Sky',c:'#5f9bd4',n:0x5f9bd4,d:'#3a6fa8',dn:0x3a6fa8,l:'#9ed0f4',ln:0x9ed0f4},
 {name:'Meadow',c:'#6fa258',n:0x6fa258,d:'#487239',dn:0x487239,l:'#a6d787',ln:0xa6d787}
]
export function normLook(v){return v==='girl'||v==='f'?'girl':v==='woman'?'woman':v==='man'||v==='theo'?'man':v==='boy'||v==='m'?'boy':'boy'}
export function defaultHair(look){look=normLook(look);return look==='girl'?3:look==='woman'?1:0}
export function outfitName(i,look='boy'){
 i=Number.isInteger(+i)?+i:0
 if(i===2)return normLook(look)==='girl'||normLook(look)==='woman'?'Sunday dress':'Sunday shirt'
 return OUTFITS[Math.max(0,Math.min(OUTFITS.length-1,i))]
}
export const hats=[
 ['Valley curls',0,'Your own hair, your own style.'],
 ['Night light',30,'A bright idea for the evening walk.'],
 ['Big breakfast',55,'Comes with the works.'],
 ['Rhinestone rodeo',75,'Plays well on the karaoke stage.'],
 ['Greenhorn',80,'Locally grown. Handle with care.'],
 ['Lamplighter',130,'For the one who keeps the light on.'],
 ['Bath duck',100,'For the accomplished bath enthusiast.'],
 ['Night Train',0,'A very small train. A very long shift.'],
 ['Train cap',20,'All aboard for Cedar Falls.'],
 ['Miner helmet',45,'A warm lamp for the deep seams.'],
 ['Goggles',25,'For tinkers, pilots and sky watchers.'],
 ['Sunhat',40,'A wide brim and a ribbon for sunny walks.'],
 ['Flower crown',35,'Daisies for a bright day.'],
 ['Big bow',20,'A rosy bow with a little sparkle.'],
 ['Cat ears',30,'Pointy, soft and a little bit silly.'],
 ['Star clips',15,'Three little stars tucked in your hair.']
]
const stock={}
const gold='#ffb62e',brown='#603533',red='#d83d35',mint='#3e9a66',cream='#fff3c6',dark='#27263e'
export function duck(p,x=0,y=0,z=0){
 let g=group(p,x,y,z)
 ball(g,0,.225,0,.314,.237,.355,'#ffb51b')
 ball(g,0,.488,.164,.259,.237,.221,'#ffcd32')
 ball(g,0,.45,.35,.163,.066,.137,'#f3761b')
 for(let s of [-1,1]){
  ball(g,s*.114,.54,.357,.034,.044,.03,dark)
  ball(g,.269*s,.245,.008,.093,.109,.174,'#ffdb52')
 }
 return g
}
function make(id){
 let q=group(null)
 if(id===1){
  ball(q,0,.026,0,.675,.439,.681,gold,16)
  ball(q,0,-.046,.118,.757,.101,.824,'#f8a91b',16)
  for(let i of [-1,0,1])ball(q,.248*i,.077,-.045,.072,i?.374:.443,i?.511:.586,'#ffda56')
  for(let [r,z,c] of [[.205,.636,dark],[.175,.684,'#8197a5'],[.139,.721,'#fffdd0']])cyl(q,0,.168,z,r,r,.079,c,14).rotation.x=Math.PI/2
  ball(q,0,.174,.767,.114,.12,.046,'#ffffff')
 }else if(id===2){
  ball(q,0,-.01,0,.742,.171,.712,'#d68537',16)
  for(let i=0;i<20;i++)ball(q,.64*Math.cos(.314*i),.084,.631*Math.sin(.314*i),.155,.065,.148,'#7bb836',7)
  cyl(q,0,.156,0,.688,.702,.13,brown,18)
  box(q,0,.242,0,1.182,.062,1.179,'#ffd24d',.056).rotation.y=.38
  cyl(q,0,.296,0,.685,.688,.071,'#e0422a',18)
  ball(q,0,.334,0,.733,.306,.733,'#f1a044',18)
  for(let i=1;i<17;i++){
   let a=i*2.4,d=.56*Math.sqrt(i/17)
   ball(q,d*Math.sin(a),.337+.306*Math.sqrt(1-d*d/.54),d*Math.cos(a),.039,.018,.065,cream,7).rotation.y=a
  }
 }else if(id===3){
  ball(q,0,.025,.018,.989,.087,.859,'#dc7845',18)
  for(let i of [-1,1])ball(q,.811*i,.116,0,.303,.084,.68,'#d4703c',16).rotation.z=.49*i
  cyl(q,0,.207,0,.506,.683,.516,'#c96e3c',15)
  for(let i of [-1,1])ball(q,.204*i,.47,0,.279,.117,.49,'#e5924f')
  cyl(q,0,.128,0,.663,.711,.152,brown,15)
  gem(q,0,.137,.711,.169,.122,.057,'#79e2dc')
 }else if(id===4){
  ball(q,0,0,0,.708,.303,.72,'#4b9461',16)
  ring(q,0,-.04,0,.65,.077,'#226865')
  cyl(q,0,.42,0,.044,.062,.438,mint)
  for(let s of [-1,1])ball(q,.25*s,.689,.037,.33,.122,.158,s>0?'#92c938':'#7cc547').rotation.z=s*.525
 }else if(id===5){
  cyl(q,0,.073,0,.71,.647,.242,'#fbd15a',20)
  ring(q,0,-.017,0,.683,.053,'#de8021')
  ball(q,0,.16,0,.644,.303,.651,'#bb3545')
  for(let j=0;j<10;j++){
   let a=j*Math.PI/5,x=Math.sin(a),z=Math.cos(a)
   cyl(q,.659*x,.285,.659*z,.017,.22,.46,gold,5)
   ball(q,.659*x,.51,.659*z,.075,.079,.075,cream)
   gem(q,.713*x,.131,.713*z,.084,.104,.074,j%2?'#27b8cb':red)
  }
 }else if(id===6){
  ball(q,0,.013,0,.681,.272,.68,'#38adbe',16)
  ring(q,0,-.015,0,.67,.089,'#78e2dc')
  duck(q,0,.134,.126)
  for(let i=0;i<11;i++)ball(q,.49*Math.cos(i*2.4),.219,.43*Math.sin(i*2.4),.126,.139,.141,'#e3f8ff')
 }else if(id===7){
  ball(q,0,.014,0,.709,.271,.71,'#23456d',18)
  cyl(q,0,.098,0,.701,.691,.141,gold,20)
  ball(q,0,-.021,.448,.597,.067,.487,dark)
  ring(q,0,.182,0,.558,.069,'#ffcb4e')
  let loco=group(q,0,.292,0);loco.rotation.y=-.21
  box(loco,0,.043,0,1.05,.113,.515,red,.04)
  box(loco,-.282,.228,0,.395,.399,.456,mint,.048)
  box(loco,-.282,.276,0,.216,.183,.457,cream)
  box(loco,-.282,.467,0,.501,.092,.543,dark,.024)
  rod(loco,[-.1,.213,0],[.403,.213,0],.167,'#305176')
  cyl(loco,.26,.434,0,.119,.072,.195,dark)
  cyl(loco,.26,.548,0,.124,.124,.063,gold)
  for(let a of [-1,1])for(let x of [-.35,.05,.34]){
   rod(loco,[x,.038,a*.2],[x,.038,a*.269],.114,dark)
   rod(loco,[x,.038,a*.25],[x,.038,a*.282],.059,gold)
  }
 }else if(id===8){
  // Train cap: soft blue crown, dark band, short bill and a gold button.
  ball(q,0,.02,0,.585,.30,.565,'#2f6f9d',16)
  cyl(q,0,-.075,0,.585,.605,.125,'#215277',22)
  box(q,0,-.085,.445,.66,.07,.34,'#215277',.05).rotation.x=-.08
  ball(q,0,.305,0,.055,.045,.055,gold,10)
  gem(q,0,.045,.545,.085,.095,.035,gold)
 }else if(id===9){
  // Miner helmet: yellow dome, broad brim and a real little lamp.
  ball(q,0,.04,0,.625,.355,.595,'#f2b93f',18)
  ball(q,0,-.12,.045,.705,.085,.755,'#dfa12c',18)
  box(q,0,.255,0,.19,.10,.86,'#e5ac34',.03)
  cyl(q,0,.03,.565,.155,.175,.115,'#3c4254',14).rotation.x=Math.PI/2
  ball(q,0,.03,.648,.108,.108,.042,'#fff4b0',12)
  ring(q,0,.03,.612,.15,.025,'#6a7186').rotation.x=0
 }else if(id===10){
  // Goggles pushed up on the forehead.
  cyl(q,0,-.075,0,.595,.605,.135,'#5d3b2f',20)
  for(let s of [-1,1]){
   cyl(q,s*.215,.085,.40,.205,.205,.115,'#c98c3d',16).rotation.x=Math.PI/2
   cyl(q,s*.215,.085,.475,.138,.138,.055,'#93e8f1',16).rotation.x=Math.PI/2
   ball(q,s*.215,.12,.515,.045,.04,.015,'#ffffff',8)
  }
  box(q,0,.085,.42,.14,.085,.075,'#b77b32',.02)
 }else if(id===11){
  // Sunhat: wide straw brim, soft crown and a coral ribbon.
  cyl(q,0,-.11,0,.955,.965,.065,'#f0d17e',26)
  cyl(q,0,-.145,0,.92,.94,.035,'#d9b15a',26)
  ball(q,0,.065,0,.555,.335,.55,'#f6dc93',18)
  cyl(q,0,-.05,0,.575,.575,.115,'#d96e78',22)
  ball(q,.46,-.02,.26,.16,.10,.11,'#e9858d',10)
  ball(q,.52,-.01,.34,.09,.075,.07,'#f3a6ab',8)
  gem(q,0,.03,.535,.075,.075,.04,'#fff0b0')
 }else if(id===12){
  // Flower crown: a leafy ring with five little clay blossoms.
  ring(q,0,.125,0,.50,.048,'#5d9b4f')
  for(let j=0;j<5;j++){
   const a=(j-2)*.46
   const x=Math.sin(a)*.52,z=Math.cos(a)*.52,y=.135+.02*Math.cos(a*2)
   const cols=[['#fff8e6','#ffd258'],['#f6b1c2','#fff3b0'],['#ffd98a','#ff9f6e']]
   const [petal,core]=cols[j%3]
   for(let i=0;i<5;i++){
    const b=i*Math.PI*2/5+a
    ball(q,x+Math.cos(b)*.085,y+.01,z+Math.sin(b)*.085,.075,.038,.075,petal,8).rotation.y=-b
   }
   ball(q,x,y+.045,z,.055,.04,.055,core,8)
  }
  for(let j=0;j<4;j++){
   const a=(j-1.5)*.66,x=Math.sin(a)*.53,z=Math.cos(a)*.53
   gem(q,x,.095,z,.085,.035,.055,'#3f9148').rotation.y=a
  }
 }else if(id===13){
  // Big rosy bow with two loops and trailing ribbons.
  const bow=group(q,.08,.27,-.02);bow.rotation.z=.12
  for(let s of [-1,1]){
   const loop=ball(bow,s*.27,0,0,.29,.19,.115,'#e66b8e',14)
   loop.rotation.z=s*.22
   ball(bow,s*.25,.015,.075,.13,.095,.045,'#c84f73',10)
   box(bow,s*.19,-.30,-.04,.17,.42,.05,'#d95b80',.02).rotation.z=s*.18
  }
  ball(bow,0,0,0,.115,.13,.12,'#f08aa7',12)
  ball(bow,0,0,.10,.06,.07,.04,'#ffd258',8)
 }else if(id===14){
  // Soft cat ears.
  for(let s of [-1,1]){
   const ear=group(q,s*.32,.24,.02);ear.rotation.z=-s*.20
   cyl(ear,0,0,0,.018,.255,.405,'#f1cfa9',12)
   cyl(ear,0,-.02,.075,.01,.145,.285,'#ec96a6',10)
  }
  ball(q,0,.185,-.10,.44,.16,.32,'#f1cfa9',12)
 }else if(id===15){
  // Three star clips: crossed gems that read as twinkly stars.
  const spots=[[.36,.21,.27,.115,'#ffd258'],[.45,.04,.18,.085,'#fff1a8'],[.24,.33,.18,.075,'#f9a8c0']]
  for(const [x,y,z,r,col] of spots){
   const g=group(q,x,y,z);g.rotation.z=.25
   gem(g,0,0,0,r,r*.92,.035,col)
   gem(g,0,0,.006,r*.42,r*1.25,.035,col)
   gem(g,0,0,.007,r*1.25,r*.42,.035,col)
  }
 }
 bake(q);q.traverse(v=>{if(v.geometry)v.geometry.userData.shared=true});return q
}
export function model(id){
 if(!stock[id])stock[id]=make(id)
 return stock[id].clone()
}
export function dress(a,j=0){
 j=Math.max(0,Math.min(hats.length-1,j|0))
 if(a.hatIndex===j)return
 a.hatIndex=j
 if(a.bonnet)a.bonnet.removeFromParent()
 if(!j)return
 let g=model(j)
 a.parts.head.add(g);a.bonnet=g;g.position.set(0,.524,.018);g.rotation.x=.128
}

// Hair styles sit on the head group, behind the hats. 0 is the short base
// haircut built into the head. 1 Long, 2 Ponytail, 3 Braids, 4 Bun.
export function hair(a,style=0,look=''){
 if(a.hairPiece){a.hairPiece.removeFromParent();a.hairPiece=null}
 if(style===true)style=1
 if(style===false)style=0
 style=Math.max(0,Math.min(HAIR_STYLES.length-1,style|0))
 a.hairStyle=style
 if(!style)return
 const g=group(null),dark=0x69371e,light=0x99542b,pink=normLook(look)==='girl',tie=pink?'#ff8fab':'#ffd258',ts=pink?1.28:1
 if(style===1){
  // Long hair. It sits behind the hats.
  ball(g,0,-.02,-.2,.58,.52,.42,dark,14)
  ball(g,0,.4,-.26,.21,.2,.2,dark,12)
  ball(g,0,.42,-.26,.12,.11,.11,light,10)
  for(let s of [-1,1]){
   ball(g,s*.5,-.1,-.02,.15,.34,.18,dark,10)
   ball(g,s*.52,-.34,-.06,.11,.18,.13,light,8)
   ball(g,s*.37,-.32,.16,.13,.36,.14,dark,10)
   ball(g,s*.39,-.56,.16,.09,.14,.1,light,8)
  }
  ball(g,0,.16,.3,.4,.14,.14,dark,10)
 }else if(style===2){
  // Ponytail: a soft puff and a curly tail at the back.
  ball(g,0,.26,-.32,.23,.19,.2,dark,12)
  ball(g,0,.34,-.42,.16,.14,.16,light,10)
  ball(g,0,.10,-.56,.185,.24,.17,dark,12)
  ball(g,0,-.20,-.58,.15,.24,.14,dark,10)
  ball(g,0,-.45,-.56,.11,.19,.11,light,10)
  for(let s of [-1,1]){
   ball(g,s*.43,.12,.14,.11,.15,.12,dark,10)
   ball(g,s*.48,-.06,.06,.09,.15,.10,light,8)
  }
  gem(g,0,.25,-.36,.075,.075,.075,tie)
  gem(g,.43,.20,.16,.06*ts,.06*ts,.05,tie)
 }else if(style===3){
  // Two braids over the shoulders with little ties.
  for(let s of [-1,1]){
   const x=s*.37
   ball(g,x,.02,.14,.145,.19,.17,dark,10)
   ball(g,x+s*.05,-.23,.20,.12,.17,.14,dark,10).rotation.z=s*.12
   ball(g,x+s*.09,-.46,.22,.10,.15,.12,dark,9)
   ball(g,x+s*.11,-.66,.23,.075,.12,.09,light,8)
   gem(g,x+s*.035,-.17,.25,.05*ts,.05*ts,.045,tie).rotation.z=s*.3
   gem(g,x+s*.105,-.58,.243,.048*ts,.048*ts,.045,tie)
   if(pink)for(const [tx,ty] of [[x+s*.035,-.17],[x+s*.105,-.58]]){
    ball(g,tx-s*.062,ty+.018,.243,.062,.042,.035,tie,8)
    ball(g,tx+s*.062,ty+.018,.243,.062,.042,.035,tie,8)
   }
  }
  ball(g,0,.14,.28,.36,.14,.12,dark,10)
 }else if(style===4){
  // Bun on top with a soft fringe.
  ball(g,0,.47,-.12,.225,.205,.225,dark,14)
  ball(g,0,.50,-.12,.15,.135,.15,light,12)
  ring(g,0,.37,-.12,.17,.045,tie).rotation.x=.12
  ball(g,0,.12,.30,.3,.12,.12,dark,10)
 }
 a.parts.head.add(g);a.hairPiece=g
}
