// Today's call, the valley lamps path, and repeat kindness.
// Pure data and rules with no drawing code, so the same file can be tested
// in Node. Every call uses a hook that already pays the player in the game.
import {isLordDay,need} from './faithData.mjs'

export const LAMP_COST=30,LAMP_COAL=2,LAMP_MAX=12
export const LAMP_TIERS=[3,6,9]
export const LAMP_VERSE='Matthew 5:15'

// The ten neighbours who leave a call. Each has a home place to show on the
// map and three or four rungs in their ladder below.
export const CALLERS={
 otter:{name:'Martha',where:'diner'},
 boss:{name:'Mr. Hale',where:'mine'},
 bear:{name:'Boaz',where:'fish'},
 pup:{name:'Toby',where:'station'},
 coon:{name:'Amos',where:'race'},
 bunny:{name:'Hannah',where:'lodge'},
 fox:{name:'Jasper',where:'cart'},
 owl:{name:'Ruth',where:'hall'},
 rat:{name:'Bram',where:'shop'},
 cat:{name:'Silas',where:'bowl'}
}
const KINDS=Object.keys(CALLERS)
const leg=(hook,need,label,test)=>test?{hook,need,label,test}:{hook,need,label}

// Each rung: a short job for one neighbour. Tier 1 is one simple job. Tier 2
// adds a twist or a rarer ask. Tier 3 joins two jobs. Tier 4 joins two jobs
// and pays part of the reward in kind (a postcard or coal).
export const ladder={
 otter:[
  {short:'Serve 3 suppers',text:'Serve 3 suppers at the Welcome Table',where:'diner',legs:[leg('dine',3,'Serve 3 suppers')],pay:{talents:25}},
  {short:'Serve 6 suppers in one day',text:'Serve 6 suppers at the Welcome Table in one day',where:'diner',legs:[leg('dine',6,'Serve 6 suppers')],pay:{talents:35}},
  {short:'Serve 4 suppers and catch 1 fish',text:'Serve 4 suppers and catch 1 fish',where:'diner',legs:[leg('dine',4,'Serve 4 suppers'),leg('fish',1,'Catch 1 fish')],pay:{talents:40}},
  {short:'Serve 5 suppers and bank 2 pieces',text:'Serve 5 suppers and bank 2 pieces from the Salt Mine',where:'diner',legs:[leg('dine',5,'Serve 5 suppers'),leg('mine',2,'Bank 2 pieces')],pay:{talents:40,postcard:true}}
 ],
 boss:[
  {short:'Bank 3 pieces from the mine',text:'Bank 3 pieces from the Salt Mine',where:'mine',legs:[leg('mine',3,'Bank 3 pieces')],pay:{talents:25}},
  {short:'Bank 6 pieces in one day',text:'Bank 6 pieces from the Salt Mine in one day',where:'mine',legs:[leg('mine',6,'Bank 6 pieces')],pay:{talents:35}},
  {short:'Bank 4 pieces and catch 2 fish',text:'Bank 4 pieces from the mine and catch 2 fish',where:'mine',legs:[leg('mine',4,'Bank 4 pieces'),leg('fish',2,'Catch 2 fish')],pay:{talents:40}},
  {short:'Bank 3 pieces and serve 4 suppers',text:'Bank 3 pieces from the mine and serve 4 suppers',where:'mine',legs:[leg('mine',3,'Bank 3 pieces'),leg('dine',4,'Serve 4 suppers')],pay:{talents:35,postcard:true}}
 ],
 bear:[
  {short:'Catch 2 fish for Boaz',text:'Catch 2 fish for Boaz',where:'fish',legs:[leg('fish',2,'Catch 2 fish')],pay:{talents:25}},
  {short:'Catch a fish at Stillwater Cave',text:'Catch a fish at Stillwater Cave',where:'deep',legs:[leg('fish',1,'Catch a cave fish',d=>d?.spot==='deep')],pay:{talents:40}},
  {short:'Catch a lake fish and a pier fish',text:'Catch one fish at Stillwater Lake and one at Gullwing Pier',where:'fish',legs:[leg('fish',1,'Catch a lake fish',d=>d?.spot==='lake'),leg('fish',1,'Catch a pier fish',d=>d?.spot==='coast')],pay:{talents:40}},
  {short:'Catch 3 fish from any water',text:'Catch 3 fish from any water',where:'fish',legs:[leg('fish',3,'Catch 3 fish')],pay:{talents:40,postcard:true}}
 ],
 pup:[
  {short:'Take one train ride with Toby',text:'Take one train ride with Toby',where:'station',legs:[leg('train',1,'Take one train ride')],pay:{talents:25}},
  {short:'Ride the Creekside line',text:'Ride the Creekside line',where:'station',legs:[leg('train',1,'Ride the Creekside line',d=>!!d?.creek)],pay:{talents:35}},
  {short:'Take 2 train rides with Toby',text:'Take 2 train rides with Toby',where:'station',legs:[leg('train',2,'Take 2 train rides')],pay:{talents:35}},
  {short:'Ride the Creekside line and one more',text:'Ride the Creekside line and take one more train ride',where:'station',legs:[leg('train',1,'Ride the Creekside line',d=>!!d?.creek),leg('train',1,'Take one more ride')],pay:{talents:40,postcard:true}}
 ],
 coon:[
  {short:'Finish a mower race',text:'Finish a mower race at Harvest Hill',where:'race',legs:[leg('race',1,'Finish a race')],pay:{talents:25}},
  {short:'Finish in the top two',text:'Finish a mower race in the top two',where:'race',legs:[leg('race',1,'Finish in the top two',d=>d?.place<=2)],pay:{talents:35}},
  {short:'Win a mower race',text:'Win a mower race at Harvest Hill',where:'race',legs:[leg('race',1,'Win a race',d=>d?.place===1)],pay:{talents:45}},
  {short:'Win a race and bank 3 pieces',text:'Win a race and bank 3 pieces from the Salt Mine',where:'race',legs:[leg('race',1,'Win a race',d=>d?.place===1),leg('mine',3,'Bank 3 pieces')],pay:{talents:45,coal:2}}
 ],
 bunny:[
  {short:'Soak in the hot springs',text:'Soak in the hot springs at Cedar Springs',where:'lodge',legs:[leg('soak',1,'Soak in the springs')],pay:{talents:25}},
  {short:'Soak and bank 2 pieces',text:'Soak in the springs and bank 2 pieces from the Salt Mine',where:'lodge',legs:[leg('soak',1,'Soak in the springs'),leg('mine',2,'Bank 2 pieces')],pay:{talents:35}},
  {short:'Soak and serve 3 suppers',text:'Soak in the springs and serve 3 suppers',where:'lodge',legs:[leg('soak',1,'Soak in the springs'),leg('dine',3,'Serve 3 suppers')],pay:{talents:40}},
  {short:'Soak and catch 2 fish',text:'Soak in the springs and catch 2 fish',where:'lodge',legs:[leg('soak',1,'Soak in the springs'),leg('fish',2,'Catch 2 fish')],pay:{talents:40,postcard:true}}
 ],
 fox:[
  {short:'Finish a run at Rail Run',text:'Finish a run at Rail Run',where:'cart',legs:[leg('cart',1,'Finish a run')],pay:{talents:25}},
  {short:'Win at Rail Run',text:'Win a run at Rail Run',where:'cart',legs:[leg('cart',1,'Win a run',d=>!!d?.won)],pay:{talents:40}},
  {short:'Finish 2 runs at Rail Run',text:'Finish 2 runs at Rail Run in one day',where:'cart',legs:[leg('cart',2,'Finish 2 runs')],pay:{talents:35}},
  {short:'Win at Rail Run and serve 3 suppers',text:'Win at Rail Run and serve 3 suppers',where:'cart',legs:[leg('cart',1,'Win a run',d=>!!d?.won),leg('dine',3,'Serve 3 suppers')],pay:{talents:40,coal:2}}
 ],
 owl:[
  {short:'Find a keepsake in the mine',text:'Find a keepsake in the Salt Mine',where:'mine',legs:[leg('keepsake',1,'Find a keepsake')],pay:{talents:25}},
  {short:'Bring one gem and find a new keepsake',text:'Bring one gem for the Heritage Hall shelf and find a new keepsake',where:'mine',legs:[leg('keepsake',1,'Find a new keepsake',d=>!!d?.first)],cost:{gems:1},pay:{talents:40}},
  {short:'Find 2 keepsakes in one day',text:'Find 2 keepsakes in the Salt Mine in one day',where:'mine',legs:[leg('keepsake',2,'Find 2 keepsakes')],pay:{talents:35}},
  {short:'Find a keepsake and catch 2 fish',text:'Find a keepsake in the mine and catch 2 fish',where:'mine',legs:[leg('keepsake',1,'Find a keepsake'),leg('fish',2,'Catch 2 fish')],pay:{talents:40,postcard:true}}
 ],
 rat:[
  {short:'Sell a haul at the Mercantile',text:'Sell a haul at the Mercantile',where:'shop',legs:[leg('sell',1,'Sell a haul')],pay:{talents:25}},
  {short:'Sell a haul worth 40 talents or more',text:'Sell one haul worth 40 talents or more',where:'shop',legs:[leg('sell',1,'Sell a haul of 40 or more',d=>(d?.value||0)>=40)],pay:{talents:35}},
  {short:'Sell 2 hauls in one day',text:'Sell 2 hauls at the Mercantile in one day',where:'shop',legs:[leg('sell',2,'Sell 2 hauls')],pay:{talents:40}},
  {short:'Sell a haul of 40 and bank 3 pieces',text:'Sell a haul of 40 or more and bank 3 pieces from the mine',where:'shop',legs:[leg('sell',1,'Sell a haul of 40 or more',d=>(d?.value||0)>=40),leg('mine',3,'Bank 3 pieces')],pay:{talents:35,postcard:true}}
 ],
 cat:[
  {short:'Play a game at Lamplight Lanes',text:'Play a game at Lamplight Lanes',where:'bowl',legs:[leg('bowl',1,'Play a game')],pay:{talents:25}},
  {short:'Win a game at Lamplight Lanes',text:'Win a game at Lamplight Lanes',where:'bowl',legs:[leg('bowl',1,'Win a game',d=>!!d?.won)],pay:{talents:40}},
  {short:'Play 2 games at Lamplight Lanes',text:'Play 2 games at Lamplight Lanes in one day',where:'bowl',legs:[leg('bowl',2,'Play 2 games')],pay:{talents:35}},
  {short:'Win at the lanes and serve 3 suppers',text:'Win at Lamplight Lanes and serve 3 suppers',where:'bowl',legs:[leg('bowl',1,'Win a game',d=>!!d?.won),leg('dine',3,'Serve 3 suppers')],pay:{talents:40,coal:2}}
 ]
}

