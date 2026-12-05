// Activities: what the pandas get up to where they stand.

import { AX, AY, CPX, CX, CY, DRY, NO_SKY, cub, fall, flick, line, puffs, ring, twinkle, type Episode } from './ep'
import { GROUND, disc, ell, g, over, rect, recolor, rectEl, sprite, type Kit, type Rows } from './pix'
import { BOOK, BUSH, CUB, CUB_HEAD, CUB_SLEEP, CUB_UP, FLOWER, GUITAR, HEART, NOTE, PANDA_HEAD, PAW, STAR } from './sprites'

const NO_SNOW = ['volcan', 'desert', 'ocean', 'espace', 'cristaux', 'plage'] as const
const OUTSIDE = ['espace', 'ocean', 'nuages'] as const

function notes(k: Kit, x: number, y: number, color: string): string {
  return puffs(k, 3, { rows: NOTE, colors: { K: color } }, 4, x, y, { dur: 3, dy: 110, spread: 30 })
}

const BAND: Rows = ['', '', '.rrrrrrrrrrrr.']

export const JEUX: readonly Episode[] = [
  {
    id: 'guitare',
    name: 'le petit panda joue de la guitare',
    kind: 'activite',
    hide: ['B'],
    draw(k) {
      return { right: cub() + g(sprite(GUITAR.rows, CPX, CX + 34, CY + 44, GUITAR.colors), k.keys([[0, 'transform:rotate(-4deg)'], [100, 'transform:rotate(4deg)']], 0.4, { alt: true })) + notes(k, CX + 60, CY - 10, '#ff7ad9') }
    },
  },
  {
    id: 'dj',
    name: 'le petit panda fait le DJ sous une boule à facettes',
    kind: 'activite',
    hide: ['B'],
    draw(k) {
      const record = (x: number): string => g(sprite(over(ring(3, 'k', 2), ['..rr..', '..rr..'], 0, 2), 6, x, GROUND - 58, { k: '#1d1d22', r: '#ff5a6a' }), k.spin(1.8))
      const deck = sprite(rect(20, 6, 't'), 7, CX - 22, GROUND - 42, { t: '#3a3f4a' }) + record(CX - 10) + record(CX + 72)
      const ball = sprite(over(disc(4, 'a'), ['.b.b.b.b', 'b.b.b.b.', '.b.b.b.b', 'b.b.b.b.'], 0, 2), 10, CX - 20, 360, { a: '#d6dde8', b: '#9aa3b5' })
      let beams = ''
      ;['#ff5a6a55', '#4fb6ff55', '#ffe14a55', '#7dff8a55'].forEach((c, i) => {
        beams += `<path fill="${c}" d="M${CX + 20} 400L${CX - 260 + i * 140} ${GROUND}H${CX - 200 + i * 140}Z"${k.keys([[0, 'transform:rotate(-18deg)'], [100, 'transform:rotate(18deg)']], 5 + i, { alt: true, origin: `${CX + 20}px 400px`, view: true })}/>`
      })

      return {
        right: beams + line(CX + 20, 0, CX + 20, 362, '#8a8f9a', 2) + g(ball, k.spin(8)) + g(cub(), k.keys([[0, 'transform:translateY(0)'], [100, 'transform:translateY(6px)']], 0.45, { alt: true })) + deck + notes(k, CX + 40, CY - 20, '#7ad8ff'),
      }
    },
  },
  {
    id: 'peintre',
    name: 'le petit panda peint le portrait du grand',
    kind: 'activite',
    hide: ['B'],
    draw(k) {
      const x = CX - 150
      const y = GROUND - 170
      const easel = line(x + 10, GROUND, x + 48, y, '#8a5a34', 6) + line(x + 86, GROUND, x + 48, y, '#8a5a34', 6) + rectEl(x - 4, y + 20, 104, 84, '#fffaf0')
      const dur = 18
      const parts = [
        sprite(['.K......K.', 'KK......KK'], 8, x + 8, y + 28),
        sprite(['..WWWWWW..', '.WKKWWKKW.', '.WKeWWeKW.', '..WWKKWW..'], 8, x + 8, y + 44),
        sprite(['....rr....'], 8, x + 8, y + 76, { r: '#ff8fb1' }),
      ]
      const art = parts.map((p, i) => g(p, k.window(0.15 + i * 0.2, 0.95, dur))).join('')
      const beret = sprite(['..rrrr...', '.rrrrrrr.', 'rrrrrrrr.'], CPX, CX + 14, CY - 14, { r: '#d94b3d' })
      const brush = g(line(CX + 4, CY + 60, CX - 40, CY + 20, '#8a5a34', 5), k.keys([[0, 'transform:rotate(-10deg)'], [100, 'transform:rotate(10deg)']], 0.8, { alt: true, origin: `${CX + 4}px ${CY + 60}px`, view: true }))

      return { right: easel + art + cub() + beret + brush }
    },
  },
  {
    id: 'peche',
    name: 'le petit panda pêche dans une mare',
    kind: 'activite',
    not: ['espace', 'nuages', 'desert', 'volcan', 'ocean'],
    draw(k) {
      const px = CX - 260
      const pond = sprite(ell(12, 2, 'w'), 10, px, GROUND - 6, { w: '#4f9ad6' }) + sprite(ell(9, 1, 'l'), 10, px + 30, GROUND - 2, { l: '#9fd0f0' })
      const tip = [px + 130, GROUND - 160] as const
      const rod = line(CX + 20, CY + 60, tip[0], tip[1], '#8a5a34', 4) + line(tip[0], tip[1], px + 120, GROUND + 4, '#ffffffaa', 1)
      const bob = g(sprite(['r', 'w'], 6, px + 117, GROUND - 4, { r: '#e8433a', w: '#ffffff' }), k.bob(4, 1.2))
      const fish = g(
        sprite(['..oo.', 'ooooo', '.o.o.'], 6, px + 60, GROUND, { o: '#ffb347' }),
        k.keys(
          [
            [0, 'transform:translate(0,0);opacity:0'],
            [70, 'transform:translate(0,0);opacity:0'],
            [72, 'opacity:1'],
            [80, 'transform:translate(40px,-70px) rotate(-30deg);opacity:1'],
            [88, 'transform:translate(80px,0) rotate(30deg);opacity:1'],
            [90, 'transform:translate(80px,0);opacity:0'],
            [100, 'opacity:0'],
          ],
          10,
        ),
      )

      return { right: pond + fish + rod + bob }
    },
  },
  {
    id: 'lecture',
    name: 'le grand panda lit un livre avec ses lunettes',
    kind: 'activite',
    draw(k) {
      const glasses = g(sprite(['.gggg....gggg.', 'g....gggg....g', 'g....g..g....g', '.gggg....gggg.'], 10, AX + 30, AY + 38, { g: '#c9a040' }), ' class="bob"')
      const pages = [sprite(BOOK.rows, 10, AX + 46, AY + 130, BOOK.colors), sprite(BOOK.rows.map(r => r.replace('w', 'p')), 10, AX + 46, AY + 130, BOOK.colors)]

      return { left: glasses + flick(k, pages, 3) }
    },
  },
  {
    id: 'ramen',
    name: 'un bol de ramen fumant pour le petit panda',
    kind: 'activite',
    draw(k) {
      const bowl = sprite(['.yyyyyyyyyy.', 'rwrwrwrwrwrw', 'rrrrrrrrrrrr', '.rrrrrrrrrr.', '..rrrrrrrr..'], 6, CX + 14, GROUND - 30, { y: '#f6e3a0', r: '#d94b3d', w: '#ffffff' })
      const sticks = line(CX + 60, GROUND - 32, CX + 100, GROUND - 90, '#c9a26b', 3) + line(CX + 66, GROUND - 32, CX + 108, GROUND - 86, '#c9a26b', 3)

      return { right: bowl + sticks + puffs(k, 4, { rows: ['.s', 's.', '.s', 's.'], colors: { s: '#ffffffaa' } }, 6, CX + 40, GROUND - 50, { dur: 3, dy: 80 }) }
    },
  },
  {
    id: 'pasteque',
    name: 'le petit panda croque une pastèque',
    kind: 'activite',
    not: ['montagne'],
    draw(k) {
      const colors = { r: '#ff5a6a', k: '#2a1a1a', w: '#e9ffd6', g: '#3f9a4a' }
      const full = ['.rrrrrrr.', 'rkrrrkrrr', 'rrrrkrrrr', '.wwwwwww.', '..ggggg..']
      const bit = ['.rr..rrr.', 'rkr..rrrr', 'rrrrkrrrr', '.wwwwwww.', '..ggggg..']
      const more = ['.......r.', '..r...rrr', 'rrrr..rrr', '.wwwwwww.', '..ggggg..']
      const at = (rows: Rows): string => sprite(rows, 6, CX + 22, CY + 44, colors)

      return { right: flick(k, [at(full), at(bit), at(more)], 3) }
    },
  },
  {
    id: 'gateau',
    name: 'un gâteau d’anniversaire surprise',
    kind: 'activite',
    draw(k) {
      const x = CX - 140
      const cake = sprite(['pppppppppppp', 'pwpwpwpwpwpw', 'cccccccccccc', 'cccccccccccc', 'pppppppppppp', 'cccccccccccc', 'ssssssssssssss'], 8, x, GROUND - 56, { p: '#ff9ec4', w: '#ffffff', c: '#f3d9a8', s: '#d6dde8' })
      let candles = ''
      for (let i = 0; i < 3; i++) {
        candles += rectEl(x + 16 + i * 30, GROUND - 80, 6, 24, '#7ad8ff') + flick(k, [sprite(['.y.', 'yoy'], 4, x + 13 + i * 30, GROUND - 92, { y: '#ffe14a', o: '#ff7a2a' }), sprite(['y..', 'oy.'], 4, x + 13 + i * 30, GROUND - 92, { y: '#ffe14a', o: '#ff7a2a' })], 0.5, -i * 0.2)
      }
      const hat = sprite(['...y...', '..ppp..', '.pyppp.', 'ppppypp'], CPX, CX + 25, CY - 26, { p: '#7ad8ff', y: '#ffe14a' })

      return { right: cake + candles + hat + puffs(k, 3, { rows: HEART }, 3, x + 40, GROUND - 100, { dur: 3, dy: 90 }) }
    },
  },
  {
    id: 'cerf-volant',
    name: 'le petit panda fait voler un cerf-volant',
    kind: 'activite',
    not: [...NO_SKY, 'espace'],
    draw(k) {
      const paw = [CX + 90, CY + 20] as const
      const kx = CX - 380
      const ky = 160
      const kite = sprite(['...r...', '..rry..', '.rrryy.', 'rrrryyy', '.bbbgg.', '..bbg..', '...b...'], 9, kx, ky, { r: '#e8433a', y: '#ffe14a', b: '#4f8ad6', g: '#58d66a' })
      let tail = ''
      for (let i = 0; i < 5; i++) {
        tail += rectEl(kx + 20 - i * 16, ky + 66 + i * 18, 12, 8, i % 2 === 0 ? '#ff7ad9' : '#7ad8ff')
      }
      const swing = k.keys([[0, 'transform:rotate(-5deg)'], [100, 'transform:rotate(5deg)']], 3.5, { alt: true, origin: `${paw[0]}px ${paw[1]}px`, view: true })

      return { right: g(line(paw[0], paw[1], kx + 31, ky + 45, '#ffffffaa', 2) + g(kite + tail, k.keys([[0, 'transform:rotate(-8deg)'], [100, 'transform:rotate(8deg)']], 1.4, { alt: true })), swing) }
    },
  },
  {
    id: 'balancoire',
    name: 'le petit panda se balance',
    kind: 'activite',
    hide: ['B'],
    draw(k) {
      const top = GROUND - 280
      const frame = line(CX - 70, GROUND, CX - 30, top, '#8a5a34', 8) + line(CX + 170, GROUND, CX + 130, top, '#8a5a34', 8) + line(CX - 40, top, CX + 140, top, '#6e4a2e', 10)
      const seat = line(CX + 10, top, CX + 10, GROUND - 30, '#c9a26b', 3) + line(CX + 90, top, CX + 90, GROUND - 30, '#c9a26b', 3) + rectEl(CX, GROUND - 32, 100, 8, '#a0703f')
      const rider = sprite(CUB, 6, CX + 8, GROUND - 116)

      return { right: frame + g(seat + rider, k.keys([[0, 'transform:rotate(-22deg)'], [100, 'transform:rotate(22deg)']], 1.8, { alt: true, origin: `${CX + 50}px ${top}px`, view: true })) }
    },
  },
  {
    id: 'yoga',
    name: 'séance de yoga pour le petit panda',
    kind: 'activite',
    hide: ['B'],
    draw(k) {
      const star = over(CUB, ['K............K', 'KK..........KK'], 0, 8)
      const tree = over(CUB_UP, ['.KKKK....KKKK.', '.....KKKK.....'], 0, 12)

      return { right: rectEl(CX - 20, GROUND - 6, 140, 8, '#b06bff') + flick(k, [cub(CUB_UP), cub(star), cub(tree), cub(CUB_SLEEP)], 2.5) }
    },
  },
  {
    id: 'meditation',
    name: 'le petit panda médite et lévite',
    kind: 'activite',
    hide: ['B'],
    draw(k) {
      let orbit = ''
      for (let i = 0; i < 4; i++) {
        orbit += g(sprite(['.l.', 'lll'], 6, CX + 40, CY - 30, { l: i % 2 === 0 ? '#7fd67a' : '#c9b6ff' }), k.spin(8, { origin: `${CX + 49}px ${CY + 49}px`, view: true, delay: -i * 2 }))
      }
      const halo = g(sprite(disc(9, 'h'), 8, CX - 23, CY - 23, { h: '#fff3a833' }), k.pulse(0.4, 1, 4))

      return { right: g(halo + cub(CUB_SLEEP), k.bob(-24, 3)) + orbit }
    },
  },
  {
    id: 'jongleur',
    name: 'le petit panda jongle',
    kind: 'activite',
    hide: ['B'],
    draw(k) {
      let balls = ''
      ;['#ff5a6a', '#ffe14a', '#4fb6ff'].forEach((c, i) => {
        balls += g(
          sprite(disc(2, 'o'), 6, CX - 4, CY - 4, { o: c }),
          k.keys(
            [
              [0, 'transform:translate(0,0)'],
              [25, 'transform:translate(52px,-130px)'],
              [50, 'transform:translate(104px,0)'],
              [75, 'transform:translate(52px,12px)'],
              [100, 'transform:translate(0,0)'],
            ],
            1.8,
            { ease: 'linear', delay: -i * 0.6 },
          ),
        )
      })

      return { right: cub(CUB_UP) + balls }
    },
  },
  {
    id: 'magicien',
    name: 'tour de magie : un lapin sort du chapeau',
    kind: 'activite',
    hide: ['B'],
    draw(k) {
      const hx = CX - 110
      const hat = sprite(['.kkkkkk.', '.kkkkkk.', '.kkkkkk.', '.rrrrrr.', 'kkkkkkkk'], 7, hx, GROUND - 35, { k: '#22262e', r: '#d94b3d' })
      const bunny = g(
        sprite(['.w..w.', '.w..w.', 'wwwwww', 'wkwwkw', 'wwppww'], 7, hx + 7, GROUND - 70, { w: '#f4f4f4', k: '#1d1d22', p: '#ffb3c6' }),
        k.keys(
          [
            [0, 'transform:translateY(40px);opacity:0'],
            [30, 'transform:translateY(40px);opacity:0'],
            [40, 'transform:translateY(-10px);opacity:1'],
            [75, 'transform:translateY(-10px);opacity:1'],
            [85, 'transform:translateY(40px);opacity:0'],
            [100, 'transform:translateY(40px);opacity:0'],
          ],
          7,
        ),
      )
      const wand = line(CX + 10, CY + 40, CX - 50, CY - 10, '#22262e', 6) + rectEl(CX - 56, CY - 16, 10, 10, '#ffffff')

      return { right: bunny + hat + cub() + wand + g(twinkle(k, 6, hx - 30, hx + 80, GROUND - 120, GROUND - 40, ['#ffe14a', '#ffffff']), k.window(0.3, 0.6, 7)) }
    },
  },
  {
    id: 'feu-de-camp',
    name: 'feu de camp et guimauves grillées',
    kind: 'activite',
    not: DRY,
    draw(k) {
      const x = CX - 150
      const fire = { y: '#ffe14a', o: '#ff7a2a', r: '#e8433a' }
      const logs = sprite(['bb....bb', '.bbbbbb.', 'bbbbbbbb'], 8, x, GROUND - 24, { b: '#7a4a22' })
      const flames = flick(k, [sprite(['...y....', '..yoy...', '.yoroy..', '.orrro..'], 8, x, GROUND - 56, fire), sprite(['....y...', '...yoy..', '..yoroy.', '..orrro.'], 8, x - 6, GROUND - 56, fire)], 0.4)
      const glow = g(sprite(disc(8, 'h'), 10, x - 46, GROUND - 120, { h: '#ffb04a22' }), k.pulse(0.6, 1, 2.6))
      const sparks = puffs(k, 5, { rows: ['o'], colors: fire }, 4, x + 30, GROUND - 60, { dur: 2, dy: 120, spread: 20 })
      const stick = line(CX + 10, CY + 60, x + 60, GROUND - 70, '#8a5a34', 4) + rectEl(x + 50, GROUND - 80, 14, 12, '#fff6ea')

      return { right: glow + logs + flames + sparks + stick }
    },
  },
  {
    id: 'telescope',
    name: 'le petit panda observe les étoiles au télescope',
    kind: 'activite',
    not: ['ocean'],
    draw(k) {
      const x = CX - 110
      const scope = line(x + 20, GROUND, x + 40, GROUND - 60, '#5a6070', 4) + line(x + 60, GROUND, x + 40, GROUND - 60, '#5a6070', 4) + g(sprite(['......bb', '....bbbb', '..bbbbb.', 'bbbbb...', '.bb.....'], 8, x + 10, GROUND - 110, { b: '#4f6fd6' }), '')
      const target = g(sprite(over(disc(5, 'p'), ['', '', 'qqqqqqqqqq', '', '', 'qqqqqqqqqq'], 0, 0), 8, x - 420, 120, { p: '#ffb070', q: '#e8905a' }), k.pulse(0.6, 1, 5))

      return { right: scope + target + twinkle(k, 10, x - 600, x + 100, 60, 360, ['#ffffff', '#fff3a8']) }
    },
  },
  {
    id: 'hamac',
    name: 'le grand panda fait la sieste dans un hamac',
    kind: 'activite',
    hide: ['A'],
    draw(k) {
      const posts = line(170, GROUND, 170, GROUND - 230, '#8a5a34', 10) + line(500, GROUND, 500, GROUND - 230, '#8a5a34', 10)
      const head = sprite(recolor(PANDA_HEAD, { e: 'K' }), 6, 196, GROUND - 210)
      const body = sprite(['..KKKWWWWWWWWWWWKKK', '.KKWWWWWWWWWWWWWWWKK', 'KKWWWWWWWWWWWWWWWWKK', '.KKKKWWWWWWWWWWKKKK.'], 8, 300, GROUND - 180)
      const net = sprite(['h..................................h', '.h................................h.', '..hh............................hh..', '....hhhhhhhhhhhhhhhhhhhhhhhhhhhh....'], 9, 172, GROUND - 200, { h: '#e8c27a' })
      const z = puffs(k, 3, { rows: ['ZZZZ', '..Z.', '.Z..', 'ZZZZ'] }, 5, 260, GROUND - 230, { dur: 4, dy: 90 })

      return { left: posts + g(head + body + net, k.keys([[0, 'transform:rotate(-3deg)'], [100, 'transform:rotate(3deg)']], 2.6, { alt: true, origin: '335px 590px', view: true })) + z }
    },
  },
  {
    id: 'pique-nique',
    name: 'pique-nique sur la nappe à carreaux',
    kind: 'activite',
    not: OUTSIDE,
    draw(k) {
      let cloth = ''
      for (let r = 0; r < 3; r++) {
        cloth += [...'rwrwrwrwrwrwrw'].map((_, i) => ((i + r) % 2 === 0 ? 'r' : 'w')).join('') + (r < 2 ? '|' : '')
      }
      const x = AX + 210
      const basket = sprite(['..kkkk..', '.k....k.', 'bbbbbbbb', 'bBbBbBbB', 'bbbbbbbb'], 7, x + 30, GROUND - 50, { k: '#8a5a34', b: '#c9924a', B: '#a8743a' })
      const food = sprite(['.a.', 'aaa', 'aaa'], 7, x + 100, GROUND - 24, { a: '#e8433a' }) + sprite(['ssss', 'gggg', 'ssss'], 7, x + 130, GROUND - 24, { s: '#f3d9a8', g: '#7fd67a' })

      return { left: sprite(cloth.split('|'), 14, x, GROUND - 6, { r: '#e8433a', w: '#ffffff' }) + basket + food + twinkle(k, 3, x, x + 200, GROUND - 100, GROUND - 40, ['#ffe14a']) }
    },
  },
  {
    id: 'karate',
    name: 'entraînement de karaté',
    kind: 'activite',
    hide: ['B'],
    draw(k) {
      const band = (rows: Rows): Rows => over(rows, BAND, 0, 0)
      const dur = 4
      const whole = sprite(['bbbbbbbbbb', 'bbbbbbbbbb'], 7, CX - 110, GROUND - 60, { b: '#c9924a' })
      const split = sprite(['bbbb..bbbb', '.bbb..bbb.'], 7, CX - 110, GROUND - 52, { b: '#c9924a' })
      const bricks = sprite(['ss......ss', 'ss......ss', 'ss......ss'], 7, CX - 110, GROUND - 46, { s: '#9aa3b5' })

      return {
        right:
          bricks +
          g(whole, k.window(0, 0.5, dur)) +
          g(split, k.window(0.5, 1, dur)) +
          flick(k, [cub(band(CUB)), cub(band(CUB_UP))], dur / 2) +
          g(sprite(['.y.', '.y.', '.y.', '...', '.y.'], 5, CX - 80, CY - 40, { y: '#ffe14a' }), k.window(0.5, 0.8, dur)),
      }
    },
  },
  {
    id: 'trampoline',
    name: 'le petit panda saute sur un trampoline',
    kind: 'activite',
    hide: ['B'],
    draw(k) {
      const tramp = sprite(['bbbbbbbbbbbbbbbb', 'k..............k', 'k..............k'], 8, CX - 16, GROUND - 24, { b: '#4f8ad6', k: '#3a3f4a' })
      const jumps = k.keys(
        [
          [0, 'transform:translateY(0) rotate(0deg)'],
          [16, 'transform:translateY(-170px) rotate(0deg)'],
          [33, 'transform:translateY(0) rotate(0deg)'],
          [50, 'transform:translateY(-170px) rotate(0deg)'],
          [66, 'transform:translateY(0) rotate(0deg)'],
          [83, 'transform:translateY(-220px) rotate(360deg)'],
          [100, 'transform:translateY(0) rotate(360deg)'],
        ],
        4.2,
      )

      return { right: tramp + g(cub(CUB_UP, 0, -24), jumps) }
    },
  },
  {
    id: 'batterie',
    name: 'le petit panda joue de la batterie',
    kind: 'activite',
    hide: ['B'],
    draw(k) {
      const kit = sprite(['.rrrrrr.', 'rwwwwwwr', 'rwwwwwwr', 'rwwwwwwr', '.rrrrrr.'], 8, CX + 10, GROUND - 40, { r: '#d94b3d', w: '#f4f4f4' }) + sprite(['ssssss', 'rrrrrr'], 7, CX - 46, GROUND - 60, { s: '#f4f4f4', r: '#d94b3d' })
      const cymbal = g(sprite(['yyyyyyyyy'], 7, CX + 100, CY + 10, { y: '#e6b53a' }), k.keys([[0, 'transform:rotate(-8deg)'], [100, 'transform:rotate(8deg)']], 0.35, { alt: true }))

      return { right: flick(k, [cub(), cub(CUB_UP)], 0.35) + kit + cymbal + line(CX + 130, CY + 16, CX + 130, GROUND, '#8a8f9a', 3) + notes(k, CX + 50, CY - 20, '#ffe14a') }
    },
  },
  {
    id: 'halteres',
    name: 'le petit panda soulève des haltères en bambou',
    kind: 'activite',
    hide: ['B'],
    draw(k) {
      const bar = (y: number): string => line(CX - 30, y, CX + 128, y, '#6fae3e', 6) + sprite(disc(3, 'w'), 7, CX - 52, y - 21, { w: '#3a3f4a' }) + sprite(disc(3, 'w'), 7, CX + 106, y - 21, { w: '#3a3f4a' })

      return { right: flick(k, [cub() + bar(CY + 60), cub(CUB_UP) + bar(CY - 4)], 1) + puffs(k, 2, { rows: ['.T', 'TT'] }, 4, CX + 80, CY + 10, { dur: 1.6, dy: -30 }) }
    },
  },
  {
    id: 'bonhomme-neige',
    name: 'on construit un bonhomme de neige',
    kind: 'activite',
    not: NO_SNOW,
    draw(k) {
      const x = CX - 130
      const dur = 24
      const parts = [
        sprite(disc(5, 'n'), 8, x, GROUND - 80, { n: '#ffffff' }),
        sprite(disc(4, 'n'), 8, x + 8, GROUND - 140, { n: '#ffffff' }),
        sprite(['kk..kk', '......', '..oo..', '.k..k.', '..kk..'], 6, x + 22, GROUND - 130, { k: '#1d1d22', o: '#ff7a2a' }),
        sprite(['..kkkk..', '..kkkk..', 'kkkkkkkk'], 6, x + 16, GROUND - 156, { k: '#22262e' }),
      ]

      return { right: parts.map((p, i) => g(p, k.window(0.05 + i * 0.18, 0.95, dur))).join('') }
    },
  },
  {
    id: 'chateau-sable',
    name: 'le petit panda construit un château de sable',
    kind: 'activite',
    where: ['plage', 'desert'],
    draw(k) {
      const x = CX - 190
      const dur = 20
      const colors = { s: '#e2c27f', d: '#c9a560', f: '#e8433a' }
      const parts = [
        sprite(['ssssssssssss', 'sdsssdsssdss', 'ssssssssssss'], 8, x, GROUND - 24, colors),
        sprite(['s.s.....s.s.', 'ssss....ssss', 'ssss....ssss'], 8, x, GROUND - 48, colors),
        sprite(['...f....', '...ff...', '...s....', '..s.s...', '..sss...', '..sss...'], 8, x + 32, GROUND - 96, colors),
      ]
      const bucket = sprite(['b.....b', 'bbbbbbb', '.bbbbb.', '.bbbbb.'], 6, x + 110, GROUND - 24, { b: '#4fb6ff' })

      return { right: parts.map((p, i) => g(p, k.window(0.05 + i * 0.25, 0.95, dur))).join('') + bucket }
    },
  },
  {
    id: 'surf',
    name: 'le petit panda surfe une vague',
    kind: 'activite',
    where: ['plage'],
    hide: ['B'],
    draw(k) {
      const wave = sprite(['.......www....', '....wwbbbbw...', '..wbbbbbbbbw..', '.bbbbbbbbbbbb.', 'bbbbbbbbbbbbbb'], 12, CX - 120, GROUND - 60, { w: '#ffffff', b: '#3fa7d6' })
      const board = sprite(['.yyyyyyyyyyy.', 'yyyyyyyyyyyyy'], 7, CX - 10, GROUND - 64, { y: '#ffd84a' })
      const ride = g(cub(CUB, 0, -64) + board, k.keys([[0, 'transform:translate(-20px,0) rotate(-6deg)'], [100, 'transform:translate(20px,-14px) rotate(6deg)']], 1.6, { alt: true }))

      return { right: g(wave, k.keys([[0, 'transform:translateX(-30px)'], [100, 'transform:translateX(30px)']], 1.6, { alt: true })) + ride }
    },
  },
  {
    id: 'jardinage',
    name: 'le petit panda arrose ses fleurs',
    kind: 'activite',
    not: OUTSIDE,
    draw(k) {
      const can = sprite(['.....g', 'gggggg', 'ggggg.', 'ggggg.'], 7, CX - 34, CY + 38, { g: '#58a8e6' })
      let drops = ''
      for (let i = 0; i < 6; i++) {
        drops += `<rect fill="#7fc6f0" x="${CX - 40 - i * 6}" y="${CY + 40}" width="4" height="8"${k.keys([[0, 'transform:translate(0,0);opacity:1'], [100, 'transform:translate(-30px,50px);opacity:0']], 0.9, { ease: 'ease-in', delay: -i * 0.15 })}/>`
      }
      let flowers = ''
      ;[CX - 200, CX - 150, CX - 100].forEach((x, i) => {
        flowers += g(sprite(FLOWER, 8, x, GROUND - 32, { F: ['#ff7ad9', '#ffe14a', '#b48cff'][i] ?? '#ff7ad9', f: '#ffe14a', d: '#4c8a2b' }), k.grow(20, 0.05 + i * 0.15, 0.95))
      })

      return { right: flowers + can + drops }
    },
  },
  {
    id: 'bambou-geant',
    name: 'un bambou géant pousse et le petit panda grimpe',
    kind: 'activite',
    hide: ['B'],
    not: ['cristaux'],
    draw(k) {
      const x = CX + 30
      let stalk = rectEl(x, 0, 30, GROUND, '#6fae3e') + rectEl(x + 6, 0, 6, GROUND, '#a5d46a')
      for (let y = GROUND - 80; y > 0; y -= 90) {
        stalk += rectEl(x - 4, y, 38, 8, '#4c8a2b')
      }
      const dur = 30
      const grow = k.keys(
        [
          [0, 'transform:scaleY(.15)'],
          [20, 'transform:scaleY(1)'],
          [85, 'transform:scaleY(1)'],
          [100, 'transform:scaleY(.15)'],
        ],
        dur,
        { origin: '50% 100%' },
      )
      const climb = k.keys(
        [
          [0, 'transform:translateY(0)'],
          [22, 'transform:translateY(0)'],
          [55, 'transform:translateY(-520px)'],
          [65, 'transform:translateY(-520px)'],
          [82, 'transform:translateY(0)'],
          [100, 'transform:translateY(0)'],
        ],
        dur,
      )

      return { right: g(stalk, grow) + g(cub(), climb) }
    },
  },
  {
    id: 'chewing-gum',
    name: 'le petit panda fait une énorme bulle de chewing-gum',
    kind: 'activite',
    draw(k) {
      const bubble = sprite(over(disc(6, 'p'), ['', '', '..hh', '..h'], 0, 0), 7, CX + 7, CY + 7, { p: '#ff8fc8', h: '#ffd6ec' })

      return {
        right: g(
          bubble,
          k.keys(
            [
              [0, 'transform:scale(0);opacity:1'],
              [70, 'transform:scale(1.5);opacity:1'],
              [74, 'transform:scale(1.7);opacity:0'],
              [100, 'transform:scale(0);opacity:0'],
            ],
            6,
            { origin: '50% 70%' },
          ),
        ),
      }
    },
  },
  {
    id: 'crepes',
    name: 'le petit panda fait sauter des crêpes',
    kind: 'activite',
    draw(k) {
      const pan = line(CX + 80, CY + 60, CX + 130, CY + 50, '#3a3f4a', 6) + sprite(['kkkkkkkk', '.kkkkkk.'], 6, CX + 120, CY + 44, { k: '#3a3f4a' })
      const crepe = g(
        sprite(['.cccccc.', 'cCccCccc'], 6, CX + 120, CY + 32, { c: '#f3c46a', C: '#d9a040' }),
        k.keys(
          [
            [0, 'transform:translateY(0) rotate(0deg)'],
            [50, 'transform:translateY(-130px) rotate(180deg)'],
            [100, 'transform:translateY(0) rotate(360deg)'],
          ],
          2.4,
          { ease: 'ease-in-out' },
        ),
      )
      const stack = sprite(['.cccccc.', 'cccccccc', '.cccccc.', 'cccccccc', 'pppppppppp'], 6, CX - 100, GROUND - 30, { c: '#f3c46a', p: '#f4f4f4' })

      return { right: stack + crepe + pan }
    },
  },
  {
    id: 'ping-pong',
    name: 'partie de ping-pong entre les deux pandas',
    kind: 'activite',
    draw(k) {
      const ball = rectEl(AX + 200, AY + 40, 12, 12, '#ffffff')
      const n = 12
      const frames: [number, string][] = []
      const dx = CX - 40 - (AX + 200)
      for (let i = 0; i <= n; i++) {
        const t = i / n
        frames.push([t * 50, `transform:translate(${Math.round(dx * t)}px,${Math.round(-4 * 320 * t * (1 - t))}px)`])
      }
      for (let i = 1; i <= n; i++) {
        const t = 1 - i / n
        frames.push([50 + (i / n) * 50, `transform:translate(${Math.round(dx * t)}px,${Math.round(-4 * 320 * t * (1 - t))}px)`])
      }
      const paddle = (x: number, y: number): string => sprite(['.rr.', 'rrrr', 'rrrr', '.rr.', '.kk.', '.kk.'], 7, x, y, { r: '#e8433a', k: '#8a5a34' })

      return { left: paddle(AX + 196, AY + 40), right: paddle(CX - 34, CY + 20), front: g(ball, k.keys(frames, 3.2, { ease: 'linear' })) }
    },
  },
  {
    id: 'cache-cache',
    name: 'partie de cache-cache',
    kind: 'activite',
    hide: ['B'],
    draw(k) {
      const peek = k.keys(
        [
          [0, 'transform:translate(0,60px)'],
          [20, 'transform:translate(0,60px)'],
          [28, 'transform:translate(0,0)'],
          [40, 'transform:translate(0,0)'],
          [48, 'transform:translate(0,60px)'],
          [60, 'transform:translate(70px,60px)'],
          [68, 'transform:translate(70px,0)'],
          [78, 'transform:translate(70px,0)'],
          [86, 'transform:translate(0,60px)'],
          [100, 'transform:translate(0,60px)'],
        ],
        10,
      )
      const paws = g(sprite(PAW, 12, AX + 50, AY + 44) + sprite(PAW, 12, AX + 130, AY + 44), ' class="bob"')

      return { right: g(sprite(CUB_HEAD, CPX, CX, CY + 20), peek) + sprite(BUSH, 11, CX - 20, GROUND - 55), left: paws }
    },
  },
  {
    id: 'bain',
    name: 'le petit panda prend un bain moussant',
    kind: 'activite',
    hide: ['B'],
    not: DRY,
    draw(k) {
      const tub = sprite(['wwwwwwwwwwwwwwww', 'wwwwwwwwwwwwwwww', '.wwwwwwwwwwwwww.', '..k..........k..'], 9, CX - 30, GROUND - 36, { w: '#e6eef5', k: '#9aa3b5' })
      const foam = sprite(['.ff.fff..ff.fff.', 'ffffffffffffffff'], 9, CX - 30, GROUND - 54, { f: '#ffffff' })
      const duck = g(sprite(['..yy.', '.ykyo', 'yyyy.'], 6, CX + 80, GROUND - 70, { y: '#ffe14a', k: '#1d1d22', o: '#ff9a2a' }), k.bob(-5, 1.2))
      const bubbles = puffs(k, 5, { rows: ring(2, 'b', 1) as Rows, colors: { b: '#bfe9ff' } }, 5, CX + 30, GROUND - 80, { dur: 3, dy: 110, spread: 60 })

      return { right: sprite(CUB_HEAD, CPX, CX + 10, GROUND - 104) + tub + foam + duck + bubbles }
    },
  },
  {
    id: 'the',
    name: 'cérémonie du thé',
    kind: 'activite',
    draw(k) {
      const x = CX - 170
      const table = sprite(['tttttttttttttt', '.t..........t.', '.t..........t.'], 8, x, GROUND - 24, { t: '#7a4a2e' })
      const pot = sprite(['...kk...', '.pppppp.', 'pppppppps', 'pppppppp.', '.pppppp.'], 6, x + 10, GROUND - 54, { p: '#6fae8a', k: '#4a7a5a', s: '#6fae8a' })
      const cups = sprite(['www', '.w.'], 6, x + 70, GROUND - 36, { w: '#fffaf0' }) + sprite(['www', '.w.'], 6, x + 92, GROUND - 36, { w: '#fffaf0' })

      return { right: table + pot + cups + puffs(k, 3, { rows: ['.s', 's.', '.s'], colors: { s: '#ffffff99' } }, 5, x + 74, GROUND - 56, { dur: 3, dy: 60, spread: 12 }) }
    },
  },
  {
    id: 'origami',
    name: 'le petit panda plie une grue en papier qui s’envole',
    kind: 'activite',
    draw(k) {
      const dur = 14
      const sheet = g(sprite(rect(5, 5, 'p'), 6, CX + 34, CY + 50, { p: '#ff9ec4' }), k.window(0, 0.3, dur))
      const crane = sprite(['p.....p', '.p...p.', '..ppp..', 'ppppp..', '...p...'], 6, CX + 28, CY + 44, { p: '#ff9ec4' })
      const flight = g(
        crane,
        k.keys(
          [
            [0, 'transform:translate(0,0);opacity:0'],
            [30, 'transform:translate(0,0);opacity:0'],
            [32, 'transform:translate(0,0);opacity:1'],
            [45, 'transform:translate(0,-20px);opacity:1'],
            [90, 'transform:translate(-700px,-560px);opacity:1'],
            [100, 'transform:translate(-800px,-640px);opacity:0'],
          ],
          dur,
        ),
      )

      return { right: sheet + flight }
    },
  },
  {
    id: 'casque',
    name: 'le grand panda écoute de la musique au casque',
    kind: 'activite',
    draw(k) {
      const phones = g(sprite(['....kkkkkkkkkkkk....', '..kk............kk..', '.k................k.', 'rr................rr', 'rr................rr', 'rr................rr'], 10, AX, AY - 20, { k: '#3a3f4a', r: '#ff5a6a' }), ' class="bob"')

      return { left: phones + notes(k, AX + 220, AY - 20, '#ff5a6a') }
    },
  },
  {
    id: 'glace',
    name: 'le grand panda déguste une glace',
    kind: 'activite',
    not: ['volcan'],
    draw(k) {
      const cone = sprite(['.ppp.', 'ppppp', 'pwppp', 'ccccc', '.cxc.', '.ccc.', '..c..'], 10, AX - 20, AY + 80, { p: '#ff9ec4', w: '#ffffff', c: '#d99a4e', x: '#b87a34' })

      return { left: cone + sprite(PAW, 10, AX, AY + 140) + puffs(k, 2, { rows: HEART }, 3, AX + 60, AY - 30, { dur: 3, dy: 70 }) }
    },
  },
  {
    id: 'etoiles-filet',
    name: 'le petit panda attrape des étoiles avec un filet',
    kind: 'activite',
    hide: ['B'],
    not: ['ocean'],
    draw(k) {
      const net = line(CX + 96, CY + 10, CX + 140, CY - 70, '#8a5a34', 5) + sprite(ring(4, 'n', 1.3), 6, CX + 116, CY - 116, { n: '#f4f4f4' })

      return {
        right: g(cub(CUB_UP) + net, k.keys([[0, 'transform:rotate(-10deg)'], [100, 'transform:rotate(10deg)']], 1.2, { alt: true, origin: `${CX + 49}px ${GROUND}px`, view: true })),
        back: fall(k, 10, [{ rows: STAR, colors: { Q: '#ffe14a' } }, { rows: STAR, colors: { Q: '#ffffff' } }], 6, { x0: CX - 400, x1: CX + 200, dur: [6, 10], spin: true, drift: 60 }),
      }
    },
  },
  {
    id: 'massage',
    name: 'le petit panda masse le dos du grand',
    kind: 'activite',
    draw(k) {
      const mini = g(sprite(CUB, 4, AX + 200, AY + 60), k.keys([[0, 'transform:translateY(0)'], [100, 'transform:translateY(-8px)']], 0.5, { alt: true }))

      return { left: mini + puffs(k, 3, { rows: HEART }, 3, AX + 100, AY - 30, { dur: 2.6, dy: 80 }) }
    },
  },
  {
    id: 'calin',
    name: 'gros câlin entre les deux pandas',
    kind: 'activite',
    hide: ['B'],
    draw(k) {
      const hug = sprite(CUB_UP, 6, AX + 210, GROUND - 84)

      return { left: hug + puffs(k, 4, { rows: HEART }, 4, AX + 200, AY - 40, { dur: 3, dy: 110, spread: 40 }) }
    },
  },
]
