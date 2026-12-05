// Draft color and mono icons. Usage: node build.cjs svg
// Source-matched color icons in svg/detail are generated separately with tools/pixel/pixel.py.
const fs = require('fs')
const N = 16

// One palette for the whole set. Roles per hue: outline, line/accent, shade, base, light, pale.
const PAL = {
  a: '#073f8f', b: '#0c66c8', e: '#0d63a8', h: '#5cb5fb', n: '#a0daf9', q: '#e2f4fe', // blue
  c: '#085b47', t: '#0a7a82', g: '#2a9c7d', j: '#42c68f', l: '#7ddba9', // green
  f: '#b6370c', o: '#e05310', i: '#fb8526', k: '#fbaa2c', y: '#fcd050', // orange
  r: '#fdf0d5', w: '#ffffff', // cream, white
}

const ICONS = {
  home: [
    '................',
    '.......f........',
    '......fyf.......',
    '.....fkykf......',
    '....fkkkkif.....',
    '...fkkkokkif....',
    '..fkkkorokkif...',
    '.fkkkorrrokkif..',
    'fkkkorrrrrokkif.',
    'ffforrrrrrrofff.',
    '..frrraaarrrf...',
    '..frrrabarrrf...',
    '..frrrabarrrf...',
    '..ffffaaaffff...',
    '................',
    '................',
  ],
  search: [
    '................',
    '....ffff........',
    '...fnnnnf.......',
    '..fnwwnnnf......',
    '.fnwwwhhnnf.....',
    '.fnwhhhhwnf.....',
    '.fnhhhhhwnf.....',
    '.fnnhhhwwnf.....',
    '..fnnnqqnf......',
    '...fnnnnfif.....',
    '....ffff.fif....',
    '..........fif...',
    '...........fif..',
    '............ff..',
    '................',
    '................',
  ],
  add: [
    '................',
    '...ccccccccc....',
    '..clllllllllc...',
    '.cljjjjjjjjjgc..',
    '.cljjjjwjjjjgc..',
    '.cljjjjwjjjjgc..',
    '.cljjjjwjjjjgc..',
    '.cljwwwwwwwjgc..',
    '.cljjjjwjjjjgc..',
    '.cljjjjwjjjjgc..',
    '.cljjjjwjjjjgc..',
    '.cljjjjjjjjjgc..',
    '..cgggggggggc...',
    '...ccccccccc....',
    '................',
    '................',
  ],
  minus: [
    '................',
    '...fffffffff....',
    '..fkkkkkkkkkf...',
    '.fkiiiiiiiiiof..',
    '.fkiiiiiiiiiof..',
    '.fkiiiiiiiiiof..',
    '.fkiiiiiiiiiof..',
    '.fkiwwwwwwwiof..',
    '.fkiiiiiiiiiof..',
    '.fkiiiiiiiiiof..',
    '.fkiiiiiiiiiof..',
    '.fkiiiiiiiiiof..',
    '..fooooooooof...',
    '...fffffffff....',
    '................',
    '................',
  ],
  chat: [
    '................',
    '..eeeeeeeeeee...',
    '.enqqqqqqqqqne..',
    'eqqqqqqqqqqqqne.',
    'eqqqqqqqqqqqqne.',
    'eqqqqqqqqqqqqne.',
    'eqqqeqqeqqeqqne.',
    'eqqqqqqqqqqqqne.',
    'eqqqqqqqqqqqqne.',
    'enqqqqqqqqqqnne.',
    '.eeqqqnnnnnnee..',
    '..eqqeeeeeeee...',
    '..eqe...........',
    '..ee............',
    '................',
    '................',
  ],
  send: [
    '................',
    '................',
    '................',
    '............aaa.',
    '..........aanqa.',
    '.......aaanhqa..',
    '....aaannnhqqa..',
    '.aaannnnhhqqa...',
    '..aannnhhqqqa...',
    '....ahhhqqqa....',
    '....ahbqqqqa....',
    '....ahaaaqa.....',
    '....aa...aa.....',
    '................',
    '................',
    '................',
  ],
  upload: [
    '................',
    '.......t........',
    '......ttt.......',
    '.....t.t.t......',
    '....t..t..t.....',
    '.......t........',
    '.......t........',
    '..ccc..t..ccc...',
    '.cllc.....cllc..',
    '.cljlgggggljlc..',
    '.cljjjgggjjjjc..',
    '.cljjjjjjjjjjc..',
    '.cjjjjjjjjjjgc..',
    '..ccccccccccc...',
    '................',
    '................',
  ],
  download: [
    '................',
    '.......e........',
    '.......e........',
    '.......e........',
    '....e..e..e.....',
    '.....e.e.e......',
    '......eee.......',
    '..aaa..e..aaa...',
    '.anna.....anna..',
    '.anhn.....nhna..',
    '.anhhhhhhhhhha..',
    '.anhhhhhhhhhha..',
    '.ahhhhhhhhhhea..',
    '..aaaaaaaaaaa...',
    '................',
    '................',
  ],
  document: [
    '................',
    '..aaaaaaaa......',
    '.aqqqqqqqba.....',
    '.aqqqqqqqaha....',
    '.aqqqqqqqahha...',
    '.aqqqqqqqaaaaa..',
    '.aqqqqqqqqqqqa..',
    '.aqqhhhhhhhqqa..',
    '.aqqqqqqqqqqqa..',
    '.aqqhhhhhhhqqa..',
    '.aqqqqqqqqqqqa..',
    '.aqqhhhhhqhqqa..',
    '.aqqqqqqqqqqqa..',
    '.aqqqqqqqqqqqa..',
    '..aaaaaaaaaaa...',
    '................',
  ],
  settings: [
    '......aaaa......',
    '......aqqa......',
    '...aa.anna.aa...',
    '..aqnannnnanna..',
    '..anqnnnnnnnna..',
    '...aqnaaaanna...',
    'aaannna..annnaaa',
    'annnna....annnna',
    'annnna....annnha',
    'aaannna..annhaaa',
    '...annaeeanha...',
    '..annnnnnhhnha..',
    '..ahnannhhanha..',
    '...aa.anha.aa...',
    '......ahha......',
    '......aaaa......',
  ],
  // No reference in the pack for the three below: drawn to the same rules and palette.
  sun: [
    '................',
    '.......ii.......',
    '..ii...ii...ii..',
    '..ii........ii..',
    '......ffff......',
    '.....fwkkkf.....',
    '....fkkkkkkf....',
    '.ii.fkkkkkkf.ii.',
    '.ii.fkkkkkkf.ii.',
    '....fkkkkkif....',
    '.....fkkkif.....',
    '......ffff......',
    '..ii........ii..',
    '..ii...ii...ii..',
    '.......ii.......',
    '................',
  ],
  moon: [
    '................',
    '.....aaaa.......',
    '...aannna.......',
    '..aqnnna........',
    '..annna.........',
    '.annnna.........',
    '.annnna.........',
    '.annnnna........',
    '.annnnna.....a..',
    '.annnnnnaa..ana.',
    '..annnnnnnaanna.',
    '..annnnnnnnnna..',
    '...annnnnnnna...',
    '....aannnnaa....',
    '......aaaa......',
    '................',
  ],
  'chevron-down': [
    '................',
    '................',
    '................',
    '................',
    '................',
    '................',
    '...ee......ee...',
    '....ee....ee....',
    '.....ee..ee.....',
    '......eeee......',
    '.......ee.......',
    '................',
    '................',
    '................',
    '................',
    '................',
  ],
}

