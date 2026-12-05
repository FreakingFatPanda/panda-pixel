// How the pandas react to the conversation: each mood has several ways to
// show it, and one is picked at random each time.

import type { PandaMood } from '../types'
import { AX, AY, CX, CY, cub, fall, flick, letters, lift, puffs, trip, twinkle, type Art, type Ctx, type Parts } from './ep'
import { GROUND, disc, g, n, rectEl, sprite, type Kit } from './pix'
import { BALLOON, BUBBLE, CUB, CUB_UP, DROP, HEART, NOTE, PIECE, STAR } from './sprites'

export type MoodLook = {
  name: string
  parts: Parts
  // Classes on the big panda's group and on the cub's.
  a?: string
  b?: string
  css?: string
  hideA?: boolean
  hideB?: boolean
}

type Variant = { name: string; draw: (k: Kit, c: Ctx) => Omit<MoodLook, 'name'> }

const CONFETTI: Art[] = ['#ff6b8a', '#ffc93a', '#4fb6ff', '#f7b6c8', '#58d66a', '#e88a2e'].map(c => ({ rows: ['cc', 'cc'], colors: { c } }))
const BURST = ['#ff5a5a', '#ffd45a', '#6ac8ff', '#7dff8a', '#ff8fd8']

// A firework: sparks flying out from (cx, cy), every `every` seconds.
export function burst(k: Kit, cx: number, cy: number, delay: number, colors: readonly string[], every = 3.4): string {
  let s = ''
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2
    const dx = Math.round(Math.cos(a) * 110)
    const dy = Math.round(Math.sin(a) * 110)
    s += rectEl(
      cx,
      cy,
      8,
      8,
      colors[i % colors.length] ?? '#ffd45a',
      k.keys(
        [
          [0, 'transform:translate(0,0);opacity:0'],
          [4, 'opacity:1'],
          [40, `transform:translate(${dx}px,${dy + 30}px);opacity:0`],
          [100, `transform:translate(${dx}px,${dy + 30}px);opacity:0`],
        ],
        every,
        { ease: 'ease-out', delay },
      ),
    )
  }

  return s
}

function hearts(k: Kit, x: number, y: number, n = 3): string {
  return puffs(k, n, { rows: HEART }, 4, x, y, { dur: 2.4, dy: 90, spread: 30 })
}

function gear(r: number, c: string): string[] {
  const rows: string[] = []
  for (let y = 0; y < 2 * r; y++) {
    let row = ''
    for (let x = 0; x < 2 * r; x++) {
      const dx = x - r + 0.5
      const dy = y - r + 0.5
      const d = Math.hypot(dx, dy)
      const tooth = Math.floor(((Math.atan2(dy, dx) + Math.PI) / (Math.PI * 2)) * 16) % 2 === 0
      row += d < 1.6 ? '.' : d < r - 1.5 || (d < r && tooth) ? c : '.'
    }
    rows.push(row)
  }

  return rows
}

