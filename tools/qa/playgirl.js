// Scripted child persona full playtest: Girl look ("Ava, age 7").
// Not a real child. It plays the title, day 1, the family pack, the main
// activities, sleep to day 2 and a save check, then sweeps all stages.
(async () => {
  const TARGET='girl',PERSONA='Ava, age 7, plays as Girl',HAIR0=3
  const step=(n=1,dt=.033)=>{for(let i=0;i<n;i++)game.step(dt)}
  const fire=k=>{game.hit(k);step(1)}
  const out={persona:PERSONA,checks:{},errors:[]}
  let prints=0;window.print=()=>{prints++}
  const sheet=()=>((document.getElementById('print-sheet')||{}).innerHTML)||''
  const click=(x,y)=>{
    const c=document.getElementById('hud'),b=c.getBoundingClientRect()
    c.setPointerCapture=()=>{}
    const ev=(t,C)=>c.dispatchEvent(new C(t,{clientX:b.left+x*b.width/1280,clientY:b.top+y*b.height/720,pointerId:77,pointerType:'mouse',button:0,bubbles:true}))
    ev('pointerdown',PointerEvent);step(2);ev('pointerup',PointerEvent);step(3)
  }
  const run=async(name,fn)=>{try{out.checks[name]=await fn()}catch(e){out.errors.push(name+': '+(e&&e.stack||e))}}
  const s=game.s
  step(3)

  await run('title',async()=>{
    const r={startsAs:s.look,seen:[s.look]}
    if(s.look===TARGET){for(let i=0;i<4;i++){click(570,666);r.seen.push(s.look)}}
    else{for(let i=0;i<6&&s.look!==TARGET;i++){click(570,666);r.seen.push(s.look)}}
    r.look=s.look;r.onTarget=s.look===TARGET;r.hair=s.hair;r.defaultHairOk=s.hair===HAIR0;r.intro=game.ctx.intro
    return r
  })

  await run('welcome',async()=>{
    const r={}
    fire('Space');step(3)
    r.started=!game.ctx.intro
    r.welcome={name:game.ctx.modal?.name,title:game.ctx.modal?.title,text:(game.ctx.modal?.text||'').slice(0,70)}
    let n=0
    while(game.ctx.modal&&n<6){fire('Space');step(2);n++}
    r.pressesToClose=n;r.closed=!game.ctx.modal;r.welcomed=!!s.flags.welcomed
    try{r.savedLook=JSON.parse(localStorage.getItem('jubilee.valley.5')||'{}').look}catch{r.savedLook=null}
    r.zone=game.world.zone
    return r
  })

  await run('firstDay',async()=>{
    const r={}
    const a=[+s.x.toFixed(2),+s.z.toFixed(2)]
    game.hold('KeyW');step(14);game.up('KeyW');step(2)
    r.walk={from:a,to:[+s.x.toFixed(2),+s.z.toFixed(2)],moved:!!s.flags.moved}
    let tries=0
    while(game.world.near&&tries<5){const k=tries%2?'KeyA':'KeyD';game.hold(k);step(10);game.up(k);step(2);tries++}
    r.beforeJump={near:game.world.near?.text||null}
    fire('Space')
    r.jump={jumping:game.world.jumping,jumpFlag:!!s.flags.jumped}
    step(35)
    const f0=Object.keys(s.friends||{}).length
    game.act({kind:'villager',extra:1});step(3)
    r.greet={who:game.ctx.modal?.title,text:(game.ctx.modal?.text||'').slice(0,70)}
    let n=0
    while(game.ctx.modal&&n<8){fire('Space');step(2);n++}
    r.greet.presses=n;r.greet.friends=Object.keys(s.friends||{}).length-f0
    game.ctx.open('journal');step(3)
    const tabs=[game.ctx.modal?.tab??0]
    for(let i=0;i<3;i++){fire('KeyD');tabs.push(game.ctx.modal?.tab)}
    r.journal={tabs}
    step(2);game.ctx.close();step(2)
    fire('KeyI');step(2)
    r.journal.reopenTab=game.ctx.modal?.tab??0
    game.ctx.close();step(2)
    game.ctx.open('today');step(4)
    r.today=game.ctx.modal?.name
    game.ctx.close();step(2)
    r.goal=game.ctx.goal()
    return r
  })

  await run('storyHall',async()=>{
    const r={}
    fire('KeyC');step(45)
    if(!game.stage)throw Error('Story Hall did not open: modal='+(game.ctx.modal?.name||'none')+' mode='+game.mode)
    r.mode=game.stage.mode;r.cards=game.stage.cards.length
    r.seenBefore=Object.keys(s.show?.seen||{}).length
    fire('Space');step(12)
    r.first={mode:game.stage.mode,index:game.stage.index,title:game.stage.deck?.title,ref:game.stage.deck?.ref}
    fire('KeyN');step(4);r.notes=!!game.stage.notes
    fire('KeyN');step(3);r.notesOff=!game.stage.notes
    let p0=prints;fire('KeyP');step(4)
    r.printSheet=prints>p0&&/Creation/.test(sheet())&&sheet().length>400
    fire('Space');step(10)
    r.next={title:game.stage.deck?.title,ref:game.stage.deck?.ref}
    fire('KeyM');step(8)
    r.backToLobby=game.stage.mode
    if(game.stage){fire('Escape');step(10)}
    r.closed=!game.stage;r.modeNow=game.mode
    if(game.ctx.modal){r.leftoverModal=game.ctx.modal.name;game.ctx.close();step(2)}
    r.seen=Object.keys(s.show?.seen||{}).length
    r.firstDayFlags={moved:!!s.flags.moved,jumped:!!s.flags.jumped,friends:Object.keys(s.friends||{}).length,seen:Object.keys(s.show?.seen||{}).length}
    return r
  })

  await run('photoAlbum',async()=>{
    const r={},before=(s.faith.postcards||[]).length
    if(game.ctx.modal){game.ctx.close();step(2)}
    if(game.stage){game.ctx.exit();step(8)}
    fire('KeyP');step(4)
    r.studio=game.ctx.modal?.name
    game.hold('KeyD');step(8);game.up('KeyD');step(2)
    fire('Space');step(8)
    r.postcards=(s.faith.postcards||[]).length-before
    r.lastPostcard=(s.faith.postcards||[]).slice(-1)[0]||null
    r.studioClosed=!game.ctx.modal
    if(game.ctx.modal?.name==='photo'){r.studioStayedOpen=true;fire('Escape');step(3)}
    game.ctx.open('album');step(5)
    r.album=game.ctx.modal?.name
    let p0=prints;fire('KeyP');step(4);r.albumPrint=prints>p0&&/postcard/i.test(sheet())
    p0=prints;fire('KeyW');step(4);r.weekSheet=prints>p0&&/week in the valley/i.test(sheet())
    fire('KeyC');step(4);r.pick=!!game.ctx.modal?.pick
    p0=prints;fire('Space');step(4);r.coloring=prints>p0&&/<img/i.test(sheet())
    r.sheetLen=sheet().length
    fire('Escape');step(2)
    if(game.ctx.modal)fire('Escape');step(3)
    r.closed=!game.ctx.modal
    return r
  })

  await run('meetingHouse',async()=>{
    const r={}
    game.ctx.close();step(2)
    game.world.warp('union');step(6)
    r.near=game.world.near?.text||null
    fire('Space');step(5)
    r.door={modal:game.ctx.modal?.name,page:game.ctx.modal?.page}
    if(game.ctx.modal?.name!=='faith'){game.ctx.open('faith',{page:'hub'});step(4)}
    r.moneyBefore=s.money
    game.ctx.open('faith',{page:'needs'});step(5)
    click(1059,171);step(5)
    r.giving={supper:s.faith.needs?.supper===s.day,moneyAfter:s.money,gave:s.faith.giving}
    game.ctx.open('faith',{page:'prayer'});step(5)
    click(201,509);step(8)
    r.editorOpen=!!document.getElementById('jv-prayer-editor')
    const ta=document.getElementById('prayer-text')
    if(ta){ta.value='Thank you for my family and the warm sun.';document.getElementById('prayer-save').click();step(5)}
    r.prayers=(s.faith.prayers||[]).length
    r.editorClosed=!document.getElementById('jv-prayer-editor')
    game.ctx.open('faith',{page:'worship'});step(5)
    for(let i=0;i<5;i++){click(1081,600);step(4)}
    r.worship={day:s.faith.lastWorshipDay,onDay:s.faith.lastWorshipDay===s.day,wstep:game.ctx.modal?.wstep,wdone:!!game.ctx.modal?.wdone}
    game.ctx.open('faith',{page:'fruit'});step(5);r.fruitPage=game.ctx.modal?.page
    game.ctx.open('faith',{page:'grownups'});step(5);r.grownups=game.ctx.modal?.page
    let p0=prints;fire('KeyP');step(4);r.progressPrint=prints>p0&&/Progress/i.test(sheet())
    p0=prints;fire('KeyW');step(4);r.lessonPrint=prints>p0&&/Week 1/i.test(sheet())
    fire('KeyD');step(3);r.week=game.ctx.modal?.week
    fire('KeyH');step(4);r.guide=!!game.ctx.modal?.guide
    fire('KeyH');step(3)
    game.ctx.open('faith',{page:'hymns'});step(5);r.hymns=game.ctx.modal?.page
    game.ctx.open('faith',{page:'verses'});step(5);r.verses=game.ctx.modal?.page
    game.ctx.close();step(4)
    // Back outside: no Grace story pops up at the door. It waits for a short
    // walk and a few seconds, then opens on its own.
    r.outside={modal:game.ctx.modal?.name||null,page:game.ctx.modal?.page||null,scene:game.ctx.modal?.scene||null}
    let walked=0
    for(const k of ['KeyS','KeyW','KeyD','KeyA']){
      if(walked>8)break
      const x0=s.x,z0=s.z
      game.hold(k)
      for(let i=0;i<45;i++){step(1);walked+=.033;if(game.ctx.modal)break}
      game.up(k);step(1)
      if(Math.hypot(s.x-x0,s.z-z0)>.6)break
    }
    for(let i=0;i<180&&!game.ctx.modal;i++)step(1)
    r.graceAuto={modal:game.ctx.modal?.name||null,page:game.ctx.modal?.page||null,scene:game.ctx.modal?.scene||null,walked:+walked.toFixed(1)}
    r.letterHint=game.storyHint?game.storyHint():null
    if(r.letterHint){game.ctx.open('faith',{page:'story',scene:r.letterHint});step(5)}
    let sp=0
    while(game.ctx.modal&&sp<16){fire('Space');step(2);sp++}
    r.outsidePresses=sp
    if(game.ctx.modal){game.ctx.close();step(2)}
    // A later grace scene does not open on its own. The HUD shows a hint.
    for(const k of ['KeyS','KeyW','KeyD','KeyA']){
      const x0=s.x,z0=s.z
      game.hold(k)
      for(let i=0;i<150&&!game.ctx.modal;i++)step(1)
      game.up(k);step(1)
      if(Math.hypot(s.x-x0,s.z-z0)>.6)break
    }
    for(let i=0;i<120&&!game.ctx.modal;i++)step(1)
    r.laterAuto=game.ctx.modal?.name||null
    r.storyHint=game.storyHint?game.storyHint():null
    r.beforeMartha={modal:game.ctx.modal?.name||null,mode:game.mode}
    r.graceStory=s.faith.story||{}
    game.act({kind:'villager',extra:9});step(5)
    r.martha={name:game.ctx.modal?.name||null,title:game.ctx.modal?.title||null,text:(game.ctx.modal?.text||'').slice(0,90)}
    let n=0
    while(game.ctx.modal&&n<10){fire('Space');step(2);n++}
    r.martha.presses=n;r.marthaThanks=!!s.flags.needThanks_supper
    r.afterMartha={modal:game.ctx.modal?.name||null}
    return r
  })

  await run('familyNight',async()=>{
    const r={steps:[]}
    if(game.ctx.modal){game.ctx.close();step(2)}
    if(game.stage||game.mode){game.ctx.exit();step(10)}
    game.ctx.open('familynight');step(5)
    r.open=game.ctx.modal?.name
    for(let i=0;i<6;i++){
      r.steps.push(game.ctx.modal?.step)
      if(i===1){const p=prints;fire('KeyP');step(4);r.printed=prints>p&&/Family night/i.test(sheet())}
      fire('Space');step(3)
    }
    r.nights=s.flags.familyNights;r.day=s.flags.familyNightDay===s.day;r.closed=!game.ctx.modal
    return r
  })

  await run('activities',async()=>{
    const r={}
    if(game.ctx.modal){game.ctx.close();step(2)}
    if(game.stage||game.mode){game.ctx.exit();step(10)}
    const m0=s.money;game.act({id:'gift',kind:'gift'});step(4)
    r.gift={gained:s.money-m0,giftDay:s.giftDay===s.day}
    game.ctx.enter('kitchen');step(7)
    r.kitchen={mode:game.mode,kind:game.stage?.kind,sel:game.stage?.sel}
    const km0=s.money;game.hit('Space');step(3)
    let steps=0
    for(let i=0;i<5;i++){game.hit('Space');step(3);steps=Math.max(steps,game.stage?.step??0)}
    r.kitchen.steps=steps;r.kitchen.done=!!game.stage?.done;r.kitchen.gained=s.money-km0;r.kitchen.day=s.flags.kitchenDay===s.day;r.kitchen.postcard=(s.faith.postcards||[]).some(p=>/Kitchen/.test(p.zone||''))
    game.hit('Space');step(10)
    r.kitchen.closed=!game.stage
    game.ctx.enter('train');step(7)
    r.train={mode:game.mode,stop:game.stage?.stop?.name}
    game.hit('KeyD');step(2);r.train.nextStop=game.stage?.stop?.name
    const tm0=s.money;game.hit('Space');step(14)
    r.train.hop={mode:game.mode,rides:s.flags.expressRides,gained:s.money-tm0,postcard:(s.faith.postcards||[]).some(p=>p.zone==='Jubilee Express')}
    game.ctx.enter('rescue');step(7)
    r.rescue={mode:game.mode}
    game.hit('Space');step(5)
    r.rescue.owned=(s.pets.owned||[]).slice();r.rescue.active=s.pets.active
    game.hit('KeyS');step(2);game.hit('KeyS');step(2)
    game.hit('Space');step(4)
    r.rescue.fetchStarted=!!game.stage?.fetch
    let throws=0,guard=0
    while(throws<3&&guard++<500){const f=game.stage?.fetch;if(!f)break;if(Math.abs(f.meter-.5)<.1){game.hit('Space');step(1);throws++}else step(1,.016)}
    const pet=s.pets.active
    r.rescue.fetch={throws,done:!game.stage?.fetch,played:s.pets.played[pet]===s.day,bond:s.pets.bond[pet]}
    game.ctx.exit();step(10)
    r.rescue.closed=!game.stage
    return r
  })

  await run('wardrobe',async()=>{
    const r={}
    if(game.ctx.modal){game.ctx.close();step(2)}
    game.ctx.open('wardrobe');step(5)
    r.open=game.ctx.modal?.name;r.start={look:s.look,hair:s.hair,outfit:s.outfit,tint:s.tint,hat:s.hat}
    const h0=s.hair,o0=s.outfit,t0=s.tint,hb=s.hat
    fire('KeyS');step(2);fire('KeyD');step(4);r.hairChanged=s.hair!==h0
    fire('KeyS');step(2);fire('KeyD');step(4);r.outfitChanged=s.outfit!==o0
    fire('KeyS');step(2);fire('KeyD');step(4);r.tintChanged=s.tint!==t0
    fire('KeyS');step(2);fire('KeyD');step(4);r.hatChanged=s.hat!==hb
    for(let i=0;i<3;i++){fire('KeyW');step(1)}
    fire('KeyA');step(3)
    for(let i=0;i<3;i++){fire('KeyS');step(1);fire('KeyA');step(3)}
    r.restored={hair:s.hair===h0,outfit:s.outfit===o0,tint:s.tint===t0,look:s.look===TARGET}
    fire('Escape');step(4)
    r.closed=!game.ctx.modal
    return r
  })

  await run('sleepNextDay',async()=>{
    const r={day0:s.day,hour0:+s.hour.toFixed(2)}
    if(game.ctx.modal){game.ctx.close();step(2)}
    if(game.stage||game.mode){game.ctx.exit();step(10)}
    game.world.warp('home');step(6)
    r.near=game.world.near?.text||null
    fire('Space');step(12)
    r.mode=game.mode
    if(game.mode!=='home'){game.ctx.enter('home');step(12)}
    for(let i=0;i<6;i++){fire('KeyS');step(1)}
    fire('Space');step(55)
    r.dayAfter=s.day;r.hourAfter=+s.hour.toFixed(2);r.stageAfter=game.stage?game.mode:null
    step(8)
    r.backInWorld=!game.stage
    game.save()
    let saved=null
    try{saved=JSON.parse(localStorage.getItem('jubilee.valley.5')||'null')}catch{}
    r.saved=saved?{day:saved.day,look:saved.look,hair:saved.hair,outfit:saved.outfit,postcards:(saved.faith?.postcards||[]).length,stories:Object.keys(saved.show?.seen||{}).length,prayers:(saved.faith?.prayers||[]).length,friends:Object.keys(saved.friends||{}).length}:null
    const m0=s.money;game.act({id:'gift',kind:'gift'});step(4)
    r.day2Gift={gained:s.money-m0,giftDay:s.giftDay===s.day}
    return r
  })

  await run('allStages',async()=>{
    const r={ok:[],bad:[]}
    const actIds=['porch','glide','stars','vinyl','onAir','vale','guide','flight','cinema','smith','popcorn','golf','pinball','freight','rescue','stage','clock','foundry','cart','diner','hall','market','lodge','wheel','mine','fish','coast','deep','race','bowl','grove','fair','museum','home']
    const clean=()=>{try{if(game.stage){game.ctx.exit();step(4)}if(game.stage){fire('Escape');step(4)}if(game.ctx.modal){game.ctx.close();step(2)}if(game.ctx.radioOpen){fire('Escape');step(3)}if(game.stage){game.ctx.exit();step(3)}}catch(e){r.bad.push('clean:'+e.message)}}
    s.projects={orchard:true,wheel:true,bath:true};s.broadcast.live=true;s.money=500
    clean()
    for(const id of actIds){
      clean()
      try{
        game.ctx.enter(id);step(10)
        const was=game.stage?('stage:'+game.mode):game.ctx.modal?('modal:'+game.ctx.modal.name):game.ctx.radioOpen?'radio':'none'
        if(was==='none'&&!['porch','lodge','wheel'].includes(id))r.bad.push(id+':'+was);else r.ok.push(id+':'+was)
        if(game.stage){for(let i=0;i<12;i++){if(i%4===0)game.hit('Space');if(i%5===2)game.hit('KeyD');if(i%7===4)game.hit('KeyW');step(.05)}if(!game.stage)r.bad.push(id+':closedEarly')}
      }catch(e){r.bad.push(id+':'+e.message)}
    }
    clean()
    return {entered:r.ok.length,bad:r.bad,list:r.ok}
  })

  out.prints=prints
  return out
})()
