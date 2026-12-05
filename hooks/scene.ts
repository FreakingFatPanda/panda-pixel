// The whole picture: the place the pandas are in, the episode playing there,
// the two pandas dressed for the place, the weather, and how they react to
// the conversation. Day in light mode, night in dark mode.
//
// Each layer draws with its own Kit, so its random choices stay put when
// another layer changes, and its keyframes keep their own names.

import type { PandaBiome, PandaMood, PandaSeason, PandaSpecial } from '../types'
import { BIOMES, type Biome, type Wear } from './biomes'
import { AX, AY, CX, CY, fall, lift, ring, twinkle, type Art, type Ctx, type Parts } from './ep'
import { episode as findEpisode } from './events'
import { MOOD_CSS, burst, moodLook } from './moods'
import { PALETTE, SEASON_PALETTE, paletteCss, type Palette } from './palette'
import { GROUND, H, Kit, W, box, disc, g, pathEl, sprite } from './pix'
import {
  BIRD,
  BUTTERFLY,
  CUB,
  CUB_HALO,
  CUB_SHADES,
  HAT_BIG,
  HAT_CUB,
  HEART,
  PANDA_BODY,
  PANDA_HEAD,
  PAW,
  PIECE,
  PUMPKIN,
  SCARF_BIG,
  SCARF_CUB,
  SHOOT,
  SNOWMAN,
  ZED,
} from './sprites'

export type SceneOptions = {
  biome: PandaBiome
  episode: string
  season: PandaSeason
  special: PandaSpecial
  mood: PandaMood
  variant: number
  pile: number
}

export const SCENE_ID = 'panda-valley'
export const SEASONS: readonly PandaSeason[] = ['hiver', 'printemps', 'ete', 'automne']
export const SPECIALS: readonly PandaSpecial[] = ['noel', 'halloween', 'nouvelan', 'valentin', 'aucun']
export const MAX_PILE = 10

export function seasonOf(date: Date): PandaSeason {
  const m = date.getMonth()
  if (m === 11 || m <= 1) {
    return 'hiver'
  }
  if (m <= 4) {
    return 'printemps'
  }

  return m <= 7 ? 'ete' : 'automne'
}

export function specialOf(date: Date): PandaSpecial {
  const m = date.getMonth()
  const d = date.getDate()
  if ((m === 11 && d === 31) || (m === 0 && d === 1)) {
    return 'nouvelan'
  }
  if (m === 11 && d >= 15) {
    return 'noel'
  }
  if (m === 9 && d >= 24) {
    return 'halloween'
  }

  return m === 1 && d >= 12 && d <= 14 ? 'valentin' : 'aucun'
}

const SEASON_SKY: Readonly<Record<PandaSeason, { day: readonly string[]; night: readonly string[] }>> = {
  hiver: { day: ['#a9d4ea', '#d8ecf2', '#f2f7f6'], night: ['#060f1d', '#10223a', '#1a3045'] },
  printemps: { day: ['#9ed8f0', '#d6efec', '#f6eef0'], night: ['#081321', '#132638', '#1c3341'] },
  ete: { day: ['#8fd0ea', '#cdebe9', '#e9f5dc'], night: ['#081321', '#132638', '#1c3341'] },
  automne: { day: ['#a6cfe0', '#e6e3cf', '#f6e2c4'], night: ['#0b1220', '#1a2433', '#2a2a33'] },
}

function hash(text: string): number {
  let h = 2166136261
  for (const ch of text) {
    h = Math.imul(h ^ ch.charCodeAt(0), 16777619)
  }

  return Math.abs(h)
}

// ---------- what the pandas wear ----------

const WIZARD: readonly string[] = ['.......bb...', '......bbbb..', '.....bbybb..', '....bbbbbb..', '...bbbbbbbb.', '..bbbbbbbbbb', 'yyyyyyyyyyyyyy']
const SHADES = { K: '#15151a', w: '#ffffff88' }