const VARIANTS: Readonly<Record<PandaMood, readonly Variant[]>> = {
  idle: [{ name: 'calme', draw: () => ({ parts: {} }) }],

  busy: [
    {
      name: 'réfléchit',
      draw: k => ({
        parts: {
          left: `<g class="think">${sprite(BUBBLE, 8, 150, 450)}${[0, 1, 2].map(i => `<rect class="pK" x="${180 + i * 22}" y="470" width="10" height="10"${k.pulse(0.2, 1, 2.4, i * 0.8)}/>`).join('')}</g>`,
        },
        b: 'pace',
      }),
    },
    {
      name: 'tape sur son ordinateur',
      draw: k => {
        const x = AX + 30
        const y = GROUND - 74
        const screen = sprite(['ssssssssssssss', 'sggggggggggggs', 'sggggggggggggs', 'sggggggggggggs', 'sggggggggggggs', 'ssssssssssssss', '.kkkkkkkkkkkk.', 'kkkkkkkkkkkkkk'], 10, x, y - 20, { s: '#9aa3b5', g: '#1d2a3a', k: '#c9ced8' })
        const code = (seed: number): string => {
          let d = ''
          for (let i = 0; i < 4; i++) {
            d += `<rect fill="${['#7dff8a', '#6ac8ff', '#ffd45a'][(i + seed) % 3]}" x="${x + 20 + ((i * 7 + seed * 3) % 3) * 10}" y="${y - 2 + i * 10}" width="${40 + ((i * 13 + seed * 29) % 60)}" height="5"/>`
          }

          return d
        }
        const paws = flick(k, [sprite(['KK', 'KK'], 10, x + 30, y + 46) + sprite(['KK', 'KK'], 10, x + 90, y + 50), sprite(['KK', 'KK'], 10, x + 30, y + 50) + sprite(['KK', 'KK'], 10, x + 90, y + 46)], 0.3)

        return { parts: { left: screen + flick(k, [code(0), code(1), code(2)], 0.9) + paws } }
      },
    },
    {
      name: 'fait tourner ses engrenages',
      draw: k => ({
        parts: {
          left:
            g(sprite(gear(5, 'g'), 10, 190, 440, { g: '#9aa3b5' }), k.spin(4)) +
            g(sprite(gear(4, 'g'), 10, 280, 400, { g: '#c9a040' }), k.anim('from{transform:rotate(360deg)}to{transform:rotate(0deg)}', 3.2, { ease: 'linear' })) +
            g(sprite(gear(3, 'g'), 10, 340, 470, { g: '#7a8396' }), k.spin(2.4)),
        },
        b: 'pace',
      }),
    },
    {
      name: 'a une idée',
      draw: k => {
        const bulb = sprite(['..yyyy..', '.yyyyyy.', 'yyyyyyyy', 'yyyyyyyy', '.yyyyyy.', '..yyyy..', '..ssss..', '..ssss..'], 9, 290, 430, { y: '#ffe66a', s: '#9aa3b5' })
        let rays = ''
        for (let i = 0; i < 8; i++) {
          const a = (i / 8) * Math.PI * 2
          rays += rectEl(326 + Math.cos(a) * 70, 460 + Math.sin(a) * 70, 10, 10, '#ffe66a')
        }

        return { parts: { left: g(sprite(disc(7, 'h'), 9, 263, 400, { h: '#fff3a844' }) + rays, k.pulse(0.2, 1, 3)) + bulb }, b: 'pace' }
      },
    },
    {
      name: 'empile des cubes',
      draw: k => {
        let s = ''
        ;['#ff5a6a', '#ffd45a', '#4fb6ff', '#7dff8a', '#ff8fd8'].forEach((c, i) => {
          s += g(sprite([...'ssss'].map(() => 'cccc'), 8, CX - 110 + (i % 2) * 6, GROUND - 32 - i * 32, { c }), k.window(0.04 + i * 0.16, 0.95, 10))
        })

        return { parts: { right: s } }
      },
    },
    {
      name: 'se pose des questions',
      draw: k => ({
        parts: {
          left: puffs(k, 3, { rows: ['.qq.', 'q..q', '...q', '..q.', '....', '..q.'], colors: { q: '#6b5aa8' } }, 6, AX + 100, AY - 30, { dur: 2.8, dy: 100, spread: 60 }),
          right: g(sprite(['.p', 'pp', 'p.'], 7, CX + 100, CY + 40, { p: '#ffd84a' }), k.keys([[0, 'transform:rotate(-12deg)'], [100, 'transform:rotate(12deg)']], 0.4, { alt: true })),
        },
      }),
    },
    {
      name: 'cherche avec des jumelles',
      draw: k => ({
        parts: {
          left:
            g(
              g(sprite(['.kkkk..kkkk.', 'kbbbbkkbbbbk', 'kbwbbkkbwbbk', 'kbbbbkkbbbbk', '.kkkk..kkkk.'], 10, 270, 615, { k: '#2b2f3a', b: '#5d6b80', w: '#d6f4ff' }) + sprite(['KK', 'KK'], 10, 280, 665) + sprite(['KK', 'KK'], 10, 360, 665), k.keys([[0, 'transform:rotate(-5deg)'], [100, 'transform:rotate(5deg)']], 5, { alt: true, origin: '50% 100%' })),
              ' class="bob"',
            ) + g(sprite(['..Q..', '.QQQ.', '..Q..'], 5, 150, 520, { Q: '#ffe14a' }), k.pulse(0.1, 1, 4)),
        },
        b: 'pace',
      }),
    },
    {
      name: 'peint un tableau',
      draw: k => {
        const easel = sprite(['.l..........l.', '.l..........l.', 'l............l'], 10, 60, GROUND - 30, { l: '#8a5a34' }) + rectEl(60, 560, 140, 130, '#8a5a34') + rectEl(68, 568, 124, 114, '#fbf6e9')
        const strokes = [
          rectEl(84, 590, 60, 12, '#4fb6ff'),
          rectEl(104, 620, 70, 12, '#58d66a'),
          rectEl(80, 648, 50, 12, '#ff8fb1'),
          rectEl(140, 652, 34, 20, '#ffd45a'),
        ]
          .map((r, i) => g(r, k.window(0.08 + i * 0.2, 0.96, 12)))
          .join('')
        const brush = g(sprite(['.p', 'pK', 'KK', 'KK'], 10, 200, 600, { p: '#ff8fb1' }), k.move([[0, 0], [-30, 20], [-10, 50], [-40, 70], [0, 0]], 6))

        return { parts: { left: easel + strokes + brush } }
      },
    },
    {
      name: 'lit avec une loupe',
      draw: k => {
        const book = sprite(['bbbbbbb.bbbbbbb', 'bwwwwwwbwwwwwwb', 'bwlllwwbwllllwb', 'bwwwwwwbwwwwwwb', 'bwllllwbwlllwwb', 'bwwwwwwbwwwwwwb', 'bbbbbbbbbbbbbbb'], 9, AX + 45, GROUND - 92, { b: '#7a4a22', w: '#fbf6e9', l: '#9aa3b5' })
        const lens = g(sprite(['.rrr.', 'r...r', 'r...r', 'r...r', '.rrr.', '....h', '.....h'], 9, AX + 60, GROUND - 120, { r: '#c9a040', h: '#7a4a22' }), k.move([[0, 0], [40, 10], [80, 0], [40, 26], [0, 10], [0, 0]], 9))

        return { parts: { left: book + lens } }
      },
    },
  ],

  testok: [
    {
      name: 'tests réussis',
      draw: k => ({
        parts: {
          left: g(sprite(BUBBLE, 8, 150, 450) + sprite(['.....g', '....gg', 'g..gg.', 'gggg..', '.gg...'], 6, 192, 461, { g: '#2c9d4a' }), ' class="think"'),
          right: twinkle(k, 6, CX - 40, CX + 140, CY - 100, CY, ['#7dff8a', '#ffffff']),
        },
        b: 'jump',
      }),
    },
    {
      name: 'bravo',
      draw: k => ({ parts: { left: hearts(k, AX + 110, AY - 20, 2), right: hearts(k, CX + 40, CY - 10, 2) }, a: 'jump' }),
    },
  ],

  testko: [
    {
      name: 'tests ratés',
      draw: () => ({
        parts: {
          left: g(sprite(BUBBLE, 8, 150, 450) + sprite(['r...r', '.r.r.', '..r..', '.r.r.', 'r...r'], 6, 195, 461, { r: '#d64545' }), ' class="think"'),
        },
        a: 'shy',
      }),
    },
    {
      name: 'se gratte la tête',
      draw: k => ({
        parts: {
          right: puffs(k, 2, { rows: ['.qq.', 'q..q', '...q', '..q.', '....', '..q.'], colors: { q: '#6b5aa8' } }, 6, CX + 50, CY - 30, { dur: 3, dy: 80, spread: 30 }) + puffs(k, 1, { rows: DROP }, 5, CX + 100, CY + 10, { dur: 3, dy: 30 }),
        },
      }),
    },
  ],

  party: [
    {
      name: 'confettis',
      draw: k => ({ parts: { front: fall(k, 30, CONFETTI, 4, { dur: [3.5, 6], spin: true, drift: -80 }), right: hearts(k, 1300, 640) }, a: 'jump', b: 'jump' }),
    },
    {
      name: 'danse',
      draw: k => ({
        parts: {
          back: g(sprite(disc(14, 'l').slice(10), 10, CX - 90, GROUND - 40, { l: '#ff8fd855' }) + sprite(disc(14, 'l').slice(10), 10, AX - 40, GROUND - 40, { l: '#6ac8ff55' }), k.pulse(0.4, 1, 1)),
          left: puffs(k, 3, { rows: NOTE, colors: { K: '#ff7ad9' } }, 5, AX + 120, AY - 30, { dur: 2.4, dy: 100 }),
          right: puffs(k, 3, { rows: NOTE, colors: { K: '#4fb6ff' } }, 4, CX + 50, CY - 20, { dur: 2.2, dy: 90 }),
        },
        a: 'danceA',
        b: 'danceB',
      }),
    },
    {
      name: 'ballons',
      draw: k => ({
        parts: {
          back: lift(k, 8, ['#ff5a6a', '#4fb6ff', '#ffe14a', '#58d66a'].map(BALLOON), 6, { x0: 80, x1: 520, dur: [5, 8] }) + lift(k, 8, ['#ff8fd8', '#b48cff', '#ffe14a'].map(BALLOON), 6, { x0: 1100, x1: 1520, dur: [5, 8] }),
        },
        a: 'jump',
        b: 'jump',
      }),
    },
    {
      name: 'chapeaux pointus',
      draw: k => {
        const hat = (x: number, y: number, px: number, c: string): string => sprite(['...y...', '..ccc..', '..cyc..', '.ccccc.', '.cyccy.', 'ccccccc'], px, x, y, { c, y: '#ffe14a' })
        const streamers: Art[] = ['#ff6b8a', '#4fb6ff', '#ffc93a'].map(c => ({ rows: ['c.', '.c', 'c.', '.c'], colors: { c } }))

        return {
          parts: {
            left: g(hat(300, 520, 10, '#ff5a6a'), ' class="bob"') + g(sprite(['rrrrrrr', '......y'], 8, AX + 200, AY + 70, { r: '#4fb6ff', y: '#ffe14a' }), k.keys([[0, 'transform:scaleX(.3)'], [100, 'transform:scaleX(1)']], 0.6, { alt: true, origin: '0% 50%' })),
            right: hat(CX + 25, CY - 42, 7, '#7dff8a'),
            front: fall(k, 16, streamers, 6, { dur: [4, 7], spin: true }),
          },
          a: 'jump',
          b: 'jump',
        }
      },
    },
    {
      name: 'trophée',
      draw: k => ({
        parts: {
          right:
            cub(CUB_UP) +
            g(sprite(['y.yyyyy.y', 'y.yyyyy.y', '.yyyyyyy.', '..yyyyy..', '...yyy...', '....y....', '..yyyyy..'], 8, CX + 12, CY - 66, { y: '#ffcf3a' }), k.bob(-10, 0.5)) +
            twinkle(k, 8, CX - 40, CX + 140, CY - 120, CY, ['#ffe14a', '#ffffff']),
        },
        hideB: true,
        a: 'jump',
      }),
    },
    {
      name: 'tope-là',
      draw: k => ({
        parts: {
          right: g(
            cub(),
            k.keys(
              [
                [0, 'transform:translateX(0)'],
                [35, 'transform:translateX(-780px)'],
                [55, 'transform:translateX(-780px)'],
                [90, 'transform:translateX(0)'],
                [100, 'transform:translateX(0)'],
              ],
              4,
              { iter: 2 },
            ),
          ),
          front: g(twinkle(k, 10, 400, 560, 560, 720, ['#ffe14a', '#ffffff', '#ff8fd8']), k.window(0.33, 0.6, 4)),
        },
        hideB: true,
        a: 'jump',
      }),
    },
    {
      name: 'pluie d’étoiles',
      draw: k => ({
        parts: {
          front: fall(k, 22, [{ rows: STAR, colors: { Q: '#ffe14a' } }, { rows: STAR, colors: { Q: '#ffffff' } }, { rows: STAR, colors: { Q: '#ff8fd8' } }], 6, { dur: [3, 5], spin: true, drift: -60 }),
        },
        a: 'jump',
        b: 'flip1',
      }),
    },
    {
      name: 'bulles de joie',
      draw: k => ({
        parts: {
          back: lift(k, 20, ['#bfe9ffcc', '#ffd6f6cc', '#e0ffd6cc'].map(c => ({ rows: ['.cc.', 'c..c', 'c..c', '.cc.'], colors: { c } })), 6, { dur: [4, 7], drift: 30 }),
          left: hearts(k, AX + 110, AY - 20),
          right: hearts(k, CX + 40, CY - 10),
        },
        a: 'jump',
        b: 'jump',
      }),
    },
  ],

  bigparty: [
    {
      name: 'feu d’artifice',
      draw: k => ({
        parts: {
          front: fall(k, 30, CONFETTI, 4, { dur: [3.5, 6], spin: true, drift: -80 }) + burst(k, 240, 170, 0, BURST) + burst(k, 1330, 120, 1.2, BURST) + burst(k, 1470, 250, 2.3, BURST),
          right: hearts(k, 1300, 640),
        },
        a: 'jump',
        b: 'jump',
      }),
    },
    {
      name: 'grande parade',
      draw: k => {
        let parade = ''
        for (let i = 0; i < 6; i++) {
          const x = 900 - i * 90
          parade += sprite(CUB, 4, x, GROUND + 4) + sprite(['f..', 'fff', 'ff.', 'k..', 'k..', 'k..'], 5, x + 50, GROUND - 22, { f: BURST[i % BURST.length] ?? '#ffd45a', k: '#8a5a34' })
        }

        return {
          parts: { front: trip(k, g(parade, k.bob(-6, 0.3)), 450, 506, { dur: 10, delay: -3 }) + burst(k, 300, 140, 0.5, BURST) + burst(k, 1320, 130, 1.8, BURST) },
          a: 'jump',
          b: 'jump',
        }
      },
    },
    {
      name: 'arc-en-ciel et licorne',
      draw: k => {
        const bands = ['#ff5a5a', '#ffa64d', '#ffe14a', '#58d66a', '#4fb6ff', '#b48cff']
        let arc = ''
        bands.forEach((c, i) => {
          const r = 220 - i * 16
          let d = ''
          for (const cx of [300, 1320]) {
            for (let x = -r; x < r; x += 16) {
              d += `M${cx + x} ${700 - Math.round(Math.sqrt(Math.max(0, r * r - x * x)) / 8) * 8}h16v16h-16z`
            }
          }
          arc += `<path fill="${c}" d="${d}"/>`
        })

        return {
          parts: {
            back: g(arc, k.pulse(0.3, 0.7, 6)),
            front: fall(k, 24, CONFETTI, 4, { dur: [3.5, 6], spin: true, drift: -80 }) + burst(k, 300, 160, 0.3, BURST) + burst(k, 1320, 140, 1.6, BURST),
          },
          a: 'jump',
          b: 'flip1',
        }
      },
    },
  ],

  oops: [
    {
      name: 'culbute',
      draw: k => ({
        parts: {
          left: `<g class="dizzy">${sprite(STAR, 5, 140, 690)}${sprite(STAR, 5, 200, 650)}${sprite(STAR, 5, 160, 620)}</g>`,
          right: puffs(k, 1, { rows: DROP }, 5, 1340, 690, { dur: 2, dy: 40 }),
        },
        a: 'tip',
      }),
    },
    {
      name: 'peau de banane',
      draw: k => ({
        parts: {
          right:
            g(
              cub(),
              k.keys(
                [
                  [0, 'transform:translate(0,0) rotate(0deg)'],
                  [15, 'transform:translate(-40px,-50px) rotate(-60deg)'],
                  [30, 'transform:translate(-90px,20px) rotate(-90deg)'],
                  [80, 'transform:translate(-90px,20px) rotate(-90deg)'],
                  [100, 'transform:translate(0,0) rotate(0deg)'],
                ],
                7,
                { iter: 1, fill: 'forwards' },
              ),
            ) + sprite(['..y..', '.yyy.', 'yy.yy', 'y...y'], 6, CX + 40, GROUND - 24, { y: '#ffe14a' }),
        },
        hideB: true,
      }),
    },
    {
      name: 'bonk',
      draw: k => ({
        parts: {
          left:
            g(
              sprite(PIECE, 8, 290, 520),
              k.keys(
                [
                  [0, 'transform:translateY(-600px) rotate(0deg)'],
                  [20, 'transform:translateY(0) rotate(20deg)'],
                  [40, 'transform:translate(-90px,-120px) rotate(-160deg)'],
                  [70, 'transform:translate(-170px,250px) rotate(-300deg)'],
                  [100, 'transform:translate(-170px,250px) rotate(-300deg)'],
                ],
                3,
                { iter: 1, fill: 'forwards' },
              ),
            ) + g(sprite(STAR, 8, 300, 520, { Q: '#ffe14a' }), k.window(0.18, 0.5, 3)),
        },
        a: 'tip',
      }),
    },
    {
      name: 'nuage de fumée',
      draw: k => {
        let smoke = ''
        for (let i = 0; i < 6; i++) {
          smoke += g(sprite(disc(4, 's'), 12, 200 + (i % 3) * 70, 560 + Math.floor(i / 3) * 70, { s: '#9aa3b5' }), ' opacity="0"' + k.keys([[0, 'transform:scale(.2);opacity:.9'], [100, 'transform:scale(1.4);opacity:0']], 3, { delay: i * 0.25, iter: 2 }))
        }

        return { parts: { left: smoke + g(sprite(letters('!'), 10, 440, 500, { '#': '#e8433a' }), k.window(0.1, 0.9, 3)) }, a: 'tip' }
      },
    },
    {
      name: 'glace tombée',
      draw: k => {
        const scoop = g(sprite(['.ppp.', 'ppppp', 'ppppp'], 7, CX + 60, CY + 20, { p: '#ff9ec4' }), k.keys([[0, 'transform:translateY(0)'], [30, 'transform:translateY(0)'], [50, 'transform:translateY(60px)'], [100, 'transform:translateY(60px)']], 4, { iter: 1, fill: 'forwards' }))
        const cone = sprite(['ccccc', '.cxc.', '.ccc.', '..c..'], 7, CX + 60, CY + 40, { c: '#d99a4e', x: '#b87a34' })

        return { parts: { right: scoop + cone + puffs(k, 2, { rows: DROP }, 4, CX + 30, CY + 30, { dur: 1.8, dy: -40 }) } }
      },
    },
  ],

  yawn: [
    { name: 'dodo', draw: () => ({ parts: {}, css: '.zzA{display:inline}.pe{fill:#1d1d22}' }) },
    {
      name: 'bonnets de nuit',
      draw: () => ({
        parts: {
          left: g(sprite(['..........bw', '........bbb.', '.....bbbbb..', '..bbbbbbbb..', 'wwwwwwwwwwww'], 10, 270, 540, { b: '#4f6fd6', w: '#ffffff' }), ' class="bob"'),
          right: sprite(['........bw', '......bbb.', '...bbbbb..', 'wwwwwwwwww'], 7, CX + 14, CY - 21, { b: '#4f6fd6', w: '#ffffff' }),
        },
        css: '.zzA{display:inline}.pe{fill:#1d1d22}',
      }),
    },
    {
      name: 'grand bâillement',
      draw: k => ({
        parts: { left: g(g(sprite(['.kk.', 'kkkk', 'kkkk', '.kk.'], 8, 314, 670, { k: '#5a2c2c' }), k.window(0.2, 0.7, 4)), ' class="bob"') },
        a: 'stretch',
        css: '.pe{fill:#1d1d22}',
      }),
    },
  ],

  petL: [
    { name: 'câlin', draw: k => ({ parts: { left: hearts(k, 320, 540) }, a: 'jump' }) },
    {
      name: 'rougit',
      draw: k => ({ parts: { left: g(sprite(['pp..........pp'], 10, 260, 680, { p: '#ff8fb1aa' }), ' class="bob"') + hearts(k, 330, 540, 2) }, a: 'shy' }),
    },
    {
      name: 'dit salut',
      draw: k => ({
        parts: {
          left:
            g(sprite(['KK', 'KK', 'KK'], 12, 440, 600), k.keys([[0, 'transform:rotate(-25deg)'], [100, 'transform:rotate(25deg)']], 0.4, { alt: true, origin: '50% 100%' })) +
            sprite(['wwwwwwwwwwwwwwwwwwwwwwwww', 'wwwwwwwwwwwwwwwwwwwwwwwww', 'wwwwwwwwwwwwwwwwwwwwwwwww', 'wwwwwwwwwwwwwwwwwwwwwwwww', 'wwwwwwwwwwwwwwwwwwwwwwwww', 'wwwwwwwwwwwwwwwwwwwwwwwww', 'wwwwwwwwwwwwwwwwwwwwwwwww', '..ww.....................', '.ww......................'], 6, 160, 440, { w: '#ffffff' }) +
            sprite(letters('SALUT!'), 6, 172, 452, { '#': '#3b4834' }),
        },
      }),
    },
    {
      name: 'éclate de rire',
      draw: k => ({ parts: { left: puffs(k, 3, { rows: letters('HA'), colors: { '#': '#e8433a' } }, 6, 300, 520, { dur: 1.8, dy: 90, spread: 60 }) }, a: 'shake' }),
    },
  ],

  petR: [
    { name: 'salto', draw: k => ({ parts: { right: hearts(k, 1300, 640) }, b: 'flip1' }) },
    { name: 'roulade', draw: () => ({ parts: {}, b: 'roll' }) },
    {
      name: 'bisou',
      draw: k => ({
        parts: {
          front: g(
            sprite(HEART, 6, CX, CY),
            ' opacity="0"' +
              k.keys(
              [
                [0, 'transform:translate(0,0) scale(.5);opacity:0'],
                [10, 'transform:translate(-100px,-120px) scale(1);opacity:1'],
                [60, 'transform:translate(-700px,-200px) scale(1.2);opacity:1'],
                [85, 'transform:translate(-920px,-60px) scale(1.4);opacity:1'],
                [100, 'transform:translate(-920px,-60px) scale(2);opacity:0'],
              ],
              3.4,
              { iter: 2 },
            ),
          ),
        },
        a: 'jump',
      }),
    },
    { name: 'tourbillon', draw: k => ({ parts: { right: twinkle(k, 10, CX - 60, CX + 160, CY - 60, GROUND, ['#ffe14a', '#ffffff', '#ff8fd8']) }, b: 'twirl' }) },
  ],
}