export function payText(pay={}){
 const parts=[]
 if(pay.talents)parts.push('+'+pay.talents+' talents')
 if(pay.coal)parts.push('+'+pay.coal+' coal')
 if(pay.gems)parts.push('+'+pay.gems+' gems')
 if(pay.postcard)parts.push('+1 postcard')
 return parts.join(' and ')
}

// The tier a neighbour offers now. Lamps open the next tier for everyone:
// 3 lamps -> tier 2, 6 -> tier 3, 9 -> tier 4. A neighbour must also have
// finished their last rung before moving up.
export function tierFor(s,kind){
 const done=s.calls?.done?.[kind]||0,lamps=s.lamps||0
 return Math.min(4,1+(done>=1&&lamps>=LAMP_TIERS[0]?1:0)+(done>=2&&lamps>=LAMP_TIERS[1]?1:0)+(done>=3&&lamps>=LAMP_TIERS[2]?1:0))
}

function rungFor(s,kind,tier){
 const c=CALLERS[kind],r=ladder[kind][Math.max(0,Math.min(3,tier-1))]
 return {kind,tier,name:c.name,short:r.short,text:r.text,where:r.where,legs:r.legs.map(l=>({...l})),pay:r.pay,cost:r.cost||null,payLine:payText(r.pay),costLine:r.cost?'Needs '+r.cost.gems+(r.cost.gems===1?' gem':' gems'):''}
}

