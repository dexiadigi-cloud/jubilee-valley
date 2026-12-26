(() => {
  game.ctx.start(); for (let i=0;i<4;i++) game.step(.033)
  const out = {}, siteList = game.sites, step = .25
  const key = (ix, iz) => ix + ',' + iz
  function bfs(sx, sz, x1, x2, z1, z2) {
    const q = [[Math.round(sx/step), Math.round(sz/step)]]
    const seen = new Set([key(q[0][0], q[0][1])]); let head = 0
    while (head < q.length) {
      const [ix, iz] = q[head++]
      for (const [dx, dz] of [[1,0],[-1,0],[0,1],[0,-1]]) {
        const nx = ix+dx, nz = iz+dz, wx = nx*step, wz = nz*step
        if (wx<x1||wx>x2||wz<z1||wz>z2) continue
        const k = key(nx, nz); if (seen.has(k)) continue
        if (!game.world.can(wx, wz)) continue
        seen.add(k); q.push([nx, nz])
      }
    }
    return seen
  }
  function region(name, x1, x2, z1, z2, sx, sz, ids) {
    const seen = bfs(sx, sz, x1, x2, z1, z2), res = {cells: seen.size, sites: {}}
    for (const s of siteList) {
      if (!ids.includes(s.id)) continue
      let best = 9, found = false
      for (let dx=-3; dx<=3; dx+=.25) for (let dz=-3; dz<=3; dz+=.25) {
        if (dx*dx+dz*dz>9) continue
        if (seen.has(key(Math.round((s.x+dx)/step), Math.round((s.y+dz)/step)))) { found = true; best = Math.min(best, Math.hypot(dx, dz)) }
      }
      res.sites[s.id] = { warp: !!game.world.can(s.x, s.y), near: found ? +best.toFixed(2) : 'UNREACHABLE' }
    }
    out[name] = res
  }
  region('surface', -56, 118, -36, 46, 1.1, 1.5, siteList.filter(s=>s.x<200).map(s=>s.id))
  const lift = siteList.find(s=>s.id==='lift')
  region('lower', 200, 400, -28, 30, lift.x, lift.y, siteList.filter(s=>s.x>=200&&s.x<400).map(s=>s.id))
  const cin = siteList.find(s=>s.id==='cinema')
  region('square', 400, 600, -38, 38, cin.x, cin.y, siteList.filter(s=>s.x>=400&&s.x<600).map(s=>s.id))
  const radio = siteList.find(s=>s.id==='radio')
  region('ridge', 600, 800, -48, 44, radio.x, radio.y, siteList.filter(s=>s.x>=600).map(s=>s.id))
  // Check the line straight across the front of Springs from west to east.
  out.springsFront = []
  for (const z of [-1.4, -1.1, -0.8, -0.5]) {
    let row = z + ': ', gapStart = null, ok = true
    for (let x = 98; x <= 116; x += .25) {
      const c = game.world.can(x, z); row += c ? '.' : '#'
      if (x >= 98 && x <= 116 && !c && x > 99 && x < 115.5) ok = false
    }
    out.springsFront.push([row, ok])
  }
  // Every site warp point must be walkable, and every site must be reachable.
  out.bad = Object.entries(out).filter(([k,v])=>typeof v==='object'&&v.sites).flatMap(([k,v])=>Object.entries(v.sites).filter(([,s])=>!s.warp||s.near==='UNREACHABLE'||s.near>3).map(([id,s])=>k+':'+id+':'+JSON.stringify(s)))
  return out
})()
