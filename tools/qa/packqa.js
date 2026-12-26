// QA for the family pack: today list and first-day steps, fruit and
// grown-up pages, family night, keepsake album, coloring page, week sheet,
// the co-op boat stage and the modal wiring for widescreen and phone.
(async () => {
  const step = (n = 1, dt = .033) => { for (let i = 0; i < n; i++) game.step(dt) }
  const fire = k => { game.hit(k); step(1) }
  const out = { checks: {}, errors: [] }
  let prints = 0
  window.print = () => { prints++ }
  const sheet = () => (document.getElementById('print-sheet') || {}).innerHTML || ''
  const run = name => { try { out.checks[name] = name === true } catch (e) { out.errors.push(name + ': ' + (e && e.stack || e)) } }
  game.ctx.start(); step(3); game.ctx.close(); step(3)

  // 1. Today tab and first-day steps.
  try {
    const r = {}
    game.s.flags.moved = false; game.s.flags.jumped = false
    game.world.jump(); step(2)
    r.jumped = !!game.s.flags.jumped
    game.ctx.open('journal'); step(2)
    fire('KeyD'); fire('KeyD'); fire('KeyD'); step(2)
    r.tab = game.ctx.modal.tab
    step(2)
    game.ctx.close(); step(2)
    fire('KeyI'); step(2)
    r.reopen = game.ctx.modal?.name
    r.reopenTab = game.ctx.modal?.tab
    game.ctx.close(); step(2)
    game.ctx.open('today'); step(2)
    r.today = game.ctx.modal?.name
    game.ctx.close(); step(2)
    // A finished Today step gives a small chime and sparkle.
    game.s.faith.prayers = [{ text: 'Thank you for my family.', kind: 'thanks', day: game.s.day, answered: game.s.day }]
    step(6)
    r.sparkle = game.todaySparkle
    out.checks.today = r
  } catch (e) { out.errors.push('today: ' + (e && e.stack || e)) }

  // 2. Meeting House: fruit, grown-ups, hymn watch, grown-up prints.
  try {
    const r = {}
    game.ctx.open('faith', { page: 'fruit' }); step(3); r.fruit = game.ctx.modal.page
    game.ctx.open('faith', { page: 'grownups' }); step(3); r.grownups = game.ctx.modal.page
    game.ctx.open('faith', { page: 'hymns', hsel: 2, watch: true }); step(3)
    r.watch = { page: game.ctx.modal.page, hsel: game.ctx.modal.hsel, watch: !!game.ctx.modal.watch }
    fire('Escape'); step(2); r.watchClosed = !game.ctx.modal
    game.ctx.open('faith', { page: 'hub' }); step(3)
    r.hub = game.ctx.modal.page
    game.ctx.close(); step(2)
    // The Meeting House reopens on the last page the player used.
    game.ctx.open('faith', { page: 'needs' }); step(3); game.ctx.close(); step(2)
    game.ctx.open('faith'); step(3)
    r.resumePage = game.ctx.modal?.page
    game.ctx.close(); step(2)
    out.checks.faith = r
  } catch (e) { out.errors.push('faith: ' + (e && e.stack || e)) }

  // 3. Family night: walk all steps once.
  try {
    const r = {}, s = game.s
    s.flags.familyNights = 0; s.flags.familyNightDay = 0
    game.ctx.open('familynight'); step(3)
    r.open = game.ctx.modal?.name
    for (let i = 0; i < 6; i++) { fire('Space'); step(2) }
    r.step = game.ctx.modal?.step
    r.nights = s.flags.familyNights; r.day = s.flags.familyNightDay === s.day
    fire('Space'); step(2); r.closed = !game.ctx.modal
    out.checks.familyNight = r
  } catch (e) { out.errors.push('familyNight: ' + (e && e.stack || e)) }

  // 4. Album, coloring page and week sheet (printing stubbed).
  try {
    const r = {}, s = game.s
    s.faith.postcards = [{ zone: 'Jubilee', day: Math.max(1, s.day - 1) }, { zone: 'Stillwater boat', day: s.day }]
    s.faith.prayers = [{ text: 'Thank you for my family.', kind: 'thanks', day: s.day, answered: s.day }]
    game.ctx.open('album'); step(3)
    r.open = game.ctx.modal?.name
    fire('KeyD'); step(2); r.savedIndex = game.ctx.modal?.i
    const p0 = prints
    fire('KeyP'); step(2); r.albumPrint = prints > p0 && sheet().includes('keepsake')
    fire('KeyW'); step(2); r.weekPrint = sheet().includes('week in the valley')
    fire('KeyC'); step(2); r.pick = !!game.ctx.modal?.pick
    const p1 = prints
    fire('Space'); step(2); r.colorPrint = prints > p1 && /<img/i.test(sheet()) && sheet().includes('Color the story')
    r.sheetLen = sheet().length
    fire('Escape'); step(2); r.backToAlbum = !game.ctx.modal?.pick
    fire('Escape'); step(2); r.closed = !game.ctx.modal
    // The album reopens on the same postcard.
    game.ctx.open('album'); step(3); r.reopenIndex = game.ctx.modal?.i
    fire('Escape'); step(2); r.closed2 = !game.ctx.modal
    out.checks.album = r
  } catch (e) { out.errors.push('album: ' + (e && e.stack || e)) }

  // 5. Shared boat stage opens and closes without a room.
  try {
    const r = {}
    r.opened = game.ctx.openBoat({ goal: 4, caught: {}, done: false })
    step(6)
    r.mode = game.mode
    r.stage = game.stage ? game.stage.mode : ''
    r.goal = game.stage ? game.stage.goal : 0
    for (let i = 0; i < 90; i++) game.step(.033)
    fire('Escape'); step(4)
    r.after = game.mode
    out.checks.boat = r
  } catch (e) { out.errors.push('boat: ' + (e && e.stack || e)) }

  out.prints = prints
  return out
})()
