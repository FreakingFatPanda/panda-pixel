// Episodes in the sky: things that fly over, the weather, and the night.

import { starField } from './biomes'
import { AX, AY, CX, CY, NO_SKY, cub, fall, flick, letters, lift, line, puffs, ring, trip, twinkle, unwrap, type Art, type Episode } from './ep'
import { GROUND, H, W, box, disc, ell, g, over, pathEl, rect, rectEl, sprite, type Pt, type Rows } from './pix'
import { BALLOON, BIG_CLOUD, BIRD, CLOUD, CUB, CUB_UP, MOON, NOTE, PIECE, STAR, SUN, UMBRELLA } from './sprites'

const NO_SNOW = ['volcan', 'desert', 'ocean', 'espace', 'cristaux'] as const

// ---------- flyers ----------

const UNI_TOP: Rows = [
  '.............y..',
  '............yy..',
  '..........mmww..',
  '.........mmwwww.',
  '........mmwwkww.',
  '........mwwwwwwp',
  '........mwww....',
  '..wwwwwwwwww....',
  'mmwwwwwwwwww....',
  'm.wwwwwwwwww....',
]
const UNI_A: Rows = [...UNI_TOP, '..ww......ww....', '..gg......gg....']
const UNI_B: Rows = [...UNI_TOP, '.ww........ww...', 'gg..........gg..']

const RAINBOW = ['#ff5a5a', '#ffa64d', '#ffe14a', '#58d66a', '#4fb6ff', '#b48cff']

function rainbowArc(cx: number, base: number, r0: number, colors: readonly string[], step = 16): string {
  return colors
    .map((c, i) => {
      const r = r0 - i * step
      let d = ''
      for (let x = -r; x < r; x += 16) {
        d += box(cx + x, base - Math.round(Math.sqrt(Math.max(0, r * r - x * x)) / 8) * 8, 16, step)
      }

      return pathEl(c, d)
    })
    .join('')
}

function meteor(x: number, y: number, c = '#ffffff'): string {
  return pathEl(c, box(x, y, 10, 4) + box(x + 10, y - 4, 10, 4) + box(x + 20, y - 8, 14, 4) + box(x + 34, y - 12, 18, 2))
}

