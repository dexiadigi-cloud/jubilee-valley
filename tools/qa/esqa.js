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
  for (const page of ['hub', 'worship', 'prayer', 'needs', 'verses', 'hymns', 'calendar', 'festival', 'creed', 'story', 'fruit', 'grownups', 'lamps']) {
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
  // Today's call and the Valley Lamps loop (30 December 2026).
  try {
    const L = game.loops
    game.i18n.resetMissing()
    game.s.day = 2; game.s.calls = { day: 0, kind: '', tier: 1, made: [1], finished: 0, offer: [], offerDay: 0, done: {} }
    game.s.lamps = 0; game.s.kindness = {}
    game.ctx.open('calls'); snap('calls:offer'); fire('Space'); step(1); game.ctx.close(); step(1)
    game.ctx.open('calls'); snap('calls:active'); game.ctx.close(); step(1)
    snap('hud:call')
    game.ctx.open('today'); snap('today:call'); game.ctx.close(); step(1)
    if (game.ctx.modal) { game.ctx.close(); step(1) }
    game.ctx.open('night'); game.ctx.modal.snap = { day: 4, call: 1, lamp: 1, gifts: 2, callers: ['Martha', 'Mr. Hale'], lord: false }; step(2); snap('night'); game.ctx.close(); step(1)
    game.ctx.open('night'); game.ctx.modal.snap = { day: 6, call: 0, lamp: 0, gifts: 1, callers: ['Boaz', 'Toby'], lord: true }; step(2); snap('night:lord'); game.ctx.close(); step(1)
    if (game.ctx.modal) { game.ctx.close(); step(1) }
    for (const n of [0, 2, 3, 5, 6, 8, 9, 11, 12]) {
      game.s.lamps = n
      game.ctx.open('lamps'); snap('lamps:' + n); game.ctx.close(); step(1)
    }
    game.s.lamps = 4; game.s.calls.finished = game.s.day
    game.ctx.open('lamps'); snap('lamps:ready'); game.ctx.close(); step(1)
    game.s.day = 7; game.s.calls.finished = 0
    game.ctx.open('calls'); snap('calls:lordsday'); game.ctx.close(); step(1)
    game.s.day = 1; game.s.calls = { day: 0, kind: '', tier: 1, made: [1], finished: 0, offer: [], offerDay: 0, done: {} }
    game.ctx.open('calls'); snap('calls:first'); game.ctx.close(); step(1)
    // Repeat kindness: give again on a met need and the wait message.
    game.s.day = 10
    game.s.faith = game.s.faith || {}
    game.s.faith.needs = { supper: 8 }
    game.s.kindness = {}
    game.ctx.open('faith', { page: 'needs' }); snap('needs:again'); game.ctx.close(); step(1)
    game.ctx.open('faith', { page: 'needs', pos: 0 }); snap('needs:again0'); game.ctx.close(); step(1)
    if (game.ctx.modal) { game.ctx.close(); step(1) }
    game.s.kindness = { supper: { n: 1, day: 10 } }
    game.ctx.open('faith', { page: 'needs' }); snap('needs:wait'); game.ctx.close(); step(1)
    // Every sentence of the ten call ladders and the lamp lines.
    const t = new Set()
    for (const list of Object.values(L.ladder)) for (const r of list) { t.add(r.short); t.add(r.text); for (const l of r.legs) t.add(l.label) }
    for (const x of ['+25 talents', '+40 talents and +1 postcard', '+45 talents and +2 coal', '+12 talents and +2 gems', '+1 postcard',
      'Call: Serve 3 suppers · 1 of 3', 'Day 4 in your valley', 'Here is how your day went.', 'Call done', 'Calls done',
      'Lamp lit', 'Lamps lit', 'Gift shared', 'Gifts shared', 'See today’s call', 'Open calls', 'Evening in the valley',
      'Tomorrow’s callers: Martha and Mr. Hale.', 'Tomorrow is the Lord’s Day.',
      'Call: Serve 3 suppers', 'Today’s call: Serve 3 suppers at the Welcome Table', 'Call done: Win a mower race at Harvest Hill',
      'Call done for Martha!   +40 talents and +1 postcard', 'Martha needs 1 gem for this call.', 'Martha needs 2 gems for this call.',
      'Needs 1 gem · You have no gem yet.', 'Needs 2 gems', 'Lamps lit: 4 of 12', '3 more lamps open a new kind of call.',
      'Light today’s lamp · 30 talents + 2 coal', 'Lamp 4 of 12 is lit.', 'Give again: 25 talents', 'Need 15 more talents',
      'Need 1 more coal', 'You need 15 more talents.', 'You need 1 more coal.', 'Call 2', 'Call 4', 'First call',
      'Today’s call', 'Valley lamps', 'Lamps', 'Take this call', 'Pick one call for today.', 'The Lord’s Day is a rest day.',
      'Rest at the cabin, worship at the Meeting House, and say a prayer. Calls come again tomorrow.',
      'Today is your first day. The first call comes tomorrow morning.', 'The valley is lit! Thank you for every lamp.',
      'Another gift shared! A lamp is lit for today.', 'This need can be met again in a few days.',
      'The valley is lit. Every lamp is shining.', 'The valley is lit', 'The lamp is lit for today',
      'Do today’s call first', 'The lamp is already lit today.', 'Finish today’s call first.',
      'Gifts and calls light the lamps of the valley.',
      'The first lamplighter round in a hundred years. One lamp each day: 30 talents, 2 coal, and today’s call done.']) t.add(x)
    for (const x of t) game.i18n.tr(x)
    const left = game.i18n.missing().filter(s => t.has(s) || [...t].some(x => x.includes(s) && s.length > 3))
    out.loops = { strings: t.size, missing: left }
  } catch (e) { out.errors.push('loops: ' + e.message) }
  const all = game.i18n.missing()
  out.totalMissing = all.length
  out.all = all.slice(0, 400)
  return out
})()
