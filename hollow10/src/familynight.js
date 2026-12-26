// Family night: a guided ten-minute time together with one Story Hall story,
// its verse, three talk-about questions and a prayer. Works on the wide
// screen and on the portrait phone. Buffy wires ctx.open('familynight'),
// menus.menu -> familyNightDraw, pocket.phoneMenu -> familyNightPhone, and
// main.worldKeys -> familyNightKey.
import {txt} from './ui.js'
import {rect,oval,line,icon} from './painter.js'
import {text,copy,surface,gradient,ink,paper,pine,stone,mint,white,gold} from './folio.js'
import {artFor,drawCover} from './artImg.js'
import {quote} from './storyArt.js'
import {verseFor,bibleName} from './faithData.mjs'
import {trHtml} from './i18n.js'

const STEPS = ['Welcome', 'Story', 'Verse', 'Talk together', 'Pray', 'Good night']
const FALLBACK = [{
  title: 'Creation', ref: 'Genesis 1:1', art: 'sun',
  verse: 'In the beginning God created the heavens and the earth.',
  say: ['God made the sky and the sea.', 'He spoke, and light came. The light was good.', 'He made every living thing, and He called it all very good.'],
  context: 'God made everything by His word, and He called it good.',
  questions: ['What did God make?', 'What did God say about His creation?', 'How can you thank God for what He made?'],
  prayer: 'Father, thank You for making the heavens and the earth. Help me care for what You made.'
}]