// A reaction's moves start when the reaction did, `react` seconds ago.
export function moodCss(react: number): string {
  const r = (d = 0): string => n(d - react)

  return [
    `.danceA{transform-box:view-box;transform-origin:330px 790px;animation:dance 1.4s ease-in-out ${r()}s infinite alternate}`,
    `.danceB{transform-box:view-box;transform-origin:1299px 790px;animation:dance 1.3s ease-in-out ${r()}s infinite alternate}`,
    '@keyframes dance{from{transform:rotate(-5deg)}to{transform:rotate(5deg)}}',
    `.shy{transform-box:view-box;transform-origin:330px 790px;animation:shy 2.4s ease-in-out ${r()}s 2 alternate}`,
    '@keyframes shy{from{transform:rotate(0deg)}to{transform:rotate(-6deg)}}',
    `.shake{animation:shake .7s ease-in-out ${r()}s 6}`,
    '@keyframes shake{0%,100%{transform:translateX(0)}25%{transform:translateX(-4px)}75%{transform:translateX(4px)}}',
    `.stretch{transform-box:view-box;transform-origin:330px 790px;animation:stretch 4.5s ease-in-out ${r()}s 2}`,
    '@keyframes stretch{0%,100%{transform:scaleY(1)}40%,60%{transform:scaleY(1.06)}}',
    `.roll{transform-box:fill-box;transform-origin:center;animation:roll 3.8s ease-in-out ${r()}s 1}`,
    '@keyframes roll{0%{transform:translateX(0) rotate(0deg)}50%{transform:translateX(-160px) rotate(-360deg)}100%{transform:translateX(0) rotate(0deg)}}',
    `.twirl{transform-box:fill-box;transform-origin:center;animation:twirl 2.4s ease-in-out ${r()}s 2}`,
    '@keyframes twirl{0%,100%{transform:scaleX(1)}50%{transform:scaleX(-1)}}',
  ].join('')
}

export function variantCount(mood: PandaMood): number {
  return VARIANTS[mood].length
}

export function moodLook(k: Kit, mood: PandaMood, variant: number, c: Ctx): MoodLook {
  const list = VARIANTS[mood]
  const v = list[Math.abs(Math.floor(variant)) % list.length] ?? list[0]
  if (v === undefined) {
    return { name: '', parts: {} }
  }

  return { name: v.name, ...v.draw(k, c) }
}

