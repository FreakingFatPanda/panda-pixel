// Walkers: animals and pandas that cross the ground.

import { AX, CX, CY, cub, flick, line, puffs, ring, trip, type Episode } from './ep'
import { GROUND, W, disc, flipX, g, over, pathEl, box, sprite, type Colors, type Kit, type Rows } from './pix'
import { BUTTERFLY, CUB, CUB_UP, PIECE, SIDE_A, SIDE_B } from './sprites'

// Two frames of a walker, drawn standing on the ground at x.
function walker(k: Kit, top: Rows, a: Rows, b: Rows, px: number, x: number, colors: Colors, step = 0.35, y = GROUND): string {
  const h = (top.length + Math.max(a.length, b.length)) * px

  return flick(k, [sprite([...top, ...a], px, x, y - h, colors), sprite([...top, ...b], px, x, y - h, colors)], step)
}

const NOT_SPACE = ['espace', 'nuages'] as const
const MINI_HEAD: Rows = ['.K..K.', 'KWWWWK', 'WKWWKW', '.WWWW.']

export const SOL: readonly Episode[] = [
  {
    id: 'chat',
    name: 'un chat roux traverse la scène',
    kind: 'balade',
    not: [...NOT_SPACE, 'ocean'],
    draw(k) {
      const top = ['.............c.c', '.............ccc', 'c............kck', 'c...........cccc', '.cccccccccccccc.', '.cccccccccccccc.']
      const cat = walker(k, top, ['.c.c.......c.c..'], ['..c.c.....c.c...'], 6, 700, { c: '#f0a050', k: '#1d1d22' })

      return { back: trip(k, cat, 700, 96, { dur: 22, gap: 0.6, delay: -5 }) }
    },
  },
  {
    id: 'renard',
    name: 'un renard trotte en passant',
    kind: 'balade',
    not: [...NOT_SPACE, 'ocean'],
    draw(k) {
      const top = ['.............o.o..', '.............ooo..', 'w............okooo', 'wo...........ooo..', '.ooooooooooooooo..', '..oooooooooooww...']
      const fox = walker(k, top, ['..k.k.......k.k...'], ['...k.k.....k.k....'], 6, 700, { o: '#e8742a', w: '#ffffff', k: '#2a1a1a' }, 0.25)

      return { back: trip(k, fox, 700, 108, { dur: 14, back: true, gap: 1, delay: -2 }) }
    },
  },
  {
    id: 'lapin',
    name: 'un lapin passe en sautillant',
    kind: 'balade',
    not: [...NOT_SPACE, 'ocean'],
    draw(k) {
      const bunny = sprite(['.....ww.', '.....ww.', '....wwww', '....wkwp', 'wwwwwwww', 'wwwwwww.', '.w..ww..'], 6, 700, GROUND - 42, { w: '#f4f4f4', k: '#1d1d22', p: '#ffb3c6' })
      const hop = k.keys(
        [
          [0, 'transform:translateY(0)'],
          [50, 'transform:translateY(-44px)'],
          [100, 'transform:translateY(0)'],
        ],
        0.8,
        { ease: 'ease-in-out' },
      )

      return { back: trip(k, g(bunny, hop), 700, 48, { dur: 16, gap: 0.8, delay: -4 }) }
    },
  },
  {
    id: 'tortue',
    name: 'une tortue promène un bébé panda sur sa carapace',
    kind: 'balade',
    not: NOT_SPACE,
    draw(k) {
      const turtle = sprite(['....gggg.....', '...gGgGgg....', '..gGgGgGgg.hh.', '..gggggggg.hkh', '..s.s..s.s....'], 8, 700, GROUND - 40, { g: '#4f9a4a', G: '#7fc66a', h: '#9acd6a', k: '#1d1d22', s: '#9acd6a' })

      return { back: trip(k, turtle + sprite(MINI_HEAD, 5, 732, GROUND - 60), 700, 112, { dur: 90, delay: -36 }) }
    },
  },
  {
    id: 'escargots',
    name: 'la grande course d’escargots',
    kind: 'balade',
    not: [...NOT_SPACE, 'volcan'],
    draw(k) {
      const snail = (shell: string, light: string): string =>
        sprite(['...ppp......', '..pPPPp..y.y', '.pPpppPp..yy', '.pPpPPp...yy', '..ppppp..yyy', 'yyyyyyyyyyy.'], 5, 700, GROUND - 30, { p: shell, P: light, y: '#d9c27a' })
      let s = ''
      ;[
        ['#c8572a', '#f0a070', 70],
        ['#4f8ad6', '#9fc6ff', 80],
        ['#9a5ad6', '#d6b0ff', 95],
      ].forEach(([a, b, dur], i) => {
        s += g(trip(k, snail(String(a), String(b)), 700, 60, { dur: Number(dur), delay: -20 }), ` transform="translate(0 ${i * 14})"`)
      })
      const flag = sprite(['kwkwk', 'wkwkw', 'kwkwk', 'k....', 'k....', 'k....'], 6, 1180, GROUND - 36, { k: '#1d1d22', w: '#ffffff' })

      return { back: s, front: flag }
    },
  },
  {
    id: 'herisson',
    name: 'un hérisson roule en boule',
    kind: 'balade',
    not: [...NOT_SPACE, 'ocean'],
    draw(k) {
      const ball = sprite(['..b.b.b...', '.bbbbbbb..', 'bbBbBbBbb.', 'bbbbbbbbbsk', '.bbbbbbbss.', '..bbbbbb...'], 6, 700, GROUND - 36, { b: '#7a5a3a', B: '#a8865a', s: '#e6c9a0', k: '#1d1d22' })

      return { back: trip(k, g(ball, k.spin(1.2)), 700, 66, { dur: 12, gap: 1.2, delay: -3 }) }
    },
  },
  {
    id: 'canards',
    name: 'une maman cane et ses canetons',
    kind: 'balade',
    not: NOT_SPACE,
    draw(k) {
      const mom = sprite(['.......ww...', '......wwkwoo', '.......www..', 'w.....wwww..', 'wwwwwwwwww..', '.wwwwwwwww..', '..wwwwwww...', '....o..o....'], 6, 900, GROUND - 48, { w: '#ffffff', k: '#1d1d22', o: '#ff9a2a' })
      let s = g(mom, k.keys([[0, 'transform:rotate(-4deg)'], [100, 'transform:rotate(4deg)']], 0.5, { alt: true, origin: '50% 100%' }))
      for (let i = 0; i < 4; i++) {
        const baby = sprite(['..yy.', '.ykyo', 'yyyy.', '.yyy.', '..o..'], 5, 840 - i * 50, GROUND - 25, { y: '#ffe14a', k: '#1d1d22', o: '#ff9a2a' })
        s += g(baby, k.keys([[0, 'transform:translateY(0)'], [100, 'transform:translateY(-6px)']], 0.3, { alt: true, delay: -i * 0.15 }))
      }

      return { back: trip(k, s, 690, 282, { dur: 34, gap: 0.4, delay: -8 }) }
    },
  },
  {
    id: 'poules',
    name: 'des poules picorent',
    kind: 'balade',
    not: [...NOT_SPACE, 'ocean', 'cristaux'],
    draw(k) {
      const colors = { w: '#ffffff', k: '#1d1d22', o: '#ff9a2a', r: '#e8433a' }
      const up = ['....rr..', '...wwww.', '...wkwo.', 'w..wwww.', 'wwwwwww.', '.wwwwww.', '..o..o..']
      const down = ['........', '........', 'w.......', 'wwwww...', 'wwwwwwrr', '.wwwwwwwo', '..o..o..']
      let s = ''
      for (const [x, flip] of [
        [520, false],
        [600, true],
        [1100, false],
      ] as const) {
        const a = flip ? flipX(up) : up
        const b = flip ? flipX(down) : down
        s += flick(k, [sprite(a, 6, x, GROUND - 42, colors), sprite(b, 6, x, GROUND - 42, colors)], k.between(0.6, 1), -k.between(0, 2))
      }

      return { back: s }
    },
  },
  {
    id: 'velo',
    name: 'un panda fait du vélo',
    kind: 'balade',
    not: ['ocean', 'nuages'],
    draw(k) {
      const x = 700
      const y = GROUND - 40
      const wheel = (wx: number): string => g(sprite(over(ring(4, 'k'), ['...kk...', '...kk...'], 0, 3), 5, wx, y, { k: '#333a44' }) + sprite(['kkkkkkkk'], 5, wx, y + 18, { k: '#333a4488' }), k.spin(0.8))
      const frame = line(x + 20, y + 20, x + 50, y - 10, '#e8433a', 5) + line(x + 50, y - 10, x + 90, y + 20, '#e8433a', 5) + line(x + 86, y - 20, x + 90, y + 20, '#e8433a', 5)
      const rider = sprite(MINI_HEAD, 6, x + 34, y - 70) + sprite(['.KKKK.', 'KWWWWK', '.KWWKK'], 6, x + 34, y - 46)

      return { back: trip(k, g(wheel(x) + wheel(x + 70) + frame + rider, k.bob(-3, 0.3)), x, 110, { dur: 14, gap: 1, delay: -3 }) }
    },
  },
  {
    id: 'skate',
    name: 'un panda en skate fait un ollie',
    kind: 'balade',
    not: ['ocean', 'nuages'],
    draw(k) {
      const x = 700
      const board = sprite(['bbbbbbbbbbbb', '.k......k...'], 6, x - 6, GROUND - 12, { b: '#ff7a3a', k: '#333' })
      const ollie = k.keys(
        [
          [0, 'transform:translateY(0)'],
          [40, 'transform:translateY(0)'],
          [50, 'transform:translateY(-60px) rotate(-8deg)'],
          [60, 'transform:translateY(0)'],
          [100, 'transform:translateY(0)'],
        ],
        3,
      )

      return { back: trip(k, g(sprite(CUB, 5, x, GROUND - 82) + board, ollie), x - 6, 72, { dur: 12, back: true, gap: 1.2, delay: -2 }) }
    },
  },
  {
    id: 'train',
    name: 'un petit train livre du bambou',
    kind: 'balade',
    not: ['ocean', 'nuages'],
    draw(k) {
      const x = 700
      const colors = { r: '#e8433a', w: '#ffe6a0', k: '#333a44', b: '#4f8ad6', y: '#ffd84a' }
      const engine = sprite(['.kk.......', '.kk..rrrr.', 'rrrrrrwwr.', 'rrrrrrrrrr', 'rrrrrrrrrr', '.kk...kk..'], 7, x, GROUND - 42, colors)
      let cars = ''
      for (let i = 1; i <= 3; i++) {
        cars += sprite(['bbbbbbbbb', 'bybbbbbyb', '.kk...kk.'], 7, x - i * 72, GROUND - 21, colors) + sprite(PIECE, 4, x - i * 72 + 14, GROUND - 29)
      }
      const smoke = puffs(k, 4, { rows: disc(2, 's'), colors: { s: '#e6e6e6' } }, 6, x + 7, GROUND - 60, { dur: 2, dy: 80, spread: 10 })

      return { back: trip(k, g(engine + cars, k.bob(-2, 0.25)) + smoke, x - 216, 286, { dur: 30, gap: 0.4, delay: -10 }) }
    },
  },
  {
    id: 'robot',
    name: 'un robot panda fait sa ronde',
    kind: 'balade',
    draw(k) {
      const top = ['....y....', '....k....', '.kkkkkkk.', '.kWWWWWk.', '.kWcWcWk.', '.kWWWWWk.', '.kkkkkkk.', 'kkmmmmmkk', 'k.mmmmm.k', '..mmmmm..']
      const colors = { k: '#5a6070', W: '#e6eaf0', c: '#4fd6ff', m: '#9aa3b5', y: '#ff3b3b' }
      const bot = walker(k, top, ['..k...k..'], ['.k.....k.'], 7, 700, colors, 0.4)

      return { back: trip(k, bot, 700, 63, { dur: 26, back: true, gap: 0.5, delay: -6 }) }
    },
  },
  {
    id: 'conga',
    name: 'une chenille de petits pandas danse la conga',
    kind: 'balade',
    draw(k) {
      let s = ''
      for (let i = 0; i < 5; i++) {
        const x = 900 - i * 70
        s += flick(k, [sprite(CUB, 4, x, GROUND - 56), sprite(CUB_UP, 4, x, GROUND - 62)], 0.5, -i * 0.25)
      }
      const notes = puffs(k, 3, { rows: ['..KK', '..K.', 'KKK.', 'KK..'], colors: { K: '#ff7ad9' } }, 5, 920, GROUND - 90, { dur: 2.4, dy: 70 })

      return { back: trip(k, s + notes, 620, 336, { dur: 30, gap: 0.3, delay: -12 }) }
    },
  },
  {
    id: 'detective',
    name: 'un panda détective suit des empreintes',
    kind: 'balade',
    not: ['nuages'],
    draw(k) {
      let prints = ''
      for (let x = 480; x < 1180; x += 56) {
        prints += box(x, GROUND + 26 + ((x / 56) % 2) * 10, 10, 8) + box(x + 2, GROUND + 20 + ((x / 56) % 2) * 10, 3, 3) + box(x + 6, GROUND + 20 + ((x / 56) % 2) * 10, 3, 3)
      }
      const x = 700
      const hat = sprite(['..hhhhhh..', 'hhhhhhhhhh'], 5, x + 10, GROUND - 92, { h: '#a8865a' })
      const lens = sprite(ring(3, 'g', 1.4), 5, x + 80, GROUND - 50, { g: '#c9a040' }) + line(x + 82, GROUND - 26, x + 70, GROUND - 14, '#5a3a1a', 5)
      const sleuth = g(sprite(CUB, 5, x, GROUND - 70) + hat + lens, k.bob(-4, 0.6))

      return { back: pathEl('#3a2a1a55', prints) + trip(k, sleuth, x, 110, { dur: 40, gap: 0.3, delay: -14 }) }
    },
  },
  {
    id: 'promenade',
    name: 'le grand panda part se promener',
    kind: 'balade',
    hide: ['A'],
    draw(k) {
      const a = sprite(SIDE_A, 10, AX, GROUND - 90)
      const b = sprite(SIDE_B, 10, AX, GROUND - 90)

      return { left: trip(k, flick(k, [a, b], 0.5), AX, 180, { dur: 40, gap: 0.3, delay: -16 }) }
    },
  },
  {
    id: 'chasse-papillon',
    name: 'le petit panda court après un papillon avec un filet',
    kind: 'balade',
    hide: ['B'],
    draw(k) {
      const run = '0%,100%{transform:translateX(0)}50%{transform:translateX(-420px)}'
      const net = line(CX + 96, CY + 10, CX + 130, CY - 50, '#8a5a34', 5) + sprite(ring(3, 'n', 1.3), 6, CX + 116, CY - 82, { n: '#f4f4f4' })
      const runner = g(g(cub(CUB_UP) + net, k.keys([[0, 'transform:translateY(0)'], [100, 'transform:translateY(-16px)']], 0.4, { alt: true })), k.anim(run, 12))
      const fly = g(g(sprite(BUTTERFLY, 6, CX - 30, CY - 60), k.move([[0, 0], [10, -30], [-10, -50], [0, -20]], 1.6)), k.anim(run, 12, { delay: -0.9 }))

      return { right: runner + fly }
    },
  },
  {
    id: 'taupes',
    name: 'des taupes sortent de leurs trous',
    kind: 'balade',
    not: ['nuages', 'ocean', 'espace'],
    draw(k) {
      let moles = ''
      let mounds = ''
      ;[520, 690, 1060, 1160].forEach((x, i) => {
        moles += g(
          sprite(['.bbbb.', 'bkbbkb', 'bbppbb', 'bbbbbb'], 6, x, GROUND - 20, { b: '#7a5a4a', k: '#1d1d22', p: '#ff9fb0' }),
          k.keys(
            [
              [0, 'transform:translateY(34px)'],
              [10, 'transform:translateY(0)'],
              [30, 'transform:translateY(0)'],
              [40, 'transform:translateY(34px)'],
              [100, 'transform:translateY(34px)'],
            ],
            6,
            { delay: -i * 1.5 },
          ),
        )
        mounds += sprite(['..dddd..', 'dddddddd'], 6, x - 6, GROUND - 2, { d: '#6e4a2e' })
      })

      return { back: `<defs><clipPath id="mc"><rect width="${W}" height="${GROUND + 2}"/></clipPath></defs><g clip-path="url(#mc)">${moles}</g>${mounds}` }
    },
  },
  {
    id: 'grenouille',
    name: 'une grenouille fait des grands bonds',
    kind: 'balade',
    not: ['espace', 'nuages', 'volcan', 'desert'],
    draw(k) {
      const frog = sprite(['.gk..kg.', '.gggggg.', 'gggggggg', 'gyyyyyyg', 'g.g..g.g'], 6, 700, GROUND - 30, { g: '#5fbf4a', k: '#1d1d22', y: '#d6f0a0' })
      const hop = k.keys(
        [
          [0, 'transform:translateY(0)'],
          [20, 'transform:translateY(0)'],
          [60, 'transform:translateY(-110px)'],
          [100, 'transform:translateY(0)'],
        ],
        1.4,
        { ease: 'ease-out' },
      )

      return { back: trip(k, g(frog, hop), 700, 48, { dur: 20, back: true, gap: 0.8, delay: -6 }) }
    },
  },
  {
    id: 'chevalier',
    name: 'un panda chevalier poursuit un petit dragon… puis l’inverse',
    kind: 'balade',
    not: ['ocean'],
    draw(k) {
      const x = 700
      const helmet = ['.mmmmmmmmmm.', 'mmmmmmmmmmmm', 'mm..mmmm..mm']
      const knight = (flip: boolean): string => {
        const body = sprite(CUB, 5, x, GROUND - 70) + sprite(helmet, 5, x + 5, GROUND - 74, { m: '#b9c2d0' })
        const sword = flip ? line(x - 4, GROUND - 34, x - 40, GROUND - 60, '#d6dde8', 5) : line(x + 74, GROUND - 34, x + 110, GROUND - 60, '#d6dde8', 5)

        return body + sword
      }
      const dragonRows = ['....gg.', '.ggggkg', 'gggggggo', '.gg.gg..', '.g...g..']
      const dragon = (flip: boolean): string => sprite(flip ? flipX(dragonRows) : dragonRows, 6, x + 220, GROUND - 30, { g: '#7fd67a', k: '#1d1d22', o: '#ffb347' })
      const fire = g(puffs(k, 3, { rows: disc(2, 'f'), colors: { f: '#ff9a3a' } }, 5, x + 200, GROUND - 30, { dur: 1.2, dy: 20 }), k.window(0.55, 0.95, 40))
      const there = g(knight(false) + dragon(false), k.window(0, 0.5, 40))
      const back = g(knight(true) + dragon(true) + fire, k.window(0.5, 1, 40))
      const path = k.keys(
        [
          [0, 'transform:translateX(-1100px)'],
          [45, 'transform:translateX(1000px)'],
          [50, 'transform:translateX(1000px)'],
          [95, 'transform:translateX(-1100px)'],
          [100, 'transform:translateX(-1100px)'],
        ],
        40,
        { ease: 'linear', delay: -8 },
      )

      return { back: g(g(there + back, k.bob(-6, 0.3)), path) }
    },
  },
  {
    id: 'fourmis',
    name: 'des fourmis transportent des feuilles',
    kind: 'balade',
    not: ['nuages', 'espace'],
    draw(k) {
      let s = ''
      for (let i = 0; i < 18; i++) {
        const x = 700 - i * 34
        s += sprite(['k.k.k', '.kkk.', 'k.k.k'], 3, x, GROUND + 40, { k: '#2a1a1a' })
        if (i % 2 === 0) {
          s += sprite(['.ll', 'lll', 'll.'], 4, x, GROUND + 28, { l: '#6fae3e' })
        }
      }

      return { front: trip(k, g(s, k.bob(-2, 0.2)), 100, 615, { dur: 50, gap: 0.2, delay: -20 }) }
    },
  },
  {
    id: 'pingouins',
    name: 'trois pingouins se dandinent',
    kind: 'balade',
    not: ['volcan', 'desert', 'nuages'],
    draw(k) {
      const colors = { k: '#22262e', w: '#ffffff', o: '#ff9a2a', y: '#ffb02a' }
      let s = ''
      for (let i = 0; i < 3; i++) {
        const peng = sprite(['..kkk..', '.kwkwk.', '.kwywk.', 'kkwwwkk', 'kkwwwkk', 'kkwwwkk', '.kwwwk.', '.oo.oo.'], 6, 700 - i * 60, GROUND - 48, colors)
        s += g(peng, k.keys([[0, 'transform:rotate(-8deg)'], [100, 'transform:rotate(8deg)']], 0.45, { alt: true, origin: '50% 100%', delay: -i * 0.2 }))
      }

      return { back: trip(k, s, 580, 162, { dur: 36, back: true, gap: 0.3, delay: -10 }) }
    },
  },
  {
    id: 'panda-roux',
    name: 'un panda roux vient dire bonjour',
    kind: 'balade',
    not: ['ocean', 'espace', 'nuages'],
    draw(k) {
      const top = ['..............w.w.', '..............ooo.', 'r.............okokw', 'rR............ooooo', '.rRrooooooooooo....', '..oooooooooooo.....']
      const red = walker(k, top, ['..k.k......k.k....'], ['...k.k....k.k.....'], 6, 700, { o: '#c8572a', r: '#c8572a', R: '#f0d6b0', w: '#ffffff', k: '#2a1a1a' }, 0.3)

      return { back: trip(k, red, 700, 114, { dur: 28, gap: 0.5, delay: -7 }) }
    },
  },
]
