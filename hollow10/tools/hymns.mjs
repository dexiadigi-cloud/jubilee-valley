// Builds src/records.json from public-domain hymn tunes.
// Every tune here is older than 1800 and its text and melody are public domain.
// Notes are [startBeat, midiPitch, gateBeats, velocity, part].
// part 0 = melody, part 2 = bass, part 3 = chord pad, part 4 = picked arpeggio.
import {writeFileSync} from 'node:fs'

// Bass pitch and pad voicing for each chord. The pad sits in the middle
// register so the melody stays clear above it.
const CH = {
  G:  {bass: 43, pad: [55, 59, 62]},
  D:  {bass: 38, pad: [57, 62, 66]},
  A:  {bass: 45, pad: [57, 61, 64]},
  C:  {bass: 48, pad: [55, 60, 64]},
  F:  {bass: 41, pad: [57, 60, 65]},
  Em: {bass: 40, pad: [55, 59, 64]},
  Dm: {bass: 38, pad: [57, 62, 65]},
  Am: {bass: 45, pad: [57, 60, 64]},
  Bm: {bass: 47, pad: [59, 62, 66]},
  Bb: {bass: 46, pad: [58, 62, 65]},
  Eb: {bass: 39, pad: [55, 58, 63]},
  Ab: {bass: 44, pad: [56, 60, 63]}
}

