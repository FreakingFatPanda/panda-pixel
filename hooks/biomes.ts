// The places the pandas travel to. Each draws its sky, its far and near
// layers and its ground behind the pandas, may add things in front of them,
// and says what the big panda holds and what both pandas wear there.

import type { PandaBiome, PandaSeason, PandaSpecial } from '../types'
import type { Palette } from './palette'
import { GROUND, H, W, box, disc, ell, flipX, g, onWall, over, pathEl, rect, rectEl, sprite, tri, type Colors, type Kit, type Rows } from './pix'
import { BIRD, BUSH, BUSH_SNOW, CLIMBER, CLOUD, FLOWER, LEAF_RIGHT, MOON, SUN, UMBRELLA } from './sprites'

export type Wear = 'shades' | 'helmet' | 'mask' | 'scarf' | 'wizard' | 'halo' | 'cap'
export type Weather = 'snow' | 'bubbles' | 'embers' | 'petals' | 'sparkles' | 'none'
export type Held = { rows: Rows; colors?: Colors }
export type Where = { season: PandaSeason; special: PandaSpecial }

export type Biome = {
  id: PandaBiome
  name: string
  sky: { day: readonly string[]; night: readonly string[] }
  palette?: Palette
  back: (k: Kit, w: Where) => string
  front?: (k: Kit, w: Where) => string
  held?: Held
  wear?: readonly Wear[]
  weather?: Weather
  seasons?: boolean
}

// ---------- shared pieces ----------

function heights(base: number, amp: number, phase: number, step = 32, q = 16): number[] {
  const out: number[] = []
  for (let x = 0; x <= W; x += step) {
    const t = x / W
    const h = Math.sin(t * 6.1 + phase) * 0.45 + Math.sin(t * 13.7 + phase * 2) * 0.25 + Math.sin(t * 2.3 + phase * 0.5) * 0.3
    out.push(Math.round((base - h * amp) / q) * q)
  }

  return out
}

function ridge(fill: string, ys: readonly number[], step = 32): string {
  let d = `M0 ${H}`
  ys.forEach((y, i) => {
    d += `V${y}H${(i + 1) * step}`
  })

  return pathEl(fill, `${d}V${H}Z`)
}

function caps(fill: string, ys: readonly number[], limit: number, step = 32): string {
  let d = ''
  ys.forEach((y, i) => {
    if (y < limit) {
      d += box(i * step, y, step, i % 3 === 0 ? 24 : 16)
    }
  })

  return d === '' ? '' : pathEl(fill, d)
}

export function starField(k: Kit, count: number, y1: number, always: boolean): string {
  const ds = ['', '', '', '']
  for (let i = 0; i < count; i++) {
    const s = k.rand() < 0.25 ? 4 : 3
    ds[i % 4] += box(k.between(0, W), k.between(0, y1), s, s)
  }
  const inner = ds.map((d, i) => `<path class="pM star" d="${d}" style="animation-delay:${onWall(-i * 1.8)}s"/>`).join('')

  return always ? inner : g(inner, ' class="night"')
}

function sunMoon(): string {
  return g(sprite(SUN, 10, 1330, 70), ' class="day"') + g(sprite(MOON, 10, 1350, 70), ' class="night"')
}

function shootingStar(): string {
  return g(`<path class="pM shoot" d="${box(1180, 90, 10, 4)}${box(1190, 86, 10, 4)}${box(1200, 82, 14, 4)}"/>`, ' class="night"')
}

function clouds(k: Kit, colors?: Colors): string {
  return (
    [
      [200, 110, 10, 150],
      [900, 190, 8, 190],
      [1150, 60, 7, 230],
    ] as const
  )
    .map(([x, y, px, dur], i) => `<g class="cloud c${i}" style="animation-duration:${dur}s;animation-delay:${onWall(-Math.round(dur * (0.2 + i * 0.3)))}s">${sprite(CLOUD, px, x, y, colors)}</g>`)
    .join('')
}

function ground(k: Kit, bumps = true): string {
  const bottom = GROUND + 16
  let d = `M0 ${bottom}`
  for (let x = 0; x < W; x += 20) {
    d += `V${GROUND - (bumps && k.rand() < 0.45 ? 8 : 0)}H${x + 20}`
  }

  return (
    `<rect fill="url(#dirt)" x="0" y="${GROUND}" width="${W}" height="${H - GROUND}"/>` +
    pathEl('pG', `${d}V${bottom}Z`) +
    pathEl('pD', box(0, GROUND + 16, W, 6))
  )
}

function sway(inner: string, x: number, delay: number, y = GROUND): string {
  return `<g class="sway" style="transform-origin:${x}px ${y}px;animation-delay:${onWall(delay)}s">${inner}</g>`
}

function stalk(k: Kit, x: number, top: number, w: number, delay: number): string {
  let parts = rectEl(x, top, w, GROUND - top, 'pg') + rectEl(x + 3, top, 4, GROUND - top, 'pi')
  let nodes = ''
  let side = k.rand() < 0.5
  for (let y = GROUND - 70; y > top + 20; y -= 84) {
    nodes += box(x - 2, y, w + 4, 6)
    if (y < GROUND - 200 && k.rand() < 0.7) {
      parts += side ? sprite(LEAF_RIGHT, 6, x + w - 2, y - 14) : sprite(flipX(LEAF_RIGHT), 6, x - 58, y - 14)
      side = !side
    }
  }

  return sway(parts + pathEl('pd', nodes), x + w / 2, delay)
}