function bigWear(k: Kit, wear: readonly Wear[], noel: boolean): string {
  let s = ''
  for (const w of wear) {
    if (w === 'shades') {
      s += sprite(['KKKKKKKKKKKKKK', '.KKwKK..KKwKK.', '..KKK....KKK..'], 10, 260, 630, SHADES)
    } else if (w === 'helmet') {
      s += sprite(disc(12, 'f'), 10, 210, 525, { f: '#bfe9ff22' }) + sprite(ring(12, 'r', 1.2), 10, 210, 525, { r: '#d6f4ffcc' }) + sprite(['hh', 'h.'], 10, 250, 570, { h: '#ffffff' })
    } else if (w === 'mask') {
      s += sprite(['bbbbbbbbbbbbbb', 'bttttbbbbttttb', 'bttttbbbbttttb', 'bbbbbbbbbbbbbb'], 10, 260, 620, { b: '#2f7fd6', t: '#bfe9ff88' }) + sprite(['..y', '..y', '..y', '..y', 'yyy'], 10, 420, 570, { y: '#ffd84a' })
    } else if (noel) {
      continue
    } else if (w === 'wizard') {
      s += sprite(WIZARD, 10, 260, 520, { b: '#5a3fc0', y: '#ffe14a' })
    } else if (w === 'halo') {
      s += g(sprite(['.yyyyyyyyyy.', 'y..........y', '.yyyyyyyyyy.'], 10, 270, 545, { y: '#ffe14a' }), k.bob(-8, 2))
    } else if (w === 'cap') {
      s += sprite(['...rrrrrr.....', '..rrrrrrrr....', '.rrrrrrrrrrrrr'], 10, 250, 560, { r: '#e8433a' })
    }
  }

  return s
}

function cubWear(k: Kit, wear: readonly Wear[], noel: boolean): string {
  let s = ''
  for (const w of wear) {
    if (w === 'shades') {
      s += sprite(CUB_SHADES, 7, CX, CY, SHADES)
    } else if (w === 'helmet') {
      s += sprite(disc(9, 'f'), 7, CX - 14, CY - 28, { f: '#bfe9ff22' }) + sprite(ring(9, 'r', 1.2), 7, CX - 14, CY - 28, { r: '#d6f4ffcc' })
    } else if (w === 'mask') {
      s += sprite(['bbbbbbbbbbbb', 'btttbbbbtttb', 'bbbbbbbbbbbb'], 7, CX + 7, CY + 21, { b: '#2f7fd6', t: '#bfe9ff88' })
    } else if (w === 'scarf') {
      s += sprite(SCARF_CUB, 7, CX + 14, CY + 49)
    } else if (noel) {
      continue
    } else if (w === 'wizard') {
      s += sprite(WIZARD.slice(1), 6, CX + 10, CY - 36, { b: '#5a3fc0', y: '#ffe14a' })
    } else if (w === 'halo') {
      s += g(sprite(CUB_HALO, 7, CX, CY - 21, { y: '#ffe14a' }), k.bob(-6, 2))
    } else if (w === 'cap') {
      s += sprite(['..rrrrrr...', '.rrrrrrrrrr'], 7, CX + 14, CY - 7, { r: '#e8433a' })
    }
  }

  return s
}

const PILE_SPOTS: readonly (readonly [number, number])[] = [
  [26, 0],
  [76, 0],
  [126, 0],
  [176, 0],
  [51, 1],
  [101, 1],
  [151, 1],
  [76, 2],
  [126, 2],
  [101, 3],
]

function bigPanda(k: Kit, o: SceneOptions, biome: Biome, wear: readonly Wear[]): string {
  const noel = o.special === 'noel'
  let s = ''
  for (let i = 0; i < Math.min(o.pile, MAX_PILE); i++) {
    const spot = PILE_SPOTS[i] ?? [0, 0]
    s += sprite(PIECE, 6, spot[0], GROUND - 12 - spot[1] * 12)
  }
  let head = sprite(PANDA_HEAD, 10, AX, AY) + bigWear(k, wear, noel)
  if (noel && !wear.includes('helmet')) {
    head += sprite(HAT_BIG, 10, 280, 540)
  }
  s += `<g class="bob">${head}</g>` + sprite(PANDA_BODY, 10, AX, 700)
  if (wear.includes('scarf')) {
    s += sprite(SCARF_BIG, 10, 250, 690)
  }
  const held = biome.held ?? { rows: SHOOT }
  s += `<g class="chew">${sprite(held.rows, 10, 370, 520, held.colors)}${sprite(PAW, 10, 380, 690)}</g>`
  s += `<g class="zzA night zz">${sprite(ZED, 5, 300, 540)}</g><g class="zzA night zz z2">${sprite(ZED, 4, 330, 520)}</g>`

  return s
}

