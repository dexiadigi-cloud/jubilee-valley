// QA for the Spanish version: switch language, walk the main screens and
// pages, and report any English strings that still reach the screen.
(async () => {
  const step = (n = 1, dt = .033) => { for (let i = 0; i < n; i++) game.step(dt) }
  const fire = k => { game.hit(k); step(1) }
  const out = { screens: {}, counts: {}, errors: [] }
  window.print = () => {}
  game.ctx.start(); step(3); game.ctx.close(); step(3)
  // Turn on Spanish through the real Settings row.
  game.ctx.open('settings'); step(1)
  game.ctx.modal.i = 8; game.ctx.choose(); step(2)
  out.lang = { html: document.documentElement.lang, bible: game.s.faith.bible, modal: game.ctx.modal?.name }
  game.ctx.close(); step(2)
  game.i18n.resetMissing()
  const seen = new Set()
  const snap = name => {
    step(2)
    const list = game.i18n.missing().filter(s => !seen.has(s))
    list.forEach(s => seen.add(s))
    if (list.length) out.screens[name] = list.slice(0, 60)
  }
  const open = (name, arg) => { try { game.ctx.open(name, arg); snap(name + (arg && arg.page ? ':' + arg.page : '')); game.ctx.close(); step(1) } catch (e) { out.errors.push(name + ': ' + e.message) } }
  snap('hud')
  for (const tab of [0, 1, 2, 3]) {
    try { game.ctx.open('journal'); game.ctx.modal.tab = tab; game.ctx.modal.night = tab === 1; snap('journal:' + tab); game.ctx.close(); step(1) } catch (e) { out.errors.push('journal: ' + e.message) }
  }
  for (const n of ['map', 'neighbors', 'projects', 'shop', 'controls', 'credits', 'keepsakes', 'wardrobe', 'profiles', 'today', 'album']) open(n, 0)
  try {
    game.s.faith.postcards = [{ zone: 'Jubilee', day: Math.max(1, game.s.day - 1) }, { zone: 'Stillwater boat', day: game.s.day }]
    game.s.faith.prayers = [{ text: 'Gracias por mi familia.', kind: 'thanks', day: game.s.day, answered: game.s.day }]
    open('album')
  } catch (e) { out.errors.push('album2: ' + e.message) }
  for (const page of ['hub', 'worship', 'prayer', 'needs', 'verses', 'hymns', 'calendar', 'festival', 'creed', 'story', 'fruit', 'grownups']) {
    try { game.ctx.open('faith', { page }); snap('faith:' + page); game.ctx.close(); step(1) } catch (e) { out.errors.push('faith:' + page + ': ' + e.message) }
  }
  try {
    game.ctx.open('faith', { page: 'hymns', hsel: 1 }); snap('hymn-detail'); game.ctx.close(); step(1)
    game.ctx.open('faith', { page: 'verses', vsel: 0 }); game.ctx.modal.vreveal = true; snap('verse-detail'); game.ctx.close(); step(1)
  } catch (e) { out.errors.push('faith-detail: ' + e.message) }
  try {
    game.ctx.open('familynight'); step(2)
    for (let i = 0; i < 6; i++) { snap('familynight:' + i); fire('Space'); step(2) }
    if (game.ctx.modal) { game.ctx.close(); step(1) }
  } catch (e) { out.errors.push('familynight: ' + e.message) }
  try {
    for (let i = 0; i < 3; i++) { game.ctx.open('neighbors', i); snap('neighbor:' + i); game.ctx.close(); step(1) }
  } catch (e) { out.errors.push('neighbors: ' + e.message) }
  // A few stages and activities.
  try {
    game.ctx.openBoat({ goal: 4, caught: {}, done: false }); snap('boat'); fire('Escape'); step(3)
  } catch (e) { out.errors.push('boat: ' + e.message) }
  for (const id of ['fish', 'coast', 'deep', 'mine', 'diner', 'rescue', 'kitchen', 'shop', 'golf', 'bowl', 'race', 'grove', 'fair', 'museum', 'hall', 'cart', 'train', 'home']) {
    try {
      if (id === 'kitchen') game.ctx.openKitchen({ id: 'pie' })
      else game.ctx.enter(id)
      step(3); snap('stage:' + id)
      game.ctx.exit(); step(6)
      if (game.ctx.modal) { game.ctx.close(); step(1) }
    } catch (e) { out.errors.push('stage:' + id + ': ' + e.message); try { game.ctx.exit(); step(3) } catch {} }
  }
  // Story Hall lobby and one story.
  try {
    if (game.ctx.modal) { game.ctx.close(); step(2) }
    game.ctx.cinema(); step(6)
    if (!game.stage) { game.world.warp('cinema'); game.act({id: 'cinema'}); step(6) }
    snap('cinema-lobby')
    game.stage.playItem(0); step(4); snap('cinema-story')
    game.stage.toggleNotes(); step(2); snap('cinema-notes'); game.stage.toggleNotes(); step(1)
    // Every story string in the 30-card deck should have a Spanish entry.
    for (const d of (game.stage.cards || [])) {
      for (const s of [d.title, d.context, d.prayer, ...(d.say || []), ...(d.questions || [])]) if (typeof s === 'string') game.i18n.tr(s)
    }
    game.ctx.exit(); step(6)
  } catch (e) { out.errors.push('cinema: ' + e.message); try { game.ctx.exit(); step(3) } catch {} }
  const all = game.i18n.missing()
  out.totalMissing = all.length
  out.all = all.slice(0, 400)
  return out
})()