function farGrove(k: Kit, fill = 'pq', node = 'pv'): string {
  let body = ''
  let nodes = ''
  const add = (from: number, to: number): void => {
    for (let x = from; x < to; x += 26 + Math.round(k.rand() * 30)) {
      const top = 380 + Math.round(k.rand() * 160)
      body += box(x, top, 10, GROUND - top)
      for (let y = GROUND - 50; y > top; y -= 60) {
        nodes += box(x - 1, y, 12, 4)
      }
    }
  }
  add(0, 520)
  add(1080, W)

  return pathEl(fill, body) + pathEl(node, nodes)
}

function birds(): string {
  return g(
    g(sprite(BIRD, 4, 1700, 150) + sprite(BIRD, 4, 1730, 130) + sprite(BIRD, 4, 1735, 172) + sprite(BIRD, 3, 1765, 115) + sprite(BIRD, 3, 1770, 190), ' class="birds"'),
    ' class="day"',
  )
}

function pine(px: number, x: number, y: number, snow: boolean): string {
  const layers: readonly (readonly [number, number])[] = [
    [4, 0],
    [6, 2],
    [7, 3],
  ]
  const body = layers.flatMap(([h, from]) =>
    tri(h, 'n')
      .slice(from)
      .map((r, i) => '.'.repeat(7 - h) + (snow && i === 0 ? r.replace(/n/g, 'w') : r)),
  )

  return sprite([...body, '......t......', '......t......'], px, x, y, { n: '.pine', w: '.pinesnow', t: '.trunk' })
}

// ---------- the places ----------

const bambou: Biome = {
  id: 'bambou',
  name: 'la bambouseraie',
  sky: { day: ['#8fd0ea', '#cdebe9', '#e9f5dc'], night: ['#081321', '#132638', '#1c3341'] },
  seasons: true,
  back(k, { season, special }) {
    let s = starField(k, 48, 430, false)
    if (season === 'hiver') {
      let top = 'M0 230'
      for (let x = 0; x <= W; x += 40) {
        top += `V${Math.round((200 + Math.sin(x / 140) * 40) / 8) * 8}H${x + 40}`
      }
      let low = ''
      for (let x = W; x >= 0; x -= 40) {
        low += `V${Math.round((300 + Math.sin(x / 140 + 1) * 30) / 8) * 8}H${x - 40}`
      }
      s += g(`<path class="aur" d="${top}${low}Z"/>`, ' class="night"')
    }
    s += shootingStar() + sunMoon() + clouds(k) + birds()
    const far = heights(470, 200, 0.8)
    const near = heights(600, 150, 2.6)
    s += ridge('pE', far) + (season === 'hiver' ? caps('pN', far, 420) : '')
    s += ridge('pI', near) + (season === 'hiver' ? caps('pn', near, 545) : '')
    s += farGrove(k) + ground(k)
    if (season === 'automne') {
      const ds = ['', '']
      for (let i = 0; i < 40; i++) {
        ds[i % 2] += box(k.between(0, W), k.between(GROUND - 4, GROUND + 14), 6, 6)
      }
      s += pathEl('pA', ds[0] ?? '') + pathEl('pa', ds[1] ?? '')
    }
    if (season === 'printemps') {
      for (const x of [20, 300, 470, 560, 1040, 1120, 1420, 1580]) {
        s += sprite(FLOWER, 4, x, GROUND - 14)
      }
    }
    s += stalk(k, 40, -20, 18, 0) + stalk(k, 118, 60, 16, -2.5) + stalk(k, 1480, -20, 18, -1.2) + stalk(k, 1548, 110, 16, -3.6)
    if (special === 'noel') {
      let wire = ''
      let lights = ''
      for (const [x0, x1, y] of [
        [49, 126, 300],
        [49, 126, 470],
        [1489, 1556, 330],
        [1489, 1556, 500],
      ] as const) {
        wire += `M${x0} ${y}Q${(x0 + x1) / 2} ${y + 70} ${x1} ${y}`
        for (let t = 0.12; t < 1; t += 0.19) {
          const c = '4567'[Math.round(t * 10) % 4] ?? '4'
          lights += `<rect class="p${c} star" x="${Math.round(x0 + (x1 - x0) * t - 4)}" y="${Math.round(y + 140 * t * (1 - t))}" width="8" height="10" style="animation-duration:4s;animation-delay:${onWall(-t * 5)}s"/>`
        }
      }
      s += `<path d="${wire}" fill="none" stroke="#2b3326" stroke-width="2"/>${lights}`
    }
    s += g(g(sprite(CLIMBER, 5, 1460, GROUND - 55), ' class="climb"'), ' class="day"')
    s += sprite(BUSH, 8, 450, GROUND - 40) + sprite(BUSH, 8, 1440, GROUND - 40)
    if (season === 'hiver') {
      s += sprite(BUSH_SNOW, 8, 450, GROUND - 44) + sprite(BUSH_SNOW, 8, 1440, GROUND - 44)
    }

    return s
  },
}

const PALM: Rows = [
  '....LL......LL....',
  '..LLLLLL..LLLLLL..',
  '.LL....LLLL....LL.',
  'L.....LLLLLL.....L',
  '.....LL.oo.LL.....',
  '....L...oo...L....',
]

function palm(k: Kit, x: number, lean: number, delay: number): string {
  let trunk = ''
  for (let i = 0; i < 26; i++) {
    trunk += box(x + Math.round(lean * (i / 26) ** 2), GROUND - 12 - i * 14, 16, 14)
  }
  const topX = x + lean - 64

  return sway(pathEl('trunk', trunk) + sprite(PALM, 8, topX, GROUND - 12 - 26 * 14 - 30, { L: '.frond', o: '#7a4a22' }), x + 8, delay)
}

