(async () => {
  const step = (n = 1, dt = .033) => { for (let i = 0; i < n; i++) game.step(dt) }
  const out = {}
  game.ctx.start(); step(4); game.ctx.close(); step(4)
  // Walkability of the new spots: can() plus a coarse flood fill from START.
  const spots = { gift: [3.6, 1.2], kitchen: [-3.6, 1.6], depot: [-12.6, 20.24] }
  out.can = {}
  for (const [k, [x, z]] of Object.entries(spots)) {
    const ok = game.world.can(x, z)
    let near = false
    for (let a = 0; a < 8 && !near; a++) near = game.world.can(x + Math.cos(a * .785) * .5, z + Math.sin(a * .785) * .5)
    out.can[k] = { can: ok, near }
  }
  const seen = new Set(), key = (x, z) => Math.round(x) + ',' + Math.round(z)
  const q = [[1, 2]], start = game.s.x, startZ = game.s.z
  q[0] = [Math.round(start), Math.round(startZ)]
  seen.add(key(start, startZ))
  let head = 0
  while (head < q.length && q.length < 12000) {
    const [x, z] = q[head++]
    for (const [dx, dz] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      const nx = x + dx, nz = z + dz
      if (nx < -57 || nx > 57 || nz < -37 || nz > 47) continue
      const k = key(nx, nz)
      if (seen.has(k)) continue
      if (!game.world.can(nx, nz)) continue
      seen.add(k); q.push([nx, nz])
    }
  }
  out.reach = {}
  for (const [k, [x, z]] of Object.entries(spots)) {
    let best = Infinity
    for (const s of seen) { const [a, b] = s.split(',').map(Number); const d = Math.hypot(a - x, b - z); if (d < best) best = d }
    out.reach[k] = +best.toFixed(2)
  }
  // Daily gift: one per day, adds talents and confetti.
  const m0 = game.s.money
  game.act({ id: 'gift', kind: 'gift' }); step(2)
  out.gift = { gained: game.s.money - m0, giftDay: game.s.giftDay, day: game.s.day }
  const m1 = game.s.money
  game.act({ id: 'gift', kind: 'gift' }); step(2)
  out.giftAgain = { gained: game.s.money - m1 }
  // Story Hall: reward every 3 stories, critters counted.
  game.ctx.cinema(); step(30)
  const st = () => game.stage
  out.storyCards = st().cards.length
  out.storyCritters = st().cards.filter(d => d.critter).length
  const sm0 = game.s.money
  for (let i = 0; i < 25; i++) { st().playItem(i); step(2) }
  out.stories = {
    seen: Object.keys(game.s.show.seen || {}).length,
    flags: ['story3', 'story6', 'story9', 'story12', 'story15', 'story18', 'story21', 'story23', 'story25'].map(f => !!game.s.flags[f]),
    gained: game.s.money - sm0
  }
  game.ctx.exit(); step(8)
  // Jubilee Express: pick a stop, hop off, first-ride gift and postcard.
  game.ctx.enter('train'); step(5)
  out.train = { mode: game.mode, stop: st()?.stop?.name }
  game.hit('KeyD'); step(1)
  out.train2 = st()?.stop?.name
  const tm0 = game.s.money
  game.hit('Space'); step(10)
  out.trainHop = { mode: game.mode, express: !!game.s.flags.express, rides: game.s.flags.expressRides, gained: game.s.money - tm0, x: +game.s.x.toFixed(1), z: +game.s.z.toFixed(1), postcard: (game.s.faith.postcards || []).some(p => p.zone === 'Jubilee Express') }
  // Valley Kitchen solo: pick a recipe (A/D + Space), five presses finish it, postcard and daily talents.
  game.ctx.enter('kitchen'); step(5)
  out.kitchen = { mode: game.mode, kind: st()?.kind, steps: 0, picking: !!st()?.picking, sel: st()?.sel }
  game.hit('KeyD'); step(2); out.kitchen.picked = st()?.sel
  game.hit('KeyA'); step(2); out.kitchen.back = st()?.sel
  const km0 = game.s.money
  game.hit('Space'); step(2); out.kitchen.started = st()?.picking === false
  for (let i = 0; i < 5; i++) { game.hit('Space'); step(2); out.kitchen.steps = Math.max(out.kitchen.steps, st()?.step ?? 0) }
  out.kitchenDone = { done: !!st()?.done, flag: game.s.flags.kitchen, reward: game.s.money - km0, day: game.s.flags.kitchenDay, postcard: (game.s.faith.postcards || []).some(p => p.zone === 'Valley Kitchen · Apple pie') }
  game.hit('Space'); step(8)
  out.kitchenExit = { mode: game.mode }
  // Lantern Rescue fetch game: three timed throws, daily heart.
  game.s.pets.owned = [0]; game.s.pets.active = 0
  game.ctx.enter('rescue'); step(5)
  game.hit('KeyS'); step(1); game.hit('KeyS'); step(1)
  game.hit('Space'); step(2)
  out.fetchStart = { active: !!st().fetch }
  let throws = 0, guard = 0
  while (throws < 3 && guard++ < 400) {
    const f = st().fetch
    if (!f) break
    if (Math.abs(f.meter - .5) < .1) { game.hit('Space'); step(1); throws++ } else step(1, .016)
  }
  out.fetch = { throws, active: !!st().fetch, played: game.s.pets.played[0] === game.s.day, bond: game.s.pets.bond[0] }
  game.ctx.exit(); step(8)
  // Salt Mine: upgraded pick, helper mole and geode code run without errors.
  game.s.pick = 3; game.s.forge.pick = true
  game.ctx.enter('mine'); step(40)
  out.mine = { mode: game.mode, depth: game.s.mine.depth }
  game.ctx.exit(); step(8)
  // Freight stage opens with 15 yards.
  game.ctx.enter('freight'); step(8)
  out.freight = { mode: game.mode }
  game.ctx.exit(); step(8)
  // Celebration + seasonal overlay draw on the HUD pass.
  game.ctx.celebrate('Test celebration'); step(10)
  out.celebrate = { ok: true, toast: game.ctx.modal === null }
  out.errors = 'none thrown'
  return out
})()
