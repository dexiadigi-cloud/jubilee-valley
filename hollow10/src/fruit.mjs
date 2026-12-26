// Fruit of the Spirit: nine traits that grow as the player follows Jesus and
// cares for the people and pets of the valley. Nothing new is saved: every
// count comes from acts the game already records, so old saves work and the
// fruit is a picture of the player's life in the valley, not a score.
//
// How each trait grows (from the existing save):
//   love         answered prayers, needs given at Meeting House, days served
//   joy          feasts kept, Valley Kitchen dishes, family nights
//   peace        times of worship, prayers written in the prayer journal
//   patience     fish caught, freight yards solved
//   kindness     favours done for neighbours, pets adopted
//   goodness     town projects built, needs given
//   faithfulness Story Hall stories read, memory verses learned
//   gentleness   days served at Meeting House, pet bond hearts, tricks, bows
//   self-control verses remembered in review, diner orders served
export const FRUITS = [
  { id: 'love', name: 'Love', ref: 'John 13:34–35', color: '#d96e78',
    short: 'Care for others as Jesus cares for us.',
    next: 'Pray for someone, serve a need, or check your prayer journal.' },
  { id: 'joy', name: 'Joy', ref: 'Psalm 98:4', color: '#f0a93a',
    short: 'A glad heart that sings to God.',
    next: 'Keep a church-year feast, cook at Valley Kitchen, or hold a family night.' },
  { id: 'peace', name: 'Peace', ref: 'John 14:27', color: '#4f9d9a',
    short: 'A quiet heart that trusts Jesus.',
    next: 'Worship at the Meeting House or write a prayer in the prayer journal.' },
  { id: 'patience', name: 'Patience', ref: '1 Corinthians 9:24', color: '#7a8f52',
    short: 'Keep going and wait with a gentle heart.',
    next: 'Catch a fish at the lake or solve a yard at Valley Freight.' },
  { id: 'kindness', name: 'Kindness', ref: 'Luke 10:37', color: '#e27f5c',
    short: 'Do good to the person near you.',
    next: 'Do a favour for a neighbour or adopt a rescue pet at Lantern Rescue.' },
  { id: 'goodness', name: 'Goodness', ref: 'Matthew 5:15', color: '#c9962f',
    short: 'Let your light show God’s good ways.',
    next: 'Help build a town project at Meeting House or meet a valley need.' },
  { id: 'faithfulness', name: 'Faithfulness', ref: '1 Samuel 7:12', color: '#4f7fc4',
    short: 'Keep close to God and His word.',
    next: 'Read a Story Hall story or learn a memory verse.' },
  { id: 'gentleness', name: 'Gentleness', ref: 'Matthew 11:28–30', color: '#8b7cc4',
    short: 'Be soft and kind with words and hands.',
    next: 'Serve a valley need or care for your pet: brush, fetch or teach a trick.' },
  { id: 'self-control', name: 'Self-control', ref: 'Psalm 119:105', color: '#3f8f86',
    short: 'Choose the right way and keep your steps steady.',
    next: 'Remember a verse or help at the diner.' }
]
export const FRUIT_STAGES = ['Seed', 'Sprout', 'Leaf', 'Bud', 'Fruit']
const LEVELS = [0, 2, 5, 8, 11]
const CAP = 12
const num = v => Number.isFinite(v) ? Math.max(0, Math.floor(v)) : 0
const len = v => v && typeof v === 'object' ? Object.keys(v).length : 0

function counts(s) {
  const f = s?.faith || {}
  const flags = s?.flags || {}
  const pets = s?.pets || {}
  const owned = Array.isArray(pets.owned) ? pets.owned : []
  const answered = Array.isArray(f.prayers) ? f.prayers.filter(p => p && p.answered).length : 0
  const funded = len(f.needs)
  const served = len(f.serve)
  const bond = owned.reduce((a, id) => a + num(pets.bond?.[id]), 0)
  const tricks = owned.filter(id => pets.trick?.[id]).length
  const bows = owned.filter(id => pets.bow?.[id]).length
  const stories = len(s?.show?.seen)
  const verses = len(f.verses)
  return {
    love: answered + funded * 2 + served,
    joy: len(f.events) * 2 + num(flags.kitchen) + num(flags.familyNights) * 2,
    peace: num(f.worship) * 2 + (Array.isArray(f.prayers) ? f.prayers.length : 0),
    patience: Math.floor(num(s?.fish?.total) / 2) + num(s?.freight?.solved),
    kindness: len(s?.favors) + owned.length * 2,
    goodness: len(s?.projects) * 3 + funded * 2,
    faithfulness: Math.min(6, stories) + Math.min(6, verses),
    gentleness: served * 2 + Math.min(6, bond) + tricks + bows,
    self_control: Math.min(6, num(s?.show?.remembered)) + Math.min(6, Math.floor(num(s?.diner?.served) / 2))
  }
}

export function fruitState(s) {
  const c = counts(s)
  return FRUITS.map(def => {
    const key = def.id === 'self-control' ? 'self_control' : def.id
    const count = Math.min(CAP, num(c[key]))
    let stage = 0
    for (let i = 0; i < LEVELS.length; i++) if (count >= LEVELS[i]) stage = i
    const top = stage >= LEVELS.length - 1
    const progress = top ? 1 : Math.min(1, Math.max(0, (count - LEVELS[stage]) / (LEVELS[stage + 1] - LEVELS[stage])))
    return {
      ...def,
      count,
      stage,
      stageName: FRUIT_STAGES[stage],
      stages: FRUIT_STAGES.slice(),
      progress,
      top,
      next: top ? 'Keep growing in love and kindness.' : def.next
    }
  })
}

// A short line for the grown-up page and keepsakes.
export function fruitSummary(s) {
  const list = fruitState(s)
  const bearing = list.filter(x => x.stage >= 4).length
  return bearing + ' of ' + list.length + ' bearing fruit'
}