const flyers: Episode[] = [
  {
    id: 'ovni',
    name: 'une soucoupe volante emporte un bout de bambou',
    kind: 'ciel',
    not: NO_SKY,
    draw(k) {
      const ufo = sprite(['.....ggg.....', '....gaaag....', '...gakakag...', '.mmmmmmmmmmm.', 'mmymmymmymmym', '.ddddddddddd.'], 10, 1000, 140, {
        g: '#bff3ff',
        a: '#7dff8a',
        k: '#1d1d22',
        m: '#a9b2c6',
        y: '#ffe14a',
        d: '#6f7890',
      })
      const dur = 30
      const path = k.keys(
        [
          [0, 'transform:translate(-1200px,80px)'],
          [25, 'transform:translate(0,0)'],
          [55, 'transform:translate(0,0)'],
          [70, 'transform:translate(180px,-40px)'],
          [86, 'transform:translate(760px,-260px)'],
          [100, 'transform:translate(760px,-260px)'],
        ],
        dur,
      )
      const beam = `<path fill="#fff6a0" d="M1040 200H1090L1150 ${GROUND}H980Z"${k.keys(
        [
          [0, 'opacity:0'],
          [27, 'opacity:0'],
          [31, 'opacity:.35'],
          [52, 'opacity:.35'],
          [55, 'opacity:0'],
          [100, 'opacity:0'],
        ],
        dur,
      )}/>`
      const piece = g(
        sprite(PIECE, 6, 1041, GROUND - 14),
        k.keys(
          [
            [0, 'transform:translateY(0);opacity:1'],
            [30, 'transform:translateY(0);opacity:1'],
            [52, 'transform:translateY(-560px);opacity:1'],
            [54, 'transform:translateY(-560px);opacity:0'],
            [97, 'transform:translateY(0);opacity:0'],
            [100, 'transform:translateY(0);opacity:1'],
          ],
          dur,
        ),
      )

      return { back: beam + piece + g(g(ufo, k.bob(-8, 1.6)), path) }
    },
  },
  {
    id: 'dragon',
    name: 'un long dragon serpente dans le ciel',
    kind: 'ciel',
    not: NO_SKY,
    draw(k) {
      const head = ['...y...y...', '..yrrrrry..', '.rrrrrrkrr.', 'rrrrrrrrrrr', 'oorrrrrrrww', '.ooorrrrr..', '..o..wwww..']
      const seg = ['.yy.', 'rrrr', 'rrrr', '.oo.']
      const tail = ['oo..', 'ooo.', '.ooo', '..oo']
      const colors = { r: '#e8433a', y: '#ffd84a', k: '#1d1d22', w: '#ffffff', o: '#ffb347' }
      const n = 16
      let s = ''
      for (let i = n; i >= 0; i--) {
        const art = i === 0 ? sprite(head, 8, 700, 216, colors) : sprite(i === n ? tail : seg, 8, 724, 232, colors)
        s += trip(k, art, 700, 88, { dur: 26, amp: 50, waves: 2, gap: 0.3, delay: -9 + i * 0.3 })
      }

      return { back: s }
    },
  },
  {
    id: 'licorne',
    name: 'une licorne galope sur un arc-en-ciel',
    kind: 'ciel',
    not: NO_SKY,
    draw(k) {
      const x = 820
      const y = 200
      const colors = { w: '#ffffff', m: '#ff8fd8', y: '#ffd84a', k: '#1d1d22', p: '#ffb3c6', g: '#c9b6ff' }
      const body = flick(k, [sprite(UNI_A, 8, x, y, colors), sprite(UNI_B, 8, x, y, colors)], 0.35)
      const trail = g(RAINBOW.map((c, i) => rectEl(x - 150, y + 56 + i * 6, 170, 6, c)).join(''), ' opacity="0.8"') + twinkle(k, 6, x - 220, x - 40, y + 30, y + 110, ['#ffffff', '#ffe14a'])

      return { back: trip(k, trail + body, x - 220, 350, { dur: 22, amp: 30, waves: 3, gap: 0.6, delay: -4 }) }
    },
  },
  {
    id: 'baleine',
    name: 'une baleine nage tranquillement dans les nuages',
    kind: 'ciel',
    not: ['cristaux'],
    draw(k) {
      const x = 700
      const y = 150
      const whale = sprite(
        [
          '.......bbbbbbbbb........',
          '.....bbbbbbbbbbbbbb...tt',
          '...bbbbbbbbbbbbbbbbb.tt.',
          '..bbkbbbbbbbbbbbbbbbbtt.',
          '.bbbbbbbbbbbbbbbbbbbbb..',
          'bbbbbbbbbbbbbbbbbbbbb...',
          'wwwwwwbbbbbbbbbbbbbb....',
          '.wlwlwlwwwbbbbbbbbb.....',
          '..wwwwwwwwwwwbbb........',
          '.......ff..ff...........',
        ],
        10,
        x,
        y,
        { b: '#5b8fd6', w: '#e6f0ff', l: '#b9cdf0', k: '#1d1d22', t: '#4a7ac0', f: '#4a7ac0' },
      )
      const spout = puffs(k, 4, { rows: ['.d.', 'ddd', '.d.'], colors: { d: '#bfe9ff' } }, 6, x + 50, y - 20, { dur: 2.4, dy: 60, spread: 14 })

      return { back: trip(k, g(whale + spout, k.bob(-14, 4)), x, 240, { dur: 60, back: true, amp: 24, waves: 1, gap: 0.15, delay: -22 }) }
    },
  },
  {
    id: 'montgolfiere',
    name: 'un panda fait un tour de montgolfière',
    kind: 'ciel',
    not: NO_SKY,
    draw(k) {
      const env = disc(6, 'a').map(row => [...row].map((ch, i) => (ch === '.' ? '.' : i % 4 < 2 ? 'a' : 'b')).join(''))
      const rows = [...env, '..aabbaabb..', '...abbaab...', '....baab....', '....k..k....', '...kK..Kk...', '...kWWWWk...', '...kKWWKk...', '...nnnnnn...', '...nNnNnN...', '....nnnn....']
      const art = sprite(rows, 9, 600, 120, { a: '#ff5a6a', b: '#ffe14a', k: '#8a5a34', n: '#a0703f', N: '#7a5230' })

      return { back: trip(k, g(art, k.bob(-10, 3.5)), 600, 108, { dur: 70, amp: 40, waves: 1, rise: -60, delay: -30 }) }
    },
  },
  {
    id: 'avion-papier',
    name: 'un avion en papier fait des loopings',
    kind: 'ciel',
    not: ['ocean'],
    draw(k) {
      const plane = sprite(['ww.......', 'wwwww....', '.wwwwwwww', '..ggg....'], 6, 0, 260, { w: '#ffffff', g: '#c9d3e0' })
      const n = 40
      const a = 1900
      const R = 170
      const pts: [number, number][] = []
      const angles: number[] = []
      for (let i = 0; i <= n; i++) {
        const t = i / n
        const th = Math.PI * 4 * t
        pts.push([-80 + a * t + R * Math.sin(th), R * Math.cos(th) - R])
        angles.push((Math.atan2(-R * Math.PI * 4 * Math.sin(th), a + R * Math.PI * 4 * Math.cos(th)) * 180) / Math.PI)
      }
      const turns = unwrap(angles)
      const frames: [number, string][] = pts.map(([x, y], i) => [(i / n) * 70, `transform:translate(${Math.round(x)}px,${Math.round(y)}px) rotate(${Math.round(turns[i] ?? 0)}deg)`])
      frames.push([100, frames[frames.length - 1]?.[1] ?? ''])

      return { back: g(plane, k.keys(frames, 26, { ease: 'linear', delay: -3 })) }
    },
  },
  {
    id: 'biplan',
    name: 'un biplan tire une banderole PANDA',
    kind: 'ciel',
    not: NO_SKY,
    draw(k) {
      const x = 900
      const y = 120
      const plane = sprite(['....rrrrrrr...', '.......r....p.', 'yy.ccccWKcccpp', 'yyccccccccccpp', '...cccccccc.p.', '.......r......', '....rrrrrrr...', '.....k...k....'], 6, x, y, {
        r: '#e8433a',
        c: '#ffd84a',
        y: '#e8433a',
        p: '#666a73',
        k: '#333333',
      })
      const banner = sprite(rect(31, 7, 'b'), 4, x - 270, y + 6, { b: '#ffffff' }) + sprite(letters('PANDA *'), 4, x - 264, y + 10, { '#': '#e8433a' })

      return { back: trip(k, g(banner, k.bob(4, 0.9)) + line(x - 146, y + 20, x, y + 20, '#8a8a8a', 2) + plane, x - 270, 370, { dur: 30, amp: 16, waves: 2, gap: 0.5, delay: -6 }) }
    },
  },
  {
    id: 'tapis',
    name: 'le petit panda part en tapis volant',
    kind: 'ciel',
    not: NO_SKY,
    hide: ['B'],
    draw(k) {
      const carpet = (alt: boolean): string =>
        sprite(['rrrrrrrrrrrrrrrrrr', alt ? 'yryryryryryryryryr' : 'ryryryryryryryryry', 'rrrrrrrrrrrrrrrrrr', 'y.y.y.y.y.y.y.y.y.'], 7, CX - 14, GROUND - 28, { r: '#8a3fd1', y: '#ffd84a' })
      const ride = cub(CUB, 0, -28) + flick(k, [carpet(false), carpet(true)], 0.5) + twinkle(k, 5, CX - 60, CX + 140, GROUND - 20, GROUND + 20, ['#ffe14a', '#ffffff'])
      const path = k.keys(
        [
          [0, 'transform:translate(0,0)'],
          [8, 'transform:translate(0,-60px)'],
          [25, 'transform:translate(-420px,-440px)'],
          [45, 'transform:translate(-1050px,-380px)'],
          [62, 'transform:translate(-700px,-520px)'],
          [80, 'transform:translate(-220px,-300px)'],
          [92, 'transform:translate(0,-50px)'],
          [100, 'transform:translate(0,0)'],
        ],
        40,
      )

      return { right: g(ride, path) }
    },
  },
  {
    id: 'oies',
    name: 'des oies passent en V',
    kind: 'ciel',
    not: NO_SKY,
    draw(k) {
      const x = 900
      const y = 220
      let flock = ''
      ;[
        [0, 0],
        [44, -26],
        [44, 26],
        [88, -52],
        [88, 52],
        [132, -78],
        [132, 78],
      ].forEach(([dx = 0, dy = 0], i) => {
        flock += flick(k, [sprite(BIRD, 5, x + dx, y + dy), sprite(['.....', 'VVVVV', '..V..'], 5, x + dx, y + dy)], 0.45, -i * 0.2)
      })

      return { back: trip(k, flock, x, 160, { dur: 36, back: true, amp: 12, waves: 2, gap: 0.5, delay: -8 }) }
    },
  },
  {
    id: 'fusee',
    name: 'une fusée décolle',
    kind: 'ciel',
    not: ['ocean', 'cristaux'],
    draw(k) {
      const x = 1110
      const y = GROUND - 110
      const fire = { y: '#ffe14a', o: '#ff7a2a' }
      const rocket = sprite(['...r...', '..rrr..', '.rwwwr.', '.wwbww.', '.wbbbw.', '.wwbww.', '.wwwww.', '.wwwww.', '.wwwww.', 'rrwwwrr', 'rr.w.rr'], 8, x, y, {
        r: '#e8433a',
        w: '#f4f4f4',
        b: '#4fb6ff',
      })
      const flame = flick(k, [sprite(['..yoy..', '...o...'], 8, x, y + 88, fire), sprite(['..oyo..', '..yoy..', '...y...'], 8, x, y + 88, fire)], 0.3)
      const dur = 28
      const fly = k.keys(
        [
          [0, 'transform:translate(0,0)'],
          [30, 'transform:translate(0,0)'],
          [34, 'transform:translate(0,-30px)'],
          [70, 'transform:translate(80px,-1000px)'],
          [100, 'transform:translate(80px,-1000px)'],
        ],
        dur,
        { ease: 'ease-in' },
      )
      const smoke = g(puffs(k, 6, { rows: disc(3, 's'), colors: { s: '#d6d6d6' } }, 8, x + 4, y + 90, { dur: 2.6, dy: 70, spread: 50 }), k.window(0.18, 0.5, dur))
      const pad = sprite(['k.....k', 'kkkkkkk'], 8, x, y + 96, { k: '#555a66' })

      return { back: pad + smoke + g(rocket + flame, fly) }
    },
  },
  {
    id: 'dirigeable',
    name: 'le dirigeable Bambou passe lentement',
    kind: 'ciel',
    not: NO_SKY,
    draw(k) {
      const x = 600
      const y = 130
      const colors = { b: '#ff8fb1', f: '#e86a90', g: '#8a5a34', w: '#ffe6a0' }
      const art =
        sprite(ell(18, 6, 'b'), 10, x, y, colors) +
        sprite(['ff..', 'fff.', 'ffff'], 10, x + 330, y - 20, colors) +
        sprite(['ffff', 'fff.', 'ff..'], 10, x + 330, y + 110, colors) +
        sprite(['.gggggg.', 'gwgwgwgg', '.gggggg.'], 10, x + 130, y + 120, colors) +
        sprite(letters('BAMBOU'), 6, x + 108, y + 45, { '#': '#ffffff' })

      return { back: trip(k, art, x, 380, { dur: 80, back: true, amp: 10, waves: 1, delay: -30 }) }
    },
  },
  {
    id: 'meduses',
    name: 'des méduses montent vers le ciel',
    kind: 'ciel',
    not: ['cristaux'],
    draw(k) {
      const jelly = (a: string, b: string): Art => ({ rows: ['.pppp.', 'pPPPPp', 'pPPPPp', 'pppppp', 'p.p.p.', '.p.p.p', 'p.p.p.'], colors: { p: a, P: b } })

      return { back: g(lift(k, 9, [jelly('#ff9ee8', '#ffd6f6'), jelly('#9ed8ff', '#d6f0ff'), jelly('#c9a6ff', '#ece0ff')], 8, { dur: [22, 34], drift: 50 }), ' opacity="0.85"') }
    },
  },
  {
    id: 'koi',
    name: 'deux carpes koï nagent en rond dans le ciel',
    kind: 'ciel',
    not: ['cristaux'],
    draw(k) {
      const fish = (c1: string, delay: number): string => {
        const art = sprite(['......oo....', 'tt...oowwoo.', '.t.oooowwoko', 'tt...oowwoo.', '......oo....'], 8, 752, 240, { o: c1, w: '#ffffff', k: '#1d1d22', t: c1 })
        const n = 16
        const angles: number[] = []
        const pts: [number, number][] = []
        for (let i = 0; i <= n; i++) {
          const th = (i / n) * Math.PI * 2
          pts.push([Math.cos(th) * 380, Math.sin(th) * 140])
          angles.push((Math.atan2(Math.cos(th) * 140, -Math.sin(th) * 380) * 180) / Math.PI)
        }
        const turns = unwrap(angles)

        return g(art, k.move(pts.map(([x, y], i): Pt => [x, y, turns[i] ?? 0]), 30, { ease: 'linear', delay }))
      }

      return { back: fish('#ff7a3a', 0) + fish('#ffd84a', -15) }
    },
  },
  {
    id: 'parapente',
    name: 'un panda descend en parapente',
    kind: 'ciel',
    not: NO_SKY,
    draw(k) {
      const x = 700
      const y = 100
      const art =
        sprite(['....cccccccccccc....', '..cyycyycyycyycyyc..', '.cc..............cc.'], 6, x, y, { c: '#ff7a3a', y: '#ffe14a' }) +
        line(x + 12, y + 18, x + 54, y + 80, '#555', 2) +
        line(x + 108, y + 18, x + 66, y + 80, '#555', 2) +
        sprite(['.K..K.', 'KWWWWK', 'WKWWKW', '.WWWW.', '.KKKK.', '.K..K.'], 5, x + 45, y + 74)

      return { back: trip(k, g(art, k.bob(8, 2.2)), x, 120, { dur: 50, amp: 30, waves: 2, rise: 200, gap: 0.3, delay: -10 }) }
    },
  },
  {
    id: 'envol',
    name: 'le petit panda s’envole avec des ballons',
    kind: 'ciel',
    not: NO_SKY,
    hide: ['B'],
    draw(k) {
      let balloons = ''
      ;[
        ['#ff5a6a', -10, -100],
        ['#4fb6ff', 30, -122],
        ['#ffe14a', 64, -96],
      ].forEach(([c, dx, dy]) => {
        const b = BALLOON(String(c))
        balloons += sprite(b.rows, 6, CX + Number(dx), CY + Number(dy), b.colors)
      })
      const path = k.keys(
        [
          [0, 'transform:translate(0,0)'],
          [12, 'transform:translate(0,0)'],
          [45, 'transform:translate(-260px,-640px)'],
          [62, 'transform:translate(-420px,-600px)'],
          [90, 'transform:translate(-60px,-80px)'],
          [100, 'transform:translate(0,0)'],
        ],
        40,
      )

      return { right: g(g(cub(CUB_UP) + balloons, k.bob(-6, 2)), path) }
    },
  },
  {
    id: 'balai',
    name: 'un panda passe à toute vitesse sur un balai',
    kind: 'ciel',
    not: NO_SKY,
    draw(k) {
      const art = sprite(['.........KK.KK...', '.........KWWWK...', '.........WKWKW...', '..........WWW....', '.........KKWKK...', 'yyy.kkkkkkkkkkkkk', 'yyyykkkkkkkkkkkk.', 'yyy..............'], 7, 800, 200, {
        y: '#d9a64e',
        k: '#8a5a34',
      })

      return { back: trip(k, art + twinkle(k, 6, 700, 800, 230, 270, ['#ffe14a', '#c9b6ff']), 700, 220, { dur: 18, amp: 50, waves: 3, gap: 1.4, delay: -3 }) }
    },
  },
  {
    id: 'phenix',
    name: 'un phénix laisse une traînée de braises',
    kind: 'ciel',
    not: NO_SKY,
    draw(k) {
      const colors = { y: '#ffe14a', o: '#ff7a2a', r: '#e8433a', k: '#1d1d22' }
      const up = sprite(['....oyy......', '...oyyy......', '.kyyrrr......', 'yyyrrrrrrrooo', '..rrrrrrroo..', '.........oo..'], 8, 800, 180, colors)
      const down = sprite(['.............', '.............', '.kyy.........', 'yyyrrrrrrrooo', '..rrrrrrroo..', '...oyyy..oo..', '....oyy......'], 8, 800, 180, colors)
      const embers = puffs(k, 6, { rows: ['oy', 'yo'], colors }, 4, 880, 210, { dur: 1.8, dy: -60, spread: 30 })

      return { back: trip(k, flick(k, [up, down], 0.4) + embers, 800, 140, { dur: 24, back: true, amp: 40, waves: 2, gap: 0.8, delay: -5 }) }
    },
  },
  {
    id: 'pegase',
    name: 'un cheval ailé traverse le ciel',
    kind: 'ciel',
    not: NO_SKY,
    draw(k) {
      const plain = (rows: Rows): string[] => rows.map(row => row.replace(/y/g, '.'))
      const colors = { w: '#ffffff', m: '#9fd8ff', k: '#1d1d22', p: '#ffb3c6', g: '#c9b6ff', v: '#dfe9ff' }
      const a = over(plain(UNI_A), ['...vv', '..vvv', '.vvvv', 'vvvv.'], 3, 3)
      const b = over(plain(UNI_B), ['vvvvvvv', '.vvvvv.', '..vvv..'], 3, 8)

      return { back: trip(k, flick(k, [sprite(a, 8, 800, 200, colors), sprite(b, 8, 800, 200, colors)], 0.45), 800, 130, { dur: 26, amp: 40, waves: 2, gap: 0.7, delay: -12 }) }
    },
  },
  {
    id: 'comete',
    name: 'une comète traverse lentement le ciel',
    kind: 'nuit',
    not: NO_SKY,
    draw(k) {
      let tail = ''
      for (let i = 0; i < 16; i++) {
        tail += `<rect fill="#bfe9ff" opacity="${(0.9 - i * 0.055).toFixed(2)}" x="${1340 + i * 18}" y="${86 - i * 7}" width="${Math.max(4, 22 - i)}" height="${Math.max(3, 12 - Math.floor(i / 2))}"/>`
      }
      const art = sprite(disc(5, 'g'), 8, 1284, 64, { g: '#bfe9ff44' }) + tail + sprite(disc(3, 'h'), 8, 1300, 80, { h: '#ffffff' })

      return { back: g(art, k.keys([[0, 'transform:translate(0,0)'], [66, 'transform:translate(-1700px,560px)'], [100, 'transform:translate(-1700px,560px)']], 44, { ease: 'linear', delay: -8 })) }
    },
  },
  {
    id: 'satellite',
    name: 'un satellite clignote en passant',
    kind: 'nuit',
    not: NO_SKY,
    draw(k) {
      const x = 800
      const y = 130
      const art =
        sprite(['ppp.....ppp', 'ppp.....ppp', 'pppkkkkkppp', 'ppp.kwk.ppp', 'ppp.kkk.ppp', '.....k.....'], 7, x, y, { p: '#3b6fd6', k: '#c9ccd6', w: '#7ff0ff' }) +
        `<rect fill="#ff3b3b" x="${x + 35}" y="${y + 42}" width="7" height="7"${k.pulse(0.2, 1, 2.4)}/>`

      return { back: trip(k, art, x, 77, { dur: 50, amp: 6, waves: 1, rise: 60, gap: 0.6, delay: -14 }) }
    },
  },
  {
    id: 'cigogne',
    name: 'une cigogne apporte un bébé panda',
    kind: 'ciel',
    not: NO_SKY,
    draw(k) {
      const colors = { w: '#ffffff', o: '#ff8a3a', k: '#1d1d22', b: '#333333', n: '#f3e6cf' }
      const top = ['..........www..', '.......wwwwww..']
      const flat = ['...............', '.......bbbbbbb.']
      const body = ['.oo....wwwwww..', '..ooowwwwwwww..', '....kwwwwwbbb..', '......wwww.....', '......o..o.....']
      const bundle = sprite(['.nnnn.', 'nKWWKn', 'nWKKWn', '.nnnn.'], 6, 812, 236)
      const art = flick(k, [sprite([...top, ...body], 7, 800, 180, colors), sprite([...flat, ...body], 7, 800, 180, colors)], 0.5)

      return { back: trip(k, art + line(818, 202, 826, 236, '#888', 2) + bundle, 800, 110, { dur: 34, back: true, amp: 16, waves: 2, gap: 0.4, delay: -9 }) }
    },
  },
  {
    id: 'bulle',
    name: 'le petit panda flotte dans une bulle géante',
    kind: 'ciel',
    not: ['cristaux'],
    hide: ['B'],
    draw(k) {
      const bx = CX - 40
      const by = GROUND - 190
      const bubble =
        sprite(disc(9, 'f'), 10, bx, by, { f: '#bfe9ff33' }) + sprite(ring(9, 'r'), 10, bx, by, { r: '#bfe9ffcc' }) + sprite(['hh.', 'h..'], 10, bx + 40, by + 30, { h: '#ffffff' })
      const inside = sprite(CUB, 5, bx + 55, by + 55)
      const path = k.keys(
        [
          [0, 'transform:translate(0,0)'],
          [10, 'transform:translate(0,-20px)'],
          [40, 'transform:translate(-300px,-420px)'],
          [60, 'transform:translate(-520px,-360px)'],
          [85, 'transform:translate(-120px,-160px)'],
          [100, 'transform:translate(0,0)'],
        ],
        44,
      )
      const wobble = k.keys(
        [
          [0, 'transform:scale(1,1)'],
          [50, 'transform:scale(1.05,.95)'],
          [100, 'transform:scale(1,1)'],
        ],
        2.2,
      )

      return { right: g(g(inside + bubble, wobble), path) }
    },
  },
  {
    id: 'papillons',
    name: 'une nuée de papillons géants migre',
    kind: 'ciel',
    not: ['ocean', 'espace', 'cristaux'],
    draw(k) {
      const palette = ['#ff9f43', '#4fb6ff', '#ff7ad9', '#ffe14a', '#8fe36a']
      let s = ''
      for (let i = 0; i < 9; i++) {
        const colors = { w: k.pick(palette), k: '#3a2a1a' }
        const y = k.between(120, 440)
        const open = sprite(['ww.ww', 'wwkww', '.wkw.', 'ww.ww'], 7, 800, y, colors)
        const shut = sprite(['.w.w.', '.wkw.', '.wkw.', '.w.w.'], 7, 800, y, colors)
        s += trip(k, flick(k, [open, shut], 0.4, -k.between(0, 1)), 800, 35, { dur: k.between(26, 34), amp: 30, waves: 3, delay: -k.between(0, 30) })
      }

      return { back: s }
    },
  },
]