const plage: Biome = {
  id: 'plage',
  name: 'la plage',
  sky: { day: ['#7ec8f0', '#bfe6f5', '#fbe9c6'], night: ['#071226', '#122a45', '#22405a'] },
  palette: {
    G: ['#f3dc9f', '#8a7a5a'],
    D: ['#e2c27f', '#6e5f43'],
    '1': ['#efd393', '#7d6c4c'],
    '2': ['#dcbc78', '#64563c'],
    '3': ['#f8e7b8', '#8f8060'],
    sea: ['#3fa7d6', '#0f3a5a'],
    sea2: ['#2f8fc0', '#0b2c46'],
    foam: ['#ffffff', '#9fb8cc'],
    isle: ['#7fb36a', '#1f3a2c'],
    trunk: ['#a0703f', '#4a3320'],
    frond: ['#4fa043', '#1f4a26'],
  },
  wear: ['shades'],
  held: {
    rows: ['', '', '', '', '', '', '', '', '.ppp...', 'ppppp..', 'pwpbp..', 'ccccc..', '.cxc...', '.ccc...', '..c....', '..c....', '..c....'],
    colors: { p: '#ff9ec4', w: '#ffffff', b: '#ffd84a', c: '#d99a4e', x: '#b87a34' },
  },
  back(k) {
    let s = starField(k, 40, 380, false) + shootingStar() + sunMoon() + clouds(k)
    s += sprite(ell(14, 3, 'i').slice(0, 3), 10, 980, 570, { i: '.isle' })
    s += rectEl(0, 600, W, 190, 'sea') + rectEl(0, 690, W, 100, 'sea2')
    let foam = ''
    for (let i = 0; i < 14; i++) {
      foam += `<rect class="foam" x="${Math.round(k.between(0, W))}" y="${Math.round(k.between(615, 770))}" width="${k.int(3, 7) * 8}" height="4"${k.bob(-6, k.between(2.5, 4.5), -k.between(0, 4))}/>`
    }
    s += foam
    s += g(rectEl(0, GROUND - 10, W, 12, 'foam'), k.keys([[0, 'transform:translateY(0)'], [50, 'transform:translateY(-8px)'], [100, 'transform:translateY(0)']], 5))
    s += ground(k)
    s += palm(k, 60, 70, 0) + palm(k, 1500, -70, -2)
    for (const [x, c] of [
      [520, '#ffb3c6'],
      [1060, '#fff2d6'],
      [1400, '#ffcf8a'],
    ] as const) {
      s += sprite(['.ss.', 'ssss', 's.s.'], 4, x, GROUND - 6, { s: c })
    }

    return s
  },
  front() {
    const u = UMBRELLA('#ff5a6a')

    return sprite(u.rows, 10, 430, GROUND - 110, u.colors) + sprite(rect(14, 1, 't'), 10, 450, GROUND - 4, { t: '#4fb6ff' })
  },
}

const montagne: Biome = {
  id: 'montagne',
  name: 'les montagnes enneigées',
  sky: { day: ['#8cc6ea', '#cfe6f3', '#f1f6f8'], night: ['#050d1c', '#0f2038', '#1b3048'] },
  palette: {
    G: ['#f4f8fb', '#c9d6e4'],
    D: ['#d3e1ec', '#9fb2c8'],
    '1': ['#e4edf5', '#8f9fb4'],
    '2': ['#cfdbe8', '#7a8aa0'],
    '3': ['#ffffff', '#a4b3c6'],
    E: ['#9fb4c8', '#1d2d44'],
    I: ['#7f98ad', '#152338'],
    pine: ['#3f7a5a', '#173326'],
    pinesnow: ['#ffffff', '#c9d6e4'],
    trunk: ['#6b4a2e', '#2e2016'],
    B: ['#3f7a5a', '#173326'],
  },
  wear: ['scarf'],
  weather: 'snow',
  held: {
    rows: ['', '', '', '', '', '', '', '', '', '', '.s.s...', '..s.s..', 'rrrrr..', 'rbbbrr.', 'rrrrr.r', 'rrrrrr.', '.rrr...'],
    colors: { r: '#d94b3d', b: '#6b3a1e', s: '#ffffffaa' },
  },
  back(k) {
    let s = starField(k, 50, 400, false)
    let top = 'M0 230'
    for (let x = 0; x <= W; x += 40) {
      top += `V${Math.round((190 + Math.sin(x / 160) * 40) / 8) * 8}H${x + 40}`
    }
    let low = ''
    for (let x = W; x >= 0; x -= 40) {
      low += `V${Math.round((290 + Math.sin(x / 160 + 1) * 30) / 8) * 8}H${x - 40}`
    }
    s += g(`<path class="aur" d="${top}${low}Z"/>`, ' class="night"') + shootingStar() + sunMoon() + clouds(k)
    const far = heights(420, 300, 1.4)
    const near = heights(620, 120, 3.1)
    s += ridge('pE', far) + caps('pN', far, 470) + ridge('pI', near) + caps('pn', near, 600)
    s += ground(k)
    for (const [x, px] of [
      [20, 9],
      [150, 7],
      [250, 5],
      [1080, 5],
      [1160, 6],
      [1390, 8],
      [1500, 10],
    ] as const) {
      s += pine(px, x, GROUND - 15 * px, true)
    }

    return s
  },
}

