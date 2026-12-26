// Grown-up progress rows and the printable family and teacher pack.
// No accounts, no scores: everything here comes from the player's own save
// and can be printed for a parent, teacher or co-op group.
import {MEMORY_VERSES, NEEDS, FESTIVALS, verseFor, bibleName} from './faithData.mjs'
import {fruitState, fruitSummary} from './fruit.mjs'
import {trHtml} from './i18n.js'

export const WEEKS = [
  {title: 'Creation', hymn: 'Praise God, from Whom All Blessings Flow',
    game: 'Walk the valley and open today’s gift near the cabin. Talk about one thing God made that you can see from your window.',
    home: 'Go outside or look from a window and draw one thing God made. Say thank you together.'},
  {title: 'The fall', hymn: 'Come, Thou Fount of Every Blessing',
    game: 'Visit the Story Hall and read “The fall” together. Trace the red line in the story.',
    home: 'Draw a heart and write one thing you are sorry for. Talk about how God still loves and keeps His promise.'},
  {title: 'Noah and the ark', hymn: 'Holy, Holy, Holy',
    game: 'Catch a fish at Stillwater Lake or ride the Jubilee Express. Look for signs of God’s care on the way.',
    home: 'Draw a rainbow and write one promise of God beside it.'},
  {title: 'Abraham and the stars', hymn: 'Joy to the World',
    game: 'Walk to Stargazer Ridge or look up at the night sky. Count as many stars or lights as you can.',
    home: 'Draw a night sky and add one star for each person in your family. Pray for them by name.'},
  {title: 'Moses and the sea', hymn: 'What a Friend We Have in Jesus',
    game: 'Visit Cedar Falls or the Stillwater Cave and talk about a time you felt afraid and God helped you.',
    home: 'Make a path on paper with two blue crayon walls of water. Walk your fingers through and say, “God makes a way.”'},
  {title: 'The good Samaritan', hymn: 'Jesus Loves Me',
    game: 'Help a neighbour in the valley: do a favour, or give to a need at the Meeting House.',
    home: 'Pick one kind act to do for someone this week. Write or draw it, and do it together.'},
  {title: 'The lost sheep', hymn: 'Amazing Grace',
    game: 'Visit Lantern Rescue and care for a pet: give a snack, brush fur, or play fetch.',
    home: 'Hide a small toy sheep and take turns finding it. Say, “God looks for us and rejoices when we come home.”'},
  {title: 'The prodigal son', hymn: 'Come, Thou Fount of Every Blessing',
    game: 'Cook together at Valley Kitchen or keep a feast in the church year.',
    home: 'Set a place at the table for someone who needs a welcome. Draw a welcome card for them.'},
  {title: 'The good shepherd', hymn: 'What a Friend We Have in Jesus',
    game: 'Sing a hymn in the Meeting House or at Hymn Drop, and listen for the Shepherd’s gentle voice.',
    home: 'Say Psalm 23 together. Draw a shepherd and a sheep to keep by your bed.'},
  {title: 'The cross', hymn: 'It Is Well with My Soul',
    game: 'Read “The cross” in the Story Hall and write a short prayer of thanks in the prayer journal.',
    home: 'Draw a cross and write “Paid in full” underneath. Talk about what Jesus did for us.'},
  {title: 'The empty tomb', hymn: 'Joy to the World',
    game: 'Read “The empty tomb” and cheer together in the Story Hall (press C to cheer).',
    home: 'Draw an empty tomb with the stone rolled away. Tell someone at home or school that Jesus is alive.'},
  {title: 'New creation', hymn: 'Praise God, from Whom All Blessings Flow',
    game: 'Read “New creation”. Visit the Memory verse page and review a verse together.',
    home: 'Draw a picture of the new creation: no more tears, no more pain, every tear wiped away. Pray the Lord’s return together.'}
]
const FALLBACK = {
  'Creation': {ref: 'Genesis 1:1', passage: 'Genesis 1:1–31', questions: ['What did God make?', 'What did God say about His creation?', 'How can you thank God for what He made?'], prayer: 'Father, thank You for making the heavens and the earth. Help me care for what You made.',
    say: ['God made the sky and the sea.', 'He spoke, and light came. The light was good.', 'He made every living thing, and He called it all very good.']},
  'The fall': {ref: 'Romans 6:23', passage: 'Genesis 3:1–24', questions: ['What did Adam and Eve do wrong?', 'What did God promise after the fall?', 'Why do we need a Savior?'], prayer: 'Lord, I am sorry for my sin. Thank You for Your promise to save.',
    say: ['God gave Adam and Eve a garden full of good things.', 'One tree was not theirs to take. They took it, and sin came in.', 'God did not leave them. He promised Someone would come to put it right.']},
  'Noah and the ark': {ref: 'Genesis 9:13', passage: 'Genesis 6:9–22; 9:8–17', questions: ['What did God tell Noah to build?', 'What did the rainbow mean?', 'How has God kept His promises to you?'], prayer: 'God, thank You for keeping Your promises. Help me trust You.',
    say: ['Noah built the ark just as God told him.', 'The rain fell for forty days. The ark stayed safe.', 'When the water went down, God set a rainbow in the sky.']},
  'Abraham and the stars': {ref: 'Genesis 15:5', passage: 'Genesis 15:1–6', questions: ['What did God show Abraham?', 'What did God promise?', 'How did Abraham respond?'], prayer: 'Lord, make my faith strong like Abraham’s. Help me believe Your promises.',
    say: ['God led Abraham outside at night.', '“Count the stars,” God said.', 'Abraham believed God, and God kept His promise.']},
  'Moses and the sea': {ref: 'Exodus 14:22', passage: 'Exodus 14:10–31', questions: ['What did Moses do at the water?', 'What happened to the sea?', 'How did God rescue His people?'], prayer: 'God, thank You for making a way for Your people. Help me follow You.',
    say: ['The people stood at the edge of the water.', 'Moses stretched out his hand, and God made a path.', 'They walked through on dry ground, and God led them home.']},
  'The good Samaritan': {ref: 'Luke 10:37', passage: 'Luke 10:25–37', questions: ['Who was the neighbor in the story?', 'Who has God placed near you to help?', 'What mercy can you show this week?'], prayer: 'Lord, open my eyes to the person near me who needs help today.',
    say: ['A man was hurt on the road. Two people walked past him.', 'A Samaritan stopped. He cleaned the wounds and paid for the man to rest at an inn.', 'Jesus said, “Go and do likewise.”']},
  'The lost sheep': {ref: 'Luke 15:6', passage: 'Luke 15:1–7', questions: ['What did the shepherd do when one sheep was lost?', 'How did the shepherd feel when he found it?', 'How does God feel when someone turns to Him?'], prayer: 'Father, Thank You for seeking the lost. Help me come home to You.',
    say: ['One little sheep wandered far from the flock.', 'The shepherd left the ninety-nine and went to look.', 'He found it, carried it home, and called his friends to rejoice.']},
  'The prodigal son': {ref: 'Luke 15:24', passage: 'Luke 15:11–32', questions: ['What did the father do when his son came home?', 'How does this story show God’s grace?', 'Who needs your welcome today?'], prayer: 'Father, thank You for running to welcome me home. Make me quick to forgive.',
    say: ['A son took his father’s money and left home. He wasted it all.', 'He came home with nothing, ready to be a servant.', 'His father ran to him, hugged him and threw a feast. “He was lost and is found!”']},
  'The good shepherd': {ref: 'John 10:11', passage: 'John 10:1–18', questions: ['How does the shepherd care for His sheep?', 'Who are His sheep?', 'How does Jesus show His love for us?'], prayer: 'Jesus, thank You for being my good shepherd. Help me listen to Your voice.',
    say: ['The shepherd knows each sheep by name.', 'He leads them to green grass and quiet water.', 'When one is in danger, he does not run away.']},
  'The cross': {ref: 'Romans 5:8', passage: 'Romans 5:6–11; John 19:16–30', questions: ['Why did Jesus die on the cross?', 'What did Jesus do for us?', 'What does His death show about God’s love?'], prayer: 'Jesus, thank You for dying for my sin. I trust in You.',
    say: ['Jesus did nothing wrong. He healed the sick and spoke of God’s love.', 'He took our sin on Himself and died on a cross.', 'He paid the debt we could not pay. Then the tomb was empty.']},
  'The empty tomb': {ref: 'Matthew 28:6', passage: 'Matthew 28:1–10', questions: ['What did the women find at the tomb?', 'What did the angel say?', 'Why is the empty tomb good news?'], prayer: 'Risen Jesus, fill my heart with joy. Help me tell others that You are alive.',
    say: ['They came at dawn and found the stone rolled away.', 'The tomb was empty. The cloths were folded and left behind.', 'An angel said, “He is risen.” They ran home with great joy.']},
  'New creation': {ref: 'Revelation 21:4–5', passage: 'Revelation 21:1–5', questions: ['What will God wipe away?', 'What does it mean that He makes all things new?', 'What hope does this give you today?'], prayer: 'God, thank You for Your promise to make all things new. Fix my hope on that day.',
    say: ['God showed John a new heaven and a new earth.', 'He will wipe away every tear. There will be no more death, mourning, crying or pain.', 'The One on the throne said, “Behold, I make all things new.”']}
}

