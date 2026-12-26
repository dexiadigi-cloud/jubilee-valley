(async () => {
  const step = (n = 1, dt = .033) => { for (let i = 0; i < n; i++) game.step(dt) }
  game.ctx.start(); step(4); game.ctx.close(); step(4)
  const out = { stages: {}, unlocked: {}, sites: {}, anomalies: [], errors: [] }
  const actIds = ['porch','glide','stars','vinyl','onAir','vale','guide','flight','cinema','smith','popcorn','golf','pinball','freight','rescue','stage','clock','foundry','cart','diner','hall','market','lodge','wheel','mine','fish','coast','deep','race','bowl','grove','fair','museum','home']
  function cleanUp() {
    try {
      if (game.stage) { game.ctx.exit(); step(3) }
      if (game.stage) { game.hit('Escape'); step(4) }
      if (game.ctx.modal) { game.ctx.close(); step(2) }
      if (game.ctx.radioOpen) { game.hit('Escape'); step(4) }
      if (game.stage) { game.ctx.exit(); step(3) }
    } catch (e) { out.errors.push('cleanup:' + e.message) }
  }
  // Unlock project-gated content for the playtest.
  game.s.projects={orchard:true,wheel:true,bath:true}; game.s.broadcast.live=true; game.s.money=500
  for (const id of actIds) {
    cleanUp()
    try {
      game.ctx.enter(id); step(8)
      const r = game.stage ? 'stage:' + game.mode : game.ctx.modal ? 'modal:' + game.ctx.modal.name : game.ctx.radioOpen ? 'radio' : 'none'
      out.stages[id] = r
      if (game.stage) {
        for (let i = 0; i < 40; i++) {
          if (i % 5 === 0) game.hit('Space')
          if (i % 7 === 2) game.hit('KeyD')
          if (i % 7 === 5) game.hit('KeyA')
          if (i % 11 === 3) game.hit('KeyW')
          if (i % 13 === 8) game.hit('KeyS')
          game.step(.05)
        }
        if (!game.stage) out.anomalies.push(['stageClosedEarly', id])
      } else if (r === 'none' && !['porch','lodge','wheel'].includes(id)) out.anomalies.push(['notEntered', id])
    } catch (e) { out.errors.push('stage ' + id + ': ' + e.message); out.stages[id] = 'ERROR ' + e.message }
    cleanUp()
  }
  for (const id of ['porch','lodge','wheel']) {
    try {
      game.ctx.close(); game.ctx.enter(id); step(8)
      out.unlocked[id] = game.stage ? 'stage:' + game.mode : game.ctx.modal ? 'modal:' + game.ctx.modal.name : 'none'
    } catch (e) { out.errors.push('unlocked ' + id + ': ' + e.message) }
    cleanUp()
  }
  // Site interaction sweep (with projects built so all sites are live).
  for (const site of game.sites) {
    try {
      cleanUp(); game.ctx.close()
      game.s.x = site.x; game.s.z = site.y; game.world.warp(); step(4)
      const near = game.world.near?.text || null
      game.hit('Space'); step(8)
      const r = { near, result: game.stage ? 'stage:' + game.mode : game.ctx.modal ? 'modal:' + game.ctx.modal.name : game.ctx.radioOpen ? 'radio' : (game.s.x !== site.x || game.s.z !== site.y) ? 'warp' : 'none' }
      if (game.ctx.modal && ['chat'].includes(game.ctx.modal.name)) {
        game.hit('Space'); step(6)
        r.afterConfirm = game.ctx.modal ? 'modal:' + game.ctx.modal.name : game.stage ? 'stage:' + game.mode : 'closed'
      }
      if (!near || r.result === 'none') out.anomalies.push(['site', site.id, r])
      out.sites[site.id] = r.result + (r.afterConfirm ? '→' + r.afterConfirm : '')
    } catch (e) { out.errors.push('site ' + site.id + ': ' + e.message); out.sites[site.id] = 'ERROR' }
  }
  cleanUp()
  return out
})()
