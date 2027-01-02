import {grandTour} from './tour.js'
import ticket from './tourSave.json'
import {create as porch} from './porch.js'
import {validPorch} from './porchBook.mjs'
import * as T from 'three'
import {valid as validBell} from './bellSong.mjs'
import {station,freshSignal,validateSignal} from './broadcast.js'
import {create as glide} from './glide.js'
import {create as stars} from './stars.js'
import {create as vinyl} from './vinyl.js'
import {create as onAir} from './onAir.js'
import records from './records.json'
import {gamepads} from './gamepad.js'
import {createMusic} from './music.js'
import {outside} from './world.js'
import {setPlayerStyle} from './actors.js'
import {site,sites,villagers,START,zone} from './places.js'
import {txt} from './ui.js'
import {splash,soundButton,rect,oval,speechStrip} from './painter.js'
import {bugs} from './insects.js'
import {menu,actions,goal,shopSelect,journalRows,keepsakeRows,tools,thingsList} from './menus.js'
import {create as mining} from './mining.js'
import {create as fishing} from './fishing.js'
import {create as racing} from './racing.js'
import {create as bowling} from './bowling.js'
import {create as karaoke} from './karaoke.js'
import {create as lumber} from './lumber.js'
import {create as aquarium} from './aquarium.js'
import {create as home} from './home.js'
import {create as train} from './train.js'
import {create as kitchen} from './kitchen.js'
import {create as cart} from './cart.js'
import {create as hall} from './hall.js'
import {create as diner} from './diner.js'
import {create as spa} from './spa.js'
import {create as leisure} from './leisure.js'
import {meet,fund,projects,favors} from './county.js'
import {newLook,hats,LOOK_IDS,LOOK_NAMES,HAIR_STYLES,TINTS,OUTFITS,defaultHair,normLook,outfitName} from './fashion.js'
import {create as golf} from './golf.js'
import {create as freight} from './freight.js'
import {create as pinball} from './pinball.js'
import {create as rescue} from './rescue.js'
import {create as stageShow} from './theater.js'
import {create as foundry,clock,gears} from './clock.js'
import {photoUI} from './photo.js'
import {create as cinema,cards as storyCards} from './cinema.js'
import {create as boat} from './boat.js'
import {familyNightKey} from './familynight.js'
import {todayList} from './today.js'
import {offerCalls,startCall,callMade,todayCall,callPill,nightSummary,lampCan,lightLamp,payText,giveNeedAgain,canGiveAgain,tierFor,LAMP_MAX,LAMP_COST,LAMP_COAL,freshCalls,ladder,CALLERS} from './calls.mjs'
import {keepsakeKey} from './keepsake.js'
import {create as smith} from './smith.js'
import {create as popcorn} from './popcorn.js'
import {create as flight} from './flight.js'
import {create as guide,fireData,checkFire} from './guide.js'
import {mark,disk} from './touchart.js'
import {hud,controls} from './hud.js'
import {fullMenu} from './pocket.js'
import {handheld} from './mobile.js'
import {create as vale} from './vale.js'
import {faithOpen,faithKey,faithLeave,tickFaith} from './faithUI.js'
import {freshFaith,validFaith,isLordDay,REST_CLOSED,setBible,readyStory} from './faithData.mjs'
import {stopSpeech,speak,available as speechReady,caption} from './voice.js'
import {createCoop} from './coop.js'
import {applyEasyFont,reduceMotion,lang,textScale} from './access.js'
import {tr,missingTexts,resetMissing} from './i18n.js'
import {initApp,changeSetting,runSetting,openSaveCode,closeSaveCode,SETTING_ROWS,openCharName} from './options.js'
applyEasyFont()
const modes={porch:[porch,'silent'],glide:[glide,'flight'],stars:[stars,'night'],vinyl:[vinyl,'hall'],onAir:[onAir,'reunion'],vale:[vale,'vale'],guide:[guide,'firefly'],flight:[flight,'flight'],cinema:[cinema,'silent'],smith:[smith,'embers'],popcorn:[popcorn,'hall'],golf:[golf,'coast'],pinball:[pinball,'hall'],freight:[freight,'falls'],rescue:[rescue,'home'],stage:[stageShow,'reunion'],clock:[clock,'lower'],foundry:[foundry,'mine'],cart:[cart,'race'],diner:[diner,'hall'],hall:[hall,'home'],market:[leisure,'hall','market'],lodge:[spa,'lake','lodge'],wheel:[leisure,'night','wheel'],mine:[mining,'mine'],fish:[fishing,'lake','lake'],coast:[fishing,'coast','coast'],deep:[fishing,'mine','deep'],race:[racing,'race'],bowl:[bowling,'hall'],grove:[lumber,'town'],fair:[karaoke,'silent'],museum:[aquarium,'lake'],home:[home,'home'],train:[train,'hall'],kitchen:[kitchen,'hall'],boat:[boat,'lake']}
const by=id=>document.getElementById(id),canvas=by('hud'),c=canvas.getContext('2d'),music=createMusic(records)
const old='jubilee.valley.1',previous='jubilee.valley.2',nightKey='jubilee.valley.3',pictureKey='jubilee.valley.4',baseKey='jubilee.valley.5'
const slotCount=4,slotLetters='ABCD'
const rawSlot=+(localStorage.getItem('jubilee.valley.slot')||1)
let slot=Number.isInteger(rawSlot)&&rawSlot>=1&&rawSlot<=slotCount?rawSlot:1
const slotKey=n=>baseKey+(n===2?'.b':n===3?'.c':n===4?'.d':'')
const key=slotKey(slot)
// The previous good journal for each profile stays on the device as a backup.
// The title screen offers Restore last save when the current save is missing
// or broken.
const backupKey=n=>slotKey(n)+'.bak'
function readJournal(k){
 try{const raw=localStorage.getItem(k);return raw?checked(raw):null}catch{return null}
}
function keepCurrent(){
 try{const cur=localStorage.getItem(key);if(!cur)return;checked(cur);localStorage.setItem(backupKey(slot),cur)}catch{}
}
const additions=()=>({version:3,moonstone:0,moonTotal:0,forge:{},pets:{},pinball:{},golf:{},freight:{},calls:freshCalls(),lamps:0,lampsDay:0,kindness:{}})
const extras=()=>({version:2,diner:{},cart:{},relics:{},hall:{},projects:{},apples:[],buddy:'',bathDay:0,hat:0,hats:[0,8],favors:{},besties:{},giftDay:0})
const fresh=()=>({broadcast:freshSignal(),vale:{wins:0,best:0,crown:false},faith:freshFaith(),...extras(),...additions(),version:5,show:{},fire:fireData(),...START,money:80,day:1,hour:8,muted:false,look:'boy',hair:0,outfit:0,tint:0,coal:0,gems:0,pick:0,rod:0,motor:0,fish:{},mine:{},race:{},home:{},karaoke:{},lumber:{},bowling:{},friends:{},flags:{},visits:{},cache:[],crops:[]})
const s=fresh()
function checked(record){
 let n=JSON.parse(record)
 if(n?.version===1)n={...n,...extras()}
 if(n?.version===2)n={...n,...additions()}
 if(n?.version===3)n={...n,version:4,show:{}}
 if(n?.version===4)n={...n,version:5,fire:fireData()}
 if(n?.version!==5)throw Error('Different version')
 // A compatible extension of the version 5 journal. Older players can
 // transfer their existing saves without changing the storage slot.
 if(n.broadcast===undefined)n.broadcast=freshSignal()
 if(n.giftDay===undefined)n.giftDay=0
 // Today's call and the valley lamps were added on 30 December 2026. Old
 // saves start with no call yet and no lamps lit.
 if(!n.calls||typeof n.calls!=='object'||Array.isArray(n.calls))n.calls=freshCalls()
 const q=n.calls,dq=freshCalls()
 for(const k of Object.keys(dq))if(typeof q[k]!==typeof dq[k]||q[k]===null||Array.isArray(q[k])!==Array.isArray(dq[k]))q[k]=dq[k]
 if(!Number.isInteger(q.day)||q.day<0)q.day=0
 if(!Number.isInteger(q.finished)||q.finished<0)q.finished=0
 if(!Number.isInteger(q.offerDay)||q.offerDay<0)q.offerDay=0
 if(!Number.isInteger(q.tier)||q.tier<1||q.tier>4)q.tier=1
 if(!Array.isArray(q.offer))q.offer=[]
 if(!Array.isArray(q.made))q.made=[]
 if(!Number.isInteger(n.lamps)||n.lamps<0||n.lamps>LAMP_MAX)n.lamps=0
 if(!n.lampsDay||!Number.isInteger(n.lampsDay)||n.lampsDay<0)n.lampsDay=0
 if(!n.kindness||typeof n.kindness!=='object'||Array.isArray(n.kindness))n.kindness={}
 if(n.look==='m')n.look='boy';else if(n.look==='f')n.look='girl'
 if(n.look===undefined)n.look='boy'
 if(!LOOK_IDS.includes(n.look))throw Error('Invalid look')
 if(n.hair===undefined)n.hair=defaultHair(n.look)
 if(n.outfit===undefined)n.outfit=0
 if(n.tint===undefined)n.tint=0
 if(n.faith===undefined){n.faith=freshFaith();n.faith.storyQuiet=true}
 if(n.faith.bible===undefined)n.faith.bible='bsb'
 if(!validFaith(n.faith))throw Error('Invalid faith journal')
 validateSignal(n.broadcast)
 if(!validPorch(n.porch,n.broadcast.live))throw Error('Invalid porch journal')
 if(n.vale===undefined)n.vale=fresh().vale
 const v=n.vale
 if(!v||!Number.isSafeInteger(v.wins)||v.wins<0||!Number.isFinite(v.best)||v.best<0||typeof v.crown!=='boolean'||!v.wins&&(v.crown||v.best)||v.wins&&!v.best)throw Error('Invalid Shadow Vale record')
 for(let [k,v] of Object.entries(fresh())){
  if(typeof v!==typeof n[k]||n[k]===null||Array.isArray(n[k])!==Array.isArray(v)||typeof v==='number'&&!Number.isFinite(n[k]))throw Error('Invalid field')
 }
 if([n.pick,n.rod,n.motor].some(x=>!Number.isInteger(x)||x<0||x>3)||n.hour>=24||n.hour<0||n.day<1)throw Error('Invalid counters')
 if(!validBell(n.mine.bell))throw Error('Invalid Bellwater journal')
 if(n.mine.depth!=null&&(!Number.isInteger(n.mine.depth)||n.mine.depth<0||n.mine.depth>1000000||!Array.isArray(n.mine.cut)))throw Error('Invalid mine')
 if(n.fish.book&&Object.keys(n.fish.book).some(x=>!Number.isInteger(+x)||x<0||x>=144||!n.fish.book[x]?.count))throw Error('Invalid record')
 if(n.pets.owned!==undefined&&(!Array.isArray(n.pets.owned)||new Set(n.pets.owned).size!==n.pets.owned.length||n.pets.owned.some(id=>!Number.isInteger(id)||id<0||id>3)))throw Error('Invalid rescue list')
 if(n.pets.active!=null&&(!Number.isInteger(n.pets.active)||n.pets.active<0||n.pets.active>3||!n.pets.owned?.includes(n.pets.active)))throw Error('Invalid pet')
 if([n.moonstone,n.moonTotal].some(v=>!Number.isSafeInteger(v)||v<0)||n.moonTotal<n.moonstone)throw Error('Invalid moonstones')
 for(let k of ['seat','style'])if(n.show[k]!=null&&![0,1,2].includes(n.show[k]))throw Error('Invalid projector')
 for(let k of ['started','lens','reel','built','premiere'])if(n.show[k]!=null&&typeof n.show[k]!=='boolean')throw Error('Invalid quest')
 for(let k of ['finishes','popcornBest','popcornPlays','popcornPrize','popcornWins','premiereDay'])
  if(n.show[k]!=null&&(!Number.isSafeInteger(n.show[k])||n.show[k]<0))throw Error('Invalid show record')
 if(n.show.built&&!(n.show.lens&&n.show.reel)||n.show.premiere&&!n.show.built)throw Error('Invalid premiere')
 checkFire(n.fire)
 if(n.buddy&&!villagers.some(v=>v.kind===n.buddy))throw Error('Invalid companion')
 if(!Number.isInteger(n.hair)||n.hair<0||n.hair>=HAIR_STYLES.length||!Number.isInteger(n.outfit)||n.outfit<0||n.outfit>=OUTFITS.length||!Number.isInteger(n.tint)||n.tint<0||n.tint>=TINTS.length)throw Error('Invalid style')
 if(!Number.isInteger(n.hat)||n.hat<0||n.hat>=hats.length||!n.hats.includes(n.hat)||n.hats.some(k=>!Number.isInteger(k)||k<0||k>=hats.length))throw Error('Invalid hat')
 return Object.fromEntries(Object.keys(fresh()).concat(n.porch?["porch"]:[]).map(k=>[k,n[k]]))
}
let hasSave=false
try{let raw=localStorage.getItem(key)||(slot===1?localStorage.getItem(pictureKey)||localStorage.getItem(nightKey)||localStorage.getItem(previous)||localStorage.getItem(old):null);if(raw){Object.assign(s,checked(raw));hasSave=true}}catch{}
const backup=hasSave?null:readJournal(backupKey(slot))
if(lang()==='es'&&s.faith&&s.faith.bible!=='rv1909')s.faith.bible='rv1909'
setBible(s.faith?.bible||'bsb')
setPlayerStyle({look:s.look,hair:s.hair,outfit:s.outfit,tint:s.tint})
let hit=new Set(),down=new Set(),pointers=new Map(),buttons=[],renderer,world,stage,activity='',exiting=false,frameId=0,flash=null,transition=0,saveTime=0,tune='',blocked=false
const ptr={x:-500,y:-500,hit:false,down:false}
let next='',progress=0,phone,stickAxis=null,pendingVerse=null,confetti=[],lastJournalTab=null,todayReady=false,todayDay=0,todayPrev=[false,false],todaySpark=0,todayToast=''
function seasonDraw(c){
 if(reduceMotion())return
 const m=new Date().getMonth(),t=ctx.time,cols=m===11||m<2?['#ffffffc9','#eaf6ffc9']:m<5?['#ffd3dfd9','#fff0f5d9','#ffc2d4d9']:m<8?['#fff0a6c9','#ffd98ac9']:['#f29a4ac9','#e06b4bc9','#ffd070c9']
 for(let i=0;i<16;i++){
  if(m>=2&&m<5||m>=8){
   const x=((i*191.3+t*(16+i%4*7))%(1340))-30,y=((i*137.9+t*(58+i%3*22))%(760))-20
   c.save();c.translate(x,y);c.rotate(t*1.7+i*2.1);c.fillStyle=cols[i%cols.length]
   if(m>=8){c.beginPath();c.ellipse(0,0,7,4,0,0,Math.PI*2);c.fill()}
   else c.fillRect(-4,-3,9,6)
   c.restore()
  }else if(m>=5&&m<8){
   const x=((i*233.1+t*(9+i%3*5))%1340)-30+Math.sin(t*.9+i)*18,y=((i*173.3+t*11)%720)*.62+250
   c.save();c.globalAlpha=.35+.35*Math.sin(t*2.2+i*1.7);c.fillStyle=cols[i%cols.length];c.beginPath();c.arc(x,y,3+i%2,0,Math.PI*2);c.fill();c.restore()
  }else{
   const x=((i*211.7+t*(13+i%3*6))%1340)-30+Math.sin(t*.7+i)*22,y=((i*151.1+t*(42+i%4*13))%760)-20
   c.save();c.globalAlpha=.72;c.fillStyle=cols[i%cols.length];c.beginPath();c.arc(x,y,2.2+i%2,0,Math.PI*2);c.fill();c.restore()
  }
 }
}
let ctx={
 kitchenInvite:null,
 openKitchen(inv){if(stage||activity||ctx.intro||saved)return false;if(ctx.modal)close();ctx.kitchenInvite=inv||{id:'pie'};act({id:'kitchen'});return true},
 openBoat(inv){if(stage||activity||ctx.intro||saved)return false;if(ctx.modal)close();ctx.boatInvite=inv||{goal:4,caught:{},done:false};act({id:'boat'});return true},
 coopFollow(siteId,label){
  const a=site(siteId)
  if(!a||saved||stage||activity||radio.active||tour.open||ctx.intro)return false
  if(ctx.modal)close()
  world.warp(a.id);ctx.elapse(.18);transition=.255;ctx.jingle();s.visits[a.id]=true
  ctx.toast(label+' is going to '+a.name+'.');save();return true
 },
 startCouch(game){
  if(ctx.portrait){ctx.toast('Couch play needs a wide screen.');return false}
  if(game!=='pinball'&&game!=='race')return false
  if(stage||activity||radio.active||tour.open||ctx.intro||saved||ctx.modal)return false
  ctx.couch={game,turn:1,active:true};act({id:game});return !!stage
 },
 storyCards:()=>storyCards,
 startWatch(watch){
  if(!watch||saved||stage||activity||ctx.intro)return false
  if(watch.kind==='hymn'){
   if(ctx.modal&&ctx.modal.name!=='faith')return false
   faithOpen(ctx,{page:'hymns',hsel:Math.max(0,Math.min(7,watch.id|0)),watch:true});return true
  }
  if(ctx.modal)close()
  world.warp('cinema');act({id:'cinema'})
  if(!stage)return false
  stage.playItem(Math.max(0,Math.min(storyCards.length-1,watch.id|0)))
  return true
 },
 watchStepTo(index){if(activity==='cinema'&&stage?.watchTo)stage.watchTo(index)},
 watchClosed(){
  if(activity==='cinema'){if(ctx.coop?.host&&ctx.stage?.mode!=='movie')return;exiting=true;return}
  if(ctx.modal?.name==='faith'&&!ctx.coop?.host)close()
 },
 celebrate(text){
  if(!reduceMotion())confetti=Array.from({length:44},(_,i)=>({x:640+(Math.random()-.5)*560,y:130+Math.random()*90,vx:(Math.random()-.5)*300,vy:-150-Math.random()*210,rot:Math.random()*6,vr:(Math.random()-.5)*11,col:['#ffd258','#46c59e','#ff7a8a','#7db8ff','#fff3cf'][i%5],life:1.3+Math.random()*.6}))
  ctx.jingle();ctx.toast(text)
 },
 menuOpacity(){
  if(reduceMotion()||ctx.modal?.opened==null)return 1
  return 1-.36*Math.pow(1-Math.min(1,(ctx.time-ctx.modal.opened)/.14),3)
 },
 get axis(){return stickAxis||controller.axis},set axis(v){stickAxis=v},
 portrait:false,phoneH:1280,get activity(){return activity},get stage(){return stage},
 get quality(){return phone?.quality||'Auto'},qualityNext(){phone?.qualityNext()},
 get radioOpen(){return radio.active||tour.open},
 get tourOpen(){return tour.open},get inTour(){return !!saved},
 tour(){if(radio.active||stage||activity||saved)return;inWorldTour=!ctx.intro;if(ctx.modal)close();reset();tour.show()},
 radio(page=0){if(!activity){if(ctx.modal)close();reset();radio.open(page)}},
 beacon(bit){radio.beacon(bit)},program(id){if(id!==tune){music.tune(id);tune=id}},
 transmit(){return radio.transmit()},
 prayerCorner(){if(stage){next='prayerCorner';exiting=true}},
 practiceVerse(i){if(stage){pendingVerse=i;exiting=true}},
 vale(){if(ctx.modal)close();ctx.enter('vale')},
 enter(id){
  if(ctx.modal||activity||stage)return
  if(ctx.intro)start()
  act({id})
 },
 press(k){hit.add(k)},switchStage(id){next='mode-'+id;exiting=true},
 
 homeCinema(){if(activity==='home'&&s.show.premiere){next='homeCinema';exiting=true}},
 cinema(){if(stage||activity||ctx.modal)return;if(ctx.intro)start();world.warp('cinema');act({id:'cinema'})},
 theaterMusic(active){sound(active?'embers':'silent')},
 descend(){next='lift';exiting=true},ride(id){next=id;exiting=true},
 photo(){flash=null;ctx.modal={name:'photo',i:0,yaw:0,zoom:1,pose:0,frame:true}},
   state:s,music,actions,world,time:0,intro:true,modal:null,storage:true,hasSave,
  get canRestore(){return !!backup},restoreBackup,saveLang,
 touch:matchMedia('(pointer: coarse)').matches,pointer:ptr,
 hit:k=>hit.has(k),held:k=>hit.has(k)||down.has(k)||controller.held(k)||[...pointers.values()].some(a=>a.includes(k)),
 save,exit:()=>exiting=true,tone:(...args)=>music.tone(...args),
 toast(text,hint=false){flash={text:tr(text),ttl:2.64,hint}},
 mute(){s.muted=!s.muted;music.mute(s.muted);save()},
 jingle(){[523,659,784,1046].forEach((a,i)=>music.tone(a,.18,'sine',.06,a,i*.077))},
 elapse(t){s.hour+=t;if(s.hour>=24){s.hour-=24;s.day++}},
 goal:()=>radio.task()||goal(s),open,close,choose,act,start,download,upload:()=>by('import').click(),
 goalView(){const c=callPill(s);return c?[c.text,c.where]:goal(s)},
 callHook:(id,n=1,detail={})=>callHook(id,n,detail),
 woke(){pendingNight=nightSummary(s);pendingMorning=true},flipLook,cycleLook,cycleHair,cycleOutfit,cycleTint,cycleHat,swapSlot,newGame,preview:previewLook,slot:()=>slot,slotLetter:()=>slotLetters[slot-1],profileInfo,profile:switchProfile,openCharName:()=>openCharName(ctx),profiles:()=>open('profiles'),settings:()=>open('settings'),loadCode,openSaveCode:mode=>openSaveCode(ctx,mode),closeSaveCode,
 button(x,y,w,h,on){buttons.push({x,y,w,h,on});return !ctx.touch&&ptr.x>=x&&ptr.x<=x+w&&ptr.y>=y&&ptr.y<=y+h}
}
let saved=null,inWorldTour=false,pendingMorning=false,pendingNight=null
const controller=gamepads(ctx),radio=station(ctx)
const tour=grandTour(ctx,visit,()=>{inWorldTour=false;reset();transition=.14;ctx.tone(397)})
function visit(id){
 // Keep the campaign's object graph out of the activity. Never serialize a trial.
 if(stage||saved||(!ctx.intro&&!inWorldTour))return
 const readAloud=!!s.faith?.readAloud
 const sample=checked(JSON.stringify(ticket))
 saved={...s}
 delete s.porch
 Object.assign(s,sample,{muted:s.muted})
 s.faith.readAloud=readAloud
 if(id==='mine')s.mine={}
 if(id==='bell')s.mine.bell.songs=2
 if(id==='onAir')s.broadcast.live=false
 ctx.intro=false
 act({id:id==='bell'?'mine':id})
 if(id==='bell'){hit.add('KeyL');stage.update(0);hit.clear()}
}
function returnTicket(){
 for(const k of Object.keys(s))if(!(k in saved))delete s[k]
 Object.assign(s,saved);saved=null
 ctx.intro=!inWorldTour;ctx.modal=null;ctx.padFocus=0
 newLook(s.hat);styleNow();music.mute(s.muted);next='';flash=null
 sound('firefly');tour.returned()
}
music.mute(s.muted)
let quitting=false
function save(){
 if(saved||quitting||(ctx.intro&&!ctx.hasSave))return
 try{
  const next=JSON.stringify(s),cur=localStorage.getItem(key)
  if(cur&&cur!==next){try{checked(cur);localStorage.setItem(backupKey(slot),cur)}catch{}}
  localStorage.setItem(key,next);ctx.storage=true
 }catch{if(ctx.storage)ctx.toast('Autosave blocked. Use Save file in your journal.');ctx.storage=false}
}
// Change a device setting from the title screen and keep the journal in step.
function saveLang(){
 if(saved)return
 if(ctx.intro&&!hasSave)return
 try{localStorage.setItem(key,JSON.stringify(s))}catch{}
}
function restoreBackup(){
 const b=readJournal(backupKey(slot))
 if(!b)return
 quitting=true
 try{localStorage.setItem(key,JSON.stringify(b));location.reload()}
 catch{quitting=false;ctx.toast('Could not restore the save. Storage is blocked.')}
}
function download(){
 const file=new Blob([JSON.stringify(s)],{type:'application/json'}),url=URL.createObjectURL(file)
 let a=document.createElement('a');a.href=url;a.download='Jubilee-Valley-Day-'+s.day+'.json';a.click()
 setTimeout(()=>URL.revokeObjectURL(url),3000)
}
function loadCode(text){
 if(typeof text!=='string'||!text.trim())return 'Paste a save code first.'
 if(text.length>1000000)return 'That save is too large. Use a save file.'
 let n
 try{n=checked(text)}catch{return 'That is not a Jubilee Valley save. Check the code and try again.'}
 if(!n)return 'That is not a Jubilee Valley save.'
 if((hasSave||!ctx.intro)&&!confirm('Replace the current game with your save from day '+n.day+'?'))return 'Load cancelled.'
 keepCurrent()
 delete s.porch;Object.assign(s,n);hasSave=ctx.hasSave=true;ctx.intro=false;todayReady=false;todayToast='';if(lang()==='es'){if(!s.faith)s.faith=freshFaith();s.faith.bible='rv1909'}setBible(s.faith?.bible||'bsb');newLook(s.hat);styleNow();world.warp();music.mute(s.muted);radio.remember();close();closeSaveCode();ctx.toast('Game loaded.')
 return 'Game loaded.'
}
by('import').onchange=async e=>{
 let f=e.target.files[0];if(!f)return;e.target.value=''
 try{
  if(f.size>1000000)throw Error()
  const msg=loadCode(await f.text())
  if(msg!=='Game loaded.'&&msg!=='Load cancelled.')ctx.toast('Choose a Jubilee Valley save file.')
 }catch{ctx.toast('Choose a Jubilee Valley save file.')}
}
function styleNow(){setPlayerStyle({look:s.look,hair:s.hair,outfit:s.outfit,tint:s.tint})}
function previewLook(look){
 s.look=normLook(look);s.hair=defaultHair(s.look);styleNow();ctx.tone(560,.09,'sine',.05,720)
}
function lookWords(look){return look==='girl'?'a girl':look==='woman'?'a woman':look==='man'?'a man':'a boy'}
function cycleLook(dir=1){
 const i=LOOK_IDS.indexOf(normLook(s.look)),next=LOOK_IDS[(i+dir+LOOK_IDS.length)%LOOK_IDS.length]
 s.look=next;s.hair=defaultHair(next);styleNow();save();ctx.tone(560,.09);ctx.toast('Now playing as '+lookWords(next)+'.')
}
function flipLook(){cycleLook(1)}
function cycleHair(dir=1){s.hair=(s.hair+dir+HAIR_STYLES.length)%HAIR_STYLES.length;styleNow();save();ctx.tone(520,.07,'sine',.04,680);ctx.toast('Hair: '+HAIR_STYLES[s.hair])}
function cycleOutfit(dir=1){s.outfit=(s.outfit+dir+OUTFITS.length)%OUTFITS.length;styleNow();save();ctx.tone(520,.07,'sine',.04,640);ctx.toast('Outfit: '+outfitName(s.outfit,s.look))}
function cycleTint(dir=1){s.tint=(s.tint+dir+TINTS.length)%TINTS.length;styleNow();save();ctx.tone(520,.07,'sine',.04,700);ctx.toast('Color: '+TINTS[s.tint].name)}
function cycleHat(dir=1){
 const own=(s.hats||[0]).filter(k=>Number.isInteger(k)&&k>=0&&k<hats.length)
 if(!own.length)own.push(0)
 if(own.length<2){ctx.tone(440,.07,'sine',.04,560);ctx.toast('New hats are for sale at Market Row.');return}
 const i=own.indexOf(s.hat),next=own[(i+dir+own.length)%own.length]
 s.hat=next;newLook(s.hat);styleNow();save();ctx.tone(520,.07,'sine',.04,760);ctx.toast('Hat: '+hats[s.hat][0])
}
function profileInfo(){
 const list=[]
 for(let n=1;n<=slotCount;n++){
  let rec=null
  try{
   const raw=localStorage.getItem(slotKey(n))||(n===1?localStorage.getItem(pictureKey)||localStorage.getItem(nightKey)||localStorage.getItem(previous)||localStorage.getItem(old):null)
   if(raw){const j=JSON.parse(raw);if(j&&typeof j==='object')rec={saved:true,day:Number.isInteger(j.day)&&j.day>0?j.day:1,money:Number.isFinite(j.money)?Math.max(0,Math.floor(j.money)):0,look:(LOOK_NAMES[normLook(j.look)]||'Boy')}}
  }catch{}
  list.push({n,letter:slotLetters[n-1],current:n===slot,...(rec||{saved:false})})
 }
 return list
}
function switchProfile(n){
 n=Math.max(1,Math.min(slotCount,n|0))
 if(n===slot)return
 save();quitting=true;slot=n;localStorage.setItem('jubilee.valley.slot',slot);location.reload()
}
function swapSlot(){switchProfile(slot%slotCount+1)}
function newGame(){if(!confirm('Start a new game? This clears your saved game in this profile.'))return;keepCurrent();quitting=true;localStorage.removeItem(key);location.reload()}
function sound(name){
 ctx.program(radio.resolve(name))
}
// One hook at every reward point: today's call counts it and pays when done.
function callHook(id,n=1,detail={}){
 if(saved||ctx.intro||!s.calls)return null
 const r=callMade(s,id,n,detail)
 if(!r)return null
 if(r.done){save();ctx.jingle();ctx.toast('Call done for '+r.call.name+'!   '+payText(r.pay))}
 return r
}
function takeCall(i){
 const offers=offerCalls(s),o=offers[Math.max(0,Math.min(1,i|0))]
 if(!o){close();return}
 const r=startCall(s,o.kind)
 if(!r.ok){
  if(r.reason==='gems')ctx.toast(o.name+' needs '+r.need+' gem for this call.')
  else if(r.reason==='lord')ctx.toast('The Lord’s Day is a rest day. Calls come again tomorrow.')
  else if(r.reason==='first')ctx.toast('Today is your first day. The first call comes tomorrow morning.')
  return
 }
 save();ctx.jingle();ctx.toast('Today’s call: '+r.call.text);close()
}
function lightNow(){
 const r=lightLamp(s)
 if(r.ok){
  save()
  if(r.full)ctx.celebrate('The valley is lit! Thank you for every lamp.')
  else{ctx.jingle();ctx.toast('Lamp '+r.lamps+' of '+LAMP_MAX+' is lit.')}
 }else{
  const why={full:'The valley is lit. Every lamp is shining.',today:'The lamp is already lit today.',call:'Finish today’s call first.',talents:'You need '+r.short+' more talents.',coal:'You need '+r.short+' more coal.'}[r.reason]||'Not now.'
  ctx.toast(why)
 }
}
function open(name,i=0){
 if(name==='faith'){faithOpen(ctx,typeof i==='object'&&i?i:{});return}
 if(name==='neighbors')i=Math.min(9,i)
 // The journal reopens on the last tab the player looked at.
 if(name==='journal'&&!ctx.portrait&&lastJournalTab!=null)ctx.modal={name,i,opened:ctx.time,tab:lastJournalTab,night:lastJournalTab===1}
 else ctx.modal={name,i,opened:ctx.time,night:name==='journal'&&s.x>200}
 ctx.tone(537,.09,'sine',.04,740)
}
function close(){
 const hostWatch=ctx.modal?.name==='faith'&&ctx.modal?.watch&&ctx.coop?.host
 closeFaith();ctx.modal=null;ctx.hintUntil=ctx.time+12;save();ctx.tone(450,.08,'sine',.04,280)
 if(hostWatch)ctx.coop.watchEnd?.()
}
function closeFaith(){faithLeave(ctx);stopSpeech()}
function chat(title,text,done,extra){
 ctx.modal={name:'chat',opened:ctx.time,i:0,title,text,done,...extra};ctx.tone(440,.1,'triangle',.04,665)
 stopSpeech()
 if(s.faith?.readAloud&&!saved)speak(title+'. '+text)
}
function choose(){
 let u=ctx.modal
 if(!u)return
 // A chat with pages steps forward; a chat with buttons runs its main choice.
 if(u.name==='chat'&&u.pages&&u.i<u.pages.length-1){
  u.i++;u.title=u.pages[u.i].title;u.text=u.pages[u.i].text;ctx.tone(440,.08,'triangle',.04,700)
  stopSpeech();if(s.faith?.readAloud&&!saved)speak(u.title+'. '+u.text)
  return
 }
 if(u.name==='chat'&&u.actions?.length){u.actions[0].fn();return}
   if(u.name==='map'){
  let a=sites[u.i];close();world.warp(a.id);ctx.elapse(.18);transition=.255;ctx.jingle();s.visits[a.id]=true;save();ctx.coop?.travel?.(a.id);return
 }
 if(u.name==='calls'){takeCall(u.i??0);return}
 if(u.name==='lamps'){if((u.i??0)===0)lightNow();return}
 if(u.name==='night'){open('calls');return}
 if(u.name==='projects'){fund(ctx,u.i,chat);return}
 if(u.name==='neighbors'){
  let a=villagers[u.i]
  if(s.besties[a.kind]){
   s.buddy=s.buddy===a.kind?'':a.kind
   close();ctx.jingle();ctx.toast(s.buddy?a.name+' joined you for a stroll.':a.name+' headed back to work.')
  }else open('map',sites.indexOf(site(a.home)))
  return
 }
 if(u.name==='shop'){shopSelect(ctx,u.i);return}
 if(u.name==='journal'){
  const i=u.i??0
  if(i===0){const [,id]=ctx.goalView();open('map',sites.indexOf(site(id)));return}
  if(i===1){open('faith');return}
  if(i===2){ctx.tour();return}
  if(i===3){download();return}
  if(i===4){ctx.upload();return}
  if(i===5){open('wardrobe');return}
  if(i===6){open('profiles');return}
  if(i===7){newGame();return}
  if(i===8){open('todo');return}
  return
 }
 if(u.name==='settings'){
  const row=u.i??0
  if(row<=3)changeSetting(ctx,row,1);else runSetting(ctx,row)
  return
 }
 if(u.name==='profiles'){
  const p=profileInfo()[u.i??0]
  if(!p||p.current){close();return}
  switchProfile(p.n);return
 }
 close();u.done?.()
}
function start(){
 if(!ctx.intro)return
 ctx.intro=false;transition=.34;ctx.jingle();styleNow();world.warp();save()
 if(!s.flags.welcomed){
  s.flags.welcomed=true;save();ctx.hintUntil=ctx.time+20
  // Three short cards. Each card gives one idea: walk, go to the goal, more to do.
  const pages=ctx.touch?[
   {title:'Welcome to Jubilee Valley',text:'Tap and drag on the left side to walk. Tap A to talk or use. Follow the gold ring and arrow.'},
   {title:'Go to the Story Hall',text:'Tap the map button at the top. Pick The Story Hall, then tap Travel here. Tap A at its doors.'},
   {title:'More to do',text:'Tap ? for all controls. Open Things to do to see every game and place. Try Valley Tour too: 12 short games.'}
  ]:[
   {title:'Welcome to Jubilee Valley',text:'Use W A S D to walk. Press Space to jump. Follow the gold ring and arrow.'},
   {title:'Go to the Story Hall',text:'Press M for the map. Press C outdoors for a story. Or pick The Story Hall on the map, then press E at its doors.'},
   {title:'More to do',text:'Press H for all controls. Press I, then Things to do, to see every game and place. Try Valley Tour too: 12 short games.'}
  ]
  flash=null
  chat(pages[0].title,pages[0].text,null,{pages})
 }
}
function act(n){
 if(stage||ctx.modal||activity||ctx.intro||!n)return
 s.flags.used=true
 let {id,kind,extra:i}=n
 if(isLordDay(s.day)&&REST_CLOSED[id]){ctx.toast(REST_CLOSED[id],true);return}
 if(id==='porch'&&!s.broadcast.live)return
 if(id==='gift'){
  if(s.giftDay===s.day){ctx.toast('Today’s gift is already open. Come back tomorrow.');return}
  const amount=15+(s.day*7)%16
  s.giftDay=s.day;s.money+=amount;s.flags.gift=(s.flags.gift||0)+1
  ctx.celebrate('A neighbour left a gift!  +'+amount+' talents');save();return
 }
 if(kind==='villager'){
  meet(ctx,villagers[i],chat);return
 }
 if(id==='apple'){
  if(s.apples[i]!==s.day&&s.projects.orchard){s.apples[i]=s.day;s.flags.apple=true;ctx.jingle();ctx.toast('A fresh apple from the orchard. Free for anyone.');save()}
  else ctx.toast('New apples tomorrow.')
  return
 }
 if(id==='cache'){
  if(!s.cache[i]){
   s.cache[i]=true;s.money+=45;ctx.jingle();ctx.toast('Lost lunchbox  '+s.cache.filter(Boolean).length+' / 8     +45 talents')
  }
  save();return
 }
 if(id==='crop'){
  if(!s.crops[i]){s.crops[i]=s.day;ctx.toast('Turnips planted. Ready tomorrow.')}
  else if(s.crops[i]<s.day){s.crops[i]=0;s.money+=25;s.flags.harvest=true;ctx.jingle();ctx.toast('Turnips sold!   +25 talents')}
  else ctx.toast('Still growing. Sleep at home to start the next day.')
  save();return
 }
 s.visits[id]=true
 if(id==='radio'){ctx.radio(1)}
 else if(id==='tram'){world.warp('station');ctx.elapse(.18);transition=.26;ctx.jingle();ctx.toast('Welcome back to Jubilee Valley.')}
 else if(id==='lift'){world.warp('mine');transition=.26;ctx.jingle();ctx.toast('Back on the surface at Salt Mine.')}
 else if(id==='union')faithOpen(ctx)
 else if(id==='falls'){
  if(!s.flags.falls){
   s.flags.falls=true;s.money+=25
   chat('Under the railing','You find a pay envelope nailed to the bridge. “Buy yourself something nice. The only clothes you own are getting smaller.”   (+25 talents)')
  }else chat('Cedar Falls','Under the roar of the water you hear a second train, exactly one whistle behind the first.')
 }
 else if(id==='wheel'&&!s.projects.wheel)chat('Jubilee Pier','The old wheel closed after the last train stopped coming home. Help rebuild it at Meeting House.',()=>open('map',16))
 else if(id==='lodge'&&!s.projects.bath)chat('Cedar Springs','The boiler needs 9 coal and 90 talents. Visit Meeting House to fire it up and open the warm springs for everyone.',()=>open('map',16))
 else if(id==='shop')open('shop')
 else if(id==='station'){
  chat('Toby',s.flags.deed?'The deed is in your pocket, paid in full. Where are we heading?':'Where are we heading?',()=>open('map'))
 }else if(id==='forest'){
  if(s.flags.lou)chat('Boaz','I released those fish into the aquarium. Don’t tell anybody I have a key.')
  else if((s.fish.total||0)>=3){s.flags.lou=true;s.money+=85;ctx.jingle();chat('Boaz','Three fish! More than I caught all last year. Here’s my tournament money.   (+85 talents)')}
  else chat('Boaz','Catch any three fish and I’ll sponsor you. You’ve got '+(s.fish.total||0)+' so far. Start at Stillwater Lake. You’ll hear the bite.')
 }else if(id==='farm'){
  chat('Turnip co-op','The four plots to the right are yours. Walk to a plot to plant. Sleep at home, then return to each plot for 25 talents.')
 }else if(id==='light'){
  if(!s.flags.timecard)chat('Lantern Point','The keeper’s ledger is open to 1886. Every name has been crossed out except yours. Find your old card in the fourth gallery.')
  else if(!s.flags.light){s.flags.light=true;s.money+=265;ctx.jingle();chat('The keeper','The lamp flares to life. Far below you, another coastline lights up in reply. The county kept this for you for 140 years.   (+265 talents)')}
  else chat('The keeper','I see you in the window of the other lighthouse. You’re wearing a very nice pair of pants.')
 }else if(id==='deep'&&!s.flags.deep)chat('Stillwater Cave','A chain blocks the path. Ride the first lift down in Salt Mine to drain this shaft and open the fishing spot.')

 else if(modes[id]){
  const [factory,track,spot]=modes[id]
  progress=gears(s);activity=id;radio.begin(id);sound(track);ctx.time=0;flash=null;transition=.19;reset()
  newLook(s.hat);stage=factory(ctx,{spot});stage.update(.001)
 }
 save()
}
function dispose(scene){
 let seen=new Set()
 function release(o){if(!o||seen.has(o)||o.userData?.shared)return;seen.add(o);o.dispose?.()}
 scene.traverse(o=>{
  if(o.isMesh||o.isPoints||o.isSprite||o.isLine){
   release(o.geometry)
   for(let m of [].concat(o.material||[])){if(m?.map)release(m.map);release(m)}
  }
 })
 release(scene.background?.isTexture?scene.background:null)
}
function exit(){
 exiting=false
 if(!stage)return
 const was=activity
 if(ctx.couch)ctx.couch=null
 if(activity==='mine'&&(s.coal||s.gems||s.flags.deep))s.flags.dug=true
 if(activity!=='home'&&activity!=='guide'&&activity!=='vale')ctx.elapse(.536)
 stage.leave?.();radio.finish(activity);newLook(s.hat);dispose(stage.scene)
 stage=null;activity='';tune='';ctx.time=0;transition=.225;reset()
 if(was==='cinema'&&ctx.coop?.host)ctx.coop.watchEnd?.()
 if(saved){pendingVerse=null;returnTicket();return}
 if(pendingVerse!=null){const v=pendingVerse;pendingVerse=null;faithOpen(ctx,{page:'verses',vsel:v});save();return}
 if(next.startsWith('mode-')){const id=next.slice(5);next='';act({id});return}
 if(next==='homeCinema'){next='';act({id:'cinema'});return}
 if(next==='prayerCorner'){next='';faithOpen(ctx,{page:'prayer',kind:'thanks'});save();return}
 if(next){world.warp(next);s.visits[next]=true;next='';ctx.jingle()}
 if(gears(s)>progress){ctx.jingle();ctx.toast('Brass gear found!    '+gears(s)+' / 3    •    Last Punch Clock')}
 save()
}
const alias={ArrowUp:'KeyW',ArrowLeft:'KeyA',ArrowDown:'KeyS',ArrowRight:'KeyD',Enter:'Space',NumpadEnter:'Space',KeyE:'Space',Tab:'KeyI'}
function reset(){controller.clear();phone?.clear();hit.clear();down.clear();pointers.clear();buttons=[];ptr.down=false;ptr.hit=false}
window.addEventListener('keydown',e=>{
 const tg=e.target,tag=tg?.tagName
 if(tag==='TEXTAREA'||tag==='INPUT'||tg?.closest?.('#jv-prayer-editor'))return
 if(e.ctrlKey||e.metaKey||e.altKey)return
 let k=alias[e.code]||e.code
 if(!['KeyG','KeyC','KeyT','KeyH','KeyR','KeyV','KeyL','KeyB','KeyP','KeyM','KeyI','KeyQ','KeyW','KeyA','KeyD','KeyS','KeyN','Space','Escape','KeyF','ShiftLeft','ShiftRight'].includes(k))return
 e.preventDefault();if(e.repeat||controller.manual())return
 music.unlock()
 if(k==='KeyV'&&e.shiftKey&&!activity&&!ctx.modal&&!radio.active){ctx.qualityNext();return}
 if(k==='KeyF'&&activity==='cinema'){stage.fullscreen();return}
 if(k==='KeyF'&&ctx.modal?.name!=='photo'&&ctx.modal?.name!=='map'){if(document.fullscreenElement)document.exitFullscreen();else document.documentElement.requestFullscreen?.().catch(()=>{});return}
 hit.add(k);down.add(k)
})
window.addEventListener('keyup',e=>{
 const tg=e.target,tag=tg?.tagName
 if(tag==='TEXTAREA'||tag==='INPUT'||tg?.closest?.('#jv-prayer-editor'))return
 down.delete(alias[e.code]||e.code)
})
window.addEventListener('focus',controller.focus)
window.addEventListener('blur',()=>{controller.blur();stage?.visibility?.(true);reset();save()})
document.addEventListener('visibilitychange',()=>{
 stage?.visibility?.(document.hidden)
 blocked=document.hidden;prev=performance.now()
 music.suspend(blocked||controller.paused);if(blocked){controller.blur();reset();save()}else if(document.hasFocus())controller.focus()
})
window.addEventListener('pagehide',save)
function locate(e){if(ctx.portrait){phone.locate(e);return}let b=canvas.getBoundingClientRect();ptr.x=(e.clientX-b.left)*1280/b.width;ptr.y=(e.clientY-b.top)*720/b.height}
function pad(){
 let d=ptr.x-119,z=ptr.y-586,a=[]
 if(Math.abs(d)>Math.max(13,Math.abs(z)*.43))a.push(d>0?'KeyD':'KeyA')
 if(Math.abs(z)>Math.max(13,Math.abs(d)*.43))a.push(z>0?'KeyS':'KeyW')
 return a
}
function pointerMove(e){
 if(controller.paused)return
 if(e.movementX||e.movementY)controller.manual()
 locate(e);stage?.move?.();if(phone?.move(e))return
 if(pointers.get(e.pointerId)?.includes('pad')){
  let k=pad();for(let key of k)if(!pointers.get(e.pointerId).includes(key))hit.add(key)
  pointers.set(e.pointerId,['pad',...k])
 }
}
canvas.onpointermove=pointerMove
canvas.onpointerdown=e=>{
 if(e.button>0)return
 if(controller.manual())return
 e.preventDefault();music.unlock();locate(e);stage?.press?.()
 if(e.pointerType==='touch')ctx.touch=true
 canvas.setPointerCapture(e.pointerId)
 if(!radio.active&&!tour.open&&phone?.press(e))return
 for(let j=buttons.length-1;j>=0;j--){
  let {x,y,w,h,on}=buttons[j]
  if(ptr.x>=x&&ptr.x<x+w&&ptr.y>=y&&ptr.y<y+h){buttons=[];on();return}
 }
 if(radio.active||tour.open)return
 if(ctx.modal)return
 if(ctx.intro){start();return}
 let keys=[]
 if(stage?.water||['glide','stars','vinyl','porch','onAir','flight','guide','cinema','popcorn','smith','clock','foundry'].includes(activity)){ptr.hit=ptr.down=true;return}
 else if(ctx.touch&&!ctx.portrait&&ptr.x<88&&ptr.y<88)keys=['Escape']
 else if(ctx.touch&&!ctx.portrait&&Math.hypot(ptr.x-119,ptr.y-586)<124)keys=['pad',...pad()]
 else if(!ctx.touch||!ctx.portrait&&Math.hypot(ptr.x-1163,ptr.y-585)<89)keys=['Space']
 for(let k of keys)hit.add(k)
 if(!ctx.touch||!keys.length){ptr.hit=ptr.down=true}
 pointers.set(e.pointerId,keys)
}
canvas.onlostpointercapture=canvas.onpointercancel=canvas.onpointerup=e=>{phone?.release(e);pointers.delete(e.pointerId);ptr.down=false}
canvas.oncontextmenu=e=>e.preventDefault()
canvas.onwheel=e=>{if(!stage&&!ctx.modal&&!ctx.intro&&!ctx.radioOpen){controller.manual();e.preventDefault();world.setZoom(.06*Math.sign(e.deltaY),true)}}
function touchUI(){
 if(phone.owns())return
 if(!ctx.touch||ctx.portrait||ctx.modal||ctx.intro||stage?.water||stage?.amber)return
 if(['glide','stars','vinyl','porch','onAir','flight','guide','clock','foundry','cinema','popcorn','smith','vale','golf'].includes(activity))return
 c.save()
 disk(c,44,44,33,'back','#fffaf0eb')
 oval(c,119,586,99,99,'#211b348c',0,'#fffae68c',3)
 for(let [i,k] of ['KeyD','KeyS','KeyA','KeyW'].entries()){
  c.save();c.translate(119,586);c.rotate(i*Math.PI/2)
  mark(c,'next',69,0,39,ctx.held(k)?'#ffce6b':'#fffaf0')
  c.restore()
 }
 const x=+ctx.held('KeyD')-ctx.held('KeyA'),y=+ctx.held('KeyS')-ctx.held('KeyW')
 const r=39/Math.max(1,Math.hypot(x,y))
 oval(c,119+x*r,586+y*r,36,36,x||y?'#ffce6b':'#fff8e2dc',0,'#fff6dcaf',1.8)
 const down=ctx.held('Space')
 oval(c,1163,585,down?60:67,down?60:67,down?'#8ee3c3':'#ffda78',0,'#ffffff8c',2.2)
 txt(c,'A',1163,586,48,'#272336');c.restore()
}
// Wardrobe keys: row 0 opens the name box, the other rows cycle a style.
function wardrobeKey(u){
 const rows=6
 if(hit.has('Escape')){close();return}
 if(hit.has('KeyW')){u.row=((u.row||0)+rows-1)%rows;ctx.tone(420,.05,'sine',.03,600)}
 if(hit.has('KeyS')){u.row=((u.row||0)+1)%rows;ctx.tone(420,.05,'sine',.03,600)}
 const dir=(hit.has('KeyD')?1:0)-(hit.has('KeyA')?1:0)
 const row=u.row||0
 if(row===0){
  if(dir||hit.has('Space')){ctx.openCharName?.();ctx.tone(520,.06,'sine',.04)}
  return
 }
 if(dir){
  if(row===1)cycleLook(dir)
  else if(row===2)cycleHair(dir)
  else if(row===3)cycleOutfit(dir)
  else if(row===4)cycleTint(dir)
  else cycleHat(dir)
 }
}
function worldKeys(){
 if(ctx.intro&&!ctx.modal&&hit.has('KeyT')){ctx.tour();return}
 if(hit.has('KeyR')&&!ctx.modal&&!ctx.intro){ctx.radio();return}
 if((!ctx.modal||['map','journal','controls','pocket'].includes(ctx.modal.name))&&hit.has('KeyV')){ctx.vale();return}
 if(!ctx.modal&&hit.has('KeyG')){ctx.enter('guide');return}
 if(!ctx.modal&&hit.has('KeyL')){ctx.enter('flight');return}
 if(!ctx.modal&&hit.has('KeyC')){ctx.cinema();return}
 if(ctx.intro){
  if(ctx.modal?.name==='wardrobe'){wardrobeKey(ctx.modal);return}
  if(ctx.modal){if(hit.has('Escape')||hit.has('Space'))close();return}
  if(hit.has('Space'))start();else if(hit.has('KeyI'))ctx.upload();return
 }
 let u=ctx.modal
 if(u?.name==='album'){keepsakeKey(ctx);return}
 if(u?.name==='familynight'){familyNightKey(ctx);return}
 if(u?.name==='faith'){faithKey(ctx);return}
 if(u?.name==='wardrobe'){wardrobeKey(u);return}
 if(u?.name==='photo'){
  if(hit.has('Escape')||hit.has('KeyP'))close()
  else {
   u.yaw=Math.max(-1.35,Math.min(1.35,u.yaw+.033*(ctx.held('KeyD')-ctx.held('KeyA'))))
   u.zoom=Math.min(1.75,Math.max(.67,u.zoom+.02*(ctx.held('KeyS')-ctx.held('KeyW'))))
   if(hit.has('KeyQ'))u.pose=(u.pose+1)%6
   if(hit.has('Space'))u.snap=true
  }
  return
 }
 if((!ctx.touch||ctx.padActive&&!ctx.portrait)&&hit.has('KeyH')){u?.name==='controls'?close():open('controls');return}
 if(!u&&hit.has('KeyP')){ctx.photo();return}
 if(hit.has('Escape')){
  if(u?.name==='night'){open('calls');ctx.tone(430,.06,'sine',.04,610);return}
  if(u?.name==='projects'){ctx.open('faith',{page:'hub'});ctx.tone(430,.06,'sine',.04,610);return}
  u?close():open('journal');return
 }
 for(let [k,name] of [['KeyI','journal'],['KeyM','map'],['KeyQ','neighbors']]){
  if(hit.has(k)){u?.name===name?close():open(name,name==='map'&&s.x>=56?s.x>600?34:s.x>400?31:s.x>200?23:16:0);return}
 }
 if(!u)return
 if(u.name==='map'&&(hit.has('KeyW')||hit.has('KeyS'))){u.i=[0,16,23,31,34][((u.i<16?0:u.i<23?1:u.i<31?2:u.i<34?3:4)+(hit.has('KeyS')?1:4))%5];ctx.tone(447);return}
 if(u.name==='map'&&hit.has('KeyF')){u.dir=!u.dir;ctx.tone(520,.06);return}
 if(u.name==='journal'&&(hit.has('KeyA')||hit.has('KeyD'))){
  const tab=u.tab??(u.night?1:0)
  u.tab=hit.has('KeyD')?Math.min(3,tab+1):Math.max(0,tab-1);u.night=u.tab===1;ctx.tone(482,.06);return
 }
 if((u.name==='journal'||u.name==='settings'||u.name==='profiles')&&(hit.has('KeyW')||hit.has('KeyS'))){
  const n=u.name==='journal'?9:u.name==='settings'?SETTING_ROWS:slotCount
  u.i=((u.i??0)+(hit.has('KeyS')?1:n-1))%n;ctx.tone(378,.051,'triangle',.056,450);return
 }
 if(u.name==='settings'&&(hit.has('KeyA')||hit.has('KeyD'))){
  const row=u.i??0
  if(row<=3){changeSetting(ctx,row,hit.has('KeyD')?1:-1);return}
 }
 let dir=(hit.has('KeyW')||hit.has('KeyA')?-1:0)+(hit.has('KeyS')||hit.has('KeyD')?1:0)
 if(dir&&!['journal','settings','profiles'].includes(u.name)){let n=u.name==='map'?sites.length:u.name==='neighbors'?10:4;u.i=(u.i+dir+n)%n;ctx.tone(378,.051,'triangle',.056,450)}
 if(hit.has('Space'))choose()
}
let spokenKey='',promptKey=''
const pageNames={calls:'Today’s call',lamps:'Valley lamps',night:'Evening in the valley',journal:'Miner’s journal',map:'County rail',neighbors:'Neighbors',shop:'The Mercantile',projects:'Town projects',controls:'Controls',parents:'For parents',credits:'Credits',install:'Add to Home Screen',keepsakes:'Keepsakes',album:'Family album',familynight:'Family night',today:'Today in your valley',todo:'Things to do',feedback:'Send feedback',photo:'Postcard studio',pocket:'My pocket',chat:'Around town',wardrobe:'Wardrobe',settings:'Settings',profiles:'Family profiles'}
const activityNames={train:'Jubilee Express',kitchen:'Valley Kitchen',boat:'Stillwater boat',mine:'Salt Mine',fish:'Stillwater Lake',coast:'Gullwing Pier',deep:'Stillwater Cave',race:'Harvest Hill',bowl:'Lamplight Lanes',grove:'Chop or Stop',fair:'Valley Radio',museum:'Aquarium',home:'Home sweet home',cart:'Rail Run',diner:'The Welcome Table',spa:'Hot Springs',leisure:'Jubilee Pier',golf:'Glow Putt',freight:'Valley Freight',pinball:'Lantern Ball',rescue:'Lantern Rescue',stage:'Lamplight Hall',foundry:'Moonstone Forge',clock:'Last Punch Clock',smith:'Caleb’s Forge',popcorn:'Popcorn Cart',cinema:'The Story Hall',flight:'Lantern Flight',guide:'Field guide',glide:'Cloudline',stars:'Stargazer Ridge',vinyl:'Hymn Drop',onAir:'Beacon Tower',porch:'Porch Sing',vale:'Shadow Vale'}
function documentTitle(){
 if(tour.open)return 'Jubilee Valley • Valley Tour'
 if(radio.active)return 'Jubilee Valley • Valley Radio'
 if(ctx.modal){
  if(ctx.modal.name==='faith'){
   const t={hub:'Meeting House',worship:'Worship',prayer:'Prayer journal',needs:'Giving',verses:'Verse memory',hymns:'Hymns',calendar:'Church year',festival:'Church year',creed:'Nicene Creed',story:'Grace story'}[ctx.modal.page]||'Meeting House'
   return 'Jubilee Valley • '+tr(t)
  }
  return 'Jubilee Valley • '+tr(pageNames[ctx.modal.name]||'Menu')
 }
 if(ctx.intro)return 'Jubilee Valley'
 if(activity)return 'Jubilee Valley • '+tr(activityNames[activity]||'Playing')
 if(world?.zone)return 'Jubilee Valley • '+tr(world.zone)
 return 'Jubilee Valley'
}
function modalSpeech(){
 const u=ctx.modal
 if(!u||['faith','chat','photo','pocket'].includes(u.name))return null
 const i=u.i||0
 if(u.name==='journal'){
  const tab=u.tab??(u.night?1:0)
  const rows=tab===2?keepsakeRows(s):tab===3?todayRows(s,ctx.goal()):journalRows(s,tab===1)
  return {key:'journal|'+tab,text:'Miner’s journal. Day '+s.day+'. Up next: '+ctx.goalView()[0]+'. '+rows.map(r=>r[0]+' '+(tab>=2&&r[1]?r[1]:'')).join('. ')}
 }
 if(u.name==='neighbors'){
  const v=villagers[i];if(!v)return null
  const id=v.kind,[want,spot,met,ask,thanks]=favors[id],full=s.besties[id],done=s.favors[id],intro=!s.friends[id],ready=met(s)
  const msg=full?'You have earned all three hearts.':done?thanks:intro?'Say hello to '+v.name+' outside '+site(v.home).name+' to learn what they need.':ready?'Ready to turn in.':ask
  return {key:'neighbors|'+i,text:'Neighbors. '+v.name+'. '+msg}
 }
 if(u.name==='projects'){
  const p=projects[i];if(!p)return null
  return {key:'projects|'+i,text:'Town projects. '+p.name+'. '+p.desc+' '+(s.projects[p.id]?'Built. It is open to everyone.':'Cost '+p.coal+' coal and '+p.money+' talents.')}
 }
 if(u.name==='shop'){
  if(i===0)return {key:'shop|0',text:'The Mercantile. Sell your haul: '+s.coal+' coal and '+s.gems+' gems for '+(s.coal*5+s.gems*35)+' talents.'}
  const t=tools[i-1];if(!t)return null
  const lvl=s[t[0]]
  return {key:'shop|'+i+'-'+lvl,text:'The Mercantile. '+t[1]+'. '+t[2]+' Level '+(lvl+1)+' of 4.'}
 }
 if(u.name==='map'){
  const a=sites[i];return a?{key:'map|'+i,text:'County rail. '+a.name+'.'}:null
 }
 if(u.name==='controls')return {key:'controls',text:'Controls. W A S D to walk. Shift to run. Space to jump, or to use when something is near. E to talk or use. B to swing the net. G field guide. M map. I journal. Q friends. P camera. C stories. L flight. R radio. V Shadow Vale. H controls. Esc to close. A controller works at the same time.'}
 if(u.name==='wardrobe')return {key:'wardrobe',text:'Wardrobe. '+LOOK_NAMES[normLook(s.look)]+', '+HAIR_STYLES[s.hair]+', '+outfitName(s.outfit,s.look)+', '+TINTS[s.tint].name+' color, '+hats[s.hat][0]+'.'}
 if(u.name==='parents')return {key:'parents',text:'For parents. No ads, no accounts, no tracking and no in-app purchases. Single-player works offline. Optional Co-op Valley uses preset kind phrases only. Core age 7 to 12. More in PRIVACY.md.'}
 if(u.name==='install')return {key:'install',text:'Add to Home Screen. iPhone and iPad: Tap the Share button at the bottom of Safari. Scroll down and tap Add to Home Screen. Then tap Add. Android phones and tablets: Open the browser menu at the top corner. Tap Install app or Add to Home screen. Then tap Install. Computer: Look for the small install icon in the address bar. Or open the browser menu and choose Install Jubilee Valley. Play without the internet: Visit the page once while online. Then it works offline from your home screen.'}
 if(u.name==='credits')return {key:'credits',text:'Credits. Jubilee Valley™. © 2026 Jeremiah Lee — Dexia Digi. The game code is under the MIT license. The art, music, story, names and icons are all rights reserved. Built on Smoove Hollow by bonejohnson8, used under the MIT license. Bible text from the Berean Standard Bible, with the King James Version as an option. Hymns are in the public domain. The ten music tracks were made with ACE Music V1 Flash. Fonts and Three.js are open source.'}
 if(u.name==='todo')return {key:'todo',text:'Things to do. '+thingsList(ctx).map(r=>r[0]+'. '+r[1]).join(' ')}
 if(u.name==='feedback')return {key:'feedback',text:'Send feedback. Email dexiadigi@gmail.com. Tell us what worked and what did not. Please do not send a child’s name, age, school or other personal details.'}
 if(u.name==='keepsakes'){
  const rows=keepsakeRows(s)
  return {key:'keepsakes',text:'Keepsakes. '+rows.map(r=>r[0]+' '+(r[1]||'')).join('. ')}
 }
 if(u.name==='album'){
  const n=(s.faith?.postcards||[]).length
  return {key:'album',text:'Family album. '+n+(n===1?' postcard. ':' postcards. ')+'Print the album, print coloring pages, or print a week sheet.'}
 }
 if(u.name==='calls'){
  const c=todayCall(s)
  return {key:'calls|'+(c?c.kind+c.count:'x'),text:'Today’s call. '+(c?c.name+'. '+c.text+'. '+c.count+' of '+c.total+' done.':'Pick one call for today.')}
 }
 if(u.name==='lamps')return {key:'lamps|'+(s.lamps||0)+'|'+s.lampsDay,text:'Valley lamps. '+(s.lamps||0)+' of '+LAMP_MAX+' lamps lit. One lamp each day: '+LAMP_COST+' talents, '+LAMP_COAL+' coal, and today’s call done.'}
 if(u.name==='night'){
  const n=u.snap||{day:1,call:0,lamp:0,gifts:0,callers:[],lord:false}
  return {key:'night|'+n.day+'|'+n.call+n.lamp+n.gifts,text:'Day '+n.day+' in your valley. Here is how your day went. Calls done: '+n.call+'. Lamps lit: '+n.lamp+'. Gifts shared: '+n.gifts+'. '+(n.lord?'Tomorrow is the Lord’s Day.':'Tomorrow’s callers: '+n.callers.join(' and ')+'.')}
 }
 return null
}
function guideSpeech(){
 if(!stage||activity!=='guide')return null
 const b=bugs[stage.selected]
 return b?{key:'guide|'+stage.selected,text:'Field guide. '+b.name+'. '+(b.note||'')}:null
}
function updateSpeech(){
 if(saved||ctx.intro||!s.faith?.readAloud||!speechReady()){spokenKey='';promptKey='';return}
 const m=stage?guideSpeech():modalSpeech()
 if(m){if(m.key!==spokenKey){spokenKey=m.key;speak(m.text)}}
 else if(!stage&&!ctx.modal)spokenKey=''
 if(!stage&&!ctx.modal&&world.near){
  const pk=world.near.id+'|'+world.near.text
  if(pk!==promptKey){promptKey=pk;speak('Use. '+world.near.text)}
 }else if(!world?.near)promptKey=''
}
function todaySparkle(c){
 if(todaySpark<=0||reduceMotion())return
 const p=1-todaySpark/.9
 for(let i=0;i<10;i++){
  const a=i*Math.PI/5+p*.8,r=34+p*46
  const x=155+Math.cos(a)*r,y=62+Math.sin(a)*r*.62,s=(1-p)*3.2+1.1
  c.save();c.globalAlpha=Math.max(0,1-p);c.fillStyle=i%2?'#ffe27a':'#fff6c9'
  c.beginPath();c.arc(x,y,s,0,Math.PI*2);c.fill();c.restore()
 }
}
let prev=0
function todayFlash(text){ctx.toast(text);if(flash)flash.today=true}
function step(dt,render=true){
 if(blocked)return
 phone?.measure()
 controller.poll(dt)
 if(!controller.paused)ctx.time+=dt
 if(tour.open)tour.update()
 else if(radio.active)radio.update(dt)
 else if(stage){if(!controller.paused)stage.update(dt);if(exiting)exit()}
 else {
  let was=ctx.modal||ctx.intro;worldKeys()
  if(!stage&&!radio.active)world.update(dt,!!(ctx.modal||was))
  if(!stage&&!radio.active){
   let a=world.zone
   sound(ctx.intro?'firefly':s.x>600?'coast':s.x>400?'sunset':s.x>200?'lower':s.hour>19||s.hour<6?'night':a==='Stillwater Lake'?'lake':a==='Gullwing Coast'?'coast':a==='Lamplight Row'||a==='Market Row'?'hall':s.x>56?'falls':'town')
  }
  if(!ctx.modal&&!ctx.intro&&!stage&&!tour.open&&!saved)tickFaith(ctx)
 }
 if(ctx.modal?.name==='journal'&&!ctx.portrait)lastJournalTab=ctx.modal.tab??(ctx.modal.night?1:0)
 // A small chime and sparkle when a Today step is done.
 if(!ctx.intro&&!saved){
  const list=todayList(s,ctx.goal()),done=[!!list[1].done,!!list[2].done]
  if(todayReady&&todayDay===s.day){
   const changed=list.slice(1).filter((it,i)=>it.done&&!todayPrev[i])
   if(changed.length){
    todaySpark=.9
    try{ctx.tone(659,.09,'sine',.045,988);ctx.tone(880,.11,'sine',.04,1320,.08)}catch{}
    const msg='Today step done! '+changed.map(c=>c.text).join(' ')
    if(!ctx.stage&&!ctx.modal&&!ctx.radioOpen&&!tour.open)todayFlash(msg)
    else todayToast=msg
   }
  }
  todayReady=true;todayDay=s.day;todayPrev=done
 }
 if(todaySpark>0)todaySpark=Math.max(0,todaySpark-dt)
 // Keep the Today toast in the valley. If a page, stage or the radio opens
 // while it shows, hold it and show it again after the player comes back.
 if(flash?.today&&(ctx.modal||stage||ctx.radioOpen||tour.open||ctx.intro||saved)){todayToast=flash.text;flash=null}
 if(todayToast&&!ctx.stage&&!ctx.modal&&!ctx.radioOpen&&!tour.open&&!ctx.intro&&!saved){todayFlash(todayToast);todayToast=''}
 // Waking up at the cabin opens the night card, then the morning calls card.
 if(!ctx.intro&&!saved&&!stage&&!activity&&!ctx.modal&&!ctx.radioOpen&&pendingMorning){
  pendingMorning=false
  if(s.flags.welcomed){open('night');ctx.modal.snap=pendingNight;pendingNight=null}
 }
 // After the first story, offer Valley Tour once. The save is not changed.
 if(!ctx.intro&&!saved&&!stage&&!activity&&!ctx.modal&&!ctx.radioOpen&&!s.flags.tourOffer&&Object.keys(s.show?.seen||{}).length){
  s.flags.tourOffer=true;save()
  chat('Try Valley Tour?','12 short games, each with a verse. Your save is not changed.',null,{actions:[
   {label:'Try a Valley Tour game',fn:()=>ctx.tour()},
   {label:'Not now',fn:()=>close()}
  ]})
 }
 if(confetti.length){
  for(const p of confetti){p.life-=dt;p.vy+=420*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.rot+=p.vr*dt}
  confetti=confetti.filter(p=>p.life>0&&p.y<790)
 }
 updateSpeech()
 if(!ctx.intro&&(saveTime+=dt)>6){save();saveTime=0}
 if(flash&&((flash.ttl-=dt)<=0||world.catchNote&&flash.hint))flash=null
 transition=Math.max(0,transition-dt)
 ctx.coop?.tick(dt)
 if(render){
  document.body.classList.toggle('jv-title',!!ctx.intro)
  const titleNow=documentTitle()
  if(document.title!==titleNow)document.title=titleNow
  const view=stage||world
  phone.layout()
  const screenMenu=ctx.portrait&&fullMenu(ctx.modal?.name)
  if(!screenMenu&&!radio.active&&!tour.open)renderer.render(view.scene,view.camera)
  buttons=[];c.clearRect(0,0,canvas.width,canvas.height);c.save();c.lineCap=c.lineJoin='round'
  if(tour.open)tour.draw(c)
  else if(radio.active){radio.draw(c)}else{
  if(ctx.portrait)phone.begin(c)
  if(stage){if(!phone.owns()||ctx.portrait&&!stage.portrait)stage.draw(c)}
  else if(ctx.intro){if(!ctx.portrait)splash(ctx,c)}
  else if(!ctx.modal&&!phone.owns()){seasonDraw(c);hud(ctx,c);todaySparkle(c)}
  if(ctx.modal&&!screenMenu&&!(ctx.portrait&&ctx.modal.name==='chat')){buttons=[];if(ctx.modal.name==='controls')controls(ctx,c);else if(ctx.modal.name==='photo')photoUI(ctx,c,renderer.domElement);else {c.save();c.globalAlpha=ctx.menuOpacity();menu(ctx,c);c.restore()}}
  if(stage&&!stage.water&&!ctx.modal&&!phone.owns()&&!['glide','stars','vinyl','porch','onAir','cinema','flight','vale'].includes(activity))soundButton(ctx,c)
  if(confetti.length&&!screenMenu&&!ctx.portrait){
   for(const p of confetti){c.save();c.globalAlpha=Math.min(1,p.life*2);c.translate(p.x,p.y);c.rotate(p.rot);c.fillStyle=p.col;c.fillRect(-6,-4,12,8);c.restore()}
  }
  touchUI()
  if(flash&&!phone.owns()&&!flash.hint){
   c.font=(23*textScale())+'px Fat';let w=c.measureText(flash.text).width+45
   const y=ctx.modal?651:128,x=!ctx.modal&&activity==='rescue'?360:640
   c.save();c.globalAlpha=Math.min(1,flash.ttl*5)
   rect(c,x-w/2,y-25,w,50,'#221e34f7',25,'#ffffff52',1.5);txt(c,flash.text,x,y,23,'#fffaf0');c.restore()
  }
  if(phone.owns()){c.restore();c.save();c.lineCap=c.lineJoin='round';phone.draw(c,flash)}
  }
  controller.draw(c)
  if(!ctx.portrait&&!phone.owns()&&!(activity==='cinema'&&stage?.mode==='movie'))speechStrip(c,caption(),640,700,980)
  if(transition&&!reduceMotion())rect(c,0,0,canvas.width,canvas.height,'rgba(48,29,48,'+Math.min(.94,transition*4)+')')
  c.restore()
  canvas.style.cursor=buttons.some(({x,y,w,h})=>ptr.x>=x&&ptr.x<=x+w&&ptr.y>=y&&ptr.y<=y+h)?'pointer':'default'
 }
 hit.clear();ptr.hit=false;frameId++
}
function loop(now){
 if(!blocked)phone.pace((now-prev)/1000)
 let dt=Math.min(.07,Math.max(.0005,(now-prev)/1000));prev=now
 step(dt);requestAnimationFrame(loop)
}
async function main(){
 initApp()
 await Promise.all(['Fat','Title','Body'].map(n=>document.fonts.load('27px '+n)))
 let qa=location.hash==='#qa'
 let probe=document.createElement('canvas').getContext('webgl2',{powerPreference:'high-performance'})
 if(!probe)throw Error('WebGL 2 unavailable.')
 let driver=probe.getExtension('WEBGL_debug_renderer_info')
 const cpu=driver&&/SwiftShader|llvmpipe/i.test(probe.getParameter(driver.UNMASKED_RENDERER_WEBGL))
 probe.getExtension('WEBGL_lose_context')?.loseContext()
 renderer=new T.WebGLRenderer({canvas:by('world'),antialias:qa||!cpu,preserveDrawingBuffer:qa,powerPreference:'high-performance'})

 const autoWidth=()=>qa?1280:cpu?768:ctx.touch?960:Math.min(1920,Math.max(1280,Math.ceil(canvas.clientWidth*devicePixelRatio/16)*16))
 phone=handheld(ctx,renderer,autoWidth,canvas,pointers,hit,reset)
 phone.measure()
 newLook(s.hat);styleNow();world=ctx.world=outside(ctx)
 ctx.coop=createCoop(ctx)
 if(qa)window.game={s,world,ctx,step,renderer,sites,act,save,profileInfo,i18n:{tr,missing:missingTexts,resetMissing},loops:{offer:()=>offerCalls(s),call:()=>todayCall(s),pill:()=>callPill(s),lamp:()=>lampCan(s),tier:k=>tierFor(s,k),canAgain:id=>canGiveAgain(s,id),giveAgain:id=>giveNeedAgain(s,id),checked:r=>checked(r),ladder,names:Object.values(CALLERS).map(c=>c.name)},get stage(){return stage},get mode(){return activity},get frame(){return frameId},get coop(){return ctx.coop},get todaySparkle(){return todaySpark>0},storyHint:()=>readyStory(s),get couch(){return ctx.couch},startCouch:g=>ctx.startCouch(g),hit:k=>hit.add(k),hold:k=>down.add(k),up:k=>down.delete(k),reset}
 by('loading').style.display='none'
 prev=performance.now()
 if(qa)step(.016);else requestAnimationFrame(loop)
 if(location.hash==='#tour')ctx.tour()
 if(location.hash==='#radio')ctx.radio()
 if(location.hash==='#ridge'){start();world.warp('radio');save()}
 if(location.hash==='#vale')ctx.vale()
 if(location.hash==='#cinema')ctx.cinema()
}
main().catch(e=>{
 console.error(e)
 by('loading').classList.add('error')
 by('loading').querySelector('span').textContent='Could not start the 3D scene. Use Chrome or Edge with graphics acceleration enabled. '+e.message
})
