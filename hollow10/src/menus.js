import {board,neighbors,projects} from './county.js'
import {oval,line,icon,rect} from './painter.js'
import {sites,site,villagers} from './places.js'
import {ink,paper,stone,mint,pine,white,rule,gradient,catalog,action,frame,tabs,footer,copy,text,emblem,arrow,surface,assets} from './folio.js'
import {travelMap} from './rail.js'
import {faithDraw} from './faithUI.js'
import {keepsakeDraw} from './keepsake.js'
import {familyNightDraw} from './familynight.js'
import {todayDraw,todayPanel,goalHelp} from './today.js'
import {callsPanel,lampsPanel,nightPanel} from './lamps.js'
import {isLordDay,FESTIVALS} from './faithData.mjs'
import {festMark} from './faithArt.js'
import {hats,LOOK_NAMES,HAIR_STYLES,TINTS,defaultHair,normLook,outfitName} from './fashion.js'
import {petName} from './rescue.js'
import {settingLabel,settingsRowHint,SETTING_ROWS,installState,copyText,openCharName} from './options.js'
import {reduceMotion} from './access.js'
export const actions={radio:'Visit Beacon Tower',vinyl:'Play Hymn Drop',glide:'Fly Cloudline',stars:'Look through the telescope',tram:'Ride to town',cinema:'Visit the Story Hall',popcorn:'Work the popcorn cart',smith:'Visit Caleb the blacksmith',clock:'Check the Mill Clock',rescue:'Adopt a little pal',freight:'Switch the rails',golf:'Play Glow Putt',pinball:'Play Lantern Ball',foundry:'Forge moonstone tools',stage:'Sing at the evening show',lift:'Ride up to Salt Mine',union:'Visit Meeting House',cart:'Ride the rail cart',diner:'Help at the Welcome Table',hall:'Visit Heritage Hall',market:'Shop for hats',lodge:'Visit the hot springs',falls:'Look under the bridge',wheel:'Visit Jubilee Pier',home:'Go home',shop:'Buy & sell',mine:'Enter Salt Mine',fish:'Fish the lake',race:'Harvest race on the hill',bowl:'Lane night at Lamplight Lanes',museum:'Visit aquarium',station:'Ride the railway',coast:'Fish the coast',deep:'Fish the Stillwater Cave',forest:'Visit Boaz',farm:'Visit turnip farm',grove:'Play Chop or Stop',fair:'Sing with the valley choir',light:'Inspect the lighthouse'}
export const notes={
 radio:'Bring the county station back on air. Light the three beacons, then return for opening night.',
 vinyl:'Cue the record when the needle lines up. Three good drops will tune the first beacon.',
 tram:'The mountain line runs from here to the rail depot in Jubilee Valley.',
 glide:'Catch six signals on a glider flight through the mountain passes.',
 stars:'Find the golden star and trace a constellation. Eight charts fill the star atlas.',
 cinema:'Thirty picture-Bible stories on the big screen, with notes for each one. Press C outdoors for a seat.',
 smith:'Caleb builds the story lantern. Find his lens and story reel, then bring five coal to light the forge.',
 popcorn:'Catch 18 pops in 24 seconds to win a story reel for Caleb. Gold popcorn is worth three.',
 clock:'The Mill Clock stopped long ago. Find three brass gears and your old card from Gallery 4 to wind it again.',
 golf:'Six holes of glowing cave golf. Aim, set your power and sink one ball for a brass gear.',
 pinball:'Three balls. Two flippers. One enormous rat. Hit 20 bumpers across games for a brass gear.',
 freight:'Turn the switches to guide trains to matching depots. Solve a puzzle for a brass gear.',
 rescue:'Four small friends need a home. Adopt one and take them for walks around the county.',
 foundry:'Crack a blue geode in the mine. Bring its moonstone and some coal to forge permanent gear.',
 stage:'Take a solo with the underground orchestra. Fix the clock for the midnight performance.',
 lift:'A hand-cranked shortcut to the surface. It comes out right in front of Salt Mine.',
 union:'Worship on the Lord’s Day, keep a prayer journal, give to needs, learn verses, sing hymns, walk the church year and grow the Fruit of the Spirit. Town projects and Family night are here too.',
 diner:'Take over the grill for six orders. Stack burgers for Martha and hit gold for extra tips.',
 cart:'Ride the rails through the ridge. Switch tracks and jump barriers for coal and talents.',
 hall:'Tap a shelf or drag a specimen. Earn bonuses at 3, 6 and 12 discoveries.',
 market:'Shop for new hats and try each one on. The booths stay open around the clock.',
 lodge:'Restore the boiler at Meeting House and open the warm springs to everyone.',
 falls:'Walk across the river just below the falls. Someone left a note on the railing.',
 wheel:'Help rebuild the Ferris wheel at Meeting House. Take your seat for the evening show.',
 home:'Decorate the cabin or sleep until tomorrow. The turnips grow overnight.',
 shop:'Cash in coal and gems. Upgrade your pick, fishing rod and mower.',
 mine:'Hold Space to dig north to the lift. Press Esc to bank your haul.',
 fish:'A quiet lake full of fish. Watch the bobber and work the line.',
 race:'Race the neighbors on riding mowers. Steer with A and D. Space hits the turbo.',
 bowl:'Three frames against Mr. Hale. Line up your throw and give it some spin.',
 museum:'See your catches swimming in the tank. Bring five different fish for a prize.',
 station:'County rail goes everywhere. Open the map from any path and ride for free.',
 coast:'Saltwater fishing. A whole different set of fish lives out here.',
 deep:'Reach Gallery 2 of the mine to open this flooded shaft for fishing.',
 forest:'Boaz keeps a record of the fish in the county. Catch three for him.',
 farm:'The four plots east of the cabin are yours. Plant today and harvest tomorrow.',
 grove:'Boaz has a pile of logs, a stopwatch and an alarming number of chicks.',
 fair:'Join the rat choir in a live performance of Valley Radio. Hit the notes on time.',
 light:'The lamp went out in 1886. It takes a strange kind of paperwork to get it going again.'
}
export const tools=[['pick','Pickaxe','Cut faster. Haul 4 more pieces.'],['rod','Fishing rod','Reel more easily under tension.'],['motor','Mower engine','Raise top speed on the track.']]
export const xp=[75,180,360]
export function showGoal(s){
 let q=s.show
 if(!q.started)return ['Meet Caleb the blacksmith','smith']
 if(!q.lens)return ['Find Enoch by the mine entrance','mine']
 if(!q.reel)return ['Win the popcorn stand reel','popcorn']
 if(!q.built&&s.coal<5)return ['Bank five coal for Caleb','mine']
 if(!q.built)return ['Build the story lantern','smith']
 if(!q.premiere)return ['Open the Story Hall','cinema']
 return ['Hear another story','cinema']
}
export function deedLine(s){
 if(s.flags.deed)return 'The cabin is yours. Paid in full.'
 if(s.show?.started)return 'Caleb is building the story lantern.'
 if(Object.keys(s.show?.seen||{}).length)return 'Meet Caleb at the forge by the Story Hall.'
 return 'Visit the Story Hall at the east end of the square.'
}
export function goal(s){
 if(isLordDay(s.day)&&s.faith?.lastWorshipDay!==s.day)return ['Worship at the Meeting House','union']
 if(!s.flags.deed){
  const read=Object.keys(s.show?.seen||{}).length
  if(!read&&!s.show?.started)return ['Visit the Story Hall','cinema']
  return showGoal(s)
 }
 if(s.x>600){
  const b=s.broadcast
  if(!b?.started&&!b?.mask)return ['Visit Beacon Tower','radio']
  if(!(b.mask&1))return ['Calibrate the turntable','vinyl']
  if(!(b.mask&2))return ['Catch six sky signals','glide']
  if(!(b.mask&4))return ['Chart a constellation','stars']
  return [b.live?'Check requests at the tower':'Go live at Beacon Tower','radio']
 }
 if(s.x>400||(s.show.started&&!s.show.premiere&&s.x<200))return showGoal(s)
 if(s.x>200&&!s.flags.midnight){
  if(!s.visits.clock)return ['Visit the Mill Clock','clock']
  if(!s.golf.holes)return ['Sink a putt for a brass gear','golf']
  if(!(s.pinball.hits>=20))return ['Hit 20 Lantern Ball bumpers','pinball']
  if(!s.freight.solved)return ['Route a freight train','freight']
  if(!s.flags.timecard)return ['Find the card in Gallery 4','mine']
  if(s.coal<6)return ['Bring back six coal','mine']
  return ['Wind the Mill Clock','clock']
 }
 if(s.flags.midnight&&!s.flags.encore)return ['Sing at the evening show','stage']
 if(s.x>200&&!s.pets.owned?.length)return ['Meet the rescue animals','rescue']
 if(!s.flags.dug&&!s.coal&&!s.gems)return ['First dig at Salt Mine','mine']
 if(!s.projects.bridge&&s.coal>=4&&s.money>=40)return ['Fix South bridge at Meeting House','union']
 if(!s.flags.sold&&(s.coal||s.gems))return ['Sell your haul at the store','shop']
 if(!s.cart.plays)return ['Take the rail cart in Cedar Falls','cart']
 if(!s.diner.plays)return ['Help at the diner','diner']
 if(!s.fish.total)return ['Catch a fish at Stillwater','fish']
 if(!s.flags.deep)return ['Find the first lift in the mine','mine']
 if(!s.hall.paid&&Object.keys(s.relics).length>=3)return ['Collect your Heritage Hall prize','hall']
 if(!s.race.finishes)return ['Finish the mower race','race']
 if(!s.flags.timecard)return ['Follow the lifts to Gallery 4','mine']
 if(!s.flags.light)return ['Return the old card','light']
 if(!s.flags.midnight)return ['Visit the Mill Clock','clock']
 if(!s.flags.lou)return ['Check in at Boaz’s cabin','forest']
 if(Object.keys(s.projects).length<4)return ['Finish the town projects','union']
 return ['Home sweet Jubilee','home']
}
export function badges(s){
 return [['Work a shift',s.flags.dug],['Sell a haul',s.flags.sold],['Fish 5 species',Object.keys(s.fish.book||{}).length>=5],
 ['Win a race',s.race.wins],['Beat Mr. Hale',s.bowling.wins],['Sing with rats',s.karaoke.plays],['Beat Boaz',s.lumber.wins],['Hear a story',s.show?.premiere],['Meet 6 locals',Object.keys(s.friends).length>=6],['Grow turnips',s.flags.harvest],['Find 8 boxes',s.cache.filter(Boolean).length>=8],['Light beacon',s.flags.light]]
}
function focusRing(c,x,y,w,h,r=24){
 c.save();c.beginPath();c.roundRect(x-3,y-3,w+6,h+6,r);c.strokeStyle='#ffc94d';c.lineWidth=4;c.stroke();c.restore()
}
function journal(ctx,c,u){
 const s=ctx.state,checks=badges(s),count=checks.filter(a=>a[1]).length,focus=u.i??0
 frame(ctx,c,'Miner’s journal')
 assets(c,s)
 action(ctx,c,397,48,178,52,'Neighbors',()=>ctx.open('neighbors'),'secondary',23)
 text(c,'Day '+s.day,703,75,22,110,stone,'right','Body')
 const [title,id]=ctx.goalView?.()||ctx.goal(),gh=goalHelp(id)
 const hover=ctx.button(75,122,686,113,()=>ctx.open('map',sites.indexOf(site(id))))
 const fill=gradient(c,75,122,686,113,'#116957',hover&&!ctx.touch?'#299a79':'#238469')
 surface(c,75,122,686,113,26,fill)
 oval(c,135,178,40,40,'#f6f0d9')
 emblem(c,id,135,178,.76)
 text(c,'Up next',199,160,21,140,'#fff1ad')
 text(c,title,199,194,27,479,white)
 text(c,gh.place+'  ·  '+gh.how,199,219,15,479,'#fff6dc','left','Body')
 arrow(c,722,179,1,white,1.25)
 if(focus===0)focusRing(c,75,122,686,113,28)
 surface(c,75,254,686,362,26)
 text(c,'Valley memories',102,296,29,350)
 text(c,count+' / 12',733,296,24,130,pine,'right')
 const stamps=['mine','shop','fish','race','bowl','fair','grove','cinema','rescue','farm','tin','light']
 checks.forEach(([name,done],i)=>{
  const x=103+i%3*213,y=355+Math.floor(i/3)*58
  if(i>2)line(c,[x,y-29,x+194,y-29],rule,1)
  oval(c,x+19,y,20,20,done?'#ffebac':'#f4f0e9')
  c.save()
  if(!done)c.globalAlpha=.52
  emblem(c,stamps[i],x+19,y,.356)
  c.restore()
  if(done){
   oval(c,x+33,y+13,9,9,pine,0,white,2)
   icon(c,'tick',x+33,y+13,.46,white)
  }
  text(c,name,x+51,y+1,21,148,done?pine:stone,'left',done?'Fat':'Body')
 })
 text(c,deedLine(s),102,600,18,330,pine,'left','Body')
 const pet=s.pets?.active
 if(pet!=null)text(c,'With '+petName(s.pets,pet)+' the '+petKinds[pet]+' · '+(s.pets.bond?.[pet]||0)+' of 5 hearts',102,572,16,334,pine,'left','Body')
 action(ctx,c,460,540,150,36,'Meeting House',()=>ctx.open('faith'),'secondary',16)
 if(focus===1)focusRing(c,460,540,150,36,21)
 action(ctx,c,616,540,145,36,'Valley Tour',()=>ctx.tour(),'secondary',16)
 if(focus===2)focusRing(c,616,540,145,36,21)
 action(ctx,c,460,582,301,30,'Things to do',()=>ctx.open('todo'),'secondary',15)
 if(focus===8)focusRing(c,460,582,301,30,18)
 const tab=u.tab??(u.night?1:0)
 surface(c,781,122,423,524,26)
 tabs(ctx,c,802,141,381,53,['County','Night shift','Keepsakes','Today'],tab,k=>{u.tab=k;u.night=k===1;u.more=false})
 if(tab===3)todayPanel(ctx,c,800,206,385,314)
 else{
  const stats=tab===2?keepsakeRows(s).slice(0,7):journalRows(s,tab===1)
  stats.forEach(([label,num],i)=>{
   const y=225+i*41
   if(i)line(c,[811,y-20,1175,y-20],rule,1)
   text(c,label,811,y,21,190,stone,'left','Body')
   text(c,num,1175,y,22,182,ink,'right')
  })
  if(tab===2)action(ctx,c,801,484,383,40,'Family album',()=>ctx.open('album'),'secondary',17)
 }
 action(ctx,c,801,538,185,46,'Save file',ctx.download,'secondary',21)
 if(focus===3)focusRing(c,801,538,185,46,24)
 action(ctx,c,1000,538,184,46,'Load file',ctx.upload,'secondary',21)
 if(focus===4)focusRing(c,1000,538,184,46,24)
 action(ctx,c,801,590,122,34,'Wardrobe',()=>ctx.open('wardrobe'),'secondary',16)
 if(focus===5)focusRing(c,801,590,122,34,20)
 action(ctx,c,931,590,116,34,'Profile '+ctx.slotLetter(),()=>ctx.open('profiles'),'secondary',16)
 if(focus===6)focusRing(c,931,590,116,34,20)
 action(ctx,c,1055,590,129,34,'New game',ctx.newGame,'secondary',16)
 if(focus===7)focusRing(c,1055,590,129,34,20)
 const status=ctx.storage?'Autosaves in profile '+ctx.slotLetter():'Use Save file to keep progress'
 footer(ctx,c,[['A / D','Tabs'],['Q','Neighbors'],['I','Close']],status,false)
}
// A small clay paper-doll preview for the wardrobe. It follows the same looks,
// hair, outfits, colors and hats that the 3D actor uses.
function previewColors(s){
 const look=normLook(s.look),kid=look==='boy'||look==='girl',fem=look==='girl'||look==='woman'
 const outfit=Math.max(0,Math.min(6,s.outfit|0)),t=TINTS[s.tint|0]||TINTS[0]
 const top=(outfit===1||outfit===6)?'#f8e9c7':outfit===4?'#f3c64d':t.c
 const bottom=outfit===1?'#507cb1':outfit===4?'#465a78':outfit===5?(kid?'#507cb1':'#7a5a44'):outfit===2&&!fem?'#46546e':outfit===3?'#55657e':outfit===6?'#56627a':'#507cb1'
 const skirt=((outfit===0&&look==='girl')||((outfit===2||outfit===3)&&fem)||(outfit===3&&fem))
 return {look,kid,fem,outfit,t,top,bottom,skirt}
}
export function wardrobeDoll(c,cx,base,scale,s){
 const {look,kid,fem,outfit,t,top,bottom,skirt}=previewColors(s)
 const skin='#f6aa78',hair='#69371e',hairL='#99542b',cream='#f8e9c7',denim='#507cb1',denimL='#7da3cc'
 const hairstyle=Math.max(0,Math.min(HAIR_STYLES.length-1,s.hair??defaultHair(look)))
 const isMan=look==='man',isWoman=look==='woman',isGirl=look==='girl',isBoy=look==='boy'
 const hat=s.hat|0,hs=kid?(isGirl?1.24:1.16):isMan ? .99:1
 const gem=(c,x,y,rx,ry,col)=>oval(c,x,y,rx,ry,col)
 const doll=scale*(kid?(isGirl ? .82:.85):isMan?1:isWoman ? .94:.96)
 c.save();c.translate(cx,base);c.scale(doll,doll)
 oval(c,0,2,86,15,'#d9cdb190')
 // Back hair
 if(hairstyle===1)oval(c,0,-244,66,78,hair)
 if(hairstyle===4)oval(c,0,-322,25,23,hair)
 if(hairstyle===2){oval(c,0,-300,32,25,hair);oval(c,10,-276,18,34,hair);oval(c,12,-248,13,22,hairL)}
 // Legs and shoes
 const legX=22
 if(skirt){
  c.fillStyle=skin
  for(const d of [-legX,legX])c.beginPath(),c.roundRect(d-8,-118,16,108,8),c.fill()
  for(const d of [-legX,legX]){oval(c,d,-6,16,9,outfit===2?'#6b3f2e':cream);oval(c,d,4,17,5,outfit===2?'#6b3f2e':t.d)}
  c.fillStyle=t.c
  c.beginPath();c.moveTo(-36,-136);c.lineTo(36,-136);c.lineTo(58,-52);c.lineTo(-58,-52);c.closePath();c.fill()
  oval(c,0,-52,58,9,t.l)
  c.fillStyle=cream
  if(outfit===2)rect(c,-38,-138,76,9,cream,4)
 }else{
  const short=outfit===0&&kid||outfit===1&&kid||outfit===5&&kid
  c.fillStyle=bottom
  for(const d of [-legX,legX]){
   c.beginPath();c.roundRect(d-11,-142,22,short?52:94,10);c.fill()
  }
  if(short){c.fillStyle=skin;for(const d of [-legX,legX])c.beginPath(),c.roundRect(d-8,-92,16,52,8),c.fill();c.fillStyle=cream;for(const d of [-legX,legX])rect(c,d-9,-52,18,16,cream,4)}
  for(const d of [-legX,legX]){
   oval(c,d,-7,17,9,outfit===4?'#e7ae37':outfit===2?'#6b3f2e':'#fff0cf')
   oval(c,d,3,18,5,outfit===4?'#8f6a24':outfit===2?'#40282c':t.d)
  }
 }
 // Cape behind the shoulders
 if(outfit===6){c.fillStyle=t.d;c.beginPath();c.moveTo(-46,-206);c.lineTo(46,-206);c.lineTo(64,-92);c.lineTo(-64,-92);c.closePath();c.fill();oval(c,0,-202,50,15,t.d)}
 // Torso: wider for the man, narrower for the woman and girl.
 const shoulder=isMan?51:isWoman?41:isGirl?36:42
 rect(c,-shoulder,-222,shoulder*2,112,top,28)
 oval(c,0,-214,shoulder+3,16,top)
 // Outfit details
 if(outfit===1){
  rect(c,-24,-194,48,74,denim,10);rect(c,-13,-180,26,20,'#3e628f',5)
  for(const d of [-28,28])rect(c,d-6,-216,12,46,denim,4)
  gem(c,-22,-167,5,5,'#ffc754');gem(c,22,-167,5,5,'#ffc754')
 }else if(outfit===2&&fem){
  rect(c,-10,-222,20,34,cream,6)
  gem(c,0,-205,4,4,'#ffc754')
 }else if(outfit===2&&!fem){
  rect(c,-11,-222,22,34,'#f8e9c7',6)
  for(const d of [-27,27])rect(c,d-8,-206,16,40,t.d,5)
 }else if(outfit===3){
  rect(c,-9,-222,18,76,cream,6)
  for(let j=0;j<4;j++)gem(c,0,-196+j*17,4,4,'#8a5a3a')
 }else if(outfit===4){
  rect(c,-9,-222,18,86,'#d9a532',6)
  for(let j=0;j<4;j++)gem(c,0,-198+j*19,4,4,'#5b4632')
  oval(c,0,-236,38,18,'#f3c64d')
 }else if(outfit===5){
  rect(c,-26,-192,52,58,cream,10);rect(c,-32,-138,64,18,cream,8);rect(c,-14,-140,28,16,'#ead2a8',5)
  rect(c,-34,-164,68,7,'#b8845a',3)
 }else if(outfit===6){
  gem(c,0,-224,6,6,'#ffc754');rect(c,-5,-222,10,64,t.l,5)
 }else{
  rect(c,18,-190,15,16,t.l,5)
 }
 // Arms and hands
 c.strokeStyle=top;c.lineWidth=isGirl?16:18;c.lineCap='round'
 const long=(outfit===3||outfit===4||(outfit===2&&!fem))
 for(const d of [-1,1]){
  c.beginPath();c.moveTo(d*(shoulder-3),-206);c.lineTo(d*(shoulder+15),-136);c.stroke()
  if(!long){c.strokeStyle=skin;c.lineWidth=isGirl?12:14;c.beginPath();c.moveTo(d*(shoulder+11),-168);c.lineTo(d*(shoulder+17),-136);c.stroke();c.strokeStyle=top}
  oval(c,d*(shoulder+18),-129,isGirl?8:9,isGirl?8:9,long?cream:skin)
 }
 // Neck and head
 rect(c,-12,-236,24,18,skin,7)
 c.save();c.translate(0,-262);c.scale(hs,hs)
 oval(c,0,0,52,48,skin)
 oval(c,-51,-2,10,12,skin);oval(c,51,-2,10,12,skin)
 // Hair cap and fringe, a little different for each look.
 c.fillStyle=hair
 c.beginPath();c.arc(0,-6,53,Math.PI*1.06,Math.PI*1.94);c.closePath();c.fill()
 if(isMan){
  oval(c,9,-42,31,12,hairL,-.22);oval(c,-23,-37,19,10,hair,0);oval(c,28,-38,15,8,hairL,0)
  for(const d of [-1,1])rect(c,d*49-4,-10,8,25,hair,4)
 }else if(isWoman||isGirl){
  oval(c,-18,-35,24,10,hair,.24);oval(c,18,-36,21,9,hairL,-.2)
  oval(c,-32,-39,13,10,hair,0);oval(c,32,-38,13,10,hair,0)
 }else{
  for(const [x,y,rx,ry] of [[-34,-38,15,11],[-12,-42,16,11],[12,-42,16,11],[34,-37,14,11]])oval(c,x,y,rx,ry,hairL)
  oval(c,13,-55,8,13,hairL,-.5);oval(c,21,-52,6,9,hair,-.6)
 }
 // Face
 const es=isGirl?1.08:isBoy?1.03:isWoman ? .98:.92
 for(const d of [-1,1]){
  const er=isMan?10.4:11.5,ex=isMan?8.7:9.5
  oval(c,d*19,-1,ex*es,er*es,'#fff9e5');oval(c,d*19,-1,7*es,9*es,'#5f493b');oval(c,d*19,-1,5.2*es,7*es,'#241821');oval(c,d*18-1.8,2.5,2.4*es,2.6*es,'#ffffff')
  if(isWoman||isGirl){line(c,[d*26,-9,d*36,-14],hair,2.6);line(c,[d*27,-5,d*37,-8],hair,2)}
  if(!isMan)oval(c,d*(isWoman||isGirl?31:32),-14,isGirl?7.4:isWoman?5.6:6.5,isGirl?4.6:isWoman?3.2:4,isWoman?'#f0958a':isGirl?'#f2887c':'#ed7d61')
  if(isBoy)for(const k of [-1,0,1])gem(c,d*30+k*4,-6,1.15,1.15,'#c9784f')
  line(c,[d*12,isMan?-15:-17.5,d*(isMan?27:23),isMan?-18.5:-19.5],hair,isMan?4:isWoman?2:isGirl?2.2:2.8)
 }
 if(isWoman)for(const d of [-1,1])oval(c,d*50,6,3.2,3.2,'#ffc754')
 oval(c,0,-8,isMan?6.2:5,isMan?5.2:4.5,'#ed885f')
 c.strokeStyle=isMan||isBoy?'#542425':'#a8475a';c.lineWidth=isMan?3:2.7;c.beginPath();c.arc(0,-13,isWoman||isGirl?9.5:8,0.18,Math.PI-0.18);c.stroke()
 // Hair styles
 if(hairstyle===1){oval(c,-48,18,11,28,hair);oval(c,48,18,11,28,hair);oval(c,-46,44,8,14,hairL);oval(c,46,44,8,14,hairL)}
 if(hairstyle===3){for(const d of [-1,1]){
  const tie=isGirl?'#ff8fab':'#ffd258'
  c.strokeStyle=hair;c.lineWidth=isGirl?10:11;c.lineCap='round';c.beginPath();c.moveTo(d*43,10);c.quadraticCurveTo(d*52,46,d*44,76);c.stroke()
  oval(c,d*44,80,6,7,hairL);gem(c,d*47,44,4.6,4.6,tie);gem(c,d*44,68,4.6,4.6,tie)
  if(isGirl){oval(c,d*42,42,5,4,tie,-.4);oval(c,d*52,42,5,4,tie,.4);oval(c,d*39,66,5,4,tie,-.4);oval(c,d*49,66,5,4,tie,.4)}
 }}
 if(hairstyle===4)rect(c,-16,-57,32,9,'#ffd258',4)
 c.restore()
 // Hats and accessories
 c.save();c.translate(0,-262);c.scale(hs,hs)
 if(hat===8){oval(c,0,-48,49,27,'#2f6f9d');rect(c,-42,-50,84,12,'#215277',5);rect(c,10,-58,46,12,'#215277',6);gem(c,0,-44,7,7,'#ffc754')}
 else if(hat===9){oval(c,0,-47,52,29,'#f2b93f');oval(c,0,-36,60,8,'#dfa12c');rect(c,-9,-54,18,9,'#e5ac34',3);oval(c,0,-37,13,13,'#3c4254');oval(c,0,-38,8,8,'#fff4b0')}
 else if(hat===10){rect(c,-46,-36,92,11,'#5d3b2f',5);for(const d of [-20,20]){oval(c,d,-28,16,16,'#c98c3d');oval(c,d,-28,10,10,'#93e8f1')}rect(c,-8,-32,16,7,'#b77b32',3)}
 else if(hat===11){oval(c,0,-41,82,10,'#f0d17e');oval(c,0,-72,40,28,'#f6dc93');rect(c,-38,-58,76,12,'#d96e78',5);oval(c,38,-52,10,7,'#e9858d')}
 else if(hat===12){for(let j=-2;j<=2;j++){
  const a=j*.47,x=Math.sin(a)*49,y=-38-Math.cos(a)*10
  for(let k=0;k<5;k++){const b=k*Math.PI*2/5;oval(c,x+Math.cos(b)*7,y+Math.sin(b)*7,5.5,5.5,j%2?'#fff8e6':'#f6b1c2')}
  oval(c,x,y,4.5,4.5,j%2?'#ffd258':'#fff3b0')
 }}
 else if(hat===13){for(const d of [-1,1]){oval(c,d*26,-64,24,16,'#e66b8e');oval(c,d*24,-63,10,8,'#c84f73')}oval(c,0,-64,10,10,'#f08aa7')}
 else if(hat===14){for(const d of [-1,1]){c.fillStyle='#f1cfa9';c.beginPath();c.moveTo(d*44,-82);c.lineTo(d*18,-40);c.lineTo(d*52,-46);c.closePath();c.fill();oval(c,d*38,-58,7,7,'#ec96a6')}}
 else if(hat===15){for(const [x,y,r] of [[32,-52,9],[16,-60,6],[26,-32,6]])gem(c,x,y,r,r,'#ffd258')}
 else if(hat===1){oval(c,0,-44,46,26,'#ffb62e')}
 else if(hat===2){rect(c,-42,-44,84,12,'#d68537',6);rect(c,-36,-56,72,12,'#7bb836',6);oval(c,0,-64,40,15,'#f1a044')}
 else if(hat===3){oval(c,0,-42,64,8,'#dc7845');oval(c,0,-58,32,22,'#c96e3c')}
 else if(hat===4){oval(c,0,-40,44,25,'#4b9461');oval(c,0,-52,14,10,'#92c938')}
 else if(hat===7){oval(c,0,-44,44,24,'#23456d');rect(c,-38,-50,76,12,'#ffb62e',4)}
 c.restore()
 c.restore()
}
function wardrobe(ctx,c){
 const s=ctx.state,u=ctx.modal
 frame(ctx,c,'Wardrobe','home')
 surface(c,75,122,420,494,28)
 text(c,'Your character',105,166,28,350,ink)
 text(c,(s.name?s.name+'   ·   ':'')+(LOOK_NAMES[normLook(s.look)]||'Boy')+'   ·   '+HAIR_STYLES[s.hair|0]+'   ·   '+outfitName(s.outfit,s.look),105,198,18,360,stone,'left','Body')
 wardrobeDoll(c,285,548,1.03,s)
 text(c,'Your new look shows in the valley right away.',285,582,15,380,stone,'center','Body')
 text(c,'New hats and outfits are for sale at Market Row.',285,601,15,390,pine,'center','Fat')
 surface(c,520,122,685,494,28)
 const rows=[
  ['Name',s.name||'Add a name',()=>ctx.openCharName?.()],
  ['Look',LOOK_NAMES[normLook(s.look)]||'Boy',d=>ctx.cycleLook(d)],
  ['Hair',HAIR_STYLES[s.hair|0],d=>ctx.cycleHair(d)],
  ['Outfit',outfitName(s.outfit,s.look),d=>ctx.cycleOutfit(d)],
  ['Color',TINTS[s.tint|0].name,d=>ctx.cycleTint(d),TINTS[s.tint|0].c],
  ['Hat',hats[s.hat|0]?hats[s.hat][0]:'Valley curls',d=>ctx.cycleHat(d)]
 ]
 const active=u.row||0
 rows.forEach(([label,value,fn,swatch],i)=>{
  const y=144+i*64
  if(i===active)rect(c,538,y,648,56,'#eef7f0',18)
  text(c,label,558,y+35,23,140,ink)
  if(swatch)oval(c,770,y+29,12,12,swatch,0,ink,2)
  const val=ctx.button(800,y+5,290,46,()=>{u.row=i;fn(1)})
  text(c,value,930,y+35,23,250,val?pine:ink,'center')
  const left=ctx.button(1098,y+6,42,44,()=>{u.row=i;fn(-1)})
  const right=ctx.button(1140,y+6,42,44,()=>{u.row=i;fn(1)})
  oval(c,1119,y+29,17,17,left?'#c3e6d7':'#ece8df');line(c,[1123,y+29,1115,y+29,1119,y+24],pine,3)
  oval(c,1161,y+29,17,17,right?'#c3e6d7':'#ece8df');line(c,[1157,y+29,1165,y+29,1161,y+34],pine,3)
 })
 action(ctx,c,860,558,300,50,'All set',ctx.close,'primary',22)
 footer(ctx,c,[['W / S','Row'],['A / D','Change'],['Esc','Close']],'Name and dress your character here. More hats wait at Market Row.')
}
function store(ctx,c,u){
 const s=ctx.state,value=s.coal*5+s.gems*35
 const sale={id:'load',title:'Sell entire haul',cost:s.coal+' coal  +  '+s.gems+(s.gems===1?' gem':' gems'),desc:'Earn 5 per coal and 35 per gem.',cta:value?'+'+value+' talents':'Empty',quiet:!value}
 const upgrades=tools.map(([id,title,desc])=>{
  const level=s[id],cost=xp[level]
  return {id,title,cost:'Level '+(level+1)+' of 4',desc,cta:level===3?'Max level':cost+' talents',quiet:!cost||s.money<cost}
 })
 catalog(ctx,c,u,[sale,...upgrades])
}
export function shopSelect(ctx,i){
 let s=ctx.state
 if(i===0){
  let val=s.coal*5+s.gems*35
  if(!val)return ctx.toast('Come back with coal or gems.')
  s.money+=val;s.coal=s.gems=0;s.flags.sold=true;ctx.toast('Sold for '+val+' talents!');ctx.callHook?.('sell',1,{value:val})
 }else{
  let [id,name]=tools[i-1],cost=xp[s[id]]
  if(!cost)return ctx.toast('Already fully upgraded.')
  if(cost>s.money)return ctx.toast('You need '+(cost-s.money)+' more talents.')
  s.money-=cost;s[id]++;ctx.toast(name+' upgraded to level '+(s[id]+1)+'!')
 }
 ctx.jingle();ctx.save()
}
function conversation(ctx,c,u){
 const v=villagers.findIndex(a=>a.name===u.title)
 const mark=v>=0?v:projects.find(a=>a.name===u.title)?.id||({
  'Under the railing':'bridge','Cedar Falls':'falls','Jubilee Pier':'wheel','Cedar Springs':'bath',
  'Turnip co-op':'farm','Lantern Point':'light','The keeper':'light','Stillwater Cave':'deep'
 })[u.title]||'station'
 const acts=u.actions?.length?u.actions:null
 rect(c,0,0,1280,720,gradient(c,0,173,0,547,'#180d2600','#180d268a'))
 const top=acts?431:471,h=acts?247:207
 ctx.button(0,0,1280,720,ctx.choose)
 surface(c,123,top,1034,h,34,paper,4,'#fffdf7')
 oval(c,228,top+103,72,72,v>=0?'#f9ebc7':'#efe7d7')
 emblem(c,mark,228,top+103,v>=0?1.65:1.28)
 text(c,u.title,337,top+45,31,acts?560:653,pine)
 if(u.pages?.length)text(c,(u.i+1)+' of '+u.pages.length,1048,top+43,18,120,stone,'right','Body')
 copy(c,u.text,337,top+78,711,acts?88:106,26,ink)
 if(acts){
  const bw=acts.length>1?300:340
  action(ctx,c,337,top+h-62,bw,46,acts[0].label,acts[0].fn,'primary',19)
  if(acts.length>1)action(ctx,c,337+bw+16,top+h-62,150,46,acts[1].label,acts[1].fn,'secondary',19)
 }else{
  oval(c,1096,615,26,26,mint)
  arrow(c,1096+(reduceMotion()?0:Math.sin(ctx.time*4)*2),615)
 }
}
const petKinds=['canary','little brown bat','star-nosed mole','cave salamander']
export function keepsakeRows(s){
 const f=s.faith||{},ans=(f.prayers||[]).filter(p=>p.answered),feasts=FESTIVALS.filter(fv=>f.events?.[fv.id]),cards=f.postcards||[],pets=s.pets?.owned||[]
 const rows=[['Answered prayers',String(ans.length)]]
 for(const p of ans.slice(-1))rows.push(['  “'+p.text.slice(0,24)+(p.text.length>24?'…':'')+'”','Day '+p.answered])
 rows.push(['Feast cards',feasts.length+' of '+FESTIVALS.length])
 for(const fv of feasts.slice(0,1))rows.push(['  '+fv.name,'Day '+f.events[fv.id]])
 rows.push(['Postcards',String(cards.length)])
 if(cards.length)rows.push(['  '+cards[cards.length-1].zone,'Day '+cards[cards.length-1].day])
 else rows.push(['  Take photos with P',''])
 rows.push(['Pets',pets.length?'Pet cards  '+pets.length+' of 4':'None yet'])
 if(s.pets?.active!=null)rows.push(['With '+petName(s.pets,s.pets.active),petKinds[s.pets.active]+' · '+(s.pets.bond?.[s.pets.active]||0)+' hearts'])
 for(const id of pets.slice(0,2)){
  const bond=s.pets?.bond?.[id]||0
  rows.push(['  '+petName(s.pets,id)+' · '+bond+'/5'+(s.pets?.trick?.[id]?' · trick':'')+(s.pets?.bow?.[id]?' · bow':'')+(s.pets?.bell?.[id]?' · bell':'')+(s.pets?.scarf?.[id]?' · scarf':''),''])
 }
 return rows.slice(0,8)
}
function parents(ctx,c){
 frame(ctx,c,'For parents')
 surface(c,75,122,1130,494,28)
 text(c,'Safe by design',110,176,25,500,pine)
 copy(c,'No ads, no accounts, no tracking and no in-app purchases. Progress stays on this device.',110,198,505,80,21,stone)
 text(c,'Offline and private',110,316,25,500,pine)
   copy(c,'Single-player works offline. The optional Co-op Valley uses preset kind phrases and cheers only: no typing chat and no voice. It runs online with a 4-letter room code. Tap Install app in Settings to add it to your home screen.',110,338,505,120,21,stone)
 text(c,'Made for families',640,176,25,500,pine)
 copy(c,'Core age 7 to 12. No fail state. Every seventh day is a rest day. Grown-ups can print a progress sheet and a 12-week lesson pack at the Meeting House, Grown-ups page.',640,198,505,120,21,stone)
 text(c,'Full note',640,346,25,500,pine)
 copy(c,'The full privacy note and content list are in PRIVACY.md beside the game files. Questions or feedback: dexiadigi@gmail.com. Read aloud uses the voice built into your device.',640,368,505,104,21,stone)
 footer(ctx,c,[['Esc','Close']],'Parents: privacy note, content list and controls.')
}
// Short steps to add the game to a phone or computer home screen.
function installHelp(ctx,c){
 frame(ctx,c,'Add to Home Screen')
 surface(c,75,122,1130,494,28)
 text(c,'iPhone and iPad',110,176,25,500,pine)
 copy(c,'Tap the Share button at the bottom of Safari. Scroll down and tap Add to Home Screen. Then tap Add.',110,198,505,104,21,stone)
 text(c,'Android phones and tablets',660,176,25,500,pine)
 copy(c,'Open the browser menu at the top corner. Tap Install app or Add to Home screen. Then tap Install.',660,198,505,104,21,stone)
 text(c,'Computer',110,330,25,500,pine)
 copy(c,'Look for the small install icon in the address bar. Or open the browser menu and choose Install Jubilee Valley.',110,352,505,104,21,stone)
 text(c,'Play without the internet',660,330,25,500,pine)
 copy(c,'Visit the page once while online. Then it works offline from your home screen.',660,352,505,104,21,stone)
 text(c,'No ads, no accounts and no tracking. The game works offline.',640,584,21,1060,stone,'center','Body')
 footer(ctx,c,[['Esc','Close']],'Add Jubilee Valley to your home screen to play offline.')
}
function credits(ctx,c){
 frame(ctx,c,'Credits')
 surface(c,75,122,1130,494,28)
 text(c,'Jubilee Valley™',110,174,31,600,ink)
 copy(c,'© 2026 Jeremiah Lee — Dexia Digi. Original Christian family game, ages 7 to 12. Code MIT; art, music, story, names, icons: all rights reserved.',110,192,505,78,22,ink)
 text(c,'Built on an open foundation',110,290,25,500,pine)
 copy(c,'Based on Smoove Hollow by bonejohnson8, used under the MIT license. Source: github.com/bonejohnson8/smoove-hollow',110,312,505,84,21,stone)
 text(c,'What we keep',110,412,25,500,pine)
 copy(c,'From Smoove Hollow (MIT): the walkable county, travel, saves, touch and gamepad input, the one-file build and the Web Audio synth. Our new art, text, story and music are all rights reserved.',110,434,505,146,20,stone)
 text(c,'Bible and music',660,174,25,400,pine)
 copy(c,'Scripture comes from the Berean Standard Bible (BSB), with the King James Version (KJV) as an option. All eight hymns are public domain.',660,196,500,88,21,stone)
 text(c,'Rendered music',660,296,25,400,pine)
 copy(c,'The ten instrumental tracks were made with the ACE Music V1 Flash model (acemusic.ai). Its community license allows commercial use and claims no rights in the songs.',660,318,500,98,21,stone)
 text(c,'Open source',660,430,25,400,pine)
 copy(c,'Three.js (MIT license). Fonts: Fredoka and Lilita One (SIL Open Font License), Luckiest Guy (Apache License 2.0).',660,452,500,82,21,stone)
 copy(c,'Full credits: CREDITS.md. Licenses: LICENSE (code) and LICENSE-ASSETS.md (art, music, story, names).',110,588,1050,36,20,pine)
 footer(ctx,c,[['Esc','Close']],'Press Esc to return to the title screen.')
}
// Send feedback: a card with the address, so it works with or without an email app.
function feedback(ctx,c){
 const u=ctx.modal
 frame(ctx,c,'Send feedback')
 surface(c,75,122,1130,494,28)
 text(c,'We would love to hear from you',110,178,31,600,ink)
 copy(c,'Tell us what worked and what did not. A parent can email us at the address below. Please do not send a child’s name, age, school or other personal details.',110,204,500,110,22,stone)
 surface(c,110,330,500,74,20,'#fff7e2',1,'#ecd9a9')
 text(c,'dexiadigi@gmail.com',360,368,30,440,pine,'center')
 action(ctx,c,110,424,238,52,'Copy email address',async()=>{const ok=await copyText('dexiadigi@gmail.com');u.msg=ok?'Email address copied.':'Select the address above and copy it.';ctx.tone(560,.07,'sine',.04)},'primary',19)
 action(ctx,c,366,424,244,52,'Open email app',()=>{u.msg='If no email app opens, copy the address above.';try{location.href='mailto:dexiadigi@gmail.com?subject='+encodeURIComponent('Jubilee Valley feedback')}catch{}},'secondary',19)
 if(u.msg)text(c,u.msg,110,508,20,500,pine,'left','Body')
 text(c,'What to tell us',660,178,25,400,pine)
 copy(c,'What your child liked, what was hard, and anything that did not work. The feedback form in outreach/FEEDBACK-FORM.md has five short questions if you want to use it.',660,204,500,150,21,stone)
 text(c,'Nothing is sent unless you send it',660,372,22,420,pine)
 copy(c,'The game does not collect names, email addresses or usage data. See PRIVACY.md beside the game files.',660,396,500,90,21,stone)
 footer(ctx,c,[['Esc','Close']],'Send feedback to dexiadigi@gmail.com.')
}
// Things to do: a short overview of the games, places and jobs in the valley.
export function thingsList(ctx){
 const go=id=>{const i=sites.indexOf(site(id));if(i>=0)ctx.open('map',i)}
 return [
  ['Valley Tour','12 short games, each with a verse. Your save is not changed.',()=>ctx.tour()],
  ['Games and races','Mower race, bowling, Lantern Ball, Glow Putt, Valley Freight, Shadow Vale, Flight and Cloudline.',()=>go('race')],
  ['Dig, build and grow','Salt Mine, Caleb’s forge, the turnip farm, town projects and your cabin.',()=>go('mine')],
  ['Stories and church','The Story Hall, Meeting House, worship, hymns, verses, church year and Family night.',()=>go('cinema')],
  ['Animals and water','Adopt a pet at Lantern Rescue, fish four waters and fill the field guide.',()=>go('rescue')],
  ['Town jobs','Diner shift, popcorn cart, Valley Kitchen, rail cart and the Jubilee Express.',()=>go('diner')],
  ['Make it yours','Pick your name, look, hair, outfit, color and hat in the Wardrobe. Take photos with P.',()=>ctx.open('wardrobe')],
  ['Play together','Co-op Valley: tap the Co-op Valley pill in the valley to open a room for up to 4 friends.']
 ]
}
function todo(ctx,c){
 const rows=thingsList(ctx)
 frame(ctx,c,'Things to do')
 surface(c,75,122,1130,494,28)
 rows.forEach(([title,desc,fn],i)=>{
  const y=140+i*56
  const over=fn?ctx.button(100,y,1080,50,fn):false
  surface(c,100,y,1080,50,16,over&&!ctx.touch?'#e6f4ea':'#fffdf6',1,'#efe4cc')
  text(c,title,124,y+31,22,270,ink)
  copy(c,desc,404,y+4,700,42,18,stone,'left',true)
  if(fn)text(c,'Open ›',1162,y+31,18,110,pine,'right','Body')
 })
 footer(ctx,c,[['Esc','Close']],'Eight ways to have fun in Jubilee Valley.')
}
function keepsakes(ctx,c){
 const s=ctx.state,f=s.faith||{},ans=(f.prayers||[]).filter(p=>p.answered),feasts=FESTIVALS.filter(fv=>f.events?.[fv.id]),cards=f.postcards||[]
 frame(ctx,c,'Keepsakes')
 surface(c,75,122,1130,494,28)
 const col=330
 text(c,'Answered prayers',105,170,25,col,ink)
 if(!ans.length)copy(c,'No answered prayers yet. In the Prayer journal, mark a prayer when God answers it.',105,190,col,120,20,stone)
 else ans.slice(-5).forEach((p,i)=>{
  text(c,'Day '+p.answered+'   ·   '+prayerKind(p.kind),105,194+i*74,17,col,pine)
  copy(c,'“'+p.text+'”',105,208+i*74,col,50,19,ink)
 })
 text(c,'Feast cards',485,170,25,col,ink)
 if(!feasts.length)copy(c,'No feast cards yet. Keep a feast in the Church year at the Meeting House.',485,190,col,120,20,stone)
 else feasts.slice(0,5).forEach((fv,i)=>{
  const y=188+i*58
  rect(c,485,y,col,48,fv.color,14)
  festMark(c,508,y+24,10,fv)
  text(c,fv.name,534,y+17,19,col-62,'#fff9e9')
  text(c,'Kept on Day '+f.events[fv.id],534,y+35,16,col-62,'#fff9e9','left','Body')
 })
 text(c,'Postcard album',865,170,25,col,ink)
 if(!cards.length)copy(c,'No postcards yet. Press P or tap the camera button in the world to take one.',865,190,col,120,20,stone)
 else cards.slice(-6).reverse().forEach((pc,i)=>{
  rect(c,865,188+i*56,col,48,'#fffdf6',14,'#efe4cc',1.4)
  text(c,pc.zone,881,206+i*56,18,col-32,ink)
  text(c,'Day '+pc.day,881,224+i*56,15,col-32,stone,'left','Body')
 })
 footer(ctx,c,[['Esc','Close']],'Keepsakes stay in your save file.')
}
function prayerKind(kind){
 return ({praise:'Praise',thanks:'Thank you',sorry:'I am sorry',help:'Please help'})[kind]||'Prayer'
}
const settingNames=['Text size','Easy-read font','Less motion','Read aloud','Install app','Save code','Load from code','Family profiles','Language']
function settingButtonLabel(row,s){
 if(row===4){const st=installState();return st==='installed'?'Installed':st==='ready'?'Install':'How to'}
 if(row===8)return settingLabel(8,s)
 return row===5?'Copy':row===6?'Paste':'Open'
}
function settings(ctx,c){
 const u=ctx.modal,s=ctx.state
 frame(ctx,c,'Settings')
 surface(c,75,122,1130,494,28)
 const focus=u.i??0
 settingNames.forEach((name,row)=>{
  const y=132+row*49,cy=y+23,on=focus===row
  if(on)rect(c,92,y,1096,46,'#e6f4ea',16)
  const over=ctx.button(92,y,1096,46,()=>{u.i=row;ctx.choose()})
  text(c,name,118,cy,23,330,on?pine:ink)
  if(row<=3){
   text(c,settingLabel(row,s),868,cy,22,190,on?pine:ink,'center')
   const left=ctx.button(760,y+3,46,40,()=>{u.i=row;changeSettingRow(ctx,row)})
   const right=ctx.button(992,y+3,46,40,()=>{u.i=row;changeSettingRow(ctx,row)})
   oval(c,783,cy,17,17,left?'#c3e6d7':'#ece8df');line(c,[787,cy-5,779,cy,787,cy+5],pine,3)
   oval(c,1015,cy,17,17,right?'#c3e6d7':'#ece8df');line(c,[1011,cy-5,1019,cy,1011,cy+5],pine,3)
  }else{
   action(ctx,c,900,y+3,220,40,settingButtonLabel(row,s),()=>{u.i=row;ctx.choose()},'secondary',18)
  }
 })
 text(c,settingsRowHint(focus),640,596,21,1060,stone,'center','Body')
 footer(ctx,c,[['W / S','Row'],['A / D','Change'],['Space','Choose'],['Esc','Close']],'Settings apply to every profile on this device.')
}
// The wide settings rows share one action: a click or Space goes through choose().
function changeSettingRow(ctx,row){ctx.choose()}
function profiles(ctx,c){
 const u=ctx.modal,list=ctx.profileInfo(),focus=u.i??0
 frame(ctx,c,'Family profiles')
 surface(c,75,122,1130,494,28)
 text(c,'Each profile keeps its own save on this device. Four players can share one tablet or computer.',105,166,22,1060,stone,'left','Body')
 list.forEach((p,i)=>{
  const y=196+i*94,cy=y+38,on=focus===i
  rect(c,105,y,1070,76,p.current?'#e0f1e6':on?'#f4f9f1':'#fffdf6',20,p.current?'#9ecfb5':'#e6dcc8',1.6)
  ctx.button(105,y,1070,76,()=>{u.i=i;ctx.tone(530,.06)})
  oval(c,154,cy,29,29,p.current?pine:'#ece8df')
  text(c,p.letter,154,cy+1,26,p.current?white:pine)
  text(c,'Profile '+p.letter+(p.current?'   ·   Playing':''),204,cy-13,25,440,ink)
  text(c,p.saved?'Day '+p.day+'   ·   '+p.money+' talents   ·   '+p.look:'Empty profile',204,cy+16,20,470,pine,'left','Body')
  action(ctx,c,880,cy-21,260,42,p.current?'Playing':p.saved?'Play profile':'Start here',()=>{u.i=i;ctx.choose()},p.current?'secondary':on?'primary':'secondary',18)
 })
 footer(ctx,c,[['W / S','Profile'],['Space','Open'],['Esc','Close']],'Switch profiles any time. Each profile reloads with its own save.')
}
export function menu(ctx,c){
 const u=ctx.modal
 if(u.name==='parents')parents(ctx,c)
 if(u.name==='install')installHelp(ctx,c)
 if(u.name==='credits')credits(ctx,c)
 if(u.name==='feedback')feedback(ctx,c)
 if(u.name==='todo')todo(ctx,c)
 if(u.name==='calls')callsPanel(ctx,c)
 if(u.name==='lamps')lampsPanel(ctx,c)
 if(u.name==='night')nightPanel(ctx,c)
 if(u.name==='keepsakes')keepsakes(ctx,c)
 if(u.name==='album')keepsakeDraw(ctx,c)
 if(u.name==='familynight')familyNightDraw(ctx,c)
 if(u.name==='today')todayDraw(ctx,c)
 if(u.name==='faith')faithDraw(ctx,c)
 if(u.name==='projects')board(ctx,c,u)
 if(u.name==='neighbors')neighbors(ctx,c,u)
 if(u.name==='map')travelMap(ctx,c,u,notes)
 if(u.name==='journal')journal(ctx,c,u)
 if(u.name==='settings')settings(ctx,c)
 if(u.name==='profiles')profiles(ctx,c)
 if(u.name==='wardrobe')wardrobe(ctx,c)
 if(u.name==='shop')store(ctx,c,u)
 if(u.name==='chat')conversation(ctx,c,u)
}