// ---------- weather ----------

const LEAF: Art = { rows: ['.lL', 'lLl', 'Ll.'], colors: { l: '#c4452c', L: '#e88a2e' } }

const weather: Episode[] = [
  {
    id: 'pluie',
    name: 'une averse : parapluie pour le petit, feuille pour le grand',
    kind: 'meteo',
    not: ['ocean', 'cristaux', 'espace'],
    draw(k) {
      let clouds = ''
      for (let i = 0; i < 6; i++) {
        clouds += g(sprite(BIG_CLOUD, 12, i * 290 - 80, k.between(-30, 20), { C: '#9aa3b5', c: '#7a8396' }), k.bob(k.between(-20, 20), k.between(6, 10)))
      }
      const rain = fall(k, 60, [{ rows: ['T', 'T', 'T'], colors: { T: '#9fc6e6' } }], 4, { dur: [1.6, 2.6], drift: -120 })
      let ripples = ''
      for (let i = 0; i < 10; i++) {
        ripples += `<rect fill="#bfe0f5" x="${Math.round(k.between(40, W - 40))}" y="${GROUND + Math.round(k.between(20, 90))}" width="36" height="4"${k.keys(
          [
            [0, 'transform:scale(.2);opacity:1'],
            [100, 'transform:scale(1.6);opacity:0'],
          ],
          1.6,
          { delay: -k.between(0, 1.6) },
        )}/>`
      }
      const u = UMBRELLA('#ffd84a')

      return {
        back: clouds,
        front: rain + ripples,
        left: sprite(['....LLLLLL....', '..LLLLLLLLLL..', '.LLLLLLLLLLLL.', 'LLLL..dd..LLLL', '......dd......'], 12, AX + 16, AY - 60),
        right: sprite(u.rows, 8, CX - 6, CY - 80, u.colors),
      }
    },
  },
  {
    id: 'double-arc',
    name: 'un double arc-en-ciel',
    kind: 'meteo',
    not: NO_SKY,
    draw(k) {
      const a = rainbowArc(800, 780, 560, RAINBOW)
      const b = rainbowArc(800, 780, 680, [...RAINBOW].reverse(), 10)

      return { back: g(b, k.pulse(0.12, 0.3, 12)) + g(a, k.pulse(0.3, 0.55, 12)) }
    },
  },
  {
    id: 'tourbillon',
    name: 'un tourbillon de feuilles traverse la scène',
    kind: 'meteo',
    not: ['espace', 'cristaux'],
    draw(k) {
      const pts: Pt[] = []
      for (let i = 0; i <= 24; i++) {
        const t = i / 24
        const a = t * Math.PI * 6
        const r = 20 + t * 130
        pts.push([Math.cos(a) * r, -t * 520, t * 720])
      }
      let leaves = ''
      for (let i = 0; i < 16; i++) {
        leaves += g(sprite(LEAF.rows, 5, 1000, GROUND - 20, i % 3 === 0 ? { l: '#6fae3e', L: '#a5d46a' } : LEAF.colors), k.move(pts, 4, { ease: 'linear', delay: -i * 0.25 }))
      }

      return { back: trip(k, leaves, 1000, 40, { dur: 40, back: true, gap: 0.2, delay: -12 }) }
    },
  },
  {
    id: 'brouillard',
    name: 'un brouillard doux se lève',
    kind: 'meteo',
    not: ['espace'],
    draw(k) {
      let s = ''
      for (let i = 0; i < 5; i++) {
        const y = 420 + i * 70
        let d = ''
        for (let x = -200; x < W + 200; x += k.int(160, 320)) {
          d += box(x, y + k.between(-14, 14), k.int(140, 300), k.int(24, 44))
        }
        s += `<path fill="#e8eef5" opacity="${(0.16 + i * 0.04).toFixed(2)}" d="${d}"${k.anim('from{transform:translateX(-120px)}to{transform:translateX(120px)}', 14 + i * 3, { alt: true, delay: -i * 2 })}/>`
      }

      return { front: s }
    },
  },
  {
    id: 'vent',
    name: 'un coup de vent emporte un chapeau de paille',
    kind: 'meteo',
    not: ['ocean', 'espace', 'cristaux'],
    draw(k) {
      let streaks = ''
      for (let i = 0; i < 12; i++) {
        streaks += `<rect fill="#ffffff" x="${Math.round(k.between(-200, W - 400))}" y="${Math.round(k.between(80, 760))}" width="${k.int(8, 18) * 10}" height="3"${k.keys(
          [
            [0, 'transform:translateX(0);opacity:0'],
            [20, 'opacity:.7'],
            [80, 'opacity:.7'],
            [100, 'transform:translateX(600px);opacity:0'],
          ],
          k.between(1.8, 3),
          { ease: 'linear', delay: -k.between(0, 3) },
        )}/>`
      }
      const hat = g(sprite(['...yyyy...', '..yyyyyy..', 'yyrrrrrryy', '.yyyyyyyy.'], 7, 700, 300, { y: '#f1cf6a', r: '#e8433a' }), k.spin(2.4))
      let leaves = ''
      for (let i = 0; i < 6; i++) {
        leaves += trip(k, g(sprite(LEAF.rows, 5, 700, k.between(200, 600), LEAF.colors), k.spin(1.6)), 700, 15, { dur: k.between(5, 8), amp: 40, waves: 2, delay: -k.between(0, 8) })
      }

      return { front: streaks + trip(k, hat, 700, 70, { dur: 10, amp: 80, waves: 3, gap: 1.2, delay: -2 }) + leaves }
    },
  },
  {
    id: 'soleil-lune',
    name: 'le soleil met ses lunettes, la lune son bonnet de nuit',
    kind: 'meteo',
    not: NO_SKY,
    draw(k) {
      let face = over(SUN, ['kkkkkkkkkk', '.kwkk.kwk.', '..kk...kk.'], 0, 3)
      face = over(face, ['..r....r..', '...rrrr...'], 0, 7)
      let rays = ''
      for (let i = 0; i < 12; i++) {
        const a = (i / 12) * Math.PI * 2
        rays += box(1370 + Math.cos(a) * 130 - 8, 130 + Math.sin(a) * 130 - 8, 16, 16)
      }
      const day = g(pathEl('pY', rays), k.spin(40, { origin: '1370px 130px', view: true })) + sprite(face, 16, 1290, 50, { k: '#1d1d22', w: '#ffffff', r: '#c4452c' })
      let moon = over(MOON, ['', '', '', '', '.k.', '', '..r'], 0, 0)
      moon = over(moon, ['....bbb', '..bbbbbbw', '.bbbbbbbbw'], 0, -0)
      const night =
        sprite(moon, 16, 1290, 70, { k: '#3a3a44', r: '#e88aa5', b: '#4f6fd6', w: '#ffffff' }) +
        puffs(k, 3, { rows: ['ZZZZ', '..Z.', '.Z..', 'ZZZZ'], colors: { Z: '#e9f0ff' } }, 6, 1270, 80, { dur: 4, dy: 80 })

      return { back: g(day, ' class="day"') + g(night, ' class="night"') }
    },
  },
  {
    id: 'nuage-boudeur',
    name: 'un petit nuage pleut juste sur le petit panda',
    kind: 'meteo',
    not: ['ocean', 'cristaux', 'espace'],
    draw(k) {
      let drops = ''
      for (let i = 0; i < 6; i++) {
        drops += `<rect fill="#7fb8e6" x="${CX + 4 + i * 13}" y="${CY - 84}" width="4" height="10"${k.keys(
          [
            [0, 'transform:translateY(0);opacity:1'],
            [100, 'transform:translateY(80px);opacity:0'],
          ],
          k.between(0.9, 1.4),
          { ease: 'linear', delay: -k.between(0, 1.4) },
        )}/>`
      }

      return { right: g(sprite(CLOUD, 7, CX + 4, CY - 120, { C: '#9aa3b5', c: '#7a8396' }) + drops, k.bob(-6, 2.5)) }
    },
  },
  {
    id: 'blizzard',
    name: 'une tempête de neige',
    kind: 'meteo',
    not: NO_SNOW,
    draw(k) {
      const flakes: Art[] = [{ rows: ['N'] }, { rows: ['n'] }, { rows: ['.N.', 'NNN', '.N.'] }]
      const piles = sprite(ell(12, 2, 'N').slice(0, 2), 10, 120, GROUND - 16) + sprite(ell(10, 2, 'n').slice(0, 2), 10, 1180, GROUND - 16)

      return { front: fall(k, 70, flakes, 5, { dur: [3, 6], drift: -400 }) + piles }
    },
  },
  {
    id: 'lanternes',
    name: 'des lanternes célestes s’envolent',
    kind: 'meteo',
    not: NO_SKY,
    draw(k) {
      const rows = ['..hhhh..', '.hrrrrh.', 'hrryyrrh', 'hryyyyrh', 'hryyyyrh', 'hrryyrrh', '.hrrrrh.', '..hyyh..']
      const arts: Art[] = [
        { rows, colors: { r: '#ff7a3a', y: '#ffd66a', h: '#ffd66a40' } },
        { rows, colors: { r: '#e8433a', y: '#ffb04a', h: '#ffb04a40' } },
      ]

      return { back: lift(k, 16, arts, 6, { dur: [24, 40], drift: 50 }) }
    },
  },
  {
    id: 'ballons',
    name: 'un lâcher de ballons',
    kind: 'meteo',
    not: ['cristaux'],
    draw(k) {
      return { back: lift(k, 18, ['#ff5a6a', '#4fb6ff', '#ffe14a', '#58d66a', '#ff8fd8', '#b48cff'].map(BALLOON), 6, { dur: [14, 24], drift: 60 }) }
    },
  },
  {
    id: 'pluie-bonbons',
    name: 'il pleut des bonbons',
    kind: 'meteo',
    not: ['cristaux'],
    draw(k) {
      const candy = (c: string): Art => ({ rows: ['k.ccc.k', 'kkcwckk', 'k.ccc.k'], colors: { c, k: c, w: '#ffffff' } })
      const arts: Art[] = [
        candy('#ff5aa0'),
        candy('#5ab8ff'),
        candy('#ffd84a'),
        { rows: ['.pp.', 'pwwp', '.pp.', '..k.', '..k.'], colors: { p: '#ff4f9a', w: '#ffffff', k: '#f2efe9' } },
        { rows: ['.gg', 'ggg', 'gg.'], colors: { g: '#7fd67a' } },
      ]

      return { front: fall(k, 28, arts, 5, { dur: [6, 11], spin: true, drift: -80 }) }
    },
  },
  {
    id: 'raviolis',
    name: 'il pleut des raviolis, le grand panda tend son bol',
    kind: 'meteo',
    not: ['cristaux'],
    draw(k) {
      const arts: Art[] = [
        { rows: ['..w..', '.wWw.', 'wwwww', '.sss.'], colors: { w: '#fff8ee', W: '#e6dccd', s: '#e0d2bc' } },
        { rows: ['.www.', 'wwrww', 'wwwww'], colors: { w: '#fffaf2', r: '#e8433a' } },
      ]
      const bowl = sprite(['..w.w.w...', 'bbbbbbbbbb', '.bwbbbbwb.', '..bbbbbb..'], 8, AX + 110, GROUND - 32, { b: '#4f8ad6', w: '#fff8ee' })
      const steam = puffs(k, 3, { rows: ['.s', 's.', '.s'], colors: { s: '#ffffffaa' } }, 6, AX + 140, GROUND - 60, { dur: 3, dy: 60 })

      return { front: fall(k, 24, arts, 6, { dur: [7, 12], spin: true, drift: -40 }), left: bowl + steam }
    },
  },
  {
    id: 'chorale',
    name: 'les deux pandas chantent en chœur',
    kind: 'meteo',
    draw(k) {
      const note = (c: string): Art => ({ rows: NOTE, colors: { K: c } })

      return {
        left: puffs(k, 4, note('#ff7ad9'), 5, AX + 110, AY - 30, { dur: 4, dy: 140, spread: 40 }),
        right: puffs(k, 4, note('#4fb6ff'), 4, CX + 50, CY - 20, { dur: 3.6, dy: 120, spread: 30 }),
        back: trip(k, sprite(NOTE, 6, 800, 260, { K: '#ffd84a' }) + sprite(NOTE, 5, 860, 230, { K: '#7fd67a' }), 800, 90, { dur: 20, amp: 40, waves: 2, gap: 0.5, delay: -6 }),
      }
    },
  },
  {
    id: 'petales',
    name: 'une tempête de pétales',
    kind: 'meteo',
    not: ['ocean', 'espace', 'cristaux'],
    draw(k) {
      const colors = { P: '#ffb7cf', p: '#ff8fb1' }

      return { front: fall(k, 40, [{ rows: ['.P', 'Pp'], colors }, { rows: ['P.', 'pP'], colors }], 5, { dur: [9, 16], spin: true, drift: -300 }) }
    },
  },
  {
    id: 'flocons',
    name: 'des flocons géants tombent en tournant',
    kind: 'meteo',
    not: NO_SNOW,
    draw(k) {
      const flake: Art = { rows: ['....n....', '.n..n..n.', '..n.n.n..', '...nnn...', 'nnnnnnnnn', '...nnn...', '..n.n.n..', '.n..n..n.', '....n....'], colors: { n: '#ffffff' } }

      return { front: g(fall(k, 10, [flake], 6, { dur: [14, 22], spin: true, drift: -100 }), ' opacity="0.9"') }
    },
  },
  {
    id: 'bulles-savon',
    name: 'le petit panda fait des bulles de savon',
    kind: 'meteo',
    not: ['ocean', 'espace'],
    draw(k) {
      const wand = sprite(['.rr.', 'r..r', '.rr.', '..k.', '..k.', '..k.'], 6, CX + 90, CY + 10, { r: '#ff8fd8', k: '#8a5a34' })
      const body = '0%{transform:translate(0,0);opacity:0}10%{opacity:1}50%{transform:translate(-160px,-260px)}90%{opacity:1}100%{transform:translate(-340px,-560px);opacity:0}'
      let bubbles = ''
      for (let i = 0; i < 10; i++) {
        const c = k.pick(['#bfe9ffdd', '#ffd6f6dd', '#e0ffd6dd'])
        bubbles += g(sprite(ring(k.int(2, 4), 'r'), 5, CX + 96, CY, { r: c }), k.anim(body, k.between(7, 11), { ease: 'linear', delay: -k.between(0, 10) }))
      }

      return { right: wand + bubbles }
    },
  },
  {
    id: 'lucioles',
    name: 'des lucioles dansent partout',
    kind: 'meteo',
    not: ['ocean', 'espace'],
    draw(k) {
      let s = ''
      for (let i = 0; i < 30; i++) {
        const x = Math.round(k.between(40, W - 40))
        const y = Math.round(k.between(300, 770))
        const dot = rectEl(x - 6, y - 6, 18, 18, '#f6e66e', ' opacity="0.25"') + rectEl(x, y, 6, 6, '#f6e66e')
        s += g(
          g(dot, k.pulse(0.2, 1, k.between(2, 4), -k.between(0, 4))),
          k.move(
            [
              [0, 0],
              [30, -20],
              [10, -50],
              [-25, -20],
              [0, 0],
            ],
            k.between(8, 14),
            { delay: -k.between(0, 14) },
          ),
        )
      }

      return { back: s }
    },
  },
]