// Two calls offered each day, in a fixed rotation so every neighbour gets a
// turn and a reload shows the same two faces.
export function offerCalls(s){
 const day=s.day||1,q=s.calls
 if(q&&q.offerDay===day&&Array.isArray(q.offer)&&q.offer.length===2&&q.offer.every(k=>CALLERS[k]))return q.offer.map(k=>rungFor(s,k,tierFor(s,k)))
 const i0=(day*3-1)%KINDS.length,i1=(i0+(day%2?4:6))%KINDS.length
 const offer=[KINDS[i0],KINDS[i1]]
 if(q){q.offer=offer;q.offerDay=day}
 return offer.map(k=>rungFor(s,k,tierFor(s,k)))
}

// The call chosen for today, with its progress. Null when none is chosen.
export function todayCall(s){
 const q=s.calls
 if(!q||q.day!==s.day||!q.kind||!CALLERS[q.kind])return null
 const c=rungFor(s,q.kind,q.tier||1)
 c.made=c.legs.map((l,i)=>Math.min(l.need,Math.max(0,q.made?.[i]||0)))
 c.done=q.finished===s.day
 c.total=c.legs.reduce((n,l)=>n+l.need,0)
 c.count=c.legs.reduce((n,l,i)=>n+c.made[i],0)
 return c
}