export function weekStory(ctx, index) {
  const i = Math.max(0, Math.min(WEEKS.length - 1, Number(index) | 0))
  const w = WEEKS[i]
  const cards = ctx?.storyCards?.() || []
  const card = cards.find(c => c.title === w.title) || FALLBACK[w.title] || {}
  return {...w, week: i + 1, title: w.title, ref: card.ref || '', passage: card.passage || card.ref || '', say: card.say || [], questions: card.questions || [], prayer: card.prayer || '', verse: card.ref ? verseFor(card.ref) : ''}
}

export function nextStoryTitle(ctx) {
  const cards = ctx?.storyCards?.() || []
  const seen = ctx?.state?.show?.seen || {}
  const i = cards.findIndex((c, k) => !seen[k])
  return i >= 0 ? cards[i].title : (cards[0]?.title || 'Creation')
}

export function grownupRows(s, total = 30) {
  const f = s?.faith || {}
  const answers = Array.isArray(f.prayers) ? f.prayers.filter(p => p && p.answered).length : 0
  const flag = s?.flags || {}
  return [
    ['Stories read', Object.keys(s?.show?.seen || {}).length + ' of ' + total],
    ['Memory verses learned', Object.keys(f.verses || {}).length + ' of ' + MEMORY_VERSES.length],
    ['Verses remembered in review', String(s?.show?.remembered || 0)],
    ['Times of worship', String(f.worship || 0)],
    ['Prayers written', String(Array.isArray(f.prayers) ? f.prayers.length : 0)],
    ['Prayers marked answered', String(answers)],
    ['Valley needs given', Object.keys(f.needs || {}).length + ' of ' + NEEDS.length],
    ['Days served at Meeting House', String(Object.keys(f.serve || {}).length)],
    ['Favours done for neighbours', Object.keys(s?.favors || {}).length + ' of 10'],
    ['Town projects built', Object.keys(s?.projects || {}).length + ' of 4'],
    ['Pets adopted', (Array.isArray(s?.pets?.owned) ? s.pets.owned.length : 0) + ' of 4'],
    ['Family nights', String(flag.familyNights || 0)],
    ['Fruit of the Spirit', fruitSummary(s)]
  ]
}

