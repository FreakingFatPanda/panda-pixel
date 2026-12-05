// What every episode is made of, and the helpers they share: a trip across
// the screen, frames that take turns, things that fall or rise, sparkles,
// pixel letters, and where the two pandas stand.

import type { PandaBiome, PandaSeason, PandaSpecial } from '../types'
import { GROUND, H, W, g, sprite, type Colors, type Kit, type Rows } from './pix'
import { CUB } from './sprites'

export type Ctx = { biome: PandaBiome; season: PandaSeason; special: PandaSpecial }

// back: behind the pandas. front: in front of everything. left and right:
// beside the big panda and the cub, moved with them on narrow screens, and
// left out while the pandas react to the conversation.
export type Parts = { back?: string; front?: string; left?: string; right?: string }

export type Kind = 'ciel' | 'meteo' | 'nuit' | 'magie' | 'balade' | 'activite' | 'lieu'

export type Episode = {
  id: string
  name: string
  kind: Kind
  // Only in these places, or never in these.
  where?: readonly PandaBiome[]
  not?: readonly PandaBiome[]
  // A: the big panda, B: the cub; hidden while the episode draws them itself.
  hide?: readonly ('A' | 'B')[]
  // Never picked at random, only asked for.
  pick?: false
  draw: (k: Kit, c: Ctx) => Parts
}

export type Art = { rows: Rows; colors?: Colors }

// Under the sea or in the cave there is no open sky.
export const NO_SKY: readonly PandaBiome[] = ['ocean', 'cristaux']
// Where fire and rain make no sense.
export const DRY: readonly PandaBiome[] = ['ocean']

// The cub stands here, 14 by 14 pixels of 7.
export const CX = 1250
export const CY = GROUND - 98
export const CPX = 7

// The big panda: head at (230, 590), body to the ground, 20 pixels of 10 wide.
export const AX = 230
export const AY = 590

export function cub(rows: Rows = CUB, dx = 0, dy = 0, px = CPX): string {
  return sprite(rows, px, CX + dx, CY + dy)
}

function r(v: number): number {
  return Math.round(v)
}

export type Trip = {
  dur: number
  delay?: number
  // Right to left instead.
  back?: boolean
  // A wave up and down on the way, in pixels, so many times.
  amp?: number
  waves?: number
  // Climbs (negative) or sinks on the way.
  rise?: number
  // Waits out of sight this much of a crossing before the next.
  gap?: number
}

// Carries `inner`, drawn where it rests (x from restX to restX + w), across
// the whole width; it stays there, in view, when motion is off.
export function trip(k: Kit, inner: string, restX: number, w: number, o: Trip): string {
  const a = -(restX + w + 60)
  const b = W - restX + 60
  const [from, to] = o.back === true ? [b, a] : [a, b]
  const amp = o.amp ?? 0
  const waves = o.waves ?? 2
  const steps = amp === 0 ? 1 : waves * 6
  const gap = o.gap ?? 0
  const span = 100 / (1 + gap)
  const frames: [number, string][] = []
  let last = ''
  for (let i = 0; i <= steps; i++) {
    const t = i / steps
    last = `transform:translate(${r(from + (to - from) * t)}px,${r((o.rise ?? 0) * t + Math.sin(t * Math.PI * 2 * waves) * amp)}px)`
    frames.push([t * span, last])
  }
  if (gap > 0) {
    frames.push([100, last])
  }

  return g(inner, k.keys(frames, o.dur * (1 + gap), { ease: 'linear', delay: o.delay ?? 0 }))
}

// Shows each of `list` in turn, `step` seconds each; the first rests.
export function flick(k: Kit, list: readonly string[], step: number, delay = 0): string {
  return list.map((inner, i) => `<g${i > 0 ? ' opacity="0"' : ''}${k.frame(i, list.length, step * list.length, delay)}>${inner}</g>`).join('')
}

// The conversation covers the middle of the window, about from x = 470 to
// x = 1130 on a usual screen: what is put there is never seen.
export const MID0 = 470
export const MID1 = 1130

// A spot between x0 and x1 outside the middle, when the range reaches out of
// it; one random draw, like k.between.
export function spread(k: Kit, x0: number, x1: number): number {
  const a = Math.max(x0, MID0)
  const b = Math.min(x1, MID1)
  const hidden = Math.max(0, b - a)
  const open = x1 - x0 - hidden
  if (open < 40) {
    return k.between(x0, x1)
  }
  const x = x0 + k.between(0, open)

  return hidden > 0 && x >= a ? x + hidden : x
}

export type Fall = { x0?: number; x1?: number; dur: readonly [number, number]; spin?: boolean; drift?: number }

// Things falling from above the top edge to below the bottom one.
export function fall(k: Kit, n: number, arts: readonly Art[], px: number, o: Fall): string {
  const drift = o.drift ?? -60
  const body =
    o.spin === true
      ? `from{transform:translate(0,0) rotate(0deg)}to{transform:translate(${drift}px,${H + 160}px) rotate(300deg)}`
      : `from{transform:translate(0,0)}to{transform:translate(${drift}px,${H + 160}px)}`
  let s = ''
  for (let i = 0; i < n; i++) {
    const d = k.between(o.dur[0], o.dur[1])
    const a = k.pick(arts)
    s += g(sprite(a.rows, px, spread(k, o.x0 ?? 0, o.x1 ?? W), -80, a.colors), k.anim(body, d, { ease: 'linear', delay: -k.between(0, d) }))
  }

  return s
}

