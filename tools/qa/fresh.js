// QA for the accessibility and family pass: journal keys, settings, text
// size, motion, diner practice and shape cues, save code, profiles, spaced
// verse review, printable story sheets, read-aloud captions and easy font
// hooks. Reload checks (easy-read font, profile switching across reloads)
// live in freshreload.js.
(async () => {
  const step = (n = 1, dt = .033) => { for (let i = 0; i < n; i++) game.step(dt) }
  const fire = k => { game.hit(k); step(1) }
  const wait = ms => new Promise(r => setTimeout(r, ms))
  const settings = () => JSON.parse(localStorage.getItem('jubilee.valley.settings') || '{}')
  const out = { checks: {}, errors: [] }
  const run = async (name, fn) => {
    try {
      const v = await fn()
      out.checks[name] = v
    } catch (e) { out.errors.push(name + ': ' + (e && e.stack || e)) }
  }

  // Journal: focus ring moves with W/S, wraps, and Space chooses.
  await run('journal', () => {
    game.ctx.start(); step(4); game.ctx.close(); step(4)
    game.ctx.open('journal'); step(3)
    const r = { name: game.ctx.modal?.name, start: game.ctx.modal?.i ?? 0 }
    fire('Space'); step(2)
    r.upNext = { modal: game.ctx.modal?.name, i: game.ctx.modal?.i }
    game.ctx.close(); step(2)
    game.ctx.open('journal'); step(3)
    fire('KeyS'); step(1)
    r.afterS = game.ctx.modal?.i
    fire('Space'); step(2)
    r.meetingHouse = { modal: game.ctx.modal?.name, page: game.ctx.modal?.page }
    game.ctx.close(); step(2)
    game.ctx.open('journal'); step(3)
    fire('KeyW'); step(1)
    r.wrapUp = game.ctx.modal?.i
    fire('KeyW'); step(1)
    r.wrapDown = game.ctx.modal?.i
    fire('Escape'); step(3)
    r.closed = !game.ctx.modal
    return r
  })

  // Settings rows: text size, motion, and that checked values persist.
  await run('settings', () => {
    game.ctx.open('settings'); step(3)
    const r = { modal: game.ctx.modal?.name }
    game.ctx.modal.i = 0; fire('Space'); step(2)
    r.large = { body: document.body.classList.contains('jv-large'), saved: settings().text }
    game.ctx.modal.i = 2; fire('Space'); step(2)
    r.motion = settings().motion
    // Draw the large-text screens while large is on.
    const screens = []
    for (const [n, args] of [['controls'], ['journal'], ['faith', { page: 'hub' }], ['faith', { page: 'verses' }], ['settings'], ['profiles']]) {
      try { game.ctx.open(n, args); step(3); screens.push(n + (n === 'faith' ? ':' + args.page : '')) } catch (e) { r.drawError = n + ': ' + e.message }
    }
    r.screens = screens.length
    game.ctx.close(); step(2)
    // Motion: a jump starts slower when less motion is on.
    const jy = () => +(game.world.player.inner?.position.y || 0).toFixed(3)
    game.hit('Space'); step(5)
    r.jumpReduced = jy()
    step(90)
    // Turn motion back to auto, and text back to normal.
    game.ctx.open('settings'); step(2)
    game.ctx.modal.i = 2; fire('Space'); step(2)
    game.ctx.modal.i = 0; fire('Space'); step(2)
    r.reset = { motion: settings().motion, text: settings().text, body: document.body.classList.contains('jv-large') }
    game.ctx.close(); step(2)
    game.hit('Space'); step(5)
    r.jumpNormal = jy()
    step(90)
    return r
  })

  // Large-text Story Hall screens, review, print sheet and read-aloud band.
  await run('story', async () => {
    const errors = []
    const onError = e => errors.push(String(e.message || e))
    window.addEventListener('error', onError)
    game.ctx.cinema(); step(40)
    const st = game.stage
    const r = { cards: st.cards.length, mode: st.mode }
    // Large text on notes, shelf and review must not throw.
    try {
      document.body.classList.add('jv-large')
      game.s.faith = game.s.faith || {}
      game.s.show.seen = game.s.show.seen || {}
      game.s.show.seen[0] = 1; game.s.show.seen[1] = 1
      const day = game.s.day || 1
      game.s.show.review = { 0: { due: day, box: 0 }, 1: { due: day, box: 0 } }
      game.s.show.remembered = 0
      step(2)
      r.dueBefore = st.reviewDue
      st.openReview(); step(3)
      r.reviewOpen = { mode: st.mode, show: st.reviewShow, left: st.reviewLeft, card: st.reviewCard?.title }
      fire('Space'); step(2)
      r.revealed = st.reviewShow
      fire('KeyD'); step(2)
      r.kept = { box: game.s.show.review[0].box, dueIn: game.s.show.review[0].due - day, remembered: game.s.show.remembered, mode: st.mode, left: st.reviewLeft }
      st.revealReview(); step(1)
      st.finishReview(false); step(2)
      r.again = { mode: st.mode, box: game.s.show.review[1].box, dueIn: game.s.show.review[1].due - day, due: st.reviewDue }
      game.s.day = day + 1
      r.tomorrow = st.reviewDue
      game.s.day = day
      // Shelf and notes draw with large text.
      st.openShelf(); step(3)
      st.playItem(20); step(4); st.toggleNotes(); step(3); st.toggleNotes(); step(2)
      st.openShelf(); step(2)
      r.shelf = { mode: st.mode, cards: st.cards.length }
      fire('Escape'); step(2)
      r.afterShelfEsc = st.mode
    } catch (e) { r.largeError = String(e.message || e) }
    document.body.classList.remove('jv-large')
    // Printable story sheet.
    const printed = []
    const oldPrint = window.print
    window.print = () => printed.push(1)
    st.printStory(1)
    const sheet = document.getElementById('print-sheet')
    const c1 = st.cards[1]
    r.print = {
      calls: printed.length,
      title: sheet?.querySelector('h1')?.textContent === c1.title,
      ref: sheet?.textContent.includes(c1.ref),
      questions: sheet?.querySelectorAll('ol li').length || 0,
      prayer: /Pray/.test(sheet?.textContent || ''),
      hidden: sheet ? getComputedStyle(sheet).display === 'none' : false
    }
    window.print = oldPrint
    // Read-aloud caption text (fake speech engine).
    const fake = { speaking: false, pending: false, cancel() { this.speaking = false }, getVoices: () => [], speak(u) { window.__spoken = u; this.speaking = true; setTimeout(() => u.onboundary && u.onboundary({ name: 'word', charIndex: 58, charLength: 4 }), 10) } }
    Object.defineProperty(window, 'speechSynthesis', { configurable: true, value: fake })
    Object.defineProperty(window, 'SpeechSynthesisUtterance', { configurable: true, value: function (t) { this.text = t } })
    game.s.faith.readAloud = true
    st.playItem(0); step(6); await wait(80); step(3)
    r.caption = { spoke: !!window.__spoken, text: (window.__spoken?.text || '').slice(0, 40), speaking: fake.speaking }
    fake.speaking = false; step(2)
    game.s.faith.readAloud = false
    game.ctx.exit(); step(10)
    r.exited = game.mode === ''
    window.removeEventListener('error', onError)
    r.errors = errors
    return r
  })

  // Save code box: copy JSON out, paste JSON in, reject bad text.
  await run('savecode', async () => {
    const start = JSON.parse(JSON.stringify(game.s))
    const r = {}
    game.ctx.open('settings'); step(2)
    game.ctx.modal.i = 5; fire('Space'); step(2)
    const box = document.getElementById('jv-save-code')
    const ta = box?.querySelector('textarea')
    r.open = !!box
    r.hasState = !!ta && ta.value.includes('"version":') && ta.value.includes('"day":')
    r.buttons = [...(box?.querySelectorAll('button') || [])].map(b => b.textContent)
    game.ctx.closeSaveCode(); await wait(30)
    r.closed = !document.getElementById('jv-save-code')
    // Load a changed save through the box.
    const changed = JSON.parse(JSON.stringify(start)); changed.day = (start.day || 1) + 7
    const oldConfirm = window.confirm
    window.confirm = () => true
    game.ctx.openSaveCode('load'); step(1)
    const wrap = document.getElementById('jv-save-code')
    wrap.querySelector('textarea').value = JSON.stringify(changed)
    wrap.querySelector('.jv-go').click(); await wait(30)
    r.loadedDay = game.s.day
    r.loadedBoxGone = !document.getElementById('jv-save-code')
    // Bad text is refused.
    game.ctx.openSaveCode('load'); step(1)
    const bad = document.getElementById('jv-save-code')
    bad.querySelector('textarea').value = 'not a save'
    bad.querySelector('.jv-go').click(); await wait(20)
    r.badStatus = bad.querySelector('.jv-status')?.textContent || ''
    r.badDay = game.s.day
    game.ctx.closeSaveCode(); await wait(20)
    // Put the original save back.
    game.ctx.loadCode(JSON.stringify(start)); step(2)
    r.restored = game.s.day === start.day
    window.confirm = oldConfirm
    return r
  })

  // Family profiles list and keyboard navigation.
  await run('profiles', () => {
    game.ctx.close(); step(2)
    const list = game.profileInfo()
    game.ctx.open('profiles'); step(2)
    const r = { count: list.length, letters: list.map(p => p.letter), current: list.filter(p => p.current).map(p => p.letter), modal: game.ctx.modal?.name, savedA: list[0].saved }
    game.ctx.modal.i = 0
    fire('KeyS'); step(1)
    r.focusAfterS = game.ctx.modal?.i
    fire('KeyW'); step(1)
    r.focusAfterW = game.ctx.modal?.i
    fire('Escape'); step(2)
    r.closed = !game.ctx.modal
    return r
  })

  // Diner practice: wrong trays are free, the result screen does not change
  // money or stats, and Space starts a real shift.
  await run('diner', () => {
    game.ctx.enter('diner'); step(14)
    const st = game.stage
    const r = { intro: { phase: st.phase, practice: st.practice } }
    const before = JSON.parse(JSON.stringify(game.s.diner))
    const money0 = game.s.money
    fire('KeyP'); step(6)
    r.started = { phase: st.phase, practice: st.practice, ticket: st.ticket, next: st.nextFood }
    for (let i = 0; i < 6 && st.phase === 'play'; i++) {
      const wrong = (st.nextFood + 1) % 4
      st.serveItem(wrong)
      for (let k = 0; k < 30 && st.phase !== 'play' && st.phase !== 'result'; k++) step(1)
      step(2)
    }
    r.afterWrong = { phase: st.phase, next: st.nextFood, ticket: st.ticket }
    let guard = 0
    while (st.phase !== 'result' && guard++ < 400) {
      if (st.phase === 'play') st.serveItem(st.nextFood)
      step(1, .05)
    }
    r.end = { phase: st.phase, practice: st.practice, ticket: st.ticket, guard, moneySame: game.s.money === money0, statsSame: JSON.stringify(game.s.diner) === JSON.stringify(before) }
    step(30)
    fire('Space'); step(3)
    r.real = { phase: st.phase, practice: st.practice, ticket: st.ticket }
    game.hit('Escape'); step(8)
    return r
  })

  out.pass = out.errors.length === 0
  return out
})()