// bars: [chord, [[beatInBar, pitch, beats], ...]]
// The melody is written one beat to the quarter note.
const hymns = [
  {
    id: 'disc0', title: 'Amazing Grace (New Britain)', style: 'folk',
    views: '2.1M', rank: 1, bpm: 84, meter: 3, passes: 2,
    pickup: [[62, 1]],
    bars: [
      ['G',  [[0, 67, 2], [2, 71, 1]]],
      ['G',  [[0, 67, 2], [2, 71, 1]]],
      ['C',  [[0, 69, 1], [1, 67, 1], [2, 64, 1]]],
      ['G',  [[0, 62, 3]]],
      ['G',  [[0, 67, 2], [2, 71, 1]]],
      ['Em', [[0, 67, 2], [2, 71, 1]]],
      ['D',  [[0, 69, 1], [1, 67, 1], [2, 64, 1]]],
      ['D',  [[0, 62, 3]]],
      ['G',  [[0, 67, 2], [2, 71, 1]]],
      ['G',  [[0, 67, 2], [2, 71, 1]]],
      ['C',  [[0, 69, 1], [1, 67, 1], [2, 64, 1]]],
      ['G',  [[0, 62, 3]]],
      ['G',  [[0, 62, 1], [1, 67, 1], [2, 71, 1]]],
      ['Em', [[0, 71, 1], [1, 69, 1], [2, 67, 1]]],
      ['D',  [[0, 64, 1], [1, 62, 2]]],
      ['G',  [[0, 67, 3]]]
    ]
  },
  {
    id: 'disc1', title: 'Holy, Holy, Holy (Nicaea)', style: 'night',
    views: '1.6M', rank: 2, bpm: 100, meter: 4, passes: 2,
    bars: [
      ['D',  [[0, 62, 1], [1, 66, 1], [2, 69, 2]]],
      ['A',  [[0, 69, 2], [2, 67, 1], [3, 66, 1]]],
      ['D',  [[0, 62, 1], [1, 66, 1], [2, 69, 2]]],
      ['G',  [[0, 71, 1], [1, 69, 1], [2, 67, 1], [3, 66, 1]]],
      ['D',  [[0, 62, 1], [1, 66, 1], [2, 69, 2]]],
      ['G',  [[0, 71, 1], [1, 69, 1], [2, 67, 2]]],
      ['A',  [[0, 69, 1], [1, 71, 1], [2, 69, 1], [3, 67, 1]]],
      ['D',  [[0, 66, 2], [2, 62, 2]]],
      ['D',  [[0, 62, 1], [1, 66, 1], [2, 69, 2]]],
      ['A',  [[0, 69, 2], [2, 67, 1], [3, 66, 1]]],
      ['D',  [[0, 62, 1], [1, 66, 1], [2, 69, 2]]],
      ['G',  [[0, 71, 1], [1, 69, 1], [2, 67, 1], [3, 66, 1]]],
      ['D',  [[0, 69, 1], [1, 71, 1], [2, 69, 2]]],
      ['G',  [[0, 67, 1], [1, 66, 1], [2, 64, 2]]],
      ['A',  [[0, 64, 1], [1, 66, 1], [2, 67, 1], [3, 64, 1]]],
      ['D',  [[0, 62, 4]]]
    ]
  },
  {
    id: 'disc2', title: 'Come Thou Fount (Nettleton)', style: 'soul',
    views: '1.2M', rank: 3, bpm: 88, meter: 4, passes: 2,
    bars: [
      ['D',  [[0, 62, 1], [1, 64, 1], [2, 66, 1], [3, 69, 1]]],
      ['D',  [[0, 69, 1.5], [1.5, 71, .5], [2, 69, 1], [3, 66, 1]]],
      ['G',  [[0, 64, 1], [1, 62, 1], [2, 64, 1], [3, 66, 1]]],
      ['A',  [[0, 64, 2], [2, 62, 2]]],
      ['D',  [[0, 62, 1], [1, 64, 1], [2, 66, 1], [3, 69, 1]]],
      ['D',  [[0, 69, 1.5], [1.5, 71, .5], [2, 69, 1], [3, 66, 1]]],
      ['G',  [[0, 64, 1], [1, 66, 1], [2, 67, 1], [3, 69, 1]]],
      ['A',  [[0, 69, 2], [2, 66, 2]]],
      ['D',  [[0, 66, 1], [1, 66, 1], [2, 67, 1], [3, 69, 1]]],
      ['D',  [[0, 71, 1.5], [1.5, 69, .5], [2, 66, 2]]],
      ['G',  [[0, 64, 1], [1, 66, 1], [2, 67, 1], [3, 69, 1]]],
      ['A',  [[0, 69, 4]]],
      ['D',  [[0, 62, 1], [1, 64, 1], [2, 66, 1], [3, 69, 1]]],
      ['D',  [[0, 71, 1], [1, 69, 1], [2, 66, 1], [3, 64, 1]]],
      ['A',  [[0, 64, 1], [1, 66, 1], [2, 64, 1], [3, 62, 1]]],
      ['D',  [[0, 62, 4]]]
    ]
  },
  {
    id: 'disc3', title: 'What a Friend We Have in Jesus (Converse)', style: 'coast',
    views: '980K', rank: 4, bpm: 84, meter: 4, passes: 2,
    bars: [
      ['F',  [[0, 65, 1], [1, 65, 1], [2, 69, 1], [3, 72, 1]]],
      ['C',  [[0, 72, 2], [2, 69, 1], [3, 67, 1]]],
      ['F',  [[0, 65, 1], [1, 67, 1], [2, 69, 1], [3, 70, 1]]],
      ['C',  [[0, 69, 2], [2, 67, 2]]],
      ['F',  [[0, 65, 1], [1, 65, 1], [2, 69, 1], [3, 72, 1]]],
      ['C',  [[0, 72, 2], [2, 69, 1], [3, 67, 1]]],
      ['F',  [[0, 65, 1], [1, 67, 1], [2, 69, 1], [3, 72, 1]]],
      ['F',  [[0, 69, 1], [1, 67, 1], [2, 65, 2]]],
      ['Bb', [[0, 70, 1], [1, 70, 1], [2, 69, 1], [3, 67, 1]]],
      ['F',  [[0, 69, 2], [2, 67, 1], [3, 65, 1]]],
      ['C',  [[0, 67, 1], [1, 69, 1], [2, 70, 1], [3, 67, 1]]],
      ['F',  [[0, 65, 2], [2, 69, 1], [3, 72, 1]]],
      ['Bb', [[0, 74, 1], [1, 72, 1], [2, 70, 1], [3, 69, 1]]],
      ['F',  [[0, 72, 2], [2, 69, 2]]],
      ['C',  [[0, 69, 1], [1, 67, 1], [2, 69, 1], [3, 70, 1]]],
      ['F',  [[0, 65, 4]]]
    ]
  },
  {
    id: 'disc4', title: 'It Is Well With My Soul (Ville du Havre)', style: 'arcade',
    views: '1.4M', rank: 5, bpm: 78, meter: 4, passes: 2,
    bars: [
      ['Eb', [[0, 63, 1], [1, 63, 1], [2, 67, 1], [3, 68, 1]]],
      ['Ab', [[0, 70, 2], [2, 72, 1], [3, 70, 1]]],
      ['Eb', [[0, 67, 1], [1, 65, 1], [2, 63, 2]]],
      ['Bb', [[0, 65, 2], [2, 63, 1], [3, 62, 1]]],
      ['Eb', [[0, 63, 1], [1, 63, 1], [2, 67, 1], [3, 68, 1]]],
      ['Ab', [[0, 70, 2], [2, 72, 1], [3, 70, 1]]],
      ['Eb', [[0, 67, 1], [1, 65, 1], [2, 63, 1], [3, 67, 1]]],
      ['Bb', [[0, 65, 3], [3, 63, 1]]],
      ['Ab', [[0, 68, 1], [1, 68, 1], [2, 70, 1], [3, 72, 1]]],
      ['Eb', [[0, 70, 2], [2, 67, 2]]],
      ['Ab', [[0, 68, 1], [1, 67, 1], [2, 65, 1], [3, 67, 1]]],
      ['Bb', [[0, 65, 2], [2, 63, 1], [3, 62, 1]]],
      ['Eb', [[0, 63, 1], [1, 67, 1], [2, 70, 1], [3, 72, 1]]],
      ['Ab', [[0, 70, 1], [1, 68, 1], [2, 67, 2]]],
      ['Bb', [[0, 65, 1], [1, 67, 1], [2, 65, 1], [3, 63, 1]]],
      ['Eb', [[0, 63, 4]]]
    ]
  },
  {
    id: 'disc5', title: 'Praise God from Whom All Blessings Flow (Old 100th)', style: 'hollow',
    views: '760K', rank: 6, bpm: 92, meter: 4, passes: 4,
    bars: [
      ['G',  [[0, 67, 2], [2, 69, 1], [3, 71, 1]]],
      ['G',  [[0, 71, 2], [2, 69, 1], [3, 71, 1]]],
      ['C',  [[0, 72, 2], [2, 71, 1], [3, 69, 1]]],
      ['G',  [[0, 67, 2], [2, 69, 1], [3, 71, 1]]],
      ['G',  [[0, 71, 2], [2, 72, 1], [3, 71, 1]]],
      ['D',  [[0, 69, 2], [2, 67, 1], [3, 69, 1]]],
      ['D',  [[0, 71, 3], [3, 69, 1]]],
      ['G',  [[0, 67, 4]]]
    ]
  },
  {
    id: 'disc6', title: 'Jesus Loves Me', style: 'prism',
    views: '1.1M', rank: 7, bpm: 96, meter: 4, passes: 4,
    bars: [
      ['C',  [[0, 64, 1], [1, 64, 1], [2, 67, 1], [3, 67, 1]]],
      ['C',  [[0, 69, 1], [1, 69, 1], [2, 67, 2]]],
      ['F',  [[0, 65, 1], [1, 65, 1], [2, 64, 1], [3, 64, 1]]],
      ['C',  [[0, 62, 1], [1, 62, 1], [2, 60, 2]]],
      ['C',  [[0, 64, 1], [1, 64, 1], [2, 67, 1], [3, 67, 1]]],
      ['C',  [[0, 69, 1], [1, 69, 1], [2, 67, 2]]],
      ['F',  [[0, 65, 1], [1, 65, 1], [2, 64, 1], [3, 64, 1]]],
      ['C',  [[0, 62, 1], [1, 62, 1], [2, 60, 2]]]
    ]
  },
  {
    id: 'disc7', title: 'Joy to the World (Antioch)', style: 'pick',
    views: '1.3M', rank: 8, bpm: 100, meter: 4, passes: 2,
    bars: [
      ['D',  [[0, 74, 1], [1, 73, 1], [2, 71, 1], [3, 69, 1]]],
      ['D',  [[0, 67, 2], [2, 66, 1], [3, 64, 1]]],
      ['A',  [[0, 62, 3], [3, 69, 1]]],
      ['D',  [[0, 71, 2], [2, 69, 2]]],
      ['D',  [[0, 66, 1], [1, 67, 1], [2, 69, 1], [3, 66, 1]]],
      ['D',  [[0, 62, 2], [2, 66, 2]]],
      ['A',  [[0, 64, 1], [1, 66, 1], [2, 67, 1], [3, 64, 1]]],
      ['D',  [[0, 62, 4]]],
      ['G',  [[0, 67, 1], [1, 69, 1], [2, 71, 1], [3, 73, 1]]],
      ['D',  [[0, 71, 2], [2, 69, 1], [3, 67, 1]]],
      ['G',  [[0, 69, 1], [1, 71, 1], [2, 73, 1], [3, 74, 1]]],
      ['D',  [[0, 71, 3], [3, 69, 1]]],
      ['D',  [[0, 66, 1], [1, 67, 1], [2, 69, 1], [3, 71, 1]]],
      ['A',  [[0, 69, 2], [2, 67, 1], [3, 66, 1]]],
      ['A',  [[0, 64, 1], [1, 66, 1], [2, 64, 1], [3, 62, 1]]],
      ['D',  [[0, 62, 4]]]
    ]
  }
]