function esc(t) {
  return String(t == null ? '' : t).replace(/[&<>"]/g, m => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[m]))
}
function sheet(ctx, html) {
  let el = document.getElementById('print-sheet')
  if (!el) {
    el = document.createElement('div')
    el.id = 'print-sheet'
    el.setAttribute('aria-hidden', 'true')
    document.body.append(el)
  }
  el.innerHTML = trHtml(html)
  try { ctx.tone?.(520, .06, 'sine', .03) } catch {}
  try { window.print() } catch {}
}

export function printGrownupProgress(ctx, rows) {
  const s = ctx.state
  const list = rows || grownupRows(s)
  const fruit = fruitState(s)
  const rowHtml = list.map(([label, value]) => '<div style="display:flex;justify-content:space-between;gap:16px;border-bottom:1px solid #eadfca;padding:4px 0"><span>' + esc(label) + '</span><b>' + esc(value) + '</b></div>').join('')
  const fruitHtml = fruit.map(f => '<span style="display:inline-block;margin:2px 12px 2px 0">' + esc(f.name) + ': <b>' + esc(f.stageName) + '</b></span>').join('')
  sheet(ctx, '<h1>Progress and keepsakes</h1>' +
    '<div class="ps-ref">Jubilee Valley &middot; Profile ' + esc(ctx.slotLetter ? ctx.slotLetter() : 'A') + ' &middot; Day ' + esc(s.day || 1) + ' &middot; ' + esc(bibleName()) + '</div>' +
    '<div style="display:grid;grid-template-columns:repeat(2,1fr);gap:0 28px">' + rowHtml + '</div>' +
    '<h2>Fruit of the Spirit</h2><div>' + fruitHtml + '</div>' +
    '<h2>A note for parents and teachers</h2>' +
    '<p>Jubilee Valley has no scores, no ads, no accounts and no tracking. Progress stays on this device. The game is a gentle picture of God’s grace: the cabin is a gift, giving never pays back, and rest is never a penalty. Use the talk-together questions and the printed story sheets to keep the conversation going at home or in class.</p>' +
    '<div class="ps-foot">Jubilee Valley &middot; Grown-ups &middot; Progress page for home, church or classroom.</div>')
}

export function printCurriculumLesson(ctx, weekIndex) {
  const s = ctx.state
  const w = weekStory(ctx, weekIndex)
  const questions = w.questions && w.questions.length ? w.questions : ['What does this story show about God?', 'What does it show about people?', 'What will you do about it this week?']
  sheet(ctx, '<h1>Week ' + w.week + ' &middot; ' + esc(w.title) + '</h1>' +
    '<div class="ps-ref">Jubilee Valley &middot; Family and teacher pack &middot; Week ' + w.week + ' of 12 &middot; ' + esc(w.ref) + ' &middot; Passage: ' + esc(w.passage) + ' &middot; ' + esc(bibleName()) + '</div>' +
    '<div class="ps-verse">&ldquo;' + esc(w.verse) + '&rdquo;</div>' +
    '<h2>The story</h2><div class="ps-story">' + (w.say || []).map(x => '<p>' + esc(x) + '</p>').join('') + '</div>' +
    '<h2>Talk together</h2><ol>' + questions.map(x => '<li>' + esc(x) + '</li>').join('') + '</ol>' +
    '<h2>Pray</h2><p>' + esc(w.prayer) + '</p>' +
    '<h2>Sing</h2><p>' + esc(w.hymn) + ' (find it in the Meeting House Hymns page or at Hymn Drop).</p>' +
    '<h2>Do together</h2><p><b>In the game:</b> ' + esc(w.game) + '</p><p><b>At home or in class:</b> ' + esc(w.home) + '</p>' +
    '<div class="ps-foot">Jubilee Valley &middot; Family and teacher pack &middot; Profile ' + esc(ctx.slotLetter ? ctx.slotLetter() : 'A') + ' &middot; Day ' + esc(s.day || 1) + '</div>')
}

// Weekly family recap: the last seven game days of stories, verses, prayers,
// gifts, kindness and church life, plus one talk-together story and a next step.
export function printFamilyRecap(ctx) {
  const s = ctx.state || {}, f = s.faith || {}, flags = s.flags || {}, day = s.day || 1
  const weekStart = Math.max(1, day - 6)
  const stories = ctx.storyCards?.() || []
  const seen = s.show?.seen || {}
  const readWeek = Object.keys(seen).map(Number).filter(i => Number.isInteger(i) && stories[i] && (+seen[i] >= weekStart)).sort((a, b) => (+seen[b]) - (+seen[a]))
  const nextIdx = stories.findIndex((c, i) => !seen[i])
  const nextCard = nextIdx >= 0 ? stories[nextIdx] : null
  const focus = readWeek.length ? stories[readWeek[0]] : (nextCard || stories[0] || null)
  const verses = Object.entries(f.verses || {}).filter(([, d]) => +d >= weekStart).map(([k]) => k)
  const prayers = (Array.isArray(f.prayers) ? f.prayers : []).filter(p => p && +p.day >= weekStart)
  const needs = NEEDS.filter(n => +((f.needs || {})[n.id] || 0) >= weekStart).map(n => n.title)
  const served = NEEDS.filter(n => +((f.serve || {})[n.id] || 0) >= weekStart).map(n => n.title)
  const feasts = FESTIVALS.filter(x => +((f.events || {})[x.id] || 0) >= weekStart).map(x => x.name)
  const favors = Object.keys(s.favors || {}).filter(id => +s.favors[id] >= weekStart)
  const greeted = Object.keys(s.friends || {}).length
  const besties = Object.keys(s.besties || {}).length
  const familyNights = flags.familyNights || 0
  const lastNight = flags.familyNightDay
  const worshiped = !!(f.lastWorshipDay && f.lastWorshipDay >= weekStart)
  const fruit = fruitState(s)
  const week = WEEKS[Math.floor(Math.max(0, day - 1) / 7) % WEEKS.length]

  let html = '<h1>A week in the valley &middot; Family recap</h1>' +
    '<div class="ps-ref">Profile ' + esc(ctx.slotLetter ? ctx.slotLetter() : 'A') + ' &middot; Day ' + esc(day) + ' &middot; Days ' + esc(weekStart) + ' to ' + esc(day) + ' &middot; ' + esc(bibleName()) + '</div>'

  html += '<h2>Stories we read' + (readWeek.length ? ' (' + readWeek.length + ')' : '') + '</h2>'
  if (readWeek.length) {
    html += '<ul style="margin:4px 0 0;padding-left:20px">'
    for (const i of readWeek) html += '<li>' + esc(stories[i].title) + ' &middot; Day ' + esc(seen[i]) + '</li>'
    html += '</ul>'
  } else {
    html += '<p>No new stories yet this week.' + (nextCard ? ' Next up: <b>' + esc(nextCard.title) + '</b> (' + esc(nextCard.ref) + ').' : '') + '</p>'
  }

  html += '<h2>Verses we are learning</h2>'
  if (verses.length) {
    html += '<ul style="margin:4px 0 0;padding-left:20px">'
    for (const ref of verses.slice(0, 12)) html += '<li>' + esc(ref) + '</li>'
    html += '</ul>'
  } else html += '<p>No new verses yet this week. Open the Meeting House or the Story Hall and press T to remember one.</p>'

  html += '<h2>Prayer and worship</h2><ul style="margin:4px 0 0;padding-left:20px">' +
    '<li>Prayers written this week: ' + esc(prayers.length) + ' (kept private in your save)</li>' +
    '<li>Worshiped at the Meeting House this week: ' + (worshiped ? 'Yes' : 'Not yet') + '</li>' +
    '<li>Times of worship so far: ' + esc(f.worship || 0) + '</li>' +
    '<li>Feasts kept this week: ' + (feasts.length ? esc(feasts.join(', ')) : 'None yet') + '</li></ul>'

  html += '<h2>Gifts and kindness</h2><ul style="margin:4px 0 0;padding-left:20px">' +
    '<li>Valley needs given: ' + esc(Object.keys(f.needs || {}).length) + ' of ' + esc(NEEDS.length) + (needs.length ? ' (this week: ' + esc(needs.join(', ')) + ')' : '') + '</li>' +
    '<li>Times served at a valley need this week: ' + esc(served.length) + (served.length ? ' (' + esc(served.join(', ')) + ')' : '') + '</li>' +
    '<li>Favours done for neighbours this week: ' + esc(favors.length) + '</li>' +
    '<li>Neighbours greeted: ' + esc(greeted) + ' &middot; Best friends: ' + esc(besties) + '</li></ul>'

  html += '<h2>Family life</h2><ul style="margin:4px 0 0;padding-left:20px">' +
    '<li>Family nights so far: ' + esc(familyNights) + (lastNight ? ' (last on Day ' + esc(lastNight) + ')' : '') + '</li>' +
    '<li>Fruit of the Spirit: ' + fruit.map(x => esc(x.name) + ' (' + esc(x.stageName) + ')').join(' &middot; ') + '</li></ul>'

  if (focus) {
    const verse = verseFor(focus.ref) || focus.verse || ''
    const qs = (focus.questions && focus.questions.length ? focus.questions : ['What does this story show about God?', 'What does it show about people?', 'What will you do about it this week?']).slice(0, 3)
    html += '<h2>Talk together: ' + esc(focus.title) + '</h2>' +
      '<div class="ps-ref">' + esc(focus.ref) + (focus.passage ? ' &middot; Passage: ' + esc(focus.passage) : '') + ' &middot; ' + esc(bibleName()) + '</div>'
    if (verse) html += '<div class="ps-verse">&ldquo;' + esc(verse) + '&rdquo;</div>'
    html += '<ol style="margin:4px 0 0">' + qs.map(q => '<li>' + esc(q) + '</li>').join('') + '</ol>'
    if (focus.prayer) html += '<p style="margin:8px 0 0"><b>Pray:</b> ' + esc(focus.prayer) + '</p>'
  }

  html += '<h2>Next week</h2><p>' + (nextCard ? 'Next story: <b>' + esc(nextCard.title) + '</b> (' + esc(nextCard.ref) + '). ' : 'Read a favourite story again and invite someone to listen. ') +
    'At home or in class: ' + esc(week.home) + '</p>' +
    '<div class="ps-foot">Jubilee Valley &middot; Family recap &middot; Print this sheet for home, church or class.</div>'
  sheet(ctx, html)
}

// Printable family certificate. It celebrates acts of faith and kindness the
// player has done; no scores, no ranking and no prizes.
export function printCertificate(ctx) {
  const s = ctx.state || {}, f = s.faith || {}, day = s.day || 1
  const stories = Object.keys(s.show?.seen || {}).length
  const verses = Object.keys(f.verses || {}).length
  const prayers = Array.isArray(f.prayers) ? f.prayers.length : 0
  const gifts = Object.keys(f.needs || {}).length
  const favors = Object.keys(s.favors || {}).length
  const served = Object.keys(f.serve || {}).length
  const feasts = Object.keys(f.events || {}).length
  const greeted = Object.keys(s.friends || {}).length
  const ref = 'Psalm 119:105'
  const verse = verseFor(ref)
  const profile = ctx.slotLetter ? ctx.slotLetter() : 'A'
  const html = '<h1>What I learned in Jubilee Valley</h1>' +
    '<div class="ps-ref">A family certificate &middot; Profile ' + esc(profile) + ' &middot; Day ' + esc(day) + ' &middot; ' + esc(bibleName()) + '</div>' +
    '<p style="font-size:17px;margin:10px 0 6px">This certificate celebrates what this child has learned and done in Jubilee Valley.</p>' +
    '<p style="font-size:17px;margin:12px 0"><b>Name:</b> ______________________________________</p>' +
    '<ul style="margin:6px 0 0;padding-left:20px;font-size:16px;line-height:1.55">' +
    '<li>Picture-Bible stories read: ' + esc(stories) + '</li>' +
    '<li>Memory verses learned: ' + esc(verses) + '</li>' +
    '<li>Prayers written to God: ' + esc(prayers) + '</li>' +
    '<li>Gifts given to valley needs: ' + esc(gifts) + ' of ' + esc(NEEDS.length) + '</li>' +
    '<li>Favours done for neighbours: ' + esc(favors) + ' of 10</li>' +
    '<li>Times serving at a valley need: ' + esc(served) + '</li>' +
    '<li>Church-year feasts kept: ' + esc(feasts) + ' of ' + esc(FESTIVALS.length) + '</li>' +
    '<li>Neighbours greeted: ' + esc(greeted) + '</li></ul>' +
    (verse ? '<div class="ps-verse">&ldquo;' + esc(verse) + '&rdquo;</div>' : '') +
    '<div class="ps-ref" style="text-align:right">' + esc(ref) + ' &middot; ' + esc(bibleName()) + '</div>' +
    '<p style="font-size:16px;margin:18px 0 4px">Well done. Keep reading, keep praying, and keep loving your neighbour.</p>' +
    '<table style="width:100%;margin-top:26px;border-collapse:collapse;font-size:15px"><tr>' +
    '<td style="width:50%;padding-right:18px;border-top:1px solid #6b5a48;padding-top:6px">Child</td>' +
    '<td style="width:50%;padding-left:18px;border-top:1px solid #6b5a48;padding-top:6px">Parent or teacher</td></tr></table>' +
    '<div class="ps-foot">Jubilee Valley &middot; Family certificate &middot; Print for home, church or class.</div>'
  sheet(ctx, html)
}