const espace: Biome = {
  id: 'espace',
  name: 'la Lune',
  sky: { day: ['#140c33', '#2a1b5c', '#47307a'], night: ['#05030f', '#0e0826', '#1d1240'] },
  palette: {
    G: ['#c9c7d4', '#6a687c'],
    D: ['#aaa7b8', '#55536a'],
    '1': ['#b8b6c4', '#5a586a'],
    '2': ['#9d9aab', '#46445a'],
    '3': ['#d6d4de', '#6e6c80'],
    E: ['#5a4f86', '#2a2350'],
    I: ['#8c88a0', '#3f3c55'],
    crater: ['#9d9aab', '#46445a'],
  },
  wear: ['helmet'],
  held: { rows: ['..y....', '.yyy...', 'yyyyy..', '.yyy...', '.y.y...', ...rect(1, 12, 'k').map(r => `..${r}`)], colors: { y: '#ffe14a', k: '#c9c2e8' } },
  back(k) {
    let s = starField(k, 110, 620, true)
    s += g(sprite(disc(9, 'n'), 14, 520, 60, { n: '#c86bff22' }) + sprite(disc(7, 'n'), 14, 700, 120, { n: '#6bb8ff1f' }), k.pulse(0.6, 1, 12))
    const earth = over(over(disc(8, 'o'), ['..gg', '.gggg', '..ggg', '...g'], 3, 3), ['....gg', '...ggg', '..gggg'], 8, 9)
    s += g(sprite(earth, 10, 1290, 60, { o: '#3b8de0', g: '#4fbf6a' }) + sprite(['.ww', 'ww.'], 10, 1330, 90, { w: '#ffffffcc' }), k.bob(-8, 9))
    s += sprite(disc(4, 'p'), 8, 200, 140, { p: '#e8a35a' }) + sprite(['rrrrrrrrrrrrrrrr'], 6, 180, 170, { r: '#f3d39a' })
    s += g(`<path class="pM shoot" d="${box(1000, 300, 10, 4)}${box(1010, 296, 10, 4)}${box(1020, 292, 14, 4)}"/>`)
    s += ridge('pE', heights(640, 60, 2, 48, 8))
    s += ridge('pI', heights(720, 40, 4, 40, 8))
    s += ground(k, false)
    for (const [x, y, rx] of [
      [120, 800, 6],
      [600, 820, 9],
      [980, 805, 5],
      [1300, 830, 8],
    ] as const) {
      s += sprite(ell(rx, 2, 'c'), 8, x, y, { c: '.crater' })
    }
    s += sprite(['k', 'kfffff', 'kfffff', 'kfff', 'k', 'k', 'k', 'k'], 6, 560, GROUND - 48, { k: '#cfd2da', f: '#ff5a6a' })

    return s
  },
}

function seaweed(k: Kit, x: number, h: number, delay: number): string {
  let d = ''
  for (let i = 0; i < h; i++) {
    d += box(x + (i % 4 < 2 ? 0 : 6), GROUND - 12 - i * 12, 10, 12)
  }

  return `<g style="transform-origin:${x}px ${GROUND}px;transform-box:view-box;animation:sway 4.5s ease-in-out ${delay}s infinite alternate">${pathEl('weed', d)}</g>`
}

const ocean: Biome = {
  id: 'ocean',
  name: 'le fond de la mer',
  sky: { day: ['#6fd0e6', '#2f97c4', '#1d6597'], night: ['#0d3a55', '#082a44', '#051c32'] },
  palette: {
    G: ['#e8d7a2', '#5f6f6a'],
    D: ['#d2bf86', '#4d5c58'],
    '1': ['#dcc994', '#56645f'],
    '2': ['#c8b47c', '#45524f'],
    '3': ['#efe2b6', '#6a7974'],
    E: ['#2f7891', '#0e3346'],
    I: ['#25627a', '#0b2a3a'],
    weed: ['#3fae6a', '#1d5a3e'],
    ray: ['#ffffff', '#9fe3ff'],
  },
  wear: ['mask'],
  weather: 'bubbles',
  held: { rows: ['', '', '', '', '', '', '', '', '', '', '...o...', '...o...', 'ooooooo', '.ooooo.', '..ooo..', '.oo.oo.', 'oo...oo'], colors: { o: '#ff8a5a' } },
  back(k) {
    let s = ''
    for (const [x, w, d] of [
      [300, 120, 0],
      [760, 90, -3],
      [1150, 140, -6],
    ] as const) {
      s += `<path class="ray" opacity="0.08" d="M${x} 0H${x + w}L${x + w + 160} ${GROUND}H${x + 60}Z"${k.pulse(0.4, 1, 9, d)}/>`
    }
    s += ridge('pE', heights(560, 120, 1.9))
    s += ridge('pI', heights(680, 70, 0.4))
    s += ground(k)
    for (const [x, h, d] of [
      [30, 22, 0],
      [80, 30, -1],
      [140, 16, -2],
      [1440, 26, -0.5],
      [1500, 34, -1.5],
      [1560, 20, -2.5],
      [520, 8, -1],
      [1100, 10, -2],
    ] as const) {
      s += seaweed(k, x, h, d)
    }
    const coral: Rows = ['p.p..p', 'p.p.pp', 'ppp.p.', '.ppppp', '..pp..', '..pp..']
    s += sprite(coral, 10, 200, GROUND - 60, { p: '#ff7aa8' }) + sprite(flipX(coral), 8, 1320, GROUND - 48, { p: '#ffa64d' })
    s += sprite(['.ooo.', 'ooooo', 'oo.oo'], 6, 1000, GROUND - 18, { o: '#c58cff' })
    for (let i = 0; i < 3; i++) {
      const fish = ['..ff.', 'fffwf', 'ffff.', '..f..']
      const y = k.between(150, 450)
      s += g(sprite(fish, 6, -60, y, { f: k.pick(['#ffcf3a', '#ff7a5a', '#7ad8ff']), w: '#1d1d22' }), k.move([[0, 0], [880, -20], [1760, 0]], k.between(24, 36), { ease: 'linear', delay: -k.between(0, 30) }))
    }

    return s
  },
}

function lollipopTree(x: number, h: number, a: string, b: string): string {
  const head = over(over(disc(6, 'a'), disc(4, 'b'), 2, 2), disc(2, 'a'), 4, 4)

  return sprite(rect(1, h, 'k'), 10, x + 50, GROUND - h * 10, { k: '#f5efe6' }) + sprite(head, 10, x, GROUND - h * 10 - 110, { a, b })
}