// Things rising from below the bottom edge to above the top one, swaying.
export function lift(k: Kit, n: number, arts: readonly Art[], px: number, o: Fall): string {
  const sway = o.drift ?? 40
  const body = `0%{transform:translate(0,0)}50%{transform:translate(${sway}px,-${(H + 200) / 2}px)}100%{transform:translate(0,-${H + 200}px)}`
  let s = ''
  for (let i = 0; i < n; i++) {
    const d = k.between(o.dur[0], o.dur[1])
    const a = k.pick(arts)
    s += g(sprite(a.rows, px, spread(k, o.x0 ?? 0, o.x1 ?? W), H + 20, a.colors), k.anim(body, d, { ease: 'linear', delay: -k.between(0, d) }))
  }

  return s
}

// Little four-point sparkles that glow and fade.
export function twinkle(k: Kit, n: number, x0: number, x1: number, y0: number, y1: number, colors: readonly string[], px = 4): string {
  let s = ''
  for (let i = 0; i < n; i++) {
    s += g(sprite(['.c.', 'ccc', '.c.'], px, spread(k, x0, x1), k.between(y0, y1), { c: k.pick(colors) }), k.pulse(0.15, 1, k.between(3, 5.5), -k.between(0, 5)))
  }

  return s
}

// Rising and fading things around a spot: hearts, notes, steam, bubbles.
export function puffs(k: Kit, n: number, a: Art, px: number, x: number, y: number, o: { dur?: number; dy?: number; spread?: number } = {}): string {
  let s = ''
  const dur = o.dur ?? 3
  for (let i = 0; i < n; i++) {
    s += g(sprite(a.rows, px, x + k.between(-(o.spread ?? 20), o.spread ?? 20), y, a.colors), k.rise(o.dy ?? 90, dur, (i * dur) / n, k.between(-20, 20)))
  }

  return s
}

// ---------- pixel letters, 3 by 5 ----------

const FONT: Readonly<Record<string, string>> = {
  A: '.#.|#.#|###|#.#|#.#',
  B: '##.|#.#|##.|#.#|##.',
  C: '.##|#..|#..|#..|.##',
  D: '##.|#.#|#.#|#.#|##.',
  E: '###|#..|##.|#..|###',
  F: '###|#..|##.|#..|#..',
  G: '.##|#..|#.#|#.#|.##',
  H: '#.#|#.#|###|#.#|#.#',
  I: '###|.#.|.#.|.#.|###',
  J: '..#|..#|..#|#.#|.#.',
  K: '#.#|#.#|##.|#.#|#.#',
  L: '#..|#..|#..|#..|###',
  M: '#.#|###|###|#.#|#.#',
  N: '##.|#.#|#.#|#.#|#.#',
  O: '.#.|#.#|#.#|#.#|.#.',
  P: '##.|#.#|##.|#..|#..',
  R: '##.|#.#|##.|#.#|#.#',
  S: '.##|#..|.#.|..#|##.',
  T: '###|.#.|.#.|.#.|.#.',
  U: '#.#|#.#|#.#|#.#|###',
  V: '#.#|#.#|#.#|#.#|.#.',
  W: '#.#|#.#|###|###|#.#',
  X: '#.#|#.#|.#.|#.#|#.#',
  Y: '#.#|#.#|.#.|.#.|.#.',
  Z: '###|..#|.#.|#..|###',
  '!': '.#.|.#.|.#.|...|.#.',
  '*': '#.#|###|###|.#.|...',
  ' ': '...|...|...|...|...',
}

export function letters(text: string): string[] {
  const rows = ['', '', '', '', '']
  for (const ch of text.toUpperCase()) {
    const glyph = (FONT[ch] ?? FONT[' '] ?? '').split('|')
    for (let i = 0; i < 5; i++) {
      rows[i] += `${glyph[i] ?? '...'}.`
    }
  }

  return rows
}

export function words(text: string, px: number, x: number, y: number, color: string): string {
  return sprite(letters(text), px, x, y, { '#': color })
}

export function wide(rows: Rows): number {
  return Math.max(0, ...rows.map(row => row.length))
}

// A pole or a string between two points, one pixel wide.
export function line(x1: number, y1: number, x2: number, y2: number, color: string, width = 3): string {
  return `<path d="M${r(x1)} ${r(y1)}L${r(x2)} ${r(y2)}" stroke="${color}" stroke-width="${width}" fill="none"/>`
}

// The edge of a disc of radius r, as rows.
export function ring(rad: number, c: string, thick = 1.2): string[] {
  const rows: string[] = []
  for (let y = 0; y < 2 * rad; y++) {
    let row = ''
    for (let x = 0; x < 2 * rad; x++) {
      const d = Math.hypot(x - rad + 0.5, y - rad + 0.5)
      row += d < rad && d >= rad - thick ? c : '.'
    }
    rows.push(row)
  }

  return rows
}

// Angles in degrees that never jump by more than half a turn, so a rotation
// keyframed through them turns the short way.
export function unwrap(angles: readonly number[]): number[] {
  const out: number[] = []
  let prev = 0
  angles.forEach((a, i) => {
    let v = a
    if (i > 0) {
      while (v - prev > 180) {
        v -= 360
      }
      while (v - prev < -180) {
        v += 360
      }
    }
    out.push(v)
    prev = v
  })

  return out
}

export const FLOOR = GROUND
