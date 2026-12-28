// Scripted full-campaign route from a new save to the Story Hall premiere.
// Plays the real route with keys: read a story, take Caleb's work order,
// solve Enoch's lens and dig five coal, win the popcorn reel, forge the
// story lantern, open the Story Hall and get the deed.
(async () => {
  const step=(n=1,dt=.033)=>{for(let i=0;i<n;i++)game.step(dt)}
  const fire=k=>{game.hit(k);step(1)}
  const wait=cond=>{let i=0;while(!cond()&&i<500){step(1);i++}return i}
  const s=game.s, out={steps:[],errors:[],goals:[]}
  const goal=()=>game.ctx.goal()
  const log=(name,data)=>{out.steps.push({name,...data})}
  const need=(ok,msg)=>{if(!ok)throw Error(msg)}
  const press=async(name,fn)=>{
    try{const r=await fn();log(name,r||{ok:true})}
    catch(e){out.errors.push(name+': '+(e&&e.message||e));throw e}
  }
  try{
    step(3)

    await press('start',async()=>{
      need(game.ctx.intro,'new game should show the title')
      out.goals.push(goal())
      fire('Space');step(3)
      let n=0;while(game.ctx.modal&&n<8){fire('Space');step(2);n++}
      need(!game.ctx.intro,'title did not start')
      need(!game.ctx.modal,'welcome did not close')
      // A little free roam before the route.
      const x0=s.x,z0=s.z
      game.hold('KeyW');step(10);game.up('KeyW');step(2)
      const moved=Math.hypot(s.x-x0,s.z-z0)>.2
      fire('Space');step(2);const jumped=!!game.world.jumping;step(25)
      need(moved,'walk did not move the player')
      game.ctx.open('journal');step(4)
      need(game.ctx.modal?.name==='journal','journal did not open')
      game.ctx.close();step(3)
      return {day:s.day,moved,jumped,welcome:true,goal:goal()}
    })

    await press('storyHallStory',async()=>{
      game.ctx.enter('cinema');step(12)
      need(game.mode==='cinema'&&game.stage,'Story Hall did not open')
      need(game.stage.mode==='lobby','Story Hall should open on the lobby')
      fire('Space');step(5)
      need(game.stage.mode==='movie','story did not start')
      const deck=game.stage.deck
      need(deck?.title==='Creation','first story should be Creation: '+deck?.title)
      need(!!s.show.seen?.[0],'opened story should be marked seen')
      step(70)
      need(game.stage.deck.progress>1.5,'reading progress did not move')
      fire('KeyM');step(5)
      need(game.stage.mode==='lobby','M did not return to the lobby')
      fire('Escape');wait(()=>!game.stage);step(6)
      need(!game.stage,'Story Hall did not close')
      // After the first story a one-time Valley Tour card opens. Pick Not now.
      step(4)
      let offer=null
      if(game.ctx.modal?.name==='chat'){
        offer={title:game.ctx.modal.title,text:game.ctx.modal.text,actions:(game.ctx.modal.actions||[]).map(a=>a.label)}
        fire('Escape');step(3)
      }
      need(!game.ctx.modal,'Valley Tour card did not close')
      const g=goal();out.goals.push(g)
      need(g[0]==='Meet Caleb the blacksmith','goal after story should be Caleb: '+g[0])
      return {story:deck.title,seen:Object.keys(s.show.seen).length,goal:g,offer}
    })

    await press('calebWorkOrder',async()=>{
      game.ctx.enter('smith');step(12)
      need(game.stage?.mode==='offer','Caleb should offer the work order')
      fire('Space');step(5)
      need(s.show.started===true,'work order was not accepted')
      need(game.stage.mode==='list','forge should show the work order list')
      const g=goal();out.goals.push(g)
      need(g[0]==='Find Enoch by the mine entrance','goal after accepting should be Enoch: '+g[0])
      // Space on the missing lens row sends the player to Salt Mine.
      fire('Space');wait(()=>!game.stage);step(8)
      need(!game.stage,'could not leave the forge for the mine')
      return {started:s.show.started,goal:g}
    })

    await press('mineLensAndCoal',async()=>{
      game.ctx.enter('mine');step(12)
      need(game.mode==='mine'&&game.stage,'Salt Mine did not open')
      // Walk right from the entrance to Enoch's lens booth.
      game.hold('KeyD');step(28);game.up('KeyD');step(3)
      need(game.stage.actionLabel==='Focus','Enoch’s lens booth was not in reach: '+game.stage.actionLabel)
      fire('Space');step(2)
      need(game.stage.lensStep===0,'lens puzzle did not start: '+game.stage.lensStep)
      for(const k of ['KeyD','KeyD','Space','KeyA','Space','KeyA','KeyA','KeyA','Space']){fire(k);step(2)}
      need(s.show.lens===true,'lens puzzle did not award the lens')
      need(game.stage.lensStep===3,'lens puzzle should be on its last step: '+game.stage.lensStep)
      fire('Space');step(3)
      need(game.stage.lensStep===-1,'lens puzzle did not close')
      // Dig around the gallery until the bag has five coal.
      const dirs=['KeyW','KeyA','KeyS','KeyD']
      let it=0
      game.hold('Space')
      while((s.mine.bag?.coal||0)<5&&it<60){
        const k=dirs[it%4]
        game.hold(k);step(35);game.up(k);step(3);it++
      }
      game.up('Space')
      const bag=s.mine.bag?.coal||0
      need(bag>=5,'only dug '+bag+' coal in the mine')
      fire('Escape');wait(()=>!game.stage);step(8)
      need(!game.stage,'mine did not close on Esc')
      need(s.coal>=5,'banked coal is too low: '+s.coal)
      const g=goal();out.goals.push(g)
      need(g[0]==='Win the popcorn stand reel','goal after lens and coal should be the reel: '+g[0])
      return {lens:s.show.lens,bagCoal:bag,coal:s.coal,digLoops:it,goal:g}
    })

    await press('popcornReel',async()=>{
      game.ctx.enter('popcorn');step(12)
      need(game.mode==='popcorn'&&game.stage,'popcorn cart did not open')
      need(game.stage.mode==='ready','popcorn should start on the ready screen')
      const rounds=[]
      let round=0
      while(!s.show.reel&&round<5){
        if(game.stage.mode==='ready'){fire('Space');step(2)}
        else if(game.stage.mode==='results'){step(25);fire('Space');step(3)}
        let dir=null,guard=0
        while(game.stage.mode==='play'&&guard++<1200){
          const g=game.stage.run
          let best=null,bt=99
          for(const p of g.pieces){
            if(p.kind===0)continue
            const disc=p.vy*p.vy+2*16.8*(p.y-1.802)
            if(disc<0)continue
            const t=(p.vy+Math.sqrt(disc))/16.8
            if(t>=0&&t<bt){bt=t;best=p}
          }
          let want=null
          if(best){const dx=best.x+best.vx*bt-g.x;if(Math.abs(dx)>.55)want=dx>0?'KeyD':'KeyA'}
          if(want!==dir){if(dir)game.up(dir);if(want)game.hold(want);dir=want}
          step(1)
        }
        if(dir)game.up(dir)
        round++
        rounds.push({score:game.stage.run?.score||0,reel:!!s.show.reel,mode:game.stage.mode})
        step(20)
        if(!s.show.reel&&game.stage.mode==='results'){step(25);fire('Space');step(3)}
      }
      need(s.show.reel===true,'popcorn reel not won: '+JSON.stringify(rounds))
      fire('Escape');wait(()=>!game.stage);step(8)
      need(!game.stage,'popcorn cart did not close')
      const g=goal();out.goals.push(g)
      need(g[0]==='Build the story lantern','goal after reel should be the lantern: '+g[0])
      return {rounds,reel:s.show.reel,best:s.show.popcornBest,goal:g}
    })

    await press('buildStoryLantern',async()=>{
      game.ctx.enter('smith');step(12)
      need(game.stage?.mode==='list','Caleb should show the finished work order')
      fire('Space');step(5)
      need(game.stage.mode==='forge','forge did not start')
      const coal0=s.coal
      let guard=0
      while(game.stage.strikes<3&&guard++<1800){
        if(game.stage.ready)fire('Space');else step(1,.016)
        if(game.stage.mode==='reveal')break
      }
      need(s.show.built===true,'story lantern was not built')
      need(game.stage.mode==='reveal','forge should show the reveal')
      need(s.coal===coal0-5,'forge should use five coal: '+coal0+' -> '+s.coal)
      step(35)
      fire('Space');wait(()=>!game.stage);step(8)
      need(!game.stage,'forge did not ride to the Story Hall')
      const g=goal();out.goals.push(g)
      need(g[0]==='Open the Story Hall','goal after building should be the Story Hall: '+g[0])
      return {strikes:3,built:s.show.built,coal:s.coal,goal:g}
    })

    await press('premiere',async()=>{
      game.ctx.enter('cinema');step(8)
      need(game.mode==='cinema'&&game.stage,'Story Hall premiere did not open')
      need(game.stage.mode==='opening','Story Hall should open with the premiere')
      const g=goal();out.goals.push(g)
      need(g[0]==='Open the Story Hall','goal at the premiere should be the Story Hall: '+g[0])
      wait(()=>game.stage.mode==='award')
      need(game.stage.mode==='award','premiere did not reach the award screen')
      need(s.show.premiere===true,'premiere flag not set')
      need(s.flags.deed===true,'cabin deed flag not set')
      need(s.show.premiereDay===s.day,'premiere day not recorded')
      step(5)
      fire('Space');step(4)
      need(game.stage.mode==='lobby','Space on the award should return to the lobby')
      fire('Escape');wait(()=>!game.stage);step(8)
      need(!game.stage,'Story Hall did not close after the premiere')
      game.save()
      let saved=null
      try{saved=JSON.parse(localStorage.getItem('jubilee.valley.5')||localStorage.getItem('jubilee.valley.1')||'null')}catch{}
      // The save key depends on the active profile; find any Jubilee save.
      if(!saved&&typeof localStorage!=='undefined'){
        for(let i=0;i<localStorage.length;i++){
          const k=localStorage.key(i)
          if(k&&k.startsWith('jubilee.valley.')&&!/slot/.test(k)){
            try{const v=JSON.parse(localStorage.getItem(k));if(v&&v.show)saved=v}catch{}
          }
        }
      }
      need(!!saved,'save was not written')
      need(saved.show?.premiere===true&&saved.flags?.deed===true,'saved game lost the premiere or deed')
      need(saved.show?.built===true&&saved.show?.lens===true&&saved.show?.reel===true,'saved game lost a story lantern part')
      out.final={goal:goal(),money:s.money,coal:s.coal,gems:s.gems,day:s.day,stories:Object.keys(s.show.seen||{}).length,premiereDay:s.show.premiereDay,deed:s.flags.deed,built:s.show.built}
      return {award:true,premiereDay:s.show.premiereDay,deed:s.flags.deed,goalBefore:g,goalAfter:goal(),savedOk:true}
    })

    out.ok=out.errors.length===0
    out.goals=out.goals.map(g=>g[0])
  }catch(e){
    out.ok=false
    if(!out.errors.length)out.errors.push('campaign: '+(e&&e.message||e))
    out.failedAt=out.steps.length?out.steps[out.steps.length-1].name:'start'
    out.partial={day:s.day,show:s.show,money:s.money,coal:s.coal,goal:goal()}
  }
  return out
})()