// ---------- night ----------

const night: Episode[] = [
  {
    id: 'aurore',
    name: 'une aurore boréale ondule',
    kind: 'nuit',
    not: NO_SKY,
    draw(k) {
      let s = starField(k, 40, 420, true)
      ;['#5ef2a0', '#7ad8ff', '#c58cff'].forEach((c, i) => {
        let d = ''
        for (let x = 0; x < W; x += 16) {
          const top = 90 + i * 40 + Math.round((Math.sin(x / 120 + i) * 40) / 8) * 8
          d += box(x, top, 16, 90 + Math.round(Math.sin(x / 70 + i * 2) * 30 + 30))
        }
        s += `<path fill="${c}" opacity=".22" d="${d}"${k.keys(
          [
            [0, 'opacity:.12;transform:translateX(0)'],
            [50, 'opacity:.38;transform:translateX(60px)'],
            [100, 'opacity:.12;transform:translateX(0)'],
          ],
          18 + i * 5,
          { delay: -i * 4 },
        )}/>`
      })

      return { back: s }
    },
  },
  {
    id: 'eclipse',
    name: 'une éclipse de soleil, toute douce',
    kind: 'nuit',
    not: NO_SKY,
    draw(k) {
      const dur = 34
      const corona = g(sprite(ring(8, 'c', 2), 14, 1088, 68, { c: '#fff6c0' }), k.window(0.4, 0.62, dur))
      const sun = sprite(disc(7, 's'), 14, 1102, 82, { s: '#ffd45a' })
      const moon = g(
        sprite(disc(7, 'm'), 14, 1102, 82, { m: '#2a2a3a' }),
        k.keys(
          [
            [0, 'transform:translate(-320px,60px)'],
            [42, 'transform:translate(0,0)'],
            [60, 'transform:translate(0,0)'],
            [100, 'transform:translate(320px,-60px)'],
          ],
          dur,
          { ease: 'linear' },
        ),
      )
      const dim = `<rect fill="#0a1030" opacity="0" width="${W}" height="${H}"${k.keys(
        [
          [0, 'opacity:0'],
          [40, 'opacity:0'],
          [48, 'opacity:.25'],
          [56, 'opacity:.25'],
          [64, 'opacity:0'],
          [100, 'opacity:0'],
        ],
        dur,
      )}/>`

      return { back: corona + sun + moon, front: dim }
    },
  },
  {
    id: 'galaxie',
    name: 'une galaxie tourne au-dessus de la scène',
    kind: 'nuit',
    not: NO_SKY,
    draw(k) {
      let d1 = ''
      let d2 = ''
      for (let arm = 0; arm < 2; arm++) {
        for (let i = 0; i < 46; i++) {
          const a = i * 0.24 + arm * Math.PI
          const r = 8 + i * 4.6
          const s = i % 3 === 0 ? 6 : 4
          const piece = box(Math.cos(a) * r + k.between(-6, 6), Math.sin(a) * r + k.between(-6, 6), s, s)
          if (i % 2 === 0) {
            d1 += piece
          } else {
            d2 += piece
          }
        }
      }
      const spiral = pathEl('#d6c9ff', d1) + pathEl('#9fe0ff', d2) + sprite(disc(3, 'c'), 8, -24, -24, { c: '#fff6d6' }) + sprite(disc(6, 'h'), 8, -48, -48, { h: '#c9b6ff33' })

      return { back: `<g transform="translate(360 220) scale(1 .55)">${g(spiral, k.spin(150))}</g>` }
    },
  },
  {
    id: 'planete',
    name: 'une planète à anneaux se lève',
    kind: 'nuit',
    not: NO_SKY,
    draw(k) {
      const body = disc(10, 'p').map((row, i) => row.replace(/p/g, i % 4 < 2 ? 'p' : 'q'))
      const ringBack = sprite(ell(20, 3, 'r').slice(0, 3), 8, 1020, 190, { r: '#e6c9a0' })
      const ringFront = sprite(ell(20, 3, 'r').slice(3), 8, 1020, 214, { r: '#e6c9a0' })
      const planet = ringBack + sprite(body, 8, 1100, 120, { p: '#ffb070', q: '#e8905a' }) + ringFront

      return { back: g(planet, k.keys([[0, 'transform:translateY(300px)'], [30, 'transform:translateY(0)'], [100, 'transform:translateY(-20px)']], 60, { ease: 'ease-out' })) }
    },
  },
  {
    id: 'constellation',
    name: 'les étoiles dessinent un panda',
    kind: 'nuit',
    not: NO_SKY,
    draw(k) {
      const cx = 1060
      const cy = 200
      const pts: [number, number][] = [
        [-110, -40],
        [-80, -100],
        [-30, -70],
        [30, -70],
        [80, -100],
        [110, -40],
        [100, 40],
        [40, 90],
        [-40, 90],
        [-100, 40],
        [-110, -40],
      ]
      let len = 0
      let d = ''
      pts.forEach(([x, y], i) => {
        d += `${i === 0 ? 'M' : 'L'}${cx + x} ${cy + y}`
        const prev = pts[i - 1]
        if (prev !== undefined) {
          len += Math.hypot(x - prev[0], y - prev[1])
        }
      })
      const L = Math.ceil(len)
      const draw = `<path d="${d}" fill="none" stroke="#bfe9ff" stroke-width="3" stroke-dasharray="${L}"${k.anim(`0%{stroke-dashoffset:${L};opacity:0}5%{opacity:.8}45%,85%{stroke-dashoffset:0;opacity:.8}100%{stroke-dashoffset:0;opacity:0}`, 18, { ease: 'ease-in-out' })}/>`
      let stars = ''
      for (const [x, y] of [...pts.slice(0, 10), [-45, -5], [45, -5], [0, 40]] as const) {
        stars += g(sprite(STAR, 5, cx + x - 7, cy + y - 7), k.pulse(0.4, 1, k.between(2, 4), -k.between(0, 3)))
      }

      return { back: draw + stars }
    },
  },
  {
    id: 'etoiles-filantes',
    name: 'une pluie d’étoiles filantes',
    kind: 'nuit',
    not: NO_SKY,
    draw(k) {
      let s = ''
      for (let i = 0; i < 12; i++) {
        s += g(
          meteor(Math.round(k.between(300, W + 200)), Math.round(k.between(30, 300)), k.pick(['#ffffff', '#fff3a8', '#bfe9ff'])),
          k.keys(
            [
              [0, 'transform:translate(0,0);opacity:0'],
              [2, 'opacity:1'],
              [14, 'transform:translate(-420px,210px);opacity:0'],
              [100, 'transform:translate(-420px,210px);opacity:0'],
            ],
            k.between(7, 12),
            { ease: 'linear', delay: -k.between(0, 12) },
          ),
        )
      }

      return { back: starField(k, 30, 400, true) + s }
    },
  },
]

export const CIEL: readonly Episode[] = [...flyers, ...weather, ...night]
