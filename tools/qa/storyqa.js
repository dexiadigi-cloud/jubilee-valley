(async () => {
  const step = (n = 1, dt = .033) => { for (let i = 0; i < n; i++) game.step(dt) }
  game.ctx.start(); step(4); game.ctx.close(); step(4)
  const out = {}
  game.ctx.cinema(); step(40)
  const st = () => game.stage
  out.enter = { mode: game.mode, phase: st().phase, cards: st().cards.length }
  out.missing = st().cards.map((d, i) => ({
    i, title: d.title,
    context: !d.context, questions: !(Array.isArray(d.questions) && d.questions.length === 3), passage: !d.passage, prayer: !d.prayer, critter: d.critter ? 1 : 0
  })).filter(x => x.context || x.questions || x.passage || x.prayer || x.critter)
  out.critters = st().cards.filter(d => d.critter).map(d => d.title)
  // Read all 30 stories and render each with notes.
  const money0 = game.s.money
  const log = []
  for (let i = 0; i < st().cards.length; i++) {
    st().playItem(i); step(3)
    if (st().mode !== 'movie' || st().deck.title !== st().cards[i].title || !st().deck.verse || st().deck.verse.length < 12) log.push(['badRead', i, st().deck])
    if (st().notes) st().toggleNotes()
    st().toggleNotes(); step(2)
    st().toggleNotes(); step(2)
  }
  out.afterAll = { log, seen: Object.keys(game.s.show.seen || {}).length, flags: ['story3','story6','story9','story12','story15','story18','story21','story23','story25','story28','story30'].map(f => !!game.s.flags[f]), gained: game.s.money - money0, expectedGain: 4280 }
  // Notes pause the auto-advance timer.
  st().playItem(0); step(2); st().toggleNotes(); step(2)
  const p0 = st().deck.progress, i0 = st().index
  step(400, .05)   // 20 seconds
  out.notesHold = { i0, i1: st().index, p0: +p0.toFixed(2), p1: +st().deck.progress.toFixed(2), notes: st().notes }
  st().toggleNotes(); step(2)
  const p2 = st().deck.progress
  step(340, .05)   // 17 seconds -> auto advance
  out.autoNext = { from: 0, to: st().index, p2: +p2.toFixed(2), length: st().deck.length }
  // Shelf browsing and picking a story.
  st().openShelf(); step(3)
  out.shelf = { mode: st().mode, page: st().shelfPage, shelf: st().shelf }
  st().turnShelf(1); step(1); out.shelf2 = { page: st().shelfPage }
  st().turnShelf(-2); step(1); out.shelf3 = { page: st().shelfPage }
  st().choose(); step(3); out.shelfRead = { mode: st().mode, title: st().deck.title }
  // practice opens the matching memory verse (story index 18 -> memory verse 30)
  st().playItem(18); step(2); st().practice(); step(6)
  out.practice = { modal: game.ctx.modal?.name || null, page: game.ctx.modal?.page || null, vsel: game.ctx.modal?.vsel ?? null }
  return out
})()