function arrange(h) {
  const notes = []
  const meter = h.meter
  let cursor = 0
  if (h.pickup) {
    for (const [pitch, beats] of h.pickup) {
      notes.push([cursor, pitch, beats * .96, 104, 0])
      cursor += beats
    }
  }
  const startOfBars = cursor
  for (let pass = 0; pass < h.passes; pass++) {
    h.bars.forEach(([name, melody], bar) => {
      const ch = CH[name]
      if (!ch) throw new Error(h.id + ': unknown chord ' + name)
      const at = startOfBars + (pass * h.bars.length + bar) * meter
      const lift = pass === 0 ? 0 : 0
      // Melody. The last pass gets a little more projection.
      for (const [beat, pitch, beats] of melody) {
        notes.push([at + beat, pitch + lift, beats * .94, pass === 0 ? 104 : 110, 0])
      }
      // Bass: root, then the fifth halfway through the bar.
      notes.push([at, ch.bass, meter * .6, 84, 2])
      notes.push([at + meter * .55, ch.bass + 7, meter * .4, 74, 2])
      // Chord pad for the whole bar.
      for (const pitch of ch.pad) notes.push([at, pitch, meter * .97, 46, 3])
      // Gentle arpeggio. The second pass adds an octave above.
      const top = pass === 0 ? 0 : 12
      const order = [0, 1, 2, 1]
      for (let step = 0; step < meter * 2; step++) {
        const pitch = ch.pad[order[step % 4]] + 12 + top
        notes.push([at + step * .5, pitch, .44, step % 4 === 0 ? 54 : 42, 4])
      }
    })
  }
  const bars = h.passes * h.bars.length
  const length = startOfBars + bars * meter
  const beats = length + 4
  notes.sort((a, b) => a[0] - b[0])
  return {
    id: h.id, title: h.title, artist: 'Public domain hymn', style: h.style,
    views: h.views, rank: h.rank, url: '', bpm: h.bpm, beats, notes
  }
}