// The short "Call: ..." line for the HUD pill, with the progress count.
// Null if there is no open call.
export function callPill(s){
 const c=todayCall(s)
 return c&&!c.done?{text:'Call: '+c.short+' · '+c.count+' of '+c.total,where:c.where}:null
}

// The night card shown on waking: three numbers for the day that ended and
// tomorrow's two callers. Calls offerCalls(s) for the new day, so the
// morning card shows the same two faces.
export function nightSummary(s){
 const d=Math.max(1,(s.day||1)-1)
 let gifts=0
 const f=s.faith?.needs||{}
 for(const k in f)if(f[k]===d)gifts++
 for(const k in (s.kindness||{}))if(s.kindness[k]?.day===d)gifts++
 const callers=offerCalls(s).map(o=>o.name)
 return {day:d,call:s.calls?.finished===d?1:0,lamp:s.lampsDay===d?1:0,gifts,callers,lord:isLordDay(s.day)}
}

export function startCall(s,kind){
 if(!CALLERS[kind])return {ok:false,reason:'none'}
 if((s.day||1)<2&&!Object.keys(s.calls?.done||{}).length)return {ok:false,reason:'first'}
 if(isLordDay(s.day))return {ok:false,reason:'lord'}
 const tier=tierFor(s,kind),c=rungFor(s,kind,tier)
 if(c.cost?.gems&&(s.gems||0)<c.cost.gems)return {ok:false,reason:'gems',need:c.cost.gems}
 s.calls=s.calls||{}
 if(c.cost?.gems)s.gems-=c.cost.gems
 Object.assign(s.calls,{day:s.day,kind,tier,made:c.legs.map(()=>0),finished:s.calls.finished||0})
 return {ok:true,call:todayCall(s)}
}

// Pay the call and record it. Postcards go to the family album.
export function finishCall(s,c){
 const pay=c.pay||{}
 if(pay.talents)s.money=(s.money||0)+pay.talents
 if(pay.coal)s.coal=(s.coal||0)+pay.coal
 if(pay.gems)s.gems=(s.gems||0)+pay.gems
 if(pay.postcard){
  const f=s.faith
  if(f){f.postcards=f.postcards||[];if(f.postcards.length<60&&!f.postcards.some(p=>p.zone==='A call answered'&&p.day===s.day))f.postcards.push({zone:'A call answered',day:s.day})}
 }
 s.calls=s.calls||{}
 s.calls.done=s.calls.done||{}
 s.calls.done[c.kind]=(s.calls.done[c.kind]||0)+1
 s.calls.finished=s.day
 return {ok:true,done:true,call:todayCall(s),pay}
}