function validate(name, rows, size) {
  if (rows.length !== size || rows.some((r) => r.length !== size)) throw new Error(`${name}: grid must be ${size}x${size}`)
  const bad = [...rows.join('')].find((ch) => ch !== '.' && !PAL[ch])
  if (bad) throw new Error(`${name}: '${bad}' is not in PAL`)
  const cells = rows.flatMap((row, y) => [...row].flatMap((ch, x) => (ch === '.' ? [] : [[x, y]])))
  const xs = cells.map((c) => c[0]), ys = cells.map((c) => c[1])
  const [x0, x1, y0, y1] = [Math.min(...xs), Math.max(...xs), Math.min(...ys), Math.max(...ys)]
  const cx = (x0 + x1 + 1) / 2, cy = (y0 + y1 + 1) / 2
  if (Math.abs(cx - size / 2) > 0.5 || Math.abs(cy - size / 2) > 0.5)
    throw new Error(`${name}: bounds x${x0}..${x1} y${y0}..${y1}, center ${cx},${cy}`)
}

for (const [name, rows] of Object.entries(ICONS)) validate(name, rows, N)

// Flat render: one path per palette color. Mono: dark colors (outlines, arrows) solid, near-white cut out, the rest at .32.
const lum = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255).map((v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4)).reduce((a, v, i) => a + v * [0.2126, 0.7152, 0.0722][i], 0)
function toSvg(rows, mono) {
  const size = rows.length
  const fillOf = (ch) => {
    if (ch === '.') return null
    if (!mono) return PAL[ch]
    const l = lum(PAL[ch])
    return l < 0.2 ? 'solid' : l > 0.85 ? null : 'soft'
  }
  const byFill = new Map()
  rows.forEach((row, y) => {
    for (let x = 0; x < size; ) {
      const f = fillOf(row[x])
      let w = 1
      while (x + w < size && fillOf(row[x + w]) === f) w++
      if (f) byFill.set(f, (byFill.get(f) ?? '') + `M${x} ${y}h${w}v1h-${w}z`)
      x += w
    }
  })
  const paths = [...byFill].map(([f, d]) =>
    f === 'solid' ? `  <path d="${d}" fill="currentColor"/>` : f === 'soft' ? `  <path d="${d}" fill="currentColor" fill-opacity=".32"/>` : `  <path d="${d}" fill="${f}"/>`,
  )
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${size} ${size}" shape-rendering="crispEdges">\n${paths.join('\n')}\n</svg>\n`
}

const out = process.argv[2]
fs.mkdirSync(`${out}/color`, { recursive: true })
fs.mkdirSync(`${out}/mono`, { recursive: true })
for (const [name, rows] of Object.entries(ICONS)) {
  fs.writeFileSync(`${out}/color/${name}.svg`, toSvg(rows))
  fs.writeFileSync(`${out}/mono/${name}.svg`, toSvg(rows, true))
}