function cane(x: number, px: number): string {
  const rows: string[] = ['.rwrw.', 'w....r', 'r....w', '.....r']
  for (let i = 0; i < 14; i++) {
    rows.push(`.....${i % 2 === 0 ? 'w' : 'r'}`)
  }

  return sprite(rows, px, x, GROUND - rows.length * px, { r: '#e8324a', w: '#ffffff' })
}

const bonbons: Biome = {
  id: 'bonbons',
  name: 'le pays des bonbons',
  sky: { day: ['#ffb6d9', '#ffd6e8', '#fff1d6'], night: ['#2a1236', '#4a1f5a', '#6a2f6e'] },
  palette: {
    C: ['#ffd1e8', '#6a3d72'],
    c: ['#ffb3d6', '#5a2f62'],
    G: ['#ff9ecb', '#8a4a6e'],
    D: ['#f37fb6', '#6e3858'],
    '1': ['#7a4a2a', '#3a2214'],
    '2': ['#5e3620', '#2a180e'],
    '3': ['#ffe066', '#a88a3a'],
    E: ['#c9a6ff', '#4a3570'],
    I: ['#ffb38a', '#6a3f4a'],
  },
  held: { rows: ['.aaaa..', 'abbbba.', 'abaaba.', 'abbbba.', '.aaaa..', ...rect(1, 12, 'k').map(r => `..${r}`)], colors: { a: '#ff4f9a', b: '#ffffff', k: '#f2efe9' } },
  back(k) {
    let s = starField(k, 40, 400, false) + shootingStar() + sunMoon() + clouds(k)
    const gum = (x: number, r: number, cl: string): string => sprite(ell(r, r, 'g').slice(0, r), 12, x, GROUND - 40 - r * 12, { g: cl })
    s += ridge('pE', heights(560, 90, 0.3, 64, 16))
    s += gum(300, 9, '#7fd6a8') + gum(700, 12, '#ffcf5a') + gum(1050, 10, '#8fb8ff') + gum(1300, 8, '#ff8fa8')
    s += ground(k)
    let sprinkles = ''
    for (let i = 0; i < 60; i++) {
      sprinkles += box(k.between(0, W), k.between(GROUND + 26, H), 8, 3)
    }
    s += pathEl('#ffffff', sprinkles) + pathEl('p3', box(0, GROUND + 22, W, 2))
    s += lollipopTree(-10, 30, '#ff5aa0', '#ffe3f0') + lollipopTree(1460, 26, '#5ab8ff', '#e3f3ff') + cane(170, 10) + cane(1380, 8)

    return s
  },
}

const nuages: Biome = {
  id: 'nuages',
  name: 'le royaume des nuages',
  sky: { day: ['#b9c8ff', '#e6d6ff', '#ffe6f2'], night: ['#1a1840', '#2c2563', '#40336f'] },
  palette: {
    G: ['#ffffff', '#9aa6c8'],
    D: ['#e8ecfa', '#7f89b0'],
    '1': ['#f4f6ff', '#8892b8'],
    '2': ['#e3e8fb', '#7780a6'],
    '3': ['#ffffff', '#9aa6c8'],
    isle: ['#86c96a', '#2f5a3a'],
    rock: ['#b59a7a', '#4a3e44'],
  },
  wear: ['halo'],
  held: { rows: ['.ppp...', 'ppppp..', 'ppPpp..', 'ppppp..', '.ppp...', ...rect(1, 12, 'k').map(r => `..${r}`)], colors: { p: '#ffb3dc', P: '#ffd6ee', k: '#f5f0e6' } },
  back(k) {
    let s = starField(k, 50, 500, false) + shootingStar() + sunMoon()
    const band = ['4', 'O', '5', '7', '6'].map((c, i) => {
      const r = 520 - i * 14
      let d = ''
      for (let x = -r; x < r; x += 16) {
        d += box(800 + x, 700 - Math.round(Math.sqrt(Math.max(0, r * r - x * x)) / 8) * 8, 16, 14)
      }

      return pathEl(`p${c}`, d)
    })
    s += g(band.join(''), ' class="day" opacity="0.35"')
    for (const [x, y, w, d] of [
      [250, 330, 10, 0],
      [1180, 260, 14, -3],
      [760, 180, 7, -5],
    ] as const) {
      const isle = [...rect(w, 1, 'i'), ...tri(Math.ceil(w / 2), 'r').map(r => r.padStart(0))]
      s += g(sprite(isle, 10, x, y, { i: '.isle', r: '.rock' }), k.bob(-14, k.between(5, 8), d))
    }
    s += clouds(k)
    s += ground(k, false)
    let puff = ''
    for (let x = -40; x < W + 40; x += 70) {
      puff += sprite(disc(5, 'G'), 10, x + k.between(-10, 10), GROUND - 60 + k.between(-10, 16))
    }
    s += puff

    return s
  },
}

function mushroom(x: number, px: number, cap: string, dots: string, glow: boolean, k: Kit): string {
  const top = ell(7, 4, 'c').slice(0, 4)
  const capRows = over(top, ['..d....d', '.....d..', '.d......d'], 2, 0)
  const body = [...capRows, ...rect(4, 6, 's').map(r => `.....${r}`)]
  const art = sprite(body, px, x, GROUND - body.length * px, { c: cap, d: dots, s: '#f3e9d8' })

  return glow ? g(art, k.pulse(0.75, 1, 4, -k.between(0, 4))) : art
}

