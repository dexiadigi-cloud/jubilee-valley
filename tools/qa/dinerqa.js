(async () => {
  const step = (n = 1, dt = .033) => { for (let i = 0; i < n; i++) game.step(dt) }
  game.ctx.start(); step(4); game.ctx.close(); step(4)
  game.ctx.enter('diner'); step(14)
  const st = () => game.stage
  const press = k => { game.hit(k || 'Space'); step(1) }
  const out = {}
  function freshShift() {
    // Wait for intro/result screen then start a new shift.
    if (st().phase === 'result') { step(24) }
    press('Space'); step(2)
  }
  function playOrders(n) {
    // Serve n orders as fast as possible, then stop.
    let guard = 0
    while (st().phase !== 'result' && guard++ < 4000) {
      if (st().phase === 'play') st().serveItem(st().nextFood)
      step(1, .054)
      if (st().ticket >= n && st().phase === 'play') return true
    }
    return st().phase === 'result'
  }
  function wrongUntilMiss(limit = 8) {
    let count = 0
    while (st().phase === 'play' && count < limit) {
      st().serveItem((st().nextFood + 1) % 4)
      step(1, .25)
      if (st().phase === 'play' || st().phase === 'crown') count++
      else if (st().phase === 'miss' || st().phase === 'served' || st().phase === 'result') { count++; break }
    }
    return count
  }
  // 1. Full perfect shift
  freshShift()
  const m0 = game.s.money
  const full = playOrders(6)
  step(30)
  out.fullShift = { ended: st().phase, served: game.s.diner.served, prize: game.s.diner.lastPrize, paid: game.s.money - m0, best: game.s.diner.best }
  // 2. Early mistake allowance (ticket 0 should allow 4 mistakes)
  freshShift()
  out.earlyMistakes = wrongUntilMiss(8)
  // 3. Early idle time limit (ticket 0)
  freshShift()  // currently on ticket 1 after a miss; finish shift? easier: reload a new diner stage
  game.hit('Escape'); step(12)
  game.ctx.enter('diner'); step(14)
  press('Space'); step(2)
  let tEarly = 0
  while (st().phase === 'play' && tEarly < 30) { step(1, .05); tEarly += .05 }
  out.earlyIdle = +tEarly.toFixed(2)
  // 4. Ticket 5: idle limit and mistake allowance
  game.hit('Escape'); step(12)
  game.ctx.enter('diner'); step(14)
  press('Space'); step(2)
  playOrders(5)  // stops on ticket 5
  out.ticketAt = st().ticket
  let tLate = 0
  while (st().phase === 'play' && tLate < 30) { step(1, .05); tLate += .05 }
  out.lateIdle = +tLate.toFixed(2)
  // ticket 5 mistake allowance: restart stage, serve 5, then mistakes
  game.hit('Escape'); step(12)
  game.ctx.enter('diner'); step(14)
  press('Space'); step(2)
  playOrders(5)
  out.lateMistakes = wrongUntilMiss(8)
  out.errors = []
  game.hit('Escape'); step(12)
  return out
})()
