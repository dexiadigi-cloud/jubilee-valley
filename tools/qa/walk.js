(async () => {
  const step = (n = 1, dt = .033) => { for (let i = 0; i < n; i++) game.step(dt) }
  game.ctx.start(); step(4); game.ctx.close(); step(4)
  const out = {}
  // Springs front: walk straight from the west to the east past the building.
  game.s.x = 98.5; game.s.z = -1.1; game.world.warp(); step(3)
  const x0 = game.s.x
  for (let i = 0; i < 200; i++) { game.hold('KeyD'); game.step(.033) }
  game.up('KeyD'); step(2)
  out.springsWalk = { from: x0, to: +game.s.x.toFixed(2), passed: game.s.x > 116 }
  // Springs approach: walk straight north from the south yard to the door point.
  game.s.x = 108; game.s.z = 1.8; game.world.warp(); step(3)
  for (let i = 0; i < 60; i++) { game.hold('KeyW'); game.step(.033) }
  game.up('KeyW'); step(3)
  out.springsDoor = { x: +game.s.x.toFixed(2), z: +game.s.z.toFixed(2), near: game.world.near?.id || null }
  // All pickups and crop plots reachable on the surface.
  const spots = {
    caches: [[-53,-22],[5,-32],[54,-12],[-24,30],[19,43],[45,25],[-42,7],[26,1]],
    farmplots: [[-39,35],[-36,35],[-39,38],[-36,38]],
    orchards: [[79,-9],[82,-9],[79,-6],[82,-6]]
  }
  const seen = new Set(['12,6'])
  const stepG = .5, q = [[1.1, 1.5]]; seen.clear()
  const key = (x, z) => Math.round(x / stepG) + ',' + Math.round(z / stepG)
  seen.add(key(1.1, 1.5))
  let head = 0
  while (head < q.length) {
    const [x, z] = q[head++]
    for (const [dx, dz] of [[1,0],[-1,0],[0,1],[0,-1]]) {
      const nx = x + dx * stepG, nz = z + dz * stepG
      if (nx < -56 || nx > 118 || nz < -36 || nz > 46) continue
      const k = key(nx, nz); if (seen.has(k)) continue
      if (!game.world.can(nx, nz)) continue
      seen.add(k); q.push([nx, nz])
    }
  }
  out.pickups = {}
  for (const [name, list, range] of [['caches', spots.caches, 2.3], ['farmplots', spots.farmplots, 2.02], ['orchards', spots.orchards, 2.3]]) {
    out.pickups[name] = list.map(([x, z]) => {
      for (let dx = -range; dx <= range; dx += .25) for (let dz = -range; dz <= range; dz += .25) {
        if (dx * dx + dz * dz > range * range) continue
        if (seen.has(key(x + dx, z + dz))) return 'ok'
      }
      return 'UNREACHABLE ' + x + ',' + z
    })
  }
  return out
})()
