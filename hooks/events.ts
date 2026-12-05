// Every episode, and which of them can play in a place.

import type { PandaBiome } from '../types'
import { CIEL } from './ciel'
import { letters, twinkle, type Episode, type Kind } from './ep'
import { GROUND, disc, g, rectEl, sprite } from './pix'
import { JEUX } from './jeux'
import { LIEUX } from './lieux'
import { MAGIE } from './magie'
import { SOL } from './sol'

const SHORT: Readonly<Record<PandaBiome, string>> = {
  bambou: 'BAMBOUS',
  plage: 'PLAGE',
  montagne: 'MONTAGNES',
  espace: 'LUNE',
  ocean: 'OCEAN',
  bonbons: 'BONBONS',
  nuages: 'NUAGES',
  foret: 'FORET',
  desert: 'DESERT',
  ville: 'VILLE',
  iles: 'ILES',
  volcan: 'VOLCAN',
  cristaux: 'CRISTAUX',
  cerisiers: 'CERISIERS',
}

// The first episode in a new place: a sign with its name beside the cub,
// where the conversation leaves it in view, and the balloon that brought the
// pandas flying off.
export const ARRIVAL: Episode = {
  id: 'arrivee',
  name: 'les pandas arrivent dans un nouveau lieu',
  kind: 'lieu',
  pick: false,
  draw(k, c) {
    const name = SHORT[c.biome]
    const text = letters(name)
    const w = (text[0]?.length ?? 0) * 5 + 30
    const x = 1130
    const y = 560
    const sign = rectEl(x + w / 2 - 6, y + 60, 12, GROUND - y - 60, '#7a4a22') + rectEl(x, y, w, 64, '#a0703f') + rectEl(x + 6, y + 6, w - 12, 52, '#c9924a') + sprite(text, 5, x + 15, y + 20, { '#': '#4a2a12' })
    const env = disc(6, 'a').map(row => [...row].map((ch, i) => (ch === '.' ? '.' : i % 4 < 2 ? 'a' : 'b')).join(''))
    const balloon = sprite([...env, '..aabbaabb..', '...abbaab...', '....baab....', '....k..k....', '...nnnnnn...', '....nnnn....'], 9, 1400, 360, { a: '#ff5a6a', b: '#ffe14a', k: '#8a5a34', n: '#a0703f' })
    const away = k.keys([[0, 'transform:translate(0,0)'], [100, 'transform:translate(500px,-700px)']], 30, { ease: 'ease-in', iter: 1, fill: 'forwards' })

    return { back: g(balloon, away), right: g(sign, k.grow(60, 0.01, 0.99)) + twinkle(k, 8, x - 20, x + w + 20, y - 60, y + 80, ['#ffe14a', '#ffffff', '#ff8fd8']) }
  },
}

export const EPISODES: readonly Episode[] = [...CIEL, ...MAGIE, ...SOL, ...JEUX, ...LIEUX, ARRIVAL]

const BY_ID = new Map(EPISODES.map(e => [e.id, e]))

export function episode(id: string): Episode | undefined {
  return BY_ID.get(id)
}

export function fits(e: Episode, biome: PandaBiome): boolean {
  return (e.where === undefined || e.where.includes(biome)) && !(e.not ?? []).includes(biome)
}

// The episodes that can be picked at random in a place.
export function episodesFor(biome: PandaBiome, kind?: Kind): Episode[] {
  return EPISODES.filter(e => e.pick !== false && fits(e, biome) && (kind === undefined || e.kind === kind))
}

// Episodes that happen in the sky, for a click on it.
export function skyFor(biome: PandaBiome): Episode[] {
  return EPISODES.filter(e => e.pick !== false && fits(e, biome) && (e.kind === 'ciel' || e.kind === 'nuit' || e.kind === 'meteo'))
}

export const KIND_NAMES: Readonly<Record<Kind, string>> = {
  ciel: 'Dans le ciel',
  meteo: 'Météo',
  nuit: 'La nuit',
  magie: 'Magie',
  balade: 'En balade',
  activite: 'Activités',
  lieu: 'Selon le lieu',
}