const records = hymns.map(arrange)

// Validate before writing.
const styles = ['folk', 'night', 'soul', 'coast', 'arcade', 'hollow', 'prism', 'pick']
let bad = 0
const report = []
for (const r of records) {
  const fields = ['id', 'title', 'artist', 'style', 'views', 'rank', 'url', 'bpm', 'beats', 'notes']
  for (const f of fields) if (!(f in r)) { console.log('MISSING', r.id, f); bad++ }
  if (!styles.includes(r.style)) { console.log('BAD STYLE', r.id, r.style); bad++ }
  let melody = 0
  for (const n of r.notes) {
    if (!Array.isArray(n) || n.length !== 5 || !n.every(Number.isFinite)) { console.log('BAD ROW', r.id, n); bad++; break }
    const [start, pitch, gate, velocity, part] = n
    if (![0, 2, 3, 4, 9].includes(part)) { console.log('BAD PART', r.id, part); bad++ }
    if (start < 0 || start >= r.beats) { console.log('BAD START', r.id, start, r.beats); bad++ }
    if (pitch < 0 || pitch > 127) { console.log('BAD PITCH', r.id, pitch); bad++ }
    if (!(gate > 0)) { console.log('BAD GATE', r.id, gate); bad++ }
    if (!(velocity > 0 && velocity <= 127)) { console.log('BAD VELOCITY', r.id, velocity); bad++ }
    if (part === 0) melody++
  }
  if (melody < 40) { console.log('THIN MELODY', r.id, melody); bad++ }
  report.push(`${r.id}  ${r.title}\n      style=${r.style} bpm=${r.bpm} beats=${r.beats} notes=${r.notes.length} melody=${melody} seconds=${(r.beats * 60 / r.bpm).toFixed(1)}`)
}
console.log(report.join('\n'))
if (bad) throw new Error(bad + ' problems found; records.json not written')
writeFileSync(new URL('../src/records.json', import.meta.url), JSON.stringify(records))
console.log('Wrote src/records.json:', records.length, 'records,', records.reduce((n, r) => n + r.notes.length, 0), 'notes')