function getCards(ctx) {
  const list = ctx.storyCards?.()
  return Array.isArray(list) && list.length ? list : FALLBACK
}
function ensure(ctx) {
  const cards = getCards(ctx), u = ctx.modal, s = ctx.state
  if (!Number.isInteger(u.i) || u.i < 0 || u.i >= cards.length) {
    const seen = s?.show?.seen || {}
    const next = cards.findIndex((_, k) => !seen[k])
    u.i = next >= 0 ? next : 0
  }
  if (!Number.isInteger(u.step) || u.step < 0 || u.step > 5) u.step = 0
  return {cards, u, s, card: cards[u.i]}
}
function esc(t) {
  return String(t == null ? '' : t).replace(/[&<>"]/g, m => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[m]))
}
function cardVerse(card) { return card.ref ? (verseFor(card.ref) || card.verse || '') : (card.verse || '') }
function questionsOf(card) {
  return Array.isArray(card.questions) && card.questions.length
    ? card.questions
    : ['What does this story show about God?', 'What does it show about people?', 'What will you do about it this week?']
}
function printNight(ctx, card) {
  let sheet = document.getElementById('print-sheet')
  if (!sheet) {
    sheet = document.createElement('div')
    sheet.id = 'print-sheet'
    sheet.setAttribute('aria-hidden', 'true')
    document.body.append(sheet)
  }
  const qs = questionsOf(card)
  sheet.innerHTML = trHtml('<h1>Family night &middot; ' + esc(card.title) + '</h1>' +
    '<div class="ps-ref">' + esc(card.ref) + ' &middot; Passage: ' + esc(card.passage || card.ref) + ' &middot; ' + esc(bibleName()) + ' &middot; Jubilee Valley</div>' +
    '<div class="ps-verse">&ldquo;' + esc(cardVerse(card)) + '&rdquo;</div>' +
    '<h2>The story</h2><div class="ps-story">' + (card.say || []).map(x => '<p>' + esc(x) + '</p>').join('') + '</div>' +
    '<h2>What it means</h2><p>' + esc(card.context || (card.say || [''])[0]) + '</p>' +
    '<h2>Talk together</h2><ol>' + qs.map(x => '<li>' + esc(x) + '</li>').join('') + '</ol>' +
    '<h2>Pray</h2><p>' + esc(card.prayer || '') + '</p>' +
    '<div class="ps-foot">Jubilee Valley &middot; Family night &middot; A short time with God for home or class.</div>')
  try { ctx.tone?.(520, .06, 'sine', .03) } catch {}
  try { window.print() } catch {}
}
function finishNight(ctx, u) {
  if (u.finished) return
  u.finished = true
  const s = ctx.state
  if (!s) return
  s.flags = s.flags || {}
  if (s.flags.familyNightDay !== s.day) {
    s.flags.familyNights = (s.flags.familyNights || 0) + 1
    s.flags.familyNightDay = s.day
    ctx.save?.()
    try { ctx.jingle?.() } catch {}
  }
}

export function familyNightDraw(ctx, c) {
  if (ctx.modal?.name === 'familynight') drawAll(ctx, c, 1280, 720, (x, y, w, h, fn) => ctx.button(x, y, w, h, fn), false)
}
export function familyNightPhone(ctx, c, H, tap) {
  if (ctx.modal?.name === 'familynight') drawAll(ctx, c, 720, H, (x, y, w, h, fn) => { tap(x, y, w, h, fn); return false }, true)
}

function drawAll(ctx, c, W, H, hit, phone) {
  const {cards, u, s, card} = ensure(ctx)
  const step = u.step, count = cards.length
  if (!phone) rect(c, 0, 0, W, H, '#100d22a1')
  const ox = phone ? 14 : 56, oy = phone ? 18 : 24, ow = W - ox * 2, oh = H - oy * 2
  surface(c, ox, oy, ow, oh, phone ? 30 : 40, phone ? gradient(c, 0, 0, 0, H, '#fffcf4', '#f4ecdc') : gradient(c, 0, oy, 0, oh, '#fffcf4', '#f9f3e7'), 4, '#fffdf1')
  const hx = ox + (phone ? 26 : 44), hy = oy + (phone ? 46 : 50)
  text(c, 'Family night', hx, hy, phone ? 32 : 36, phone ? 340 : 360, ink)
  // Leave room at the right for a visible exit button on every step.
  const closeW = phone ? 62 : 66, closeX = ox + ow - closeW / 2 - (phone ? 12 : 26)
  const stepRight = ox + ow - closeW - (phone ? 26 : 50)
  text(c, STEPS[step] + '  ·  ' + (step + 1) + ' of ' + STEPS.length, stepRight, hy, phone ? 17 : 19, phone ? 205 : 250, step === 5 ? pine : stone, 'right', 'Body')
  if (!phone) {
    const cy = hy + 26
    for (let i = 0; i < STEPS.length; i++) {
      const on = i <= step
      oval(c, stepRight - (STEPS.length - 1 - i) * 22, cy, on ? 7 : 5.5, on ? 7 : 5.5, on ? pine : '#e7dcc6', 0, on ? '#0b4d40' : '#d6c9ad', 1.6)
    }
  }
  const closeOver = hit(closeX - closeW / 2, hy - closeW / 2, closeW, closeW, () => ctx.close())
  oval(c, closeX, hy, closeW * .37, closeW * .37, closeOver ? '#e2dccf' : '#f0eee6')
  line(c, [closeX - 8, hy - 8, closeX + 8, hy + 8], stone, 3.6)
  line(c, [closeX + 8, hy - 8, closeX - 8, hy + 8], stone, 3.6)
  const px = ox + (phone ? 24 : 44), pw = ow - (phone ? 48 : 88)
  const top = oy + (phone ? 84 : 108)
  const footerH = phone ? (step === 5 ? 224 : 122) : 86
  const bottom = oy + oh - footerH
  const ch = bottom - top
  const small = phone ? 22 : 23
  const btn = (x, y, w, h, label, fn, kind = 'primary', size = phone ? 21 : 22) => {
    const over = hit(x, y, w, h, fn) && !ctx.touch
    const dark = kind === 'primary', quiet = kind === 'quiet'
    const fill = dark ? (over ? '#188467' : gradient(c, x, y, 0, h, '#167763', pine)) : quiet ? (over ? '#e7e3db' : '#f0eee6') : (over ? '#c3e6d7' : mint)
    surface(c, x, y, w, h, h / 2, fill, dark ? 1 : 0, dark ? '#0e6757' : null)
    text(c, label, x + w / 2, y + h * .5 + 1, size, w - 20, dark ? white : quiet ? stone : pine, 'center')
    return over
  }

  if (step === 0) {
    const q = phone ? Math.max(0, (ch - 520) / 2) : 0
    text(c, 'A story, a verse and a prayer', W / 2, top + q + (phone ? 46 : 54), phone ? 20 : 22, pw, stone, 'center', 'Body')
    text(c, card.title, W / 2, top + q + (phone ? 108 : 118), phone ? 36 : 42, pw - 80, ink, 'center')
    text(c, card.ref, W / 2, top + q + (phone ? 152 : 164), phone ? 21 : 22, pw - 80, pine, 'center', 'Body')
    const blurb = 'About 10 minutes. Read one story, look at its verse, talk about three questions, and pray together.'
    copy(c, blurb, px + pw * .5, top + q + (phone ? 190 : 204), pw - (phone ? 32 : 180), phone ? 130 : 96, phone ? 22 : 23, stone, 'center', true)
    const ay = top + q + (phone ? 340 : 336), aw = phone ? 56 : 60, ah = phone ? 56 : 60
    btn(px + 8, ay, aw, ah, '‹', () => { u.i = (u.i + count - 1) % count; ctx.tone?.(430, .06, 'sine', .03) }, 'secondary', 30)
    btn(px + pw - aw - 8, ay, aw, ah, '›', () => { u.i = (u.i + 1) % count; ctx.tone?.(520, .06, 'sine', .03) }, 'secondary', 30)
    text(c, 'Story ' + (u.i + 1) + ' of ' + count + (ctx.touch ? '   ·   Use the arrows' : '   ·   A / D change story'), W / 2, ay + ah + 34, phone ? 18 : 19, pw - 130, stone, 'center', 'Body')
    text(c, 'Gather everyone. Put screens away except this one.', W / 2, bottom - (phone ? 34 : 26), phone ? 19 : 20, pw - 20, pine, 'center', 'Body')
  } else if (step === 1) {
    const ah = phone ? 190 : 300
    const ay = top + (phone ? 2 : 4)
    const iw = phone ? pw : pw * .5 - 18
    const img = artFor('story', card.art)
    if (!drawCover(c, img, px, ay, iw, ah, .5, .5, 22)) {
      const g = gradient(c, 0, ay, 0, ay + ah, card.sky?.[0] || '#ffe08a', card.sky?.[1] || card.ground || '#7fb070')
      rect(c, px, ay, iw, ah, g, 22)
      oval(c, px + iw * .5, ay + ah * .5, ah * .26, ah * .26, '#fff8d0', 0, '#ffd35f', 4)
    }
    const tx = phone ? px : px + iw + 28, tw = phone ? pw : pw - iw - 28
    let ty = phone ? ay + ah + 26 : ay + 14
    text(c, card.title, tx, ty, phone ? 29 : 34, tw, ink)
    ty += phone ? 40 : 46
    text(c, card.ref, tx, ty, phone ? 19 : 20, tw, pine, 'left', 'Body')
    ty += phone ? 24 : 28
    const say = card.say || []
    if (phone) {
      const space = Math.max(46, Math.min(86, (bottom - ty - 10) / Math.max(1, say.length)))
      say.forEach((line2, k) => copy(c, line2, tx, ty + k * space, tw, space - 6, 22, ink))
    } else {
      const space = Math.min(96, (bottom - ty - 8) / Math.max(1, say.length))
      say.forEach((line2, k) => copy(c, line2, tx, ty + k * space, tw, space - 8, 24, ink))
    }
  } else if (step === 2) {
    text(c, 'Verse', px + 6, top + 10, phone ? 26 : 28, 200, ink)
    const v = '“' + cardVerse(card) + '”'
    copy(c, v, px + (phone ? 6 : 50), top + (phone ? 56 : 64), pw - (phone ? 12 : 100), ch - (phone ? 150 : 170), phone ? 27 : 31, pine)
    text(c, card.ref + '   ·   ' + bibleName(), px + pw - (phone ? 6 : 50), top + ch - (phone ? 74 : 70), phone ? 19 : 20, pw, stone, 'right', 'Body')
    text(c, 'Read it once out loud. Then let someone else read it too.', px + 6, top + ch - (phone ? 30 : 24), phone ? 18 : 19, pw - 12, stone, 'left', 'Body')
  } else if (step === 3) {
    text(c, 'Talk together', px + 6, top + (phone ? 6 : 10), phone ? 28 : 30, 360, ink)
    text(c, 'No wrong answers. Give everyone a turn.', px + pw - 6, top + (phone ? 10 : 16), phone ? 17 : 19, 280, stone, 'right', 'Body')
    const qs = questionsOf(card).slice(0, 3)
    const listTop = top + (phone ? 42 : 56)
    const rowGap = 12
    const rowH = Math.min(phone ? 150 : 122, (ch - (listTop - top) - rowGap * 2) / 3)
    qs.forEach((q, k) => {
      const y = listTop + k * (rowH + rowGap)
      surface(c, px, y, pw, rowH, phone ? 20 : 22, '#fffdf6', 1, '#efe4cc')
      oval(c, px + (phone ? 32 : 38), y + rowH * .5, phone ? 20 : 22, phone ? 20 : 22, mint)
      text(c, String(k + 1), px + (phone ? 32 : 38), y + rowH * .5 + 1, phone ? 20 : 22, 40, pine)
      copy(c, q, px + (phone ? 64 : 76), y + 8, pw - (phone ? 84 : 104), rowH - 16, phone ? 23 : 25, ink)
    })
  } else if (step === 4) {
    text(c, 'Pray', px + 6, top + 10, phone ? 28 : 30, 200, ink)
    const p = (card.prayer || 'Father, thank You for this time together. Help us follow You.') + ' Amen.'
    copy(c, p, px + (phone ? 8 : 60), top + (phone ? 56 : 64), pw - (phone ? 16 : 120), ch - (phone ? 142 : 156), phone ? 26 : 30, ink)
    text(c, 'You can pray these words together, or each say a line.', px + 6, top + ch - (phone ? 34 : 26), phone ? 18 : 19, pw - 12, stone, 'left', 'Body')
  } else {
    const cy = top + ch * (phone ? .36 : .34)
    const cr = phone ? 104 : 120
    surface(c, W / 2 - cr, cy - cr, cr * 2, cr * 2, cr, '#fff3cf', 0)
    for (let k = 0; k < 12; k++) {
      const a = k * Math.PI / 6
      line(c, [W / 2 + Math.cos(a) * 84, cy + Math.sin(a) * 84, W / 2 + Math.cos(a) * 104, cy + Math.sin(a) * 104], '#ffb84a', phone ? 6 : 7)
    }
    oval(c, W / 2, cy, phone ? 58 : 66, phone ? 58 : 66, gold)
    oval(c, W / 2, cy, phone ? 40 : 46, phone ? 40 : 46, '#fff8d6')
    text(c, 'A good night together.', W / 2, cy + (phone ? 148 : 168), phone ? 33 : 42, pw - 40, ink, 'center')
    text(c, card.title, W / 2, cy + (phone ? 196 : 224), phone ? 23 : 26, pw - 40, pine, 'center')
    copy(c, 'God’s word is a lamp to our feet. Come back tomorrow for another story.', px + (phone ? 16 : 120), cy + (phone ? 228 : 268), pw - (phone ? 32 : 240), phone ? 110 : 80, phone ? 21 : 23, stone, 'center')
    text(c, 'Family nights this week: ' + (s.flags?.familyNights || 0), W / 2, bottom - (phone ? 22 : 18), phone ? 18 : 19, pw, stone, 'center', 'Body')
  }

  // Footer buttons.
  const fy = bottom + (phone ? 8 : 12)
  if (step === 5) {
    if (phone) {
      const bw = (pw - 12) / 2, bh = 68
      btn(px + 6, fy + 4, pw - 12, bh + 8, 'Back to the valley', () => ctx.close(), 'primary', 22)
      btn(px + 6, fy + bh + 22, bw, bh, 'Another story', () => { u.step = 0; u.finished = false; u.i = (u.i + 1) % count; ctx.tone?.(520, .06, 'sine', .03) }, 'secondary', 21)
      btn(px + 6 + bw + 10, fy + bh + 22, bw, bh, 'Print this night', () => printNight(ctx, card), 'secondary', 21)
    } else {
      btn(px, fy, 260, 54, 'Back to the valley', () => ctx.close(), 'secondary', 21)
      btn(px + pw / 2 - 130, fy, 260, 54, 'Another story', () => { u.step = 0; u.finished = false; u.i = (u.i + 1) % count; ctx.tone?.(520, .06, 'sine', .03) }, 'secondary', 21)
      btn(px + pw - 260, fy, 260, 54, 'Print this night', () => printNight(ctx, card), 'primary', 21)
    }
  } else if (phone) {
    const bh = 76, by = fy
    if (step > 0) btn(px + 6, by, 190, bh, 'Back', () => { u.step = Math.max(0, step - 1); ctx.tone?.(430, .06, 'sine', .03) }, 'quiet', 21)
    const label = ['Begin', 'Next', 'Next', 'Next', 'Amen'][step]
    btn(step > 0 ? px + pw - 330 : px + 6, by, step > 0 ? 320 : pw - 12, bh, label, () => nextStep(ctx, u, step), 'primary', 22)
  } else {
    if (step > 0) btn(px, fy, 170, 54, 'Back', () => { u.step = Math.max(0, step - 1); ctx.tone?.(430, .06, 'sine', .03) }, 'quiet', 21)
    else btn(px, fy, 170, 54, 'Not now', () => ctx.close(), 'quiet', 21)
    const label = ['Begin', 'Next', 'Next', 'Next', 'Amen'][step]
    btn(px + pw - 240, fy, 240, 54, label, () => nextStep(ctx, u, step), 'primary', 22)
    if (step > 0) btn(px + pw - 480, fy, 220, 54, 'Print this night', () => printNight(ctx, card), 'secondary', 20)
  }
}

function nextStep(ctx, u, step) {
  if (step < 4) {
    u.step = step + 1
    ctx.tone?.(520 + step * 40, .07, 'sine', .04)
  } else if (step === 4) {
    u.step = 5
    finishNight(ctx, u)
    ctx.tone?.(660, .09, 'sine', .05, 880)
  }
}

export function familyNightKey(ctx) {
  const u = ctx.modal
  if (!u || u.name !== 'familynight') return
  const {cards, card} = ensure(ctx)
  const h = ctx.hit
  if (h('Escape')) { ctx.close(); return }
  if (h('KeyP')) { printNight(ctx, card); return }
  if (u.step === 0 && (h('KeyA') || h('KeyD'))) {
    u.i = (u.i + (h('KeyD') ? 1 : -1) + cards.length) % cards.length
    ctx.tone?.(520, .06, 'sine', .03)
    return
  }
  if (h('Space')) {
    if (u.step < 5) nextStep(ctx, u, u.step)
    else ctx.close()
  }
}
