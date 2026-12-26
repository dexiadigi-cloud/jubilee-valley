import {memory} from './porchBook.mjs'
import {NEEDS} from './faithData.mjs'
import {sites,site,villagers} from './places.js'
import {oval,line,rect} from './painter.js'
import {ink,pine,stone,mint,rule,frame,emblem,text,copy,action,surface,footer,catalog} from './folio.js'

export const projects=[
 {id:'bridge',name:'South bridge',money:40,coal:4,where:'falls',desc:'Rebuild the crossing at Lantern Point. The way between the two shores is open to everyone.',done:'A new red bridge spans the river south of town. Lantern Point and Market Row are joined again.'},
 {id:'orchard',name:'Community orchard',money:65,coal:6,where:'union',desc:'Plant four apple trees just west of Meeting House. The crop is free for anyone who is hungry.',done:'The trees took to that hillside. Each morning the apples are free for the whole valley. Take one, or pass it on.'},
 {id:'bath',name:'Spring boiler',money:90,coal:9,where:'lodge',desc:'Bring back the warm springs at Cedar Springs. A place to rest for anyone who needs it.',done:'The water is hot again. The springs at Cedar Springs are open to the whole valley.'},
 {id:'wheel',name:'Jubilee wheel',money:180,coal:15,where:'wheel',desc:'Rebuild the Ferris wheel at Jubilee Pier as a gift to the town.',done:'The last bolt is in. Take a seat at Jubilee Pier and watch the coast light up.'}
]
export const favors={
 boss:['Beat Mr. Hale at bowling','bowl',s=>s.bowling.wins,'Beat me at the lanes. I need an excuse to hand the trophy to somebody younger.','I hung my old trophy in the mine office. It looks better there than on my shelf.'],
 rat:['Serve six diner orders','diner',s=>s.diner.served>=6,'Martha needs a hand at the Welcome Table. Serve six suppers. She will not let me near the grill.','Martha called. Six suppers, and you washed your hands. She has offered me a dishcloth.'],
 cat:['Hear a story','cinema',s=>s.show.premiere,'Go to the Story Hall and hear one story all the way through. I want to know if the screen still works.','Eighteen stories, and not one of them about me. I may need a moment.'],
 bear:['Collect three kinds of fish','fish',s=>Object.keys(s.fish.book||{}).length>=3,'Show me records for three different fish and I will give you my old lure.','You caught more kinds this week than I did last year. My old lure was a bent nail.'],
 pup:['Rebuild South bridge','union',s=>s.projects.bridge,'Fix South bridge at the Meeting House, would you? I have been taking the train across to walk my dog.','My dog loves the bridge. I love that we live where nobody asks twice about a dog.'],
 coon:['Finish a mower race','race',s=>s.race.finishes,'Run two laps at Harvest Hill. I need an outside opinion on the brakes.','So that is what a parking brake does. Thank you for testing it for me.'],
 bunny:['Soak in the springs','lodge',s=>s.bathDay>0,'The old boiler is cold. Fund it at the Meeting House, then try the springs for me.','You left an entire coal seam in the towel. I am going to have that framed.'],
 fox:['Finish Rail Run','cart',s=>s.cart.plays,'Ride my cart down the grade. See if it makes that noise again.','That high squealing noise was you? Best news I have had all year.'],
 owl:['Discover three keepsakes','mine',s=>Object.keys(s.relics).length>=3,'Look for glittering seams. Bring three kinds of stone or old tools to our collection.','Three finds! I wrote to the county office. They replied with a heavier shelf.'],
 otter:['Pick your first apple','union',s=>s.flags.apple,'Help plant the orchard near the Meeting House. Pick an apple and I will share the family recipe.','One apple, one pie crust and a warm oven. Come back tomorrow and we will bake another.']
}
// A first sighting of the crown gets a personal response. Use the existing
// flags object so greetings never count as a new favor or an extra payout.
const recognition={
 boss:'You mended that crown yourself? The light suits you. Now, about the bowling trophy.',
 rat:'You found the crown of the valley. I would keep it away from the oven, that is all.',
 cat:'The the Accuser let me try that on once. My whiskers grew back in the spring.',
 bear:'Last time I saw that crown, a bass was wearing it. Ask the old king about his fishing trip.',
 pup:'Royalty rides free. Everybody rides free. I do like getting to say it, though.',
 coon:'Trade you the mower for that crown. Keep the crown. Please take the mower.',
 bunny:'Oh, that explains the warm circle in the snow around you. Sit by the stove a while.',
 fox:'You put out the old fire? Good. The valley has been brighter since.',
 owl:'One crown of light, current location: walking around. I will put that in the book.',
 otter:'Stand under this tray a second. I have six biscuits going cold.'
}
// Neighbours remember the gifts and the days of service they were part of.
// These lines never pay talents and never change favours; they only make the
// valley feel like a place where kindness is remembered.
const REMEMBER={
 supper:{given:'Those suppers at the Welcome Table? I still think about them. I have not run out of bowls yet.',served:'I still remember you chopping vegetables beside me. The kitchen felt lighter that day.'},
 coat:{given:'The night watchman still wears that coat. He says he has never been so warm.',served:'I still remember you holding the cloth while I sewed. Slow work, good company.'},
 fare:{given:'The traveler you sent home wrote again. Three hugs in ink, remember? I kept the card.',served:'I still remember you packing that warm meal. I hear the traveler ate every bite on the train.'},
 books:{given:'The school books you bought are soft at the corners now. The children read them every day.',served:'I still remember you reading a chapter aloud at the school. The little ones ask for the next one.'},
 roof:{given:'The widow’s roof held through the rain, thanks to you. She sent jam again, you know.',served:'I still remember you carrying shingles up that ladder. My back remembers too, and it is glad.'}
}
export function neighbourMemory(s,v){
 if(!v||!s?.faith)return null
 const q=NEEDS.find(n=>n.helper===v.name)
 if(!q)return null
 const given=s.faith.needs?.[q.id],served=s.faith.serve?.[q.id]
 if(!given&&!served)return null
 const key=given?'given':'served'
 return {id:q.id,title:q.title,kind:q.kind,helper:v.name,day:given||served,served:!given,line:REMEMBER[q.id][key]}
}
export function rememberedNeeds(s){
 if(!s?.faith)return []
 return NEEDS.map(q=>{
  const given=s.faith.needs?.[q.id],served=s.faith.serve?.[q.id]
  if(!given&&!served)return null
  return {id:q.id,title:q.title,kind:q.kind,helper:q.helper,day:given||served,served:!given,line:REMEMBER[q.id][given?'given':'served']}
 }).filter(Boolean)
}
const listeners={
 boss:'I put a radio down in the shaft. We all clap when you say “good morning.” You are the only one who knows it is.',
 rat:'I called in under a fake name to request my own record. They said “Bram, get off the line.”',
 cat:'I fell asleep with your show on. I dreamed I was inside a lantern. The music was lovely.',
 bear:'You can hear your station through the aluminum bottom of my boat. The catfish know all the words.',
 pup:'I used to make up a reason to blow the whistle by the tower. Now I am part of the theme song.',
 coon:'I bolted a radio to my mower. I have eight stations and one working wheel.',
 bunny:'I asked for a quiet song and you played the one about the harbour. Half the springs were humming.',
 fox:'The passengers asked me to slow down so they could hear the end of your show. First time anybody gave me a reason.',
 owl:'I found a request slip dated 1886. They would like you to turn it up a little.',
 otter:'I used to count the minutes until closing. Now I count the songs. Five on a good night.'
}
export function meet(ctx,v,chat){
 let s=ctx.state,id=v.kind,f=favors[id],n=s.friends[id]||0
 s.friends[id]=n+1
 const story=memory(s,id)
 let line=v.lines[s.flags.mirror?2:n%2]
 const given=NEEDS.find(q=>q.helper===v.name&&s.faith?.needs?.[q.id]&&!s.flags['needThanks_'+q.id])
 if(given){line=given.thanks;s.flags['needThanks_'+given.id]=true}
 else if(story)line=story
 else if(s.vale?.crown&&recognition[id]&&!s.flags['sawCrown_'+id]){
  line=recognition[id];s.flags['sawCrown_'+id]=true
 }else if(s.broadcast?.live&&listeners[id]&&!s.flags['heardRadio_'+id]){
  line=listeners[id];s.flags['heardRadio_'+id]=true
 }else if(n>0&&n%2===0){
  const mem=neighbourMemory(s,v)
  if(mem)line=mem.line
 }
 if(!n)ctx.jingle()
 let finish=()=>{
  if(!s.favors[id]&&f[2](s)){
   s.favors[id]=s.day;ctx.jingle();ctx.save()
   chat(v.name,f[4])
  }else if(!s.favors[id]){
   chat(v.name,f[3])
  }else if(s.day>s.favors[id]&&!s.besties[id]){
   s.besties[id]=true;ctx.jingle();ctx.save()
   chat(v.name,'You always have a place at my table. Best friends!')
  }
 }
 chat(v.name,line,finish)
 ctx.save()
}
export function fund(ctx,i,chat){
 let s=ctx.state,p=projects[i]
 if(!p)return
 if(s.projects[p.id]){if(p.id==='bridge'){ctx.close();s.x=62;s.z=32;ctx.world.warp();ctx.save();return}ctx.open('map',sites.indexOf(site(p.where)));return}
 let need=[p.coal>s.coal?(p.coal-s.coal)+' coal':'',p.money>s.money?(p.money-s.money)+' talents':''].filter(Boolean)
 if(need.length)return ctx.toast('Still need '+need.join(' and ')+'.')
 s.coal-=p.coal;s.money-=p.money;s.projects[p.id]=true;ctx.jingle();ctx.save()
 chat(p.name,p.done,()=>{if(p.id==='bridge'){s.x=62;s.z=32;ctx.world.warp();ctx.save()}else ctx.open('map',sites.indexOf(site(p.where)))})
}
export function board(ctx,c,u){
 const s=ctx.state
 const rows=projects.map(({id,name,money,coal,desc})=>{
  const done=s.projects[id]
  return {id,title:name,desc,cost:done?'Open to everyone':coal+' coal  +  '+money+' talents',cta:done?'Visit':'Build',quiet:!done&&(money>s.money||coal>s.coal)}
 })
 catalog(ctx,c,u,rows)
}
function heart(c,x,y,color){
 c.save();c.translate(x,y)
 c.fillStyle=color
 c.fill(new Path2D('M0 8C-5 4 -10 0 -10 -4Q-8 -12 0 -6Q9 -12 10 -4C10 0 5 4 0 8Z'))
 c.restore()
}
export function neighbors(ctx,c,u){
 const s=ctx.state
 frame(ctx,c,'Neighbors','rescue')
 text(c,Object.keys(s.favors).length+' of 10 favors done',871,75,23,227,stone,'right','Body')
 line(c,[896,62,896,87],rule,2)
 const friends=Object.keys(s.besties).length
 text(c,friends+(friends===1?' best friend':' best friends'),1097,75,23,184,pine,'right')
 surface(c,75,122,557,494,27)
 villagers.forEach((v,i)=>{
  const x=84+Math.floor(i/5)*270,y=132+i%5*95,on=u.i===i
  const hover=ctx.button(x,y,270,95,()=>{u.i=i;ctx.tone(530,.06)})
  if(on||hover&&!ctx.touch)rect(c,x+2,y+2,265,91,on?mint:'#f8f4ec',21)
  else if(i%5&&u.i!==i-1)line(c,[x+15,y,x+248,y],rule,1)
  emblem(c,i,x+52,y+47,.88)
  text(c,v.name,x+108,y+31,26,135,on?pine:ink)
  for(let j=0;j<3;j++){
   const earned=[s.friends,s.favors,s.besties][j][v.kind]
   heart(c,x+118+j*26,y+64,earned?'#de6459':on?'#adcec1':'#dfd6c6')
  }
  if(s.friends[v.kind]&&favors[v.kind][2](s)&&!s.favors[v.kind])text(c,'Ready',x+244,y+64,18,54,pine,'right')
 })
 const v=villagers[u.i],id=v.kind,[want,spot,met,ask,thanks]=favors[id],ready=met(s)
 const intro=!s.friends[id],done=s.favors[id],full=s.besties[id]
 const q=full?'Best friends':done?'Favor complete':intro?'Introduce yourself':ready?'Ready to turn in':want
 const message=intro?'Say hello to '+v.name+' outside '+site(v.home).name+' to learn what they need.':done?thanks:ask
 const mem=rememberedNeeds(s).find(m=>m.helper===v.name)
 const baseHint=full?'You’ve earned all three hearts.':done?s.day>done?'Visit again today for your third heart.':'Visit on another day for your third heart.':ready&&!intro?'Talk again to finish the favor.':'Talk, do a favor, then visit another day.'
 const hint=mem&&!intro?'Remembers: '+mem.title+'  ·  Day '+mem.day:baseHint
 const extra=full||!intro&&!done&&!ready
 surface(c,652,122,552,494,27)
 oval(c,758,225,73,73,'#faeac2')
 emblem(c,u.i,758,225+1.6*Math.sin(ctx.time*3.5),1.63)
 text(c,v.name,859,207,41,305)
 text(c,site(v.home).name,859,249,24,310,stone,'left','Body')
 text(c,q,685,343,28,482,pine)
 copy(c,message,685,372,482,104,23,ink)
 text(c,hint,685,499,20,482,stone,'left','Body')
 action(ctx,c,683,535,extra?240:490,58,full?(s.buddy===id?'Walk alone':'Take a stroll'):'Find neighbor',ctx.choose)
 if(extra)action(ctx,c,937,535,236,58,full?'Find home':'Go to task',()=>ctx.open('map',sites.indexOf(site(full?v.home:spot))),'secondary')
 footer(ctx,c,[['W / S','Browse'],['Enter','Select'],['Q','Close']],'Choose a neighbor for directions.')
 action(ctx,c,954,627,250,50,'Miner’s journal',()=>ctx.open('journal'),'secondary',21)
}