const foret: Biome = {
  id: 'foret',
  name: 'la forêt enchantée',
  sky: { day: ['#7c6cc4', '#b9a3dd', '#f0d2e6'], night: ['#0c0820', '#1d1440', '#2b1f52'] },
  palette: {
    G: ['#6fcf9a', '#24583f'],
    D: ['#4fae7e', '#1a4230'],
    '1': ['#5a4a6e', '#221a32'],
    '2': ['#4a3a5e', '#1a1428'],
    '3': ['#7a6a8e', '#2e2442'],
    E: ['#8a76c0', '#221a48'],
    I: ['#5f4f99', '#18123a'],
  },
  wear: ['wizard'],
  weather: 'sparkles',
  held: { rows: ['..x....', '.xxx...', 'xxxxx..', '.xxx...', '.x.x...', ...rect(1, 12, 'k').map(r => `..${r}`)], colors: { x: '#ff8ff0', k: '#6a4a9a' } },
  back(k) {
    let s = starField(k, 60, 450, false) + shootingStar() + sunMoon()
    s += ridge('pE', heights(520, 140, 2.2))
    let trees = ''
    for (let x = 0; x < W; x += k.int(60, 110)) {
      const h = k.int(14, 26)
      trees += box(x, GROUND - h * 14, 12, h * 14) + box(x - 20, GROUND - h * 14, 52, 10) + box(x + 6, GROUND - h * 14 - 30, 8, 30)
    }
    s += pathEl('pI', trees)
    s += ground(k)
    s += mushroom(-10, 14, '#e8324a', '#ffffff', false, k) + mushroom(1400, 16, '#7a5cff', '#c9f0ff', true, k)
    s += mushroom(160, 7, '#4fd6ff', '#ffffff', true, k) + mushroom(1300, 6, '#ff8ff0', '#ffffff', true, k)
    for (let i = 0; i < 10; i++) {
      s += g(sprite(['.k.', 'kkk', '.k.'], 4, k.between(40, W - 40), k.between(GROUND - 30, GROUND - 6), { k: k.pick(['#9ff7ff', '#ffb3f5', '#fff59f']) }), k.pulse(0.3, 1, k.between(3, 6), -k.between(0, 5)))
    }

    return s
  },
}

const CACTUS: Rows = ['....GG....', '....GG....', '.G..GG....', '.G..GG..G.', '.GGGGG..G.', '....GGGGG.', '....GG....', '....GG....', '....GG....', '....GG....']

const desert: Biome = {
  id: 'desert',
  name: 'le désert',
  sky: { day: ['#f6c271', '#fbe1a6', '#fff3d6'], night: ['#0d1430', '#1c2350', '#2c2f5c'] },
  palette: {
    G: ['#f0c27a', '#6a5a4a'],
    D: ['#dca85e', '#58493a'],
    '1': ['#e8b46a', '#5f5040'],
    '2': ['#d49e55', '#4f4234'],
    '3': ['#f7d396', '#75644f'],
    E: ['#e9b36b', '#3a3350'],
    I: ['#dea35a', '#2e2944'],
    pyr: ['#d99a52', '#2a2540'],
    pyr2: ['#c4853f', '#221e36'],
  },
  wear: ['shades'],
  held: { rows: ['', '', '', '', '', '', '', '', '', '', '', '', '.rrrrr.', 'rkrrkrr', 'rrrrrrr', '.wwwww.', '..ggg..'], colors: { r: '#ff5a6a', k: '#2a1a1a', w: '#e9ffd6', g: '#3f9a4a' } },
  back(k) {
    let s = starField(k, 60, 450, false) + shootingStar() + sunMoon()
    for (const [x, h] of [
      [880, 16],
      [1080, 11],
    ] as const) {
      const rows = tri(h, 'p').map((r, i) => r.slice(0, h) + r.slice(h).replace(/p/g, i > 0 ? 'q' : 'p'))
      s += sprite(rows, 14, x, 600 - h * 14, { p: '.pyr', q: '.pyr2' })
    }
    s += ridge('pE', heights(600, 60, 1.1, 32, 8)) + ridge('pI', heights(700, 50, 2.7, 32, 8))
    s += ground(k)
    s += sprite(CACTUS, 14, 40, GROUND - 140, { G: '#4f9a4a' }) + sprite(flipX(CACTUS), 10, 1450, GROUND - 100, { G: '#5aa84f' }) + sprite(CACTUS, 6, 1250, GROUND - 60, { G: '#4f9a4a' })

    return s
  },
}

const ville: Biome = {
  id: 'ville',
  name: 'les toits de la ville',
  sky: { day: ['#f7a57a', '#fbc99a', '#fde7c4'], night: ['#0a0f24', '#151d3a', '#232a4a'] },
  palette: {
    G: ['#7a7f8c', '#2b2f3a'],
    D: ['#5f6470', '#22252e'],
    '1': ['#a65a43', '#4a2a22'],
    '2': ['#8a4636', '#3a201a'],
    '3': ['#c06e55', '#5a3428'],
    bld1: ['#c78a8a', '#1c2340'],
    bld2: ['#9a6a78', '#141a30'],
    win: ['#ffe6b0', '#ffd66a'],
  },
  held: { rows: ['', '', '', '', '', '', '', '', '....k..', '...k...', '..k....', '.wwwww.', '.ttttt.', '.ttttt.', '.tbtbt.', '.bbbbb.', '..bbb..'], colors: { k: '#ff6fa8', w: '#ffffff', t: '#d9b48a', b: '#3a2418' } },
  back(k) {
    let s = starField(k, 30, 300, false) + sunMoon() + clouds(k)
    let far = ''
    let near = ''
    let wins = ['', '', '']
    for (let x = 0; x < W; ) {
      const w = k.int(5, 10) * 12
      const h = k.int(14, 34) * 12
      far += box(x, GROUND - h, w, h)
      x += w + 4
    }
    for (let x = -20; x < W; ) {
      const w = k.int(7, 12) * 12
      const h = k.int(8, 20) * 12
      near += box(x, GROUND - h, w, h)
      for (let wy = GROUND - h + 16; wy < GROUND - 20; wy += 28) {
        for (let wx = x + 12; wx < x + w - 16; wx += 24) {
          if (k.rand() < 0.45) {
            const i = k.int(0, 2)
            wins[i] = (wins[i] ?? '') + box(wx, wy, 10, 14)
          }
        }
      }
      x += w + k.int(10, 40)
    }
    s += pathEl('bld1', far) + pathEl('bld2', near)
    s += wins.map((d, i) => `<path class="win" d="${d}"${k.pulse(i === 0 ? 0.2 : 0.5, 1, 11 + i * 4, -i * 3)}/>`).join('')
    s += ground(k, false)
    s += sprite(['.tttt.', 'tttttt', 'tttttt', 'tttttt', '.t..t.', '.t..t.', '.t..t.'], 14, 20, GROUND - 98, { t: '#6b4a3a' })
    s += sprite(rect(1, 14, 'a'), 6, 1520, GROUND - 84, { a: '#555a66' }) + `<rect fill="#ff3b3b" x="1514" y="${GROUND - 96}" width="18" height="12"${k.pulse(0.2, 1, 3)}/>`

    return s
  },
}

