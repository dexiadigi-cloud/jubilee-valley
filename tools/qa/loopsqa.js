// Valley Lamps loop check: today's call, the valley lamps, repeat kindness,
// the morning card, the HUD call pill and old-save loading.
(async () => {
  const step=(n=1,dt=.033)=>{for(let i=0;i<n;i++)game.step(dt)}
  const fire=k=>{game.hit(k);step(1)}
  const wait=cond=>{let i=0;while(!cond()&&i<400){step(1);i++}return i}
  const s=game.s,L=game.loops,out={steps:[],errors:[]}
  const log=(name,data)=>{out.steps.push({check:name,...data})}
  const need=(ok,msg)=>{if(!ok)throw Error(msg)}
  const press=async(name,fn)=>{
    try{const r=await fn();log(name,r||{ok:true})}
    catch(e){out.errors.push(name+': '+(e&&e.message||e));throw e}
  }
  try{
    step(3)
    await press('start',async()=>{
      need(game.ctx.intro,'new game should show the title')
      fire('Space');step(3)
      let n=0;while(game.ctx.modal&&n<10){fire('Space');step(2);n++}
      need(!game.ctx.intro,'title did not start')
      need(!game.ctx.modal,'welcome did not close')
      need(!!s.calls&&typeof s.calls==='object'&&Array.isArray(s.calls.made),'save has no calls object')
      need(s.lamps===0&&s.lampsDay===0&&typeof s.kindness==='object','save has no lamps fields')
      return {day:s.day,money:s.money,calls:s.calls,lamps:s.lamps}
    })

    await press('day1NoCall',async()=>{
      game.ctx.open('calls');step(3)
      need(game.ctx.modal?.name==='calls','calls page did not open')
      const offers=L.offer()
      need(offers.length===2,'day 1 should still offer two faces to look at')
      fire('Space');step(3)
      need(s.calls.kind===''&&s.calls.day===0,'day 1 must not start a call')
      return {offers:offers.map(o=>o.kind),started:s.calls.kind}
    })

    let kind='',name='',legs=[]
    await press('day2PickCall',async()=>{
      game.ctx.close();step(2)
      s.day=2;s.hour=8;s.money=200;s.coal=6
      game.ctx.open('calls');step(3)
      need(game.ctx.modal?.name==='calls','morning calls page did not open on day 2')
      const offers=L.offer()
      kind=offers[0].kind;name=offers[0].name;legs=offers[0].legs
      need(offers[0].tier===1,'day 2 call should be tier 1: '+offers[0].tier)
      const goal0=s.calls.kind
      fire('Space');step(3)
      need(s.calls.kind===kind,'Space did not take the first call '+kind+': '+s.calls.kind)
      need(s.calls.day===2,'call day is not 2')
      need(!game.ctx.modal,'calls page should close after taking a call')
      const pill=L.pill()
      need(pill&&pill.text.startsWith('Call: '),'HUD call pill missing')
      const total=legs.reduce((n,l)=>n+l.need,0)
      need(pill.text==='Call: '+offers[0].short+' · 0 of '+total,'HUD pill has no progress count: '+pill.text)
      // A part-done call shows its count (use the mine call: 1 of 3 banked).
      const keep={day:s.calls.day,kind:s.calls.kind,tier:s.calls.tier,made:s.calls.made.slice(),finished:s.calls.finished}
      s.calls.kind='boss';s.calls.tier=1;s.calls.made=[1]
      const p2=L.pill()
      Object.assign(s.calls,keep)
      need(p2&&p2.text==='Call: Bank 3 pieces from the mine · 1 of 3','HUD pill count wrong: '+(p2&&p2.text))
      need(game.ctx.goalView()[1]===offers[0].where,'goalView does not point at the call place')
      return {taken:kind,name,tier:offers[0].tier,legs:legs.map(l=>l.label),pill:pill.text,pillAfter:p2.text,where:offers[0].where,goalView:game.ctx.goalView()}
    })

    await press('doCall',async()=>{
      const money0=s.money
      const call=L.call()
      need(call&&!call.done,'no open call')
      const leg=call.legs[0]
      const detail=leg.hook==='fish'?{spot:'lake'}:leg.hook==='race'?{place:1}:leg.hook==='train'?{creek:true}:leg.hook==='sell'?{value:50}:leg.hook==='keepsake'?{first:true}:(leg.hook==='cart'||leg.hook==='bowl')?{won:true}:{}
      let guard=0
      while(s.calls.finished!==2&&guard++<10){
        game.ctx.callHook(leg.hook,1,detail);step(1)
      }
      need(s.calls.finished===2,'call did not finish on day 2: '+s.calls.finished)
      need(s.calls.done[kind]===1,'call count not saved for '+kind)
      need(s.money>money0,'call did not pay talents: '+money0+' -> '+s.money)
      need(L.pill()===null,'HUD pill should hide when the call is done')
      return {kind,call:call.text,paid:s.money-money0,done:s.calls.done[kind]}
    })

    await press('lightLamp',async()=>{
      need(L.lamp().ok===true,'lamp should be ready after the call: '+JSON.stringify(L.lamp()))
      const m0=s.money,c0=s.coal
      game.ctx.open('lamps');step(3)
      need(game.ctx.modal?.name==='lamps','lamps page did not open')
      fire('Space');step(3)
      need(s.lamps===1,'Space did not light a lamp: '+s.lamps)
      need(s.lampsDay===2,'lamp day not saved')
      need(s.money===m0-30&&s.coal===c0-2,'lamp cost wrong: '+m0+'->'+s.money+' coal '+c0+'->'+s.coal)
      const second=L.lamp()
      need(second.ok===false&&second.reason==='today','a second lamp on the same day must wait: '+JSON.stringify(second))
      return {lamps:s.lamps,money:s.money,coal:s.coal,second:second.reason}
    })

    await press('tiers',async()=>{
      s.lamps=3;s.calls.done[kind]=1
      const t1=L.tier(kind)
      need(t1===2,'3 lamps + one call done should open tier 2: '+t1)
      s.calls.done[kind]=2;s.lamps=6
      need(L.tier(kind)===3,'6 lamps should open tier 3: '+L.tier(kind))
      s.calls.done[kind]=3;s.lamps=9
      need(L.tier(kind)===4,'9 lamps should open tier 4: '+L.tier(kind))
      s.calls.done[kind]=0;s.lamps=0
      need(L.tier(kind)===1,'no lamps should give tier 1: '+L.tier(kind))
      return {tiers:[1,2,3,4]}
    })

    await press('lordsDay',async()=>{
      s.day=7;s.hour=8;s.calls.day=0;s.calls.kind='';s.lampsDay=0
      game.ctx.open('calls');step(3)
      need(game.ctx.modal?.name==='calls','calls page did not open on the Lord’s Day')
      fire('Space');step(3)
      need(s.calls.day!==7&&s.calls.kind==='','no work call may start on the Lord’s Day')
      return {day:s.day,started:s.calls.kind||null}
    })

    await press('morningCard',async()=>{
      if(game.ctx.modal)game.ctx.close()
      step(2)
      // Sleep from the cabin sets the night snapshot, bumps the day and opens
      // the night card, then Space opens the morning calls card. The six decor
      // rows sit above Sleep.
      s.day=3;s.hour=22;s.lamps=5;s.lampsDay=3
      s.calls={day:0,kind:'',tier:1,made:[],finished:3,offer:[],offerDay:0,done:{bunny:1}}
      s.faith.needs.supper=3;s.kindness={otter:{n:1,day:3}}
      game.ctx.enter('home');step(12)
      need(game.mode==='home'&&game.stage,'cabin did not open')
      for(let i=0;i<6;i++){fire('KeyS');step(1)}
      fire('Space');step(90)
      need(!game.stage,'sleep did not leave the cabin')
      need(s.day===4&&s.hour===8,'sleep did not wake on day 4 at 8: '+s.day+' '+s.hour)
      step(6)
      need(game.ctx.modal?.name==='night','night card did not open after waking: '+game.ctx.modal?.name)
      const snap=game.ctx.modal.snap||{}
      need(snap.day===3&&snap.call===1&&snap.lamp===1&&snap.gifts===2,'night numbers wrong: '+JSON.stringify(snap))
      need(Array.isArray(snap.callers)&&snap.callers.length===2&&snap.callers.every(Boolean),'night card has no tomorrow callers: '+JSON.stringify(snap.callers))
      need(snap.lord===false,'day 4 should not be the Lord’s Day')
      const night={...snap,callers:snap.callers.slice()}
      fire('Space');step(3)
      need(game.ctx.modal?.name==='calls','morning card did not open after the night card: '+game.ctx.modal?.name)
      const offered=L.offer().map(o=>o.name)
      need(JSON.stringify(offered)===JSON.stringify(night.callers),'morning offers do not match the night teaser: '+offered+' vs '+night.callers)
      game.ctx.close();step(2)
      // The Lord’s Day night teaser.
      s.day=7;s.calls.finished=7;s.calls.kind='';s.lampsDay=7;s.faith.needs={};s.kindness={}
      game.ctx.woke();step(4)
      need(game.ctx.modal?.name==='night'&&game.ctx.modal.snap?.lord===true,'Lord’s Day night teaser missing')
      const lordSnap=game.ctx.modal.snap
      game.ctx.close();step(2)
      return {day:s.day,hour:s.hour,night,offered,opened:true,lord:lordSnap.lord,lordCallers:lordSnap.callers}
    })

    await press('repeatKindness',async()=>{
      game.ctx.close();step(1)
      s.day=10;s.money=200;s.lamps=4;s.lampsDay=0;s.faith.needs.supper=1;s.kindness={}
      need(L.canAgain('supper')===true,'supper should be ready to give again')
      const m0=s.money
      const r=L.giveAgain('supper')
      need(r.ok===true,'give again failed: '+JSON.stringify(r))
      need(r.light===true,'a repeat gift should light the day’s lamp')
      need(s.lamps===5&&s.lampsDay===10,'repeat gift did not light a lamp: '+s.lamps+' day '+s.lampsDay)
      need(s.money===m0-25,'repeat gift cost wrong: '+m0+' -> '+s.money)
      need(L.canAgain('supper')===false,'supper must wait 3 days again')
      s.day=13
      need(L.canAgain('supper')===true,'supper should be ready again after 3 days')
      return {lamps:s.lamps,day:s.lampsDay,paid:m0-s.money,times:s.kindness.supper.n}
    })

    await press('oldSave',async()=>{
      const raw=JSON.parse(JSON.stringify(s))
      delete raw.calls;delete raw.lamps;delete raw.lampsDay;delete raw.kindness
      const old=L.checked(JSON.stringify(raw))
      need(old.calls&&typeof old.calls==='object'&&Array.isArray(old.calls.made),'old save got no calls object')
      need(old.lamps===0&&old.lampsDay===0,'old save got lamps')
      need(old.kindness&&typeof old.kindness==='object','old save got no kindness object')
      need(old.calls.day===0&&old.calls.finished===0,'old save calls should start clean')
      return {calls:old.calls,lamps:old.lamps,kindness:old.kindness}
    })

    await press('spanish',async()=>{
      if(game.ctx.modal){game.ctx.close();step(1)}
      s.day=2;s.money=120;s.coal=6;s.lamps=0;s.lampsDay=0;s.kindness={}
      s.calls={day:0,kind:'',tier:1,made:[1],finished:0,offer:[],offerDay:0,done:{}}
      s.faith=s.faith||{};s.faith.needs={supper:1}
      game.ctx.open('settings');step(1)
      game.ctx.modal.i=8;game.ctx.choose();step(2);game.ctx.close();step(2)
      need(document.documentElement.lang==='es','settings did not switch to Spanish: '+document.documentElement.lang)
      game.i18n.resetMissing()
      const t=new Set()
      for(const list of Object.values(L.ladder))for(const r of list){t.add(r.short);t.add(r.text);for(const leg of r.legs)t.add(leg.label)}
      for(const x of ['+25 talents','+40 talents and +1 postcard','+45 talents and +2 coal','+12 talents and +2 gems','+1 postcard',
        'Call: Serve 3 suppers · 1 of 3','Day 4 in your valley','Here is how your day went.','Call done','Calls done','Lamp lit','Lamps lit','Gift shared','Gifts shared','See today’s call','Open calls','Evening in the valley','Tomorrow’s callers: Martha and Mr. Hale.','Tomorrow is the Lord’s Day.','Tomorrow is the Lord’s Day. Rest at the cabin, worship at the Meeting House, and say a prayer.',
        'Call: Serve 3 suppers','Today’s call: Serve 3 suppers at the Welcome Table','Call done: Win a mower race at Harvest Hill',
        'Call done for Martha!   +40 talents and +1 postcard','Martha needs 1 gem for this call.','Martha needs 2 gems for this call.',
        'Needs 1 gem · You have no gem yet.','Needs 2 gems','Lamps lit: 4 of 12','3 more lamps open a new kind of call.',
        'Light today’s lamp · 30 talents + 2 coal','Lamp 4 of 12 is lit.','Give again: 25 talents','Need 15 more talents',
        'Need 1 more coal','You need 15 more talents.','You need 1 more coal.','Call 2','Call 4','First call',
        'Today’s call','Valley lamps','Lamps','Take this call','Pick one call for today.','The Lord’s Day is a rest day.',
        'Rest at the cabin, worship at the Meeting House, and say a prayer. Calls come again tomorrow.',
        'Today is your first day. The first call comes tomorrow morning.','The valley is lit! Thank you for every lamp.',
        'Another gift shared! A lamp is lit for today.','This need can be met again in a few days.',
        'The valley is lit. Every lamp is shining.','The valley is lit','The lamp is lit for today',
        'Do today’s call first','The lamp is already lit today.','Finish today’s call first.',
        'Gifts and calls light the lamps of the valley.',
        'The first lamplighter round in a hundred years. One lamp each day: 30 talents, 2 coal, and today’s call done.'])t.add(x)
      game.ctx.open('calls');step(3);game.ctx.close();step(1)
      game.ctx.open('lamps');step(3);game.ctx.close();step(1)
      game.ctx.open('today');step(3);game.ctx.close();step(1)
      game.ctx.open('faith',{page:'needs'});step(3);game.ctx.close();step(1)
      const samples={}
      for(const x of t){const q=game.i18n.tr(x);if(q!==x)samples[x]=q}
      const bad=game.i18n.missing().filter(x=>t.has(x))
      need(bad.length===0,'Spanish missing: '+JSON.stringify(bad))
      need(samples['Today’s call']&&samples['Call: Serve 3 suppers']==='Llamado: Sirve 3 cenas','sample translations wrong: '+JSON.stringify(samples['Call: Serve 3 suppers']))
      return {strings:t.size,translated:Object.keys(samples).length,missing:bad,example:samples['Call done for Martha!   +40 talents and +1 postcard']||''}
    })

    out.ok=out.errors.length===0
    out.final={day:s.day,money:s.money,coal:s.coal,lamps:s.lamps,calls:s.calls}
  }catch(e){
    out.ok=false
    if(!out.errors.length)out.errors.push('loops: '+(e&&e.message||e))
    out.failedAt=out.steps.length?out.steps[out.steps.length-1].check:'start'
    out.partial={day:s.day,money:s.money,coal:s.coal,lamps:s.lamps,calls:s.calls}
  }
  return out
})()
