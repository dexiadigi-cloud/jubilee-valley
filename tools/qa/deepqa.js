(async () => {
  const step = (n = 1, dt = .033) => { for (let i = 0; i < n; i++) game.step(dt) }
  game.ctx.start(); step(4); game.ctx.close(); step(4)
  game.s.flags.deep = true
  game.ctx.enter('deep'); step(10)
  const a = { mode: game.mode, stage: !!game.stage }
  game.ctx.exit(); step(6)
  return a
})()
