// Colors as [day, night]. A one-character key paints the sprite character of
// that name (class p<char>); a longer key is a class of its own.

import type { PandaSeason } from '../types'

export type Pair = readonly [string, string]
export type Palette = Readonly<Record<string, Pair>>

export const PALETTE: Palette = {
  K: ['#1d1d22', '#101318'],
  W: ['#f7f5ee', '#c4ccd6'],
  s: ['#d9d5c8', '#9aa3ae'],
  e: ['#ffffff', '#101318'],
  g: ['#6fae3e', '#2f5a35'],
  d: ['#4c8a2b', '#21422a'],
  i: ['#a5d46a', '#467a45'],
  L: ['#5fa83a', '#2c5534'],
  l: ['#3f7d2a', '#1d3b25'],
  Y: ['#ffd45a', '#ffd45a'],
  y: ['#fff0a8', '#fff0a8'],
  M: ['#f3f0d8', '#f3f0d8'],
  m: ['#d6d1b0', '#d6d1b0'],
  C: ['#ffffff', '#2b3d52'],
  c: ['#d6eaf2', '#22324a'],
  B: ['#5c9e3b', '#244a2c'],
  b: ['#3f7a2a', '#183520'],
  Z: ['#3b4834', '#e9f0ff'],
  R: ['#d94b3d', '#9a3d35'],
  r: ['#a83328', '#6e2b26'],
  H: ['#d63a35', '#93322e'],
  w: ['#ffffff', '#d5dce4'],
  O: ['#ef8a2a', '#a85a1c'],
  o: ['#b8611a', '#6e3a12'],
  j: ['#5a2c0c', '#ffcf4a'],
  P: ['#f7b6c8', '#a77a8a'],
  p: ['#e88aa5', '#82586a'],
  A: ['#e88a2e', '#9a6230'],
  a: ['#c4452c', '#86382a'],
  X: ['#ff6b8a', '#ff6b8a'],
  x: ['#d9466a', '#d9466a'],
  T: ['#8fd3ff', '#8fd3ff'],
  Q: ['#ffd84a', '#ffd84a'],
  N: ['#ffffff', '#dfe7f2'],
  n: ['#d5e3ef', '#aebdd0'],
  U: ['#ff9f43', '#ff9f43'],
  u: ['#b8601a', '#b8601a'],
  V: ['#34495c', '#141a22'],
  F: ['#ff8fb1', '#a86a80'],
  f: ['#ffd84a', '#c9a640'],
  G: ['#78bf4e', '#2d5131'],
  D: ['#5a9a3c', '#203c25'],
  E: ['#a9cfbb', '#1d3346'],
  I: ['#83b293', '#162a33'],
  q: ['#9cc993', '#1b3529'],
  v: ['#86b67d', '#15291f'],
  '1': ['#8a5d3b', '#2c2219'],
  '2': ['#6e4a2e', '#211912'],
  '3': ['#a8774d', '#3a2d20'],
  '4': ['#ff5a5a', '#ff6b6b'],
  '5': ['#ffc93a', '#ffd45a'],
  '6': ['#4fb6ff', '#6ac8ff'],
  '7': ['#58d66a', '#7dff8a'],
  k: ['#f6e66e', '#f6e66e'],
}

export const SEASON_PALETTE: Readonly<Record<PandaSeason, Palette>> = {
  hiver: {
    g: ['#5f9a52', '#2a4f36'],
    L: ['#4f9248', '#284a33'],
    G: ['#f4f8fb', '#c9d6e4'],
    D: ['#d3e1ec', '#9fb2c8'],
    E: ['#b9cfd9', '#22364a'],
    I: ['#94b6b4', '#1a2d38'],
    q: ['#a9c4bb', '#1d3530'],
    B: ['#4f8a45', '#22432c'],
  },
  printemps: {
    G: ['#86cc5a', '#2f5633'],
    E: ['#b4d6c4', '#1f3547'],
    I: ['#8dbc98', '#172b34'],
  },
  ete: {},
  automne: {
    g: ['#9fae3e', '#4a5a2a'],
    i: ['#d6d47a', '#6b7340'],
    L: ['#c9a23a', '#6b5a26'],
    l: ['#a0782a', '#4f3d1c'],
    G: ['#b5a642', '#4d4a24'],
    D: ['#8f8235', '#3a381c'],
    E: ['#d6c7a3', '#2a3242'],
    I: ['#b79e6e', '#232a2c'],
    q: ['#c7c08a', '#2e3326'],
    v: ['#ada56c', '#262a1e'],
    B: ['#b2762c', '#4d3518'],
    b: ['#8a5520', '#3a2712'],
  },
}

export function paletteCss(palette: Palette): string {
  let day = ''
  let night = ''
  for (const [key, [a, b]] of Object.entries(palette)) {
    const sel = key.length === 1 ? `.p${key}` : `.${key}`
    day += `${sel}{fill:${a}}`
    if (a !== b) {
      night += `${sel}{fill:${b}}`
    }
  }

  return `${day}@media (prefers-color-scheme: dark){${night}}`
}