const iles: Biome = {
  id: 'iles',
  name: 'les îles flottantes',
  sky: { day: ['#86c9ff', '#c4e6ff', '#eaf7ff'], night: ['#07122a', '#12254a', '#1e3560'] },
  palette: { isle: ['#78bf4e', '#2d5131'], rock: ['#9a7a5a', '#3a2e28'], fall: ['#bfe9ff', '#5a86a8'] },
  back(k) {
    let s = starField(k, 50, 500, false) + shootingStar() + sunMoon() + clouds(k) + birds()
    for (const [x, y, w, d] of [
      [180, 200, 12, 0],
      [560, 120, 8, -2],
      [980, 230, 16, -4],
      [1330, 150, 9, -6],
      [760, 380, 6, -3],
    ] as const) {
      const rows = [...rect(w, 2, 'i'), ...tri(Math.ceil(w / 2), 'r')]
      let fallLines = ''
      for (let i = 0; i < 3; i++) {
        fallLines += box(x + w * 5 - 6, y + 20 + i * 40, 8, 24)
      }
      const fall = `<path class="fall" d="${fallLines}"${k.keys([[0, 'transform:translateY(0);opacity:1'], [100, 'transform:translateY(120px);opacity:0']], 2.2, { ease: 'linear' })}/>`
      s += g(sprite(rows, 10, x, y, { i: '.isle', r: '.rock' }) + (w > 8 ? fall : ''), k.bob(-16, k.between(6, 9), d))
    }
    s += ridge('pI', heights(650, 90, 1.7))
    s += ground(k)
    s += stalk(k, 40, 100, 18, 0) + stalk(k, 1520, 140, 16, -2)
    s += sprite(BUSH, 8, 450, GROUND - 40) + sprite(BUSH, 8, 1430, GROUND - 40)

    return s
  },
}

const volcan: Biome = {
  id: 'volcan',
  name: 'le volcan',
  sky: { day: ['#e0683f', '#f3a35f', '#fbd59a'], night: ['#160707', '#341210', '#521f15'] },
  palette: {
    G: ['#4a3f45', '#241c20'],
    D: ['#3a3035', '#1c1518'],
    '1': ['#2e2629', '#161114'],
    '2': ['#221b1e', '#0e0a0c'],
    '3': ['#ff7a2a', '#ff6a1a'],
    E: ['#7a4a40', '#2a1210'],
    I: ['#5a3a36', '#1e0e0c'],
    lava: ['#ff7a2a', '#ff6a1a'],
  },
  weather: 'embers',
  held: { rows: ['.mm....', 'mmmm...', 'mMMm...', '.mm....', ...rect(1, 13, 'k').map(r => `..${r}`)], colors: { m: '#fff6ea', M: '#d99a5e', k: '#8a5a34' } },
  back(k) {
    let s = starField(k, 30, 300, false) + sunMoon()
    const cone = tri(22, 'v').map((r, i) => (i < 3 ? r.replace(/v/g, 'l') : r)).slice(2)
    s += sprite(cone, 16, 1064, 760 - cone.length * 16, { v: '.pE', l: '.lava' })
    s += `<path class="lava" d="${box(1400, 440, 16, 40)}${box(1388, 480, 16, 60)}${box(1412, 540, 16, 80)}${box(1396, 620, 16, 100)}"${k.pulse(0.6, 1, 3)}/>`
    for (let i = 0; i < 4; i++) {
      s += g(sprite(disc(3 + i, 's'), 10, 1380 - i * 10, 370 - i * 6, { s: '#7a6a6a88' }), k.keys([[0, 'transform:translate(0,0) scale(.6);opacity:0'], [20, 'opacity:.9'], [100, 'transform:translate(-120px,-200px) scale(1.4);opacity:0']], 9, { delay: -i * 2.2, ease: 'ease-out' }))
    }
    s += ridge('pI', heights(690, 70, 1.3))
    s += ground(k, false)
    let cracks = ''
    for (let i = 0; i < 14; i++) {
      cracks += box(k.between(0, W), k.between(GROUND + 10, H - 10), k.int(3, 8) * 8, 4)
    }
    s += `<path class="lava" d="${cracks}"${k.pulse(0.5, 1, 4)}/>`

    return s
  },
}

