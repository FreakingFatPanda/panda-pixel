// Episodes that belong to one place.

import { CX, CY, flick, line, puffs, ring, trip, unwrap, type Episode } from './ep'
import { GROUND, disc, ell, flipX, g, over, sprite, type Pt, type Rows } from './pix'
import { NOTE } from './sprites'

const MINI_HEAD: Rows = ['.K..K.', 'KWWWWK', 'WKWWKW', '.WWWW.']

// Moves through points on a loop, turning to face the way it goes.
function circle(cx: number, cy: number, rx: number, ry: number, n = 16): Pt[] {
  const angles: number[] = []
  const pts: [number, number][] = []
  for (let i = 0; i <= n; i++) {
    const th = (i / n) * Math.PI * 2
    pts.push([Math.cos(th) * rx + cx, Math.sin(th) * ry + cy])
    angles.push((Math.atan2(Math.cos(th) * ry, -Math.sin(th) * rx) * 180) / Math.PI)
  }
  const turns = unwrap(angles)

  return pts.map(([x, y], i) => [x, y, turns[i] ?? 0])
}

export const LIEUX: readonly Episode[] = [
  // ---------- the beach ----------
  {
    id: 'crabe',
    name: 'un crabe marche de travers sur le sable',
    kind: 'lieu',
    where: ['plage'],
    draw(k) {
      const colors = { r: '#e8433a', k: '#1d1d22' }
      const a = sprite(['r.....r', 'rr...rr', '.rkrkr.', 'rrrrrrr', 'r.r.r.r'], 6, 700, GROUND + 30, colors)
      const b = sprite(['.r...r.', 'rr...rr', '.rkrkr.', 'rrrrrrr', '.r.r.r.'], 6, 700, GROUND + 30, colors)

      return { front: trip(k, flick(k, [a, b], 0.25), 700, 42, { dur: 20, back: true, amp: 4, waves: 12, gap: 0.5, delay: -6 }) }
    },
  },
  {
    id: 'bateau',
    name: 'un bateau pirate au drapeau panda passe au large',
    kind: 'lieu',
    where: ['plage'],
    draw(k) {
      const x = 700
      const colors = { b: '#7a4a2a', B: '#5a341c', s: '#fffaf0', k: '#22262e', w: '#ffffff' }
      const ship =
        sprite(['......k.......', '......kkkk....', '......kWWk....', '......k.......', '...ssssssss...', '...ssssssss...', '...ssKsKsss...', '...ssssssss...', '......k.......', 'bbbbbbbbbbbbbb', '.bBbBbBbBbBbb.', '..bbbbbbbbbb..'], 8, x, 470, colors) +
        sprite(MINI_HEAD, 4, x + 52, 520)

      return { back: trip(k, g(ship, k.keys([[0, 'transform:rotate(-3deg)'], [100, 'transform:rotate(3deg)']], 2.4, { alt: true, origin: '50% 100%' })), x, 112, { dur: 70, delay: -25 }) }
    },
  },
  // ---------- the Moon ----------
  {
    id: 'astronaute',
    name: 'un panda astronaute flotte en apesanteur',
    kind: 'lieu',
    where: ['espace'],
    draw(k) {
      const x = 760
      const y = 200
      const suit = sprite(['..hhhhhhhh..', '.h..K..K..h.', 'h.KWWWWWWK.h', 'h.WKWWWWKW.h', 'h..WWWWWW..h', '.hhhhhhhhhh.', '.ssssssssss.', 'ss.ssssss.ss', 'ss.ssssss.ss', '...ss..ss...', '...ss..ss...'], 8, x, y, { h: '#bfe9ffcc', s: '#f4f6ff' })

      return { back: trip(k, g(suit, k.spin(30)), x, 96, { dur: 70, amp: 60, waves: 1, delay: -30 }) }
    },
  },
  {
    id: 'rover',
    name: 'un petit rover explore le sol lunaire',
    kind: 'lieu',
    where: ['espace'],
    draw(k) {
      const x = 700
      const rover = sprite(['.....k.......', '....kkk......', '.....k.......', '.ssssssssss..', 'sssbbsssssss.', 'ssssssssssss.', '.o..o...o..o.'], 7, x, GROUND - 49, { k: '#9aa3b5', s: '#d6dde8', b: '#4fd6ff', o: '#3a3f4a' })

      return { back: trip(k, g(rover, k.bob(-2, 0.4)), x, 91, { dur: 40, gap: 0.3, delay: -12 }) }
    },
  },
  {
    id: 'station',
    name: 'une station spatiale passe lentement',
    kind: 'lieu',
    where: ['espace'],
    draw(k) {
      const x = 700
      const st = sprite(['pppp.......pppp', 'pppp..sss..pppp', 'ppppssssssspppp', 'pppp..sss..pppp', 'pppp...s...pppp', '......sss......'], 8, x, 110, { p: '#3b6fd6', s: '#d6dde8' }) + `<rect fill="#ff3b3b" x="${x + 56}" y="102" width="8" height="8"${k.pulse(0.2, 1, 2)}/>`

      return { back: trip(k, st, x, 120, { dur: 60, back: true, amp: 10, waves: 1, delay: -20 }) }
    },
  },
  // ---------- under the sea ----------
  {
    id: 'pieuvre',
    name: 'une pieuvre fait coucou au petit panda',
    kind: 'lieu',
    where: ['ocean'],
    draw(k) {
      const x = CX - 150
      const head = ['..pppppp..', '.pppppppp.', 'ppkwppkwpp', 'pppppppppp', '.pppppppp.']
      const legsA = ['p.p.p.p.p.', 'p.p.p.p.p.', '.p.p.p.p.p']
      const legsB = ['.p.p.p.p.p', 'p.p.p.p.p.', 'p.p.p.p.p.']
      const colors = { p: '#c86bd6', k: '#1d1d22', w: '#ffffff' }

      return { right: g(flick(k, [sprite([...head, ...legsA], 8, x, GROUND - 64, colors), sprite([...head, ...legsB], 8, x, GROUND - 64, colors)], 0.5), k.bob(-12, 1.6)) }
    },
  },
  {
    id: 'banc',
    name: 'un banc de poissons passe en vague',
    kind: 'lieu',
    where: ['ocean'],
    draw(k) {
      let school = ''
      for (let i = 0; i < 24; i++) {
        school += sprite(['.ff.', 'ffff', '.ff.'], 5, 700 + (i % 6) * 34 - Math.floor(i / 6) * 10, 260 + Math.floor(i / 6) * 26, { f: '#9fe0ff' })
      }

      return { back: trip(k, school, 660, 220, { dur: 18, back: true, amp: 50, waves: 2, gap: 0.6, delay: -4 }) }
    },
  },
  {
    id: 'sous-marin',
    name: 'un sous-marin orange explore les fonds',
    kind: 'lieu',
    where: ['ocean'],
    draw(k) {
      const sub = sprite(['.......kk.......', '.......k........', '.....oooooo.....', '..oooooooooooo..', '.oowwoowwoowwooo', 'oooooooooooooooo', '.oooooooooooooo.', '...oooooooooo...'], 8, 700, 300, { o: '#ff9a3a', w: '#bfe9ff', k: '#5a6070' })
      const bubbles = puffs(k, 4, { rows: ring(2, 'b', 1), colors: { b: '#d6f4ff' } }, 4, 690, 340, { dur: 2.4, dy: 80 })

      return { back: trip(k, g(sub + bubbles, k.bob(-10, 3)), 690, 128, { dur: 50, gap: 0.3, delay: -16 }) }
    },
  },
  {
    id: 'tortue-mer',
    name: 'une tortue de mer plane au-dessus des algues',
    kind: 'lieu',
    where: ['ocean'],
    draw(k) {
      const colors = { g: '#4f9a6a', G: '#8fc66a', s: '#9fd0a0', k: '#1d1d22' }
      const up = sprite(['ss....ss.....', '.ss..ss......', '...ggggggss..', '..gGgGgGgssk.', '...ggggggss..', '.ss..ss......'], 8, 700, 380, colors)
      const down = sprite(['.............', '.............', '...ggggggss..', 'ssgGgGgGgssk.', 'ss.ggggggss..', '...ss..ss....'], 8, 700, 380, colors)

      return { back: trip(k, flick(k, [up, down], 0.9), 700, 104, { dur: 46, amp: 30, waves: 1, delay: -18 }) }
    },
  },
  // ---------- candy land ----------
  {
    id: 'pain-epice',
    name: 'un bonhomme en pain d’épice s’enfuit en courant',
    kind: 'lieu',
    where: ['bonbons'],
    draw(k) {
      const top = ['..bbb..', '.bwbwb.', '..bbb..', 'bbbbbbb', '.bwbwb.', '.bbbbb.']
      const colors = { b: '#b86a32', w: '#ffffff' }
      const man = flick(k, [sprite([...top, '.b...b.', 'b.....b'], 7, 700, GROUND - 56, colors), sprite([...top, '..b.b..', '..b.b..'], 7, 700, GROUND - 56, colors)], 0.2)

      return { back: trip(k, man, 700, 49, { dur: 9, gap: 1.6, delay: -2 }) }
    },
  },
  {
    id: 'fontaine-chocolat',
    name: 'une fontaine de chocolat coule à côté du petit panda',
    kind: 'lieu',
    where: ['bonbons'],
    draw(k) {
      const x = CX - 150
      const tiers = sprite(['....ccc....', '...ccccc...', '....sss....', '..ccccccc..', '.ccccccccc.', '.....s.....', 'ccccccccccc', 'sssssssssss'], 10, x, GROUND - 80, { c: '#6b3a1e', s: '#d6dde8' })
      let drips = ''
      for (let i = 0; i < 6; i++) {
        drips += `<rect fill="#8a4a24" x="${x + 20 + i * 16}" y="${GROUND - 60}" width="6" height="10"${k.keys([[0, 'transform:translateY(0);opacity:1'], [100, 'transform:translateY(30px);opacity:0']], 1.2, { ease: 'ease-in', delay: -i * 0.2 })}/>`
      }

      return { right: tiers + drips }
    },
  },
  // ---------- the cloud kingdom ----------
  // ---------- the enchanted forest ----------
  {
    id: 'feux-follets',
    name: 'des feux follets bleus flottent en file',
    kind: 'lieu',
    where: ['foret', 'cristaux'],
    draw(k) {
      let s = ''
      for (let i = 0; i < 7; i++) {
        const wisp = sprite(['.b.', 'bBb', 'bBb', '.b.'], 6, 700, 520, { b: '#6bd6ff88', B: '#d6f6ff' })
        s += trip(k, g(wisp, k.pulse(0.4, 1, 1.8, -i * 0.3)), 700, 18, { dur: 30, amp: 40, waves: 3, delay: -10 + i * 0.8 })
      }

      return { back: s }
    },
  },
  // ---------- the desert ----------
  {
    id: 'chameaux',
    name: 'une caravane de chameaux passe au loin',
    kind: 'lieu',
    where: ['desert'],
    draw(k) {
      const camel = ['....hh..hh.....', '...hhhhhhhh..hh', '..hhhhhhhhhhhhh', 'h.hhhhhhhhhh...', 'hhhhhhhhhhh....', '..h.h....h.h...', '..h.h....h.h...']
      let s = ''
      for (let i = 0; i < 3; i++) {
        s += sprite(flipX(camel), 5, 700 + i * 90, 560, { h: '#8a6a4a' }) + sprite(MINI_HEAD, 3, 700 + i * 90 + 40, 548)
      }

      return { back: trip(k, g(s, k.bob(-3, 0.8)), 700, 255, { dur: 80, back: true, delay: -30 }) }
    },
  },
  {
    id: 'virevoltant',
    name: 'un virevoltant roule dans le vent',
    kind: 'lieu',
    where: ['desert', 'volcan'],
    draw(k) {
      const weed = sprite(over(ring(5, 'b', 2), ['', '', '...b..b', '..b..b.', '....b.b'], 0, 0), 6, 700, GROUND - 60, { b: '#a8865a' })
      const bounce = k.keys(
        [
          [0, 'transform:translateY(0)'],
          [50, 'transform:translateY(-40px)'],
          [100, 'transform:translateY(0)'],
        ],
        0.9,
        { ease: 'ease-in-out' },
      )

      return { back: trip(k, g(g(weed, k.spin(1.4)), bounce), 700, 60, { dur: 14, back: true, gap: 0.8, delay: -3 }) }
    },
  },
  // ---------- the city roofs ----------
  {
    id: 'chat-toit',
    name: 'un chat noir s’assoit sur le château d’eau',
    kind: 'lieu',
    where: ['ville'],
    draw(k) {
      const cat = sprite(['k.k...', 'kkk...', 'kykk..', 'kkkk..', '.kkk..', '.kkkk.', '.kkkk.'], 6, 50, GROUND - 140, { k: '#22262e', y: '#ffe14a' })
      const tail = g(sprite(['k', 'k', 'k', 'k'], 6, 86, GROUND - 124, { k: '#22262e' }), k.keys([[0, 'transform:rotate(-30deg)'], [100, 'transform:rotate(20deg)']], 1.6, { alt: true, origin: '50% 100%' }))

      return { back: cat + tail }
    },
  },
  {
    id: 'avion-nuit',
    name: 'un avion traverse le ciel en clignotant',
    kind: 'lieu',
    where: ['ville', 'desert', 'montagne'],
    draw(k) {
      const x = 800
      const plane = sprite(['.......w......', 'wwwwwwwwwwwwww', '.......w......', '......ww......'], 6, x, 120, { w: '#d6dde8' })
      const lights = `<rect fill="#ff3b3b" x="${x}" y="126" width="6" height="6"${k.pulse(0.1, 1, 1.4)}/><rect fill="#3bff6b" x="${x + 78}" y="126" width="6" height="6"${k.pulse(0.1, 1, 1.4, -0.7)}/>`

      return { back: trip(k, plane + lights, x, 84, { dur: 40, back: true, rise: -40, gap: 0.5, delay: -12 }) }
    },
  },
  // ---------- the volcano ----------
  {
    id: 'eruption',
    name: 'le volcan crache des bulles de lave',
    kind: 'lieu',
    where: ['volcan'],
    draw(k) {
      let s = ''
      for (let i = 0; i < 6; i++) {
        const dx = Math.round(k.between(-260, 260))
        const pts: Pt[] = []
        for (let j = 0; j <= 8; j++) {
          const t = j / 8
          pts.push([dx * t, -260 * 4 * t * (1 - t) + t * 280])
        }
        s += g(sprite(disc(2, 'l'), 8, 1400, 430, { l: k.pick(['#ff7a2a', '#ffb02a', '#ff4a2a']) }), k.move(pts, k.between(3, 5), { ease: 'linear', delay: -k.between(0, 5) }))
      }

      return { back: s }
    },
  },
  {
    id: 'dragon-lave',
    name: 'un dragon de lave tourne autour du volcan',
    kind: 'lieu',
    where: ['volcan'],
    draw(k) {
      const colors = { r: '#ff4a2a', o: '#ffb02a', k: '#1d1d22' }
      const up = sprite(['..rr.......', '..orr......', '.rrrrrrrrok', 'rrrrrrrrrrr', '...rr..rr..'], 8, 1360, 300, colors)
      const down = sprite(['...........', '...........', '.rrrrrrrrok', 'rrrorrrrrrr', '...rro.rr..'], 8, 1360, 300, colors)

      return { back: g(flick(k, [up, down], 0.4), k.move(circle(0, 0, 260, 90), 18, { ease: 'linear' })) }
    },
  },
  // ---------- the crystal cave ----------
  {
    id: 'chauves-souris',
    name: 'des chauves-souris voltigent en zigzag',
    kind: 'lieu',
    where: ['cristaux', 'volcan', 'foret'],
    draw(k) {
      let s = ''
      for (let i = 0; i < 5; i++) {
        const x = k.between(300, 1300)
        const y = k.between(140, 360)
        const a = sprite(['b.....b', 'bb.k.bb', '.bbbbb.'], 5, x, y, { b: '#4a3a5a', k: '#ff5a6a' })
        const b2 = sprite(['.......', '.b.k.b.', 'bbbbbbb'], 5, x, y, { b: '#4a3a5a', k: '#ff5a6a' })
        s += g(flick(k, [a, b2], 0.25, -i * 0.1), k.move([[0, 0], [80, -40], [160, 10], [60, 50], [0, 0]], k.between(5, 8), { delay: -k.between(0, 8) }))
      }

      return { back: s }
    },
  },
  {
    id: 'cristaux-chantants',
    name: 'les cristaux chantent',
    kind: 'lieu',
    where: ['cristaux'],
    draw(k) {
      let s = ''
      for (const [x, c] of [
        [60, '#7ff0ff'],
        [1460, '#ff7ff2'],
        [250, '#b48cff'],
      ] as const) {
        s += g(sprite(ring(5, 'r', 1), 10, x, GROUND - 200, { r: c }), k.keys([[0, 'transform:scale(.3);opacity:1'], [100, 'transform:scale(2.2);opacity:0']], 3, { delay: -x / 500 }))
        s += puffs(k, 2, { rows: NOTE, colors: { K: c } }, 5, x + 40, GROUND - 200, { dur: 3.4, dy: 120 })
      }

      return { back: s }
    },
  },
  // ---------- the mountains ----------
  {
    id: 'yeti',
    name: 'un gentil yéti fait coucou derrière un sapin',
    kind: 'lieu',
    where: ['montagne'],
    draw(k) {
      const x = 1180
      const yeti = sprite(['..wwwwww..', '.wwwwwwww.', 'wwbkbbkbww', 'wwbbbbbbww', 'wwbbrrbbww', '.wwwwwwww.', 'wwwwwwwwww', 'wwwwwwwwww'], 9, x, GROUND - 150, { w: '#f4f8ff', b: '#9fb8d6', k: '#1d1d22', r: '#ff8fb1' })
      const arm = g(sprite(['ww', 'ww', 'ww', 'ww'], 9, x + 90, GROUND - 160, { w: '#f4f8ff' }), k.keys([[0, 'transform:rotate(-25deg)'], [100, 'transform:rotate(25deg)']], 0.6, { alt: true, origin: '50% 100%' }))
      const peek = k.keys(
        [
          [0, 'transform:translateX(80px)'],
          [20, 'transform:translateX(0)'],
          [70, 'transform:translateX(0)'],
          [85, 'transform:translateX(80px)'],
          [100, 'transform:translateX(80px)'],
        ],
        12,
      )

      return { back: g(yeti + arm, peek) }
    },
  },
  {
    id: 'luge',
    name: 'un panda dévale la pente en luge',
    kind: 'lieu',
    where: ['montagne'],
    draw(k) {
      const sled = sprite(MINI_HEAD, 6, 1400, 380) + sprite(['r..........', 'rrrrrrrrrrr', '.k.......k.'], 6, 1382, 404, { r: '#d94b3d', k: '#5a3a1a' })

      return { back: g(sled, k.keys([[0, 'transform:translate(0,0)'], [60, 'transform:translate(-1600px,400px)'], [100, 'transform:translate(-1600px,400px)']], 14, { ease: 'ease-in', delay: -2 })) }
    },
  },
  // ---------- the others ----------
  {
    id: 'ombrelle',
    name: 'le petit panda fait tourner une ombrelle en papier',
    kind: 'lieu',
    where: ['cerisiers'],
    draw(k) {
      const top = sprite(over(ell(8, 2, 'p'), ['p.p.p.p.p.p.p.p.'], 0, 2), 8, CX - 16, CY - 58, { p: '#ff9ec4' })

      return { right: g(top, k.keys([[0, 'transform:scaleX(1)'], [50, 'transform:scaleX(.85)'], [100, 'transform:scaleX(1)']], 1.2)) + line(CX + 48, CY - 30, CX + 48, CY + 50, '#8a5a34', 4) }
    },
  },
  {
    id: 'perroquets',
    name: 'des perroquets multicolores traversent les îles',
    kind: 'lieu',
    where: ['iles', 'plage', 'foret'],
    draw(k) {
      let s = ''
      ;['#e8433a', '#4fb6ff', '#58d66a'].forEach((c, i) => {
        const up = sprite(['..yy....', '.yy.....', 'ccccccy.', '.ccccccc', '......cc'], 6, 760, 200 + i * 60, { c, y: '#ffe14a' })
        const down = sprite(['........', '........', 'ccccccy.', '.ccccccc', '.yy...cc'], 6, 760, 200 + i * 60, { c, y: '#ffe14a' })
        s += trip(k, flick(k, [up, down], 0.3, -i * 0.1), 760, 48, { dur: 16, back: true, amp: 30, waves: 2, gap: 0.6, delay: -4 - i * 0.7 })
      })

      return { back: s }
    },
  },
]