function theCub(k: Kit, o: SceneOptions, wear: readonly Wear[]): string {
  const noel = o.special === 'noel'
  let s = sprite(CUB, 7, CX, CY) + cubWear(k, wear, noel)
  if (noel && !wear.includes('helmet')) {
    s += sprite(HAT_CUB, 7, CX + 14, CY - 28)
  }

  return s + `<g class="zzA night zz">${sprite(ZED, 4, CX + 40, CY - 42)}</g>`
}

// ---------- weather ----------

const PETALS: Art[] = [
  { rows: ['.P', 'Pp'], colors: { P: '#ffb7cf', p: '#ff8fb1' } },
  { rows: ['P.', 'pP'], colors: { P: '#ffb7cf', p: '#ff8fb1' } },
]

function weather(k: Kit, biome: Biome, season: PandaSeason): string {
  if (biome.seasons === true) {
    if (season === 'hiver') {
      return fall(k, 26, [{ rows: ['N'] }, { rows: ['n'] }], 5, { dur: [9, 15], drift: -80 })
    }
    if (season === 'printemps') {
      return fall(k, 10, [{ rows: ['.P', 'Pp'] }, { rows: ['P.', 'pP'] }], 5, { dur: [12, 20], spin: true, drift: -170 })
    }
    if (season === 'automne') {
      return fall(k, 12, [{ rows: ['.A', 'Aa'] }, { rows: ['aA', 'A.'] }, { rows: ['.lL', 'lLl'] }], 6, { dur: [13, 22], spin: true, drift: -170 })
    }
    let flies = ''
    for (let i = 0; i < 16; i++) {
      const x = i % 2 === 0 ? k.between(60, 480) : k.between(1120, 1540)
      const y = k.between(480, 760)
      flies += g(g(sprite(['.k.', 'kkk', '.k.'], 5, x, y), k.pulse(0.3, 1, k.between(3.5, 5.5), -k.between(0, 5))), k.move([[0, 0], [34, -22], [12, -48], [-28, -18], [0, 0]], k.between(11, 18), { delay: -k.between(0, 10) }))
    }
    const butterflies = g(g(sprite(BUTTERFLY, 4, 540, 700), k.move([[0, 0], [60, -70], [-30, -120], [-80, -40], [0, 0]], 17)) + g(sprite(BUTTERFLY, 4, 1410, 690), k.move([[0, 0], [-60, -60], [30, -110], [70, -30], [0, 0]], 21)), ' class="day"')

    return g(fall(k, 5, [{ rows: ['.lL', 'lLl', 'Ll.'] }], 5, { x0: 150, x1: 1450, dur: [17, 26], spin: true, drift: -170 }), ' class="day"') + butterflies + g(flies, ' class="night"')
  }
  switch (biome.weather) {
    case 'snow':
      return fall(k, 30, [{ rows: ['N'] }, { rows: ['n'] }], 5, { dur: [8, 14], drift: -100 })
    case 'petals':
      return fall(k, 16, PETALS, 5, { dur: [12, 20], spin: true, drift: -200 })
    case 'bubbles':
      return lift(k, 16, [{ rows: ring(2, 'b', 1), colors: { b: '#d6f4ffaa' } }, { rows: ring(3, 'b', 1), colors: { b: '#d6f4ff88' } }], 5, { dur: [8, 14], drift: 30 })
    case 'embers':
      return lift(k, 18, [{ rows: ['o'], colors: { o: '#ffb04a' } }, { rows: ['o'], colors: { o: '#ff6a2a' } }], 5, { dur: [6, 11], drift: 60 })
    case 'sparkles':
      return twinkle(k, 16, 0, W, 100, GROUND, ['#fff59f', '#ffb3f5', '#9ff7ff'])
    default:
      return ''
  }
}

