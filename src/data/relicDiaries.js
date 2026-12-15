// The Relic Diaries magazine: the cover, the contents page (00) and thirty chapters (01–30).
// Images live in public/relic-diaries: full pages at 1100×1400, thumbnails in thumbs/ at 440×560.
// "tone" is each page's average colour, shown while the image is still loading.

const CHAPTERS = [
  ['00', 'Inside the Diary', '#c4a784'],
  ['01', 'Artist Statement', '#af9377'],
  ['02', 'The Story Behind the Relic', '#bea280'],
  ['03', 'The First Relic', '#291a0e'],
  ['04', 'The Front Quarter', '#b59575'],
  ['05', 'The Soul of Paper', '#bda284'],
  ['06', 'The First Fold', '#bfa385'],
  ['07', 'The Material Archive', '#b69877'],
  ['08', 'The Art of Weaving', '#b59879'],
  ['09', 'The Side Profile', '#ccac83'],
  ['10', 'The Rear Quarter', '#c7a981'],
  ['11', 'Inside the Cockpit', '#b59674'],
  ['12', 'Anatomy of a Masterpiece', '#c9b18c'],
  ['13', 'The Beauty Hidden in the Details', '#433023'],
  ['14', 'The Language of Curves', '#b89d80'],
  ['15', 'The Language of Precision', '#c7b08c'],
  ['16', 'An Engineer’s Perspective', '#b6a084'],
  ['17', 'The Mathematics of Beauty', '#352717'],
  ['18', 'Protected by Design', '#796b54'],
  ['19', 'From Newspaper to Nobility', '#372614'],
  ['20', 'Hours Behind Every Curve', '#ac967a'],
  ['21', 'The Hands at Work', '#b79879'],
  ['22', 'Legacy — Woven by Hand', '#372110'],
  ['23', 'The Face of the Relic', '#c4a685'],
  ['24', 'Through the Artist’s Eyes', '#be9e7e'],
  ['25', 'Credits & Acknowledgements', '#dcc19c'],
  ['26', 'Reflections & Reviews', '#e0c7a3'],
  ['27', 'The Collector’s Record', '#d0b691'],
  ['28', 'Exhibition & Collection Record', '#e9cea4'],
  ['29', 'The Legacy Begins', '#352312'],
  ['30', 'Crafted Beyond Time', '#2b1c11'],
]

// The book is read as a row of "faces": 0 is the cover, 1–31 are pages 00–30,
// 32 is the closing page drawn in CSS and 33 the plain back of that last leaf.
export const FACES = [
  { id: 'cover', title: 'Relic Diaries', tone: '#2c1c0f' },
  ...CHAPTERS.map(([id, title, tone]) => ({ id, title, tone, chapter: id === '00' ? null : Number(id) })),
  { id: 'end', title: 'Thank you for reading', tone: '#1a120b' },
  { id: 'back', title: '', tone: '#1a120b' },
]

export const LAST_FACE = 32 // the closing page; the plain back is never shown on its own
export const LAST_SPREAD = 16

export const faceSrc = (face, thumb = false) => {
  const { id } = FACES[face]
  return `/relic-diaries/${thumb ? 'thumbs/' : ''}${id}.webp`
}

export const isPicture = face => face <= 31

// Two pages lie open at a time. Spread t shows face 2t−1 on the left and face 2t on the right;
// spread 0 is the closed book showing only the cover.
export const spreadOf = face => (face % 2 === 0 ? face / 2 : (face + 1) / 2)
export const firstFaceOf = spread => (spread === 0 ? 0 : 2 * spread - 1)

export const faceOfPage = id => FACES.findIndex(f => f.id === id)

export const INDEX_COLUMNS = [
  { heading: 'Beginning & Craft', pages: CHAPTERS.slice(1, 16).map(([id, title]) => ({ id, title })) },
  { heading: 'Form & Legacy', pages: CHAPTERS.slice(16).map(([id, title]) => ({ id, title })) },
]

export const faceLabel = face => {
  const f = FACES[face]
  if (!f) return ''
  if (f.id === 'cover') return 'Cover'
  if (f.id === 'end') return 'The End'
  if (f.id === '00') return 'Contents'
  return `Chapter ${f.id}`
}
