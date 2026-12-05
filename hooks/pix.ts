// Pixel drawing and animation toolkit shared by the biomes, the episodes and
// the moods.
//
// A sprite is a list of text rows: each character is one pixel and '.' is
// empty. A character draws with the palette class p<char> (which follows the
// light and dark mode), or with a raw color when the sprite is given one.

export const W = 1600
export const H = 900
export const GROUND = 790

export type Rows = readonly string[]
export type Colors = Readonly<Record<string, string>>
export type Pt = readonly [number, number] | readonly [number, number, number]

export function n(v: number): string {
  return String(Math.round(v * 10) / 10)
}

// ---------- time ----------
//
// The app swaps the whole picture on each redraw, and a new picture starts its
// animations from zero. So every loop starts with a negative delay: the time
// that has passed, on the wall clock for what never stops (clouds, the pandas
// breathing), since its start for an episode or a reaction. A redraw then
// picks each loop up where it was, and only what changed changes.

let wall = 0

// Seconds on the wall clock, for this drawing.
export function setWall(seconds: number): void {
  wall = seconds
}

// The delay for a loop that never stops, drawn now.
export function onWall(delay = 0): string {
  return n(delay - wall)
}

// Calmer timing: short loops run half as slow again, long ones keep theirs,
// and nothing loops faster than 1.6 seconds.
export function slow(dur: number): number {
  if (dur <= 0) {
    return dur
  }
  const f = 1 + 0.5 * Math.min(1, Math.max(0, (30 - dur) / 26))

  return Math.max(1.6, dur * f)
}

export function sprite(rows: Rows, px: number, x: number, y: number, colors?: Colors): string {
  const ox = Math.round(x)
  const oy = Math.round(y)
  const runs = new Map<string, string[]>()
  rows.forEach((row, ry) => {
    let cx = 0
    while (cx < row.length) {
      const c = row[cx] ?? '.'
      let end = cx + 1
      while (end < row.length && row[end] === c) {
        end++
      }
      if (c !== '.' && c !== ' ') {
        const list = runs.get(c) ?? []
        list.push(`M${ox + cx * px} ${oy + ry * px}h${(end - cx) * px}v${px}h${-(end - cx) * px}z`)
        runs.set(c, list)
      }
      cx = end
    }
  })

  return [...runs.entries()]
    .map(([c, d]) => {
      const raw = colors?.[c]
      if (raw === undefined) {
        return `<path class="p${c}" d="${d.join('')}"/>`
      }

      // A color starting with '.' names a class the palette defines.
      return raw.startsWith('.') ? `<path class="${raw.slice(1)}" d="${d.join('')}"/>` : `<path fill="${raw}" d="${d.join('')}"/>`
    })
    .join('')
}

export function box(x: number, y: number, w: number, h: number): string {
  return `M${Math.round(x)} ${Math.round(y)}h${Math.round(w)}v${Math.round(h)}h${-Math.round(w)}z`
}

// `fill` is a raw color (#...), or a class name.
export function rectEl(x: number, y: number, w: number, h: number, fill: string, extra = ''): string {
  const paint = fill.startsWith('#') ? `fill="${fill}"` : `class="${fill}"`

  return `<rect ${paint} x="${Math.round(x)}" y="${Math.round(y)}" width="${Math.round(w)}" height="${Math.round(h)}"${extra}/>`
}

export function pathEl(fill: string, d: string, extra = ''): string {
  const paint = fill.startsWith('#') ? `fill="${fill}"` : `class="${fill}"`

  return `<path ${paint} d="${d}"${extra}/>`
}

// ---------- shapes as rows ----------

export function disc(r: number, c: string): string[] {
  const rows: string[] = []
  for (let y = 0; y < 2 * r; y++) {
    const dy = y - r + 0.5
    const half = Math.round(Math.sqrt(Math.max(0, r * r - dy * dy)))
    rows.push('.'.repeat(r - half) + c.repeat(2 * half))
  }

  return rows
}

export function ell(rx: number, ry: number, c: string): string[] {
  const rows: string[] = []
  for (let y = 0; y < 2 * ry; y++) {
    const dy = (y - ry + 0.5) / ry
    const half = Math.round(rx * Math.sqrt(Math.max(0, 1 - dy * dy)))
    rows.push('.'.repeat(rx - half) + c.repeat(2 * half))
  }

  return rows
}

export function rect(w: number, h: number, c: string): string[] {
  return Array.from({ length: h }, () => c.repeat(w))
}

export function tri(h: number, c: string): string[] {
  return Array.from({ length: h }, (_, y) => '.'.repeat(h - 1 - y) + c.repeat(2 * y + 1))
}

// Lays `top` over `base` at (ox, oy); '.' in top lets base show through.
export function over(base: Rows, top: Rows, ox: number, oy: number): string[] {
  const out = [...base]
  top.forEach((row, y) => {
    const at = oy + y
    while (out.length <= at) {
      out.push('')
    }
    const chars = [...(out[at] ?? '').padEnd(ox + row.length, '.')]
    ;[...row].forEach((c, x) => {
      if (c !== '.') {
        chars[ox + x] = c
      }
    })
    out[at] = chars.join('')
  })

  return out
}

export function flipX(rows: Rows): string[] {
  const w = Math.max(...rows.map(r => r.length))

  return rows.map(r => [...r.padEnd(w, '.')].reverse().join(''))
}

export function recolor(rows: Rows, map: Readonly<Record<string, string>>): string[] {
  return rows.map(r => [...r].map(c => map[c] ?? c).join(''))
}

// ---------- the kit: random numbers and keyframes for one scene ----------