// Called by the game at every reward point. Returns null when the event does
// not touch today's call, {progress:true} while it is open, or {done:true}
// on the event that finishes it.
export function callMade(s,hook,n=1,detail={}){
 const q=s.calls
 if(!q||q.day!==s.day||q.finished===s.day||!q.kind||!CALLERS[q.kind])return null
 const tier=Math.max(1,Math.min(4,q.tier||1)),c=rungFor(s,q.kind,tier)
 let touched=false
 c.legs.forEach((l,i)=>{
  if(l.hook!==hook||(q.made[i]||0)>=l.need)return
  if(l.test&&!l.test(detail))return
  q.made[i]=Math.min(l.need,(q.made[i]||0)+n);touched=true
 })
 if(!touched)return null
 if(c.legs.every((l,i)=>(q.made[i]||0)>=l.need))return finishCall(s,c)
 return {ok:true,progress:true,call:todayCall(s)}
}

// The valley lamps. One lamp each day: 30 talents, 2 coal and today's call
// done. A repeat gift lights the day's lamp instead of paying.
export function tierForLamps(n){return 1+(n>=LAMP_TIERS[0]?1:0)+(n>=LAMP_TIERS[1]?1:0)+(n>=LAMP_TIERS[2]?1:0)}
export function nextLampTier(n){return LAMP_TIERS.find(t=>n<t)??null}
export function lampsUntilNext(n){const t=nextLampTier(n);return t==null?0:t-n}

export function lampCan(s){
 const n=s.lamps||0
 if(n>=LAMP_MAX)return {ok:false,reason:'full'}
 if(s.lampsDay===s.day)return {ok:false,reason:'today'}
 if(s.calls?.day!==s.day||s.calls.finished!==s.day)return {ok:false,reason:'call'}
 if((s.money||0)<LAMP_COST)return {ok:false,reason:'talents',short:LAMP_COST-(s.money||0)}
 if((s.coal||0)<LAMP_COAL)return {ok:false,reason:'coal',short:LAMP_COAL-(s.coal||0)}
 return {ok:true}
}
export function lightLamp(s){
 const r=lampCan(s)
 if(!r.ok)return r
 s.money-=LAMP_COST;s.coal-=LAMP_COAL;s.lamps=(s.lamps||0)+1;s.lampsDay=s.day
 return {ok:true,lamps:s.lamps,tier:tierForLamps(s.lamps),full:s.lamps>=LAMP_MAX}
}
export function giftLights(s){
 if((s.lamps||0)>=LAMP_MAX||s.lampsDay===s.day)return false
 s.lamps=(s.lamps||0)+1;s.lampsDay=s.day
 return true
}

// Repeat kindness: a need that was met once may be met again after 3 days,
// at the same cost. It never pays cash. It gives thanks, a lap of light for
// that day and a count on the Keepsakes page.
export const KINDNESS_GAP=3
export function canGiveAgain(s,id){
 const n=need(id)
 return !!(n&&s.faith?.needs?.[id]&&(s.day||1)-((s.kindness?.[id]?.day)||0)>=KINDNESS_GAP)
}
export function giveNeedAgain(s,id){
 const n=need(id)
 if(!canGiveAgain(s,id))return {ok:false,reason:'wait'}
 if((s.money||0)<n.cost)return {ok:false,reason:'funds',short:n.cost-(s.money||0)}
 s.money-=n.cost;s.faith.giving+=n.cost
 s.kindness=s.kindness||{}
 s.kindness[id]={n:((s.kindness[id]?.n)||0)+1,day:s.day}
 return {ok:true,need:n,light:giftLights(s)}
}
export function freshCalls(){return {day:0,kind:'',tier:1,made:[],finished:0,offer:[],offerDay:0,done:{}}}
