// Magic: portals, giant mushrooms, eggs that hatch, ghosts and fairies.

import { AX, AY, CPX, CX, CY, DRY, NO_SKY, cub, flick, line, puffs, ring, trip, twinkle, type Episode } from './ep'
import { GROUND, disc, ell, g, sprite, type Rows } from './pix'
import { BIG_CLOUD, CLOUD, CUB, CUB_UP, HEART } from './sprites'

const WIZARD_HAT: Rows = ['......bb..', '.....bbbb.', '....bbybb.', '...bbbbbb.', '..bbbbbbbb', 'wwwwwwwwwwww']
const HAT_COLORS = { b: '#5a3fc0', y: '#ffe14a', w: '#ffe14a' }

export const MAGIE: readonly Episode[] = [
  {
    id: 'chateau-nuages',
    name: 'un château apparaît sur un nuage, avec un escalier de nuages',
    kind: 'magie',
    not: NO_SKY,
    draw(k) {
      const castle = sprite(
        [
          '.f.......f.......f.',
          '.ff......ff......ff',
          '.t.......t.......t.',
          'ttt.....ttt.....ttt',
          'tTt.....tTt.....tTt',
          'ttt.t.t.ttt.t.t.ttt',
          'ttttttttttttttttttt',
          'tttTtttt...ttttTttt',
          'tttttttt.d.tttttttt',
          'tttttttt.d.tttttttt',
        ],
        8,
        1250,
        210,
        { f: '#ff8fd8', t: '#f4ecff', T: '#ffd66a', d: '#8a6ac9' },
      )
      const home = g(sprite(BIG_CLOUD, 12, 1190, 280, { C: '#ffffff', c: '#e3e8fb' }) + castle, k.bob(-10, 5))
      let steps = ''
      for (let i = 0; i < 6; i++) {
        const t = (i + 1) / 7
        const at = i * 8
        steps += g(
          sprite(CLOUD, 5, 1420 - t * 90, GROUND - 60 - t * 520, { C: '#ffffff', c: '#e3e8fb' }),
          k.keys(
            [
              [0, 'opacity:0'],
              [at, 'opacity:0'],
              [at + 4, 'opacity:1'],
              [80, 'opacity:1'],
              [90, 'opacity:0'],
              [100, 'opacity:0'],
            ],
            30,
          ),
        )
      }

      return { back: home + steps }
    },
  },
  {
    id: 'oeuf',
    name: 'un œuf de dragon éclot à côté du petit panda',
    kind: 'magie',
    draw(k) {
      const x = CX - 100
      const y = GROUND - 64
      const colors = { e: '#f3e3c3', S: '#7fbf6a' }
      const top = sprite(['..eeee..', '.eeSeee.', 'eeeeeSee', 'eSeeeeee'], 8, x, y, colors)
      const bottom = sprite(['eeeeSeee', 'eeeeeeee', '.eeeeee.', '..eeee..'], 8, x, y + 32, colors)
      const dur = 24
      const lid = g(
        top,
        k.keys(
          [
            [0, 'transform:translate(0,0) rotate(0deg);opacity:1'],
            [60, 'transform:translate(0,0) rotate(0deg);opacity:1'],
            [66, 'transform:translate(-30px,-70px) rotate(-40deg);opacity:1'],
            [70, 'transform:translate(-40px,-60px) rotate(-60deg);opacity:0'],
            [96, 'transform:translate(0,0) rotate(0deg);opacity:0'],
            [100, 'transform:translate(0,0) rotate(0deg);opacity:1'],
          ],
          dur,
        ),
      )
      const wobble = k.keys(
        [
          [0, 'transform:rotate(0deg)'],
          [20, 'transform:rotate(0deg)'],
          [24, 'transform:rotate(-8deg)'],
          [28, 'transform:rotate(8deg)'],
          [32, 'transform:rotate(0deg)'],
          [44, 'transform:rotate(0deg)'],
          [48, 'transform:rotate(-10deg)'],
          [52, 'transform:rotate(10deg)'],
          [56, 'transform:rotate(0deg)'],
          [100, 'transform:rotate(0deg)'],
        ],
        dur,
        { origin: '50% 100%' },
      )
      const crack = `<path d="M${x} ${y + 30}l10 -6l10 8l10 -8l10 8l10 -8l10 6" stroke="#5a4a3a" stroke-width="3" fill="none"${k.window(0.45, 0.62, dur)}/>`
      const baby = g(sprite(['.g...g.', '.ggggg.', 'ggkgkgg', 'ggggggg', '.gpppg.'], 7, x + 8, y - 6, { g: '#7fd67a', k: '#1d1d22', p: '#ffb3c6' }), k.window(0.64, 0.97, dur))
      const love = g(puffs(k, 3, { rows: HEART }, 3, x + 20, y - 20, { dur: 2, dy: 60 }), k.window(0.66, 0.95, dur))

      return { back: baby + g(bottom + lid + crack, wobble) + love }
    },
  },
  {
    id: 'fee',
    name: 'une fée fait le tour de la scène',
    kind: 'magie',
    draw(k) {
      const path: [number, number][] = [
        [0, 0],
        [300, -200],
        [700, -100],
        [1000, -250],
        [1100, 0],
        [800, 150],
        [400, 100],
        [0, 0],
      ]
      const fairy = sprite(['w.w', 'wpw', '.p.', 'w.w'], 6, 200, 400, { w: '#ffffffcc', p: '#ff9ef0' })
      let s = ''
      for (let i = 6; i >= 1; i--) {
        s += g(sprite(['.y.', 'yyy', '.y.'], 4, 204, 410, { y: '#fff59f' }), `${k.move(path, 24, { delay: -10 + i * 0.25 }).slice(0, -1)};opacity:${(1 - i / 7).toFixed(2)}"`)
      }

      return { back: s + g(g(fairy, k.pulse(0.6, 1, 0.8)), k.move(path, 24, { delay: -10 })) }
    },
  },
  {
    id: 'fantome',
    name: 'un petit fantôme joue à coucou',
    kind: 'magie',
    draw(k) {
      const ghost = sprite(
        ['...wwww...', '..wwwwww..', '.wwkwwkww.', '.wwkwwkww.', '.wpwwwwpw.', '.wwwoowww.', 'wwwwwwwwww', 'wwwwwwwwww', 'w.ww.ww.ww'],
        8,
        AX - 150,
        AY - 90,
        { w: '#f4f6ff', k: '#3a3a5a', p: '#ffb3c6', o: '#3a3a5a' },
      )

      return {
        back: g(
          g(ghost, k.bob(-14, 1.8)),
          k.keys(
            [
              [0, 'transform:translate(0,0);opacity:0'],
              [15, 'transform:translate(0,0);opacity:.9'],
              [35, 'transform:translate(90px,-30px);opacity:.9'],
              [45, 'transform:translate(90px,-30px);opacity:0'],
              [60, 'transform:translate(-60px,40px);opacity:0'],
              [70, 'transform:translate(-60px,40px);opacity:.9'],
              [90, 'transform:translate(0,0);opacity:.9'],
              [100, 'transform:translate(0,0);opacity:0'],
            ],
            16,
          ),
        ),
      }
    },
  },
  {
    id: 'sorcier',
    name: 'le petit panda apprend la magie',
    kind: 'magie',
    hide: ['B'],
    draw(k) {
      const tip = [CX + 124, CY - 30] as const
      let spells = ''
      for (let i = 0; i < 6; i++) {
        const dx = Math.round(k.between(-500, -60))
        const dy = Math.round(k.between(-420, -160))
        spells += g(
          sprite(['.y.', 'yyy', '.y.'], 6, tip[0] - 9, tip[1] - 9, { y: k.pick(['#ffe14a', '#ff9ef0', '#9ff7ff']) }),
          k.keys(
            [
              [0, 'transform:translate(0,0);opacity:1'],
              [70, `transform:translate(${dx}px,${dy}px);opacity:1`],
              [100, `transform:translate(${dx}px,${dy}px) scale(2);opacity:0`],
            ],
            3.6,
            { delay: -i * 0.6, ease: 'ease-out' },
          ),
        )
      }

      return { right: cub(CUB_UP) + sprite(WIZARD_HAT, CPX, CX + 7, CY - 42, HAT_COLORS) + line(CX + 92, CY + 6, tip[0], tip[1], '#6a4a9a', 5) + spells }
    },
  },
  {
    id: 'golem',
    name: 'un gentil golem de pierre passe au loin',
    kind: 'magie',
    not: ['ocean', 'nuages'],
    draw(k) {
      const top = ['....mmmmmm....', '...rrrrrrrr...', '..rrryrryrrr..', '..rrrrrrrrrr..', '.mmrrrrrrrrmm.', 'rrrrrrrrrrrrrr', 'rr.rrrrrrrr.rr', 'rr.rrrrrrrr.rr', 'rr.rrrrrrrr.rr', '...rrrrrrrr...']
      const colors = { r: '#8a8f9a', m: '#6fae5a', y: '#7ff0ff' }
      const x = 800
      const y = GROUND - 12 * 12
      const a = sprite([...top, '...rrr..rrr...', '...rrr..rrr...'], 12, x, y, colors)
      const b = sprite([...top, '..rrr....rrr..', '..rrr....rrr..'], 12, x, y, colors)

      return { back: trip(k, g(flick(k, [a, b], 0.7), k.bob(-6, 0.7)), x, 168, { dur: 60, back: true, gap: 0.2, delay: -20 }) }
    },
  },
  {
    id: 'coffre',
    name: 'un coffre au trésor s’ouvre',
    kind: 'magie',
    draw(k) {
      const x = CX - 130
      const y = GROUND - 56
      const colors = { b: '#9a5a2a', g: '#ffd84a', y: '#fff3a8' }
      const dur = 14
      const lid = g(
        sprite(['.bbbbbbbbbb.', 'bbbbbbbbbbbb', 'gggggyyggggg'], 8, x, y - 24, colors),
        k.keys(
          [
            [0, 'transform:rotate(0deg)'],
            [20, 'transform:rotate(0deg)'],
            [30, 'transform:rotate(-70deg)'],
            [80, 'transform:rotate(-70deg)'],
            [90, 'transform:rotate(0deg)'],
            [100, 'transform:rotate(0deg)'],
          ],
          dur,
          { origin: '0% 100%' },
        ),
      )
      const base = sprite(['bbbbbyybbbbb', 'bbbbbbbbbbbb', 'gggggggggggg', 'bbbbbbbbbbbb'], 8, x, y + 0, colors)
      const glow = g(sprite(ell(8, 3, 'h'), 8, x - 16, y - 30, { h: '#fff3a855' }), k.window(0.28, 0.82, dur))
      const coins = g(puffs(k, 6, { rows: ['.gg.', 'gyyg', '.gg.'], colors }, 4, x + 40, y - 20, { dur: 2.2, dy: 120, spread: 40 }), k.window(0.3, 0.8, dur))

      return { back: glow + coins + base + lid }
    },
  },
  {
    id: 'potion',
    name: 'le petit panda prépare une potion',
    kind: 'magie',
    not: DRY,
    draw(k) {
      const x = CX - 140
      const y = GROUND - 64
      const pot = sprite(['.kkkkkkkkkk.', 'kggggggggggk', '.kkkkkkkkkk.', 'kkkkkkkkkkkk', 'kkkkkkkkkkkk', '.kkkkkkkkkk.', '.k........k.'], 8, x, y, { k: '#3a3a44', g: '#7dff8a' })
      const fire = { y: '#ffe14a', o: '#ff7a2a' }
      const flames = flick(k, [sprite(['.o.o.o.o.', 'oyoyoyoyo'], 8, x + 12, y + 56, fire), sprite(['o.o.o.o.o', 'yoyoyoyoy'], 8, x + 12, y + 56, fire)], 0.4)
      const bubbles = puffs(k, 6, { rows: ['.b.', 'b.b', '.b.'], colors: { b: '#b6ff9a' } }, 6, x + 40, y - 10, { dur: 2.6, dy: 90, spread: 30 })
      const purple = puffs(k, 2, { rows: disc(3, 'p'), colors: { p: '#c58cffaa' } }, 6, x + 30, y - 20, { dur: 4, dy: 160, spread: 20 })

      return { right: pot + flames + bubbles + purple + sprite(WIZARD_HAT, CPX, CX + 7, CY - 42, HAT_COLORS) + line(CX + 10, CY + 60, x + 70, y + 2, '#8a5a34', 5) }
    },
  },
  {
    id: 'etoile-tombee',
    name: 'une étoile tombée du ciel se repose près du petit panda',
    kind: 'magie',
    draw(k) {
      const x = CX - 120
      const star = sprite(['....y....', '...yyy...', 'yyyyyyyyy', '.yykykyy.', '..yyyyy..', '..yyryy..', '.yyy.yyy.', '.yy...yy.', 'y.......y'], 9, x, GROUND - 81, { y: '#ffe14a', k: '#5a3a1a', r: '#ff8fb1' })

      return {
        back: g(sprite(disc(8, 'h'), 9, x - 31, GROUND - 112, { h: '#fff3a833' }), k.pulse(0.4, 1, 3)) + g(star, k.bob(-6, 2)) + twinkle(k, 8, x - 40, x + 120, GROUND - 160, GROUND, ['#fff59f', '#ffffff']),
        right: puffs(k, 3, { rows: HEART }, 3, CX + 30, CY - 10, { dur: 2.4, dy: 70 }),
      }
    },
  },
  {
    id: 'teleportation',
    name: 'le petit panda se téléporte partout',
    kind: 'magie',
    hide: ['B'],
    draw(k) {
      const spots = [0, -230, 90, -120]
      const frames = spots.map(dx => cub(CUB, dx) + sprite(ring(8, 'r', 1), 7, CX + dx - 7, CY - 7, { r: '#c9b6ff88' }))

      return { right: flick(k, frames, 2.2) + twinkle(k, 10, CX - 260, CX + 200, CY - 40, GROUND, ['#c9b6ff', '#ffffff']) }
    },
  },
]