function crystals(k: Kit, x: number, px: number, color: string, light: string): string {
  const one = (h: number): string[] => [...tri(2, 'c').slice(0, 1), ...rect(3, h, 'c').map(r => r.replace('c', 'l'))]
  let rows: string[] = []
  rows = over(rows, one(9), 4, 0)
  rows = over(rows, one(6), 0, 4)
  rows = over(rows, one(7), 8, 3)
  rows = over(rows, one(4), 12, 7)

  return g(sprite(rows, px, x, GROUND - rows.length * px, { c: color, l: light }), k.pulse(0.7, 1, k.between(3, 6), -k.between(0, 3)))
}

const cristaux: Biome = {
  id: 'cristaux',
  name: 'la grotte de cristal',
  sky: { day: ['#3a2f5a', '#4d3f74', '#5d4f86'], night: ['#140f26', '#1f1838', '#2a2048'] },
  palette: {
    G: ['#6a5f8c', '#2e2944'],
    D: ['#564b78', '#25203a'],
    '1': ['#4a4068', '#211c34'],
    '2': ['#3d3458', '#1a162a'],
    '3': ['#7ff0ff', '#7ff0ff'],
    E: ['#2f2648', '#120e20'],
    I: ['#43386a', '#1a1430'],
    rock: ['#2a2240', '#0e0a18'],
  },
  weather: 'sparkles',
  held: { rows: ['', '', '', '', '', '', '', '', '', '', '..c....', '.ccc...', '.cCc...', 'ccCcc..', '.cCc...', '.ccc...', '..c....'], colors: { c: '#7ff0ff', C: '#ffffff' } },
  back(k) {
    let s = ridge('pE', heights(420, 160, 0.6)) + ridge('pI', heights(620, 100, 2.2))
    let stal = 'M0 0'
    for (let x = 0; x <= W; x += 40) {
      stal += `V${k.int(2, 12) * 10}H${x + 20}V${k.int(1, 4) * 10}H${x + 40}`
    }
    s += pathEl('rock', `${stal}V0Z`)
    s += ground(k, false)
    s += crystals(k, -10, 12, '#7ff0ff', '#d6fbff') + crystals(k, 1390, 13, '#ff7ff2', '#ffd6fb') + crystals(k, 200, 6, '#b48cff', '#e6d6ff') + crystals(k, 1250, 6, '#7fffb0', '#d6ffe6')
    for (let i = 0; i < 14; i++) {
      s += g(sprite(['.c.', 'ccc', '.c.'], 4, k.between(0, W), k.between(80, 600), { c: '#bff7ff' }), k.pulse(0.1, 0.9, k.between(3, 7), -k.between(0, 6)))
    }

    return s
  },
}

function cherryTree(x: number, px: number, k: Kit): string {
  let canopy: string[] = []
  canopy = over(canopy, disc(5, 'p'), 0, 3)
  canopy = over(canopy, disc(6, 'q'), 7, 0)
  canopy = over(canopy, disc(5, 'p'), 15, 4)
  canopy = over(canopy, disc(4, 'q'), 5, 8)
  const trunk = [...rect(3, 6, 't').map(r => `..........${r}`), '........ttttttt']

  return sway(sprite([...canopy, ...trunk], px, x, GROUND - (canopy.length + trunk.length) * px, { p: '.blos', q: '.blos2', t: '.trunk' }), x + 11 * px, -k.between(0, 3))
}

const cerisiers: Biome = {
  id: 'cerisiers',
  name: 'le jardin des cerisiers',
  sky: { day: ['#ffd9e4', '#ffeef2', '#fff8f0'], night: ['#160f26', '#2a1f40', '#3a2a50'] },
  palette: {
    E: ['#d9b8d6', '#2a2244'],
    I: ['#b9c9a6', '#1e2e2a'],
    blos: ['#ffb7cf', '#8a5a78'],
    blos2: ['#ff9ec0', '#74496a'],
    trunk: ['#6b4a3e', '#2e201c'],
    pag: ['#a36a7a', '#1e1830'],
    lant: ['#a8a29a', '#4a4650'],
    lantglow: ['#ffe6a0', '#ffd66a'],
  },
  weather: 'petals',
  held: { rows: ['', '', '', '', '', '', '..k....', '.ppp...', '.ppp...', '.www...', '.www...', '.ggg...', '.ggg...', '..k....', '..k....', '..k....', '..k....'], colors: { p: '#ffb3c6', w: '#fff8ee', g: '#a8d88a', k: '#c9a26b' } },
  back(k) {
    let s = starField(k, 40, 400, false) + shootingStar() + sunMoon() + clouds(k)
    s += ridge('pE', heights(500, 160, 0.2))
    const roof = (w: number): string[] => [`.${'r'.repeat(w - 2)}.`, 'r'.repeat(w)]
    let pag: string[] = []
    for (let i = 0; i < 4; i++) {
      pag = [...pag, ...roof(14 - i * 0).map(r => r), ...rect(8, 2, 'r').map(r => `...${r}`)]
    }
    s += sprite(pag, 10, 1000, 620 - pag.length * 10, { r: '.pag' })
    s += ridge('pI', heights(680, 60, 1.5))
    s += ground(k)
    s += cherryTree(-60, 14, k) + cherryTree(1340, 12, k)
    const lantern = ['.lll.', 'lllll', '.ggg.', '.lgl.', 'lllll', '..l..', '..l..', '.lll.']
    s += sprite(lantern, 8, 500, GROUND - 64, { l: '.lant', g: '.lantglow' }) + sprite(lantern, 8, 1180, GROUND - 64, { l: '.lant', g: '.lantglow' })

    return s
  },
}

export const BIOMES: Readonly<Record<PandaBiome, Biome>> = {
  bambou,
  plage,
  montagne,
  espace,
  ocean,
  bonbons,
  nuages,
  foret,
  desert,
  ville,
  iles,
  volcan,
  cristaux,
  cerisiers,
}

export const BIOME_IDS = Object.keys(BIOMES) as PandaBiome[]
