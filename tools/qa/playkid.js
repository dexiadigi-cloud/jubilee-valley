// 1-player kid persona playtest (scripted child "Mia", age 8, first time).
// Walks the new family pack in game order and records what happens.
(async () => {
  const step = (n = 1, dt = .033) => { for (let i = 0; i < n; i++) game.step(dt) }
  const fire = k => { game.hit(k); step(1) }
  const out = { checks: {}, notes: [], errors: [] }
  let prints = 0
  window.print = () => { prints++ }
  const sheet = () => (document.getElementById('print-sheet') || {}).innerHTML || ''
  const click = (x, y) => {
    const cv = document.querySelector('canvas'), b = cv.getBoundingClientRect()
    cv.setPointerCapture = () => {}
    const ev = (type, Ctor) => { const e = new Ctor(type, {clientX: b.left + x * b.width / 1280, clientY: b.top + y * b.height / 720, pointerId: 77, pointerType: 'mouse', button: 0, bubbles: true}); cv.dispatchEvent(e) }
    ev('pointerdown', PointerEvent); step(2); ev('pointerup', PointerEvent); step(3)
  }
  const run = async (name, fn) => { try { out.checks[name] = await fn() } catch (e) { out.errors.push(name + ': ' + (e && e.stack || e)) } }
  game.ctx.start(); step(3); game.ctx.close(); step(3)

  await run('firstDay', async () => {
    const r = {}, s = game.s
    s.flags.moved = false; s.flags.jumped = false
    r.before = { moved: !!s.flags.moved, jumped: !!s.flags.jumped, friends: Object.keys(s.friends || {}).length, seen: Object.keys(s.show?.seen || {}).length }
    // Walk, jump, say hello to a neighbour.
    game.hold('KeyW'); step(12); game.up('KeyW'); step(3)
    r.moved = !!s.flags.moved
    game.world.jump(); step(2)
    r.jumped = !!s.flags.jumped
    game.act({ kind: 'villager', extra: 1 }); step(4)
    r.chatOpen = game.ctx.modal?.name || game.ctx.chat?.name || 'shown'
    for (let i = 0; i < 8; i++) { fire('Space'); step(2) }
    r.friends = Object.keys(s.friends || {}).length
    // Open Today from the journal Today tab.
    game.ctx.open('journal'); step(2)
    for (let i = 0; i < 3; i++) fire('KeyD')
    step(2)
    r.tab = game.ctx.modal?.tab
    game.ctx.close(); step(2)
    fire('KeyI'); step(2)
    r.reopenTab = game.ctx.modal?.tab
    game.ctx.close(); step(2)
    game.ctx.open('today'); step(2); r.today = game.ctx.modal?.name; game.ctx.close(); step(2)
    return r
  })

  await run('storyHall', async () => {
    const r = {}, s = game.s
    if (game.ctx.modal) { game.ctx.close(); step(3) }
    if (game.mode || game.stage) { game.ctx.exit(); step(12) }
    game.ctx.cinema(); step(8)
    if (!game.stage) { game.world.warp('cinema'); game.act({ id: 'cinema' }); step(8) }
    r.dbg = { mode: game.mode, modal: game.ctx.modal?.name || null, keys: game.stage ? Object.keys(game.stage).filter(k => /card|play|deck|watch/.test(k)) : null }
    if (!game.stage || !Array.isArray(game.stage.cards)) throw Error('cinema stage missing: ' + JSON.stringify(r.dbg))
    r.cards = game.stage.cards.length
    r.parables = game.stage.cards.slice(25).map(d => d.title)
    r.notes = game.stage.cards.slice(25).every(d => d.questions?.length >= 3 && d.prayer && d.passage)
    game.stage.playItem(25); step(6)
    if (!game.stage) throw Error('cinema stage missing')
    r.playing = game.stage.deck?.title || ''
    r.tvRef = game.stage.deck?.ref || ''
    game.stage.toggleNotes(); step(3); r.notesOpen = game.stage.notes; game.stage.toggleNotes(); step(2)
    fire('KeyP'); step(2)
    r.printStory = prints > 0 && sheet().length > 400 && sheet().includes('The lost coin')
    game.ctx.exit(); step(8)
    r.firstDayStory = Object.keys(s.show?.seen || {}).length
    return r
  })

  await run('coopPanelOffline', async () => {
    const r = {}
    game.ctx.open('neighbors'); step(2)
    fire('Escape'); step(2)
    game.coop.open(); step(3)
    r.panel = !!document.querySelector('.coop-panel')
    r.sections = [...document.querySelectorAll('.coop-label')].map(e => e.textContent).filter(t => /Fish together|Build together|Watch together|Do together|Keep a feast|Kind words|Co-op games/.test(t))
    game.coop.close?.(); step(2)
    if (document.getElementById('coop-panel')) { const b = document.querySelector('.coop-pill'); if (b) b.click(); step(2) }
    return r
  })

  await run('photoAlbum', async () => {
    const r = {}, s = game.s
    if (game.ctx.modal) { game.ctx.close(); step(2) }
    const before = (s.faith.postcards || []).length
    fire('KeyP'); step(3)
    r.studio = game.ctx.modal?.name
    fire('Space'); step(6)
    r.postcards = (s.faith.postcards || []).length - before
    game.ctx.open('album'); step(4)
    r.open = game.ctx.modal?.name
    r.postcardSaved = (s.faith.postcards || []).length
    const p0 = prints
    fire('KeyP'); step(2); r.albumPrint = prints > p0 && /keepsake|album/i.test(sheet())
    game.ctx.open('faith', { page: 'hub' }); step(2); game.ctx.close(); step(1)
    game.ctx.open('album'); step(3)
    fire('KeyW'); step(2); r.weekSheet = sheet().includes('week in the valley')
    fire('KeyC'); step(2); r.pick = !!game.ctx.modal?.pick
    const p1 = prints
    fire('Space'); step(2); r.coloring = prints > p1 && /<img/i.test(sheet())
    r.sheetLen = sheet().length
    fire('Escape'); step(2); fire('Escape'); step(2)
    r.closed = !game.ctx.modal
    return r
  })

  await run('faithGrow', async () => {
    const r = {}, s = game.s
    s.faith.needs.supper = s.day
    game.ctx.open('faith', { page: 'hub' }); step(3)
    r.hub = game.ctx.modal?.page
    game.ctx.open('faith', { page: 'fruit' }); step(3)
    r.fruit = game.ctx.modal?.page
    game.ctx.open('faith', { page: 'grownups' }); step(4)
    r.grownups = game.ctx.modal?.page
    const p0 = prints
    fire('KeyP'); step(2); r.printProgress2 = prints > p0 && /Progress and keepsakes/i.test(sheet())
    const p1 = prints
    fire('KeyW'); step(2); r.lessonSheet = prints > p1 && /Week 1/i.test(sheet())
    fire('KeyD'); step(2); r.week2 = game.ctx.modal?.week
    fire('KeyH'); step(3); r.guide = !!game.ctx.modal?.guide
    game.ctx.close(); step(2)
    // Martha remembers the gift when greeted.
    game.act({ kind: 'villager', extra: 9 }); step(4)
    r.marthaThanksDone = !!s.flags.needThanks_supper
    for (let i = 0; i < 14 && game.ctx.modal; i++) { fire('Space'); step(2) }
    if (game.ctx.modal) { game.ctx.close(); step(2) }
    // Neighbours panel shows the memory line.
    game.hit('KeyQ'); step(3)
    r.neighborsOpen = game.ctx.modal?.name
    game.ctx.modal.i = 9; step(3)
    fire('Escape'); step(2)
    if (game.ctx.modal) { game.ctx.close(); step(2) }
    return r
  })

  await run('familyNight', async () => {
    const r = {}, s = game.s
    s.flags.familyNights = 0; s.flags.familyNightDay = 0
    if (game.ctx.modal) { game.ctx.close(); step(3) }
    if (game.mode || game.stage) { game.ctx.exit(); step(10) }
    game.ctx.open('familynight'); step(3)
    r.open = game.ctx.modal?.name
    const steps = []
    for (let i = 0; i < 6; i++) { steps.push(game.ctx.modal?.step); if (i === 1) { const p = prints; fire('KeyP'); step(2); r.printed = prints > p && /Family night/.test(sheet()) } fire('Space'); step(2) }
    r.steps = steps
    r.nights = s.flags.familyNights
    r.day = s.flags.familyNightDay === s.day
    r.closed = !game.ctx.modal
    return r
  })

  await run('spanish', async () => {
    const r = {}, s = game.s
    const es0 = { lang: document.documentElement.lang, bible: s.faith.bible }
    game.ctx.open('settings'); step(2); game.ctx.modal.i = 8; game.ctx.choose(); step(3)
    r.switched = { lang: document.documentElement.lang, bible: s.faith.bible }
    game.ctx.close(); step(2)
    game.i18n.resetMissing()
    game.ctx.open('today'); step(3); game.ctx.close(); step(1)
    game.ctx.open('faith', { page: 'hub' }); step(3); game.ctx.close(); step(1)
    game.ctx.open('familynight'); step(3); game.ctx.close(); step(1)
    r.missing = game.i18n.missing()
    game.ctx.open('settings'); step(2); game.ctx.modal.i = 8; game.ctx.choose(); step(3)
    r.back = { lang: document.documentElement.lang, bible: s.faith.bible }
    game.ctx.close(); step(2)
    return Object.assign(r, { before: es0 })
  })

  out.prints = prints
  return out
})()