export function journalRows(s,night){
 let stats=[['Pick  /  Rod  /  Motor',[s.pick+1,s.rod+1,s.motor+1].join('  /  ')],['Mine gallery',1+(s.mine.depth||0)],['Fish species',Object.keys(s.fish.book||{}).length+' / 144'],['Race wins',s.race.wins||0],['Best bowling',s.bowling.best||0],['Karaoke', (s.karaoke.best||0)+'%'],['Lunchboxes',s.cache.filter(Boolean).length+' / 8'],['Neighbors',Object.keys(s.friends).length+' / 10']]
 if(night){
  let gear=[s.pinball.hits>=20,s.freight.solved,s.golf.holes].filter(Boolean).length
  stats=[['Brass gears',gear+' / 3'],['1886 old card',s.flags.timecard?'Found':'Gallery 4'],
   ['Moonstones',s.moonstone],['Gear forged',Object.values(s.forge).filter(Boolean).length+' / 3'],
   ['Pets adopted',(s.pets.owned?.length||0)+' / 4'+(s.pets.active!=null?' · '+petName(s.pets,s.pets.active):'')],['Holes in one',s.golf.aces||0],
   ['Lantern Ball best',s.pinball.best||0],['Rail yards',(s.freight.solved||0)+' / 12']]
 }
 return stats
}