function holiday(k: Kit, special: PandaSpecial): string {
  if (special === 'halloween') {
    return g(g(sprite(BIRD, 5, 400, 260) + sprite(BIRD, 4, 460, 230) + sprite(BIRD, 4, 1200, 300), ' class="bats"'), ' class="night"')
  }
  if (special === 'valentin') {
    return lift(k, 8, [{ rows: HEART }], 4, { dur: [9, 14], drift: 30 })
  }
  if (special === 'nouvelan') {
    const colors = ['#ff6b6b', '#ffd45a', '#6ac8ff']

    return g(burst(k, 520, 170, 0, colors) + burst(k, 820, 110, 1.2, colors) + burst(k, 1100, 200, 2.3, colors), ' class="night"')
  }

  return ''
}

// ---------- the scene ----------

const cache = new Map<string, string>()
const BUDGET = 54_000

export function buildScene(o: SceneOptions): string {
  const key = JSON.stringify(o)
  const hit = cache.get(key)
  if (hit !== undefined) {
    return hit
  }
  if (cache.size > 48) {
    cache.clear()
  }
  // The desktop app rewrites a scene much past 55,000 characters, so a heavy
  // mix (a big party on New Year's Eve in the bamboo during a rainbow) first
  // drops the weather and the holiday, then the episode.
  let svg = build(o, 0)
  for (let lite = 1; svg.length > BUDGET && lite <= 2; lite++) {
    svg = build(o, lite)
  }
  cache.set(key, svg)

  return svg
}

function stops(list: readonly string[]): string {
  return list.map((c, i) => `<stop offset="${(i / (list.length - 1)).toFixed(2)}" stop-color="${c}"/>`).join('')
}