export type AnimOpts = {
  delay?: number
  iter?: number
  ease?: string
  alt?: boolean
  fill?: 'both' | 'forwards' | 'backwards'
  origin?: string
  view?: boolean
}

export class Kit {
  readonly css: string[] = []
  private readonly names = new Map<string, string>()
  private seed: number

  // Keyframes are named after the prefix, so kits of one scene never clash.
  // `at`: seconds since what this kit draws began, so a redraw goes on from
  // there (see setWall).
  constructor(
    seed: number,
    private readonly prefix = 'k',
    readonly at = 0,
  ) {
    this.seed = (Math.abs(Math.floor(seed)) % 2147483646) + 1
  }

  rand(): number {
    this.seed = (this.seed * 16807) % 2147483647

    return (this.seed - 1) / 2147483646
  }

  between(a: number, b: number): number {
    return a + this.rand() * (b - a)
  }

  int(a: number, b: number): number {
    return Math.min(b, Math.floor(this.between(a, b + 1)))
  }

  pick<T>(list: readonly T[]): T {
    return list[Math.min(list.length - 1, Math.floor(this.rand() * list.length))] as T
  }

  add(css: string): void {
    this.css.push(css)
  }

  // One @keyframes rule per distinct body, named k0, k1...
  kf(body: string): string {
    let name = this.names.get(body)
    if (name === undefined) {
      name = `${this.prefix}${this.names.size}`
      this.names.set(body, name)
      this.css.push(`@keyframes ${name}{${body}}`)
    }

    return name
  }

  anim(body: string, dur: number, o: AnimOpts = {}): string {
    const name = this.kf(body)
    const iter = o.iter === undefined ? 'infinite' : String(o.iter)
    const d = slow(dur)
    const delay = (o.delay ?? 0) * (dur > 0 ? d / dur : 1) - this.at

    return (
      ` style="animation:${name} ${n(d)}s ${o.ease ?? 'ease-in-out'} ${n(delay)}s ${iter}` +
      `${o.alt === true ? ' alternate' : ''}${o.fill === undefined ? '' : ` ${o.fill}`};` +
      `transform-box:${o.view === true ? 'view-box' : 'fill-box'};transform-origin:${o.origin ?? 'center'}"`
    )
  }

  // Through points (offsets from where it is drawn, and an optional angle),
  // evenly spaced in time.
  move(points: readonly Pt[], dur: number, o: AnimOpts = {}): string {
    const last = Math.max(1, points.length - 1)
    const body = points
      .map((p, i) => `${n((i / last) * 100)}%{transform:translate(${n(p[0])}px,${n(p[1])}px)${p[2] === undefined ? '' : ` rotate(${n(p[2])}deg)`}}`)
      .join('')

    return this.anim(body, dur, o)
  }

  // Keyframes given as [percent, declarations].
  keys(frames: readonly (readonly [number, string])[], dur: number, o: AnimOpts = {}): string {
    return this.anim(frames.map(([p, d]) => `${n(p)}%{${d}}`).join(''), dur, o)
  }

  // Shows frame i of `count` in turn.
  frame(i: number, count: number, dur: number, delay = 0): string {
    const a = (i / count) * 100
    const b = ((i + 1) / count) * 100
    const body = i === 0 ? `0%{opacity:1}${n(b)}%{opacity:0}` : `0%{opacity:0}${n(a)}%{opacity:1}${n(b)}%{opacity:0}`

    return this.anim(body, dur, { ease: 'steps(1,end)', delay })
  }

  // A soft glow that comes and goes.
  pulse(lo: number, hi: number, dur: number, delay = 0): string {
    return this.anim(`0%,100%{opacity:${lo}}50%{opacity:${hi}}`, dur, { delay })
  }

  spin(dur: number, o: AnimOpts = {}): string {
    return this.anim('from{transform:rotate(0deg)}to{transform:rotate(360deg)}', dur, { ease: 'linear', ...o })
  }

  bob(dy: number, dur: number, delay = 0): string {
    return this.anim(`from{transform:translateY(0)}to{transform:translateY(${n(dy)}px)}`, dur, { alt: true, delay })
  }

  // Appears by growing from its foot, holds, then shrinks away; within `dur`.
  grow(dur: number, from = 0.08, to = 0.9, origin = '50% 100%'): string {
    return this.keys(
      [
        [0, 'transform:scale(0)'],
        [from * 100, 'transform:scale(0)'],
        [from * 100 + 6, 'transform:scale(1)'],
        [to * 100, 'transform:scale(1)'],
        [Math.min(100, to * 100 + 6), 'transform:scale(0)'],
        [100, 'transform:scale(0)'],
      ],
      dur,
      { origin },
    )
  }

  // Seen only between `from` and `to` (fractions) of each loop.
  window(from: number, to: number, dur: number): string {
    return this.keys(
      [
        [0, 'opacity:0'],
        [from * 100, 'opacity:0'],
        [Math.min(100, from * 100 + 3), 'opacity:1'],
        [Math.max(0, to * 100 - 3), 'opacity:1'],
        [to * 100, 'opacity:0'],
        [100, 'opacity:0'],
      ],
      dur,
    )
  }

  // Rises and fades, like a heart, a note or a bubble.
  rise(dy: number, dur: number, delay = 0, dx = 0): string {
    return this.keys(
      [
        [0, 'opacity:0;transform:translate(0,0)'],
        [15, 'opacity:1'],
        [80, 'opacity:1'],
        [100, `opacity:0;transform:translate(${n(dx)}px,${n(-dy)}px)`],
      ],
      dur,
      { delay, ease: 'ease-out' },
    )
  }
}

export function g(inner: string, attrs = ''): string {
  return `<g${attrs}>${inner}</g>`
}

export function cls(name: string): string {
  return ` class="${name}"`
}