function build(o: SceneOptions, lite: number): string {
  const biome = BIOMES[o.biome]
  const ep = lite >= 2 ? undefined : findEpisode(o.episode)
  const ctx: Ctx = { biome: o.biome, season: o.season, special: o.special }
  const kb = new Kit(hash(`${o.biome}/${o.season}/${o.special}`) + 11, 'b')
  const ke = new Kit(hash(`${o.episode}/${o.biome}`), 'e')
  const km = new Kit(hash(o.mood) + o.variant * 104729, 'm')
  const kp = new Kit(hash(`${o.biome}/pandas`), 'p')

  const reacting = !(o.mood === 'idle' || o.mood === 'busy')
  const parts: Parts = ep?.draw(ke, ctx) ?? {}
  const look = moodLook(km, o.mood, o.variant, ctx)
  const hideA = (!reacting && (ep?.hide ?? []).includes('A')) || look.hideA === true
  const hideB = (!reacting && (ep?.hide ?? []).includes('B')) || look.hideB === true
  const busyEpisode = !reacting && (ep?.hide ?? []).length > 0
  const awake = (o.mood !== 'idle' && o.mood !== 'yawn') || busyEpisode

  const palette: Palette = { ...PALETTE, ...(biome.seasons === true ? SEASON_PALETTE[o.season] : {}), ...(biome.palette ?? {}) }
  const sky = biome.seasons === true ? SEASON_SKY[o.season] : biome.sky
  const wear: Wear[] = [...(biome.wear ?? [])]
  if (biome.seasons === true && o.season === 'hiver') {
    wear.push('scarf')
  }

  const out: string[] = []
  out.push(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice" shape-rendering="crispEdges">`)
  out.push('<style>STYLE</style>')
  out.push(
    '<defs>' +
      `<linearGradient id="sd" x1="0" y1="0" x2="0" y2="1">${stops(sky.day)}</linearGradient>` +
      `<linearGradient id="sn" x1="0" y1="0" x2="0" y2="1">${stops(sky.night)}</linearGradient>` +
      '<pattern id="dirt" width="40" height="40" patternUnits="userSpaceOnUse">' +
      '<rect class="p1" width="40" height="40"/>' +
      pathEl('p2', box(6, 8, 6, 6) + box(26, 24, 6, 6) + box(38, 0, 2, 40) + box(0, 38, 40, 2)) +
      pathEl('p3', box(20, 4, 4, 4) + box(4, 28, 4, 4)) +
      '</pattern></defs>',
  )
  out.push(`<rect class="sky" width="${W}" height="${H}"/>`)
  out.push(biome.back(kb, { season: o.season, special: o.special }))
  out.push(parts.back ?? '')
  out.push(look.parts.back ?? '')

  // the big panda, left
  let left = hideA ? '' : `<g class="pandaA${look.a === undefined ? '' : ` ${look.a}`}">${bigPanda(kp, o, biome, wear)}</g>`
  left += (reacting ? '' : (parts.left ?? '')) + (look.parts.left ?? '')
  out.push(`<g class="pinL">${left}</g>`)

  // the cub, right, with the snowman and the pumpkin
  let right = ''
  if (biome.seasons === true && o.season === 'hiver') {
    right += sprite(SNOWMAN, 6, 1140, GROUND - 66)
  }
  if (o.special === 'halloween') {
    right += sprite(PUMPKIN, 6, 1150, GROUND - 36)
  }
  if (!hideB) {
    right += `<g class="flip"><g class="${look.b ?? (o.mood === 'busy' ? 'pace' : 'hop')}">${theCub(kp, o, wear)}</g></g>`
  }
  right += (reacting ? '' : (parts.right ?? '')) + (look.parts.right ?? '')
  out.push(`<g class="pinR">${right}</g>`)

  out.push(biome.front?.(kb, { season: o.season, special: o.special }) ?? '')
  if (lite === 0) {
    out.push(weather(kb, biome, o.season))
    out.push(holiday(kb, o.special))
  }
  out.push(parts.front ?? '')
  out.push(look.parts.front ?? '')
  out.push('</svg>')

  const css = [paletteCss(palette), BASE_CSS, MOOD_CSS, look.css ?? '']
  css.push(awake ? '@media (prefers-color-scheme: dark){.pe{fill:#ffffff}.zz{display:none}}' : '@media (prefers-color-scheme: dark){.bob,.chew,.hop,.flip{animation:none}}')
  css.push(kb.css.join(''), kp.css.join(''), ke.css.join(''), km.css.join(''))

  return out.join('').replace('STYLE', () => css.join(''))
}

const BASE_CSS = [
  '.sky{fill:url(#sd)}.night{display:none}',
  '.aur{fill:#5ef2a0;opacity:.22;animation:aur 26s ease-in-out infinite}',
  '@keyframes aur{0%,100%{opacity:.14;transform:translateX(0)}50%{opacity:.32;transform:translateX(70px)}}',
  '.cloud{animation-timing-function:linear;animation-iteration-count:infinite}',
  '.c0{animation-name:d0}.c1{animation-name:d1}.c2{animation-name:d2}',
  '@keyframes d0{from{transform:translateX(-360px)}to{transform:translateX(1500px)}}',
  '@keyframes d1{from{transform:translateX(-1040px)}to{transform:translateX(800px)}}',
  '@keyframes d2{from{transform:translateX(-1260px)}to{transform:translateX(560px)}}',
  '.birds{animation:birds 70s linear infinite}',
  '@keyframes birds{0%{transform:translate(0,0)}40%{transform:translate(-2000px,40px)}100%{transform:translate(-2000px,40px)}}',
  '.bats{animation:wander 9s ease-in-out infinite}',
  '@keyframes wander{0%,100%{transform:translate(0,0)}25%{transform:translate(34px,-22px)}50%{transform:translate(12px,-48px)}75%{transform:translate(-28px,-18px)}}',
  '.sway{transform-box:view-box;animation:sway 7s ease-in-out infinite alternate}',
  '@keyframes sway{from{transform:rotate(-0.8deg)}to{transform:rotate(0.8deg)}}',
  '.bob{animation:bob 3.2s steps(1,end) infinite}',
  '@keyframes bob{0%{transform:translateY(0)}50%{transform:translateY(10px)}100%{transform:translateY(0)}}',
  '.chew{animation:chew 3.2s steps(1,end) infinite}',
  '@keyframes chew{0%{transform:translateY(0)}50%{transform:translateY(-10px)}100%{transform:translateY(0)}}',
  '.pe{animation:blink 6.5s steps(1,end) infinite}',
  '@keyframes blink{0%{opacity:1}94%{opacity:0}97%{opacity:1}}',
  '.hop{animation:hop 6s ease-in-out infinite}',
  '@keyframes hop{0%,78%,92%,100%{transform:translateY(0)}86%{transform:translateY(-21px)}}',
  '.flip{transform-box:fill-box;transform-origin:center;animation:flip 31s ease-in-out infinite}',
  '@keyframes flip{0%,90%{transform:translateY(0) rotate(0deg)}94%{transform:translateY(-50px) rotate(180deg)}98%,100%{transform:translateY(0) rotate(360deg)}}',
  '.flip1{transform-box:fill-box;transform-origin:center;animation:flipnow 1.6s ease-in-out 2}',
  '@keyframes flipnow{0%{transform:translateY(0) rotate(0deg)}50%{transform:translateY(-60px) rotate(180deg)}100%{transform:translateY(0) rotate(360deg)}}',
  '.climb{animation:climb 48s ease-in-out infinite}',
  '@keyframes climb{0%,6%{transform:translateY(0)}44%,54%{transform:translateY(-430px)}58%,100%{transform:translateY(0)}}',
  '.star{animation-name:twinkle;animation-duration:7s;animation-timing-function:ease-in-out;animation-iteration-count:infinite}',
  '@keyframes twinkle{0%,100%{opacity:.35}50%{opacity:1}}',
  '.shoot{opacity:0;animation:shoot 23s linear infinite}',
  '@keyframes shoot{0%,88%{opacity:0;transform:translate(0,0)}89%{opacity:1}95%,100%{opacity:0;transform:translate(-380px,190px)}}',
  '.zz{animation:zz 6s ease-in-out infinite}.z2{animation-delay:-3s}',
  '@keyframes zz{0%{transform:translate(0,10px);opacity:0}30%{opacity:1}100%{transform:translate(14px,-40px);opacity:0}}',
  '.dot{animation:dot 1.2s ease-in-out infinite}',
  '@keyframes dot{0%,100%{opacity:.2}50%{opacity:1}}',
  '.think{animation:think 2.4s ease-in-out infinite alternate}',
  '@keyframes think{from{transform:translateY(0)}to{transform:translateY(-6px)}}',
  '.pace{animation:pace 5s ease-in-out infinite}',
  '@keyframes pace{0%,100%{transform:translateX(0)}50%{transform:translateX(-70px)}25%,75%{transform:translate(-35px,-8px)}}',
  '.jump{animation:jump 1.1s ease-out 6}',
  '@keyframes jump{0%,100%{transform:translateY(0)}40%{transform:translateY(-34px)}}',
  '.tip{transform-box:view-box;transform-origin:330px 790px;animation:tip 8s ease-in-out forwards}',
  '@keyframes tip{0%{transform:rotate(0deg)}12%,80%{transform:rotate(-78deg)}100%{transform:rotate(0deg)}}',
  '.dizzy{transform-box:view-box;transform-origin:175px 660px;animation:dizzy 3s linear 2 forwards;opacity:0}',
  '@keyframes dizzy{0%{opacity:0;transform:rotate(0deg)}10%,90%{opacity:1}100%{opacity:0;transform:rotate(360deg)}}',
  '@media (max-aspect-ratio: 3/2){.pinL{transform:translateX(130px)}.pinR{transform:translateX(-130px)}}',
  '@media (max-aspect-ratio: 1/1){.pinL{transform:translateX(330px)}.pinR{transform:translateX(-330px)}}',
  '@media (prefers-color-scheme: dark){.sky{fill:url(#sn)}.day{display:none}.night{display:inline}.cloud{opacity:.55}}',
].join('')

export function describe(o: SceneOptions): string {
  const ep = findEpisode(o.episode)

  return `${BIOMES[o.biome].name} en pixel art, avec deux pandas${ep === undefined ? '' : ` : ${ep.name}`}`
}
