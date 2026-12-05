import type { Hook, Register, ThemeMessageRule, ThemeSetArgs, ThemeSound, ThemeStyle } from 'claude-code'

import type { PandaBiome, PandaMood, PandaReact, PandaScene, PandaSeason, PandaSpecial } from '../types'
import { BIOMES, BIOME_IDS } from './biomes'
import { EPISODES, KIND_NAMES, episode, episodesFor, fits, skyFor } from './events'
import { makeColors } from './make-colors.js'
import { variantCount } from './moods'
import { LEAVE, MAX_PILE, SCENE_ID, SEASONS, SPECIALS, buildScene, describe, seasonOf, specialOf, type SceneOptions } from './scene'

// ---------- the look ----------

// Bamboo by day, moonlit bamboo by night.
const { theme, problems } = makeColors({
  label: 'Panda Pixel',
  roles: { accent: '#4f8a2b', danger: '#b8432f', success: '#2c7d6a', warning: '#b07a14', pro: '#6b5aa8' },
  light: {
    gray: {
      anchors: {
        'surface-0': '#e6eedb',
        'surface-1': '#edf3e4',
        'surface-2': '#f5f8ee',
        'text-primary': '#1d2619',
        'text-secondary': '#3b4834',
        'text-muted': '#53604b',
      },
    },
  },
  dark: {
    gray: {
      anchors: {
        'surface-0': '#121a15',
        'surface-1': '#18221b',
        'surface-2': '#1d2820',
        'surface-3': '#222e25',
        'text-primary': '#e8efe2',
        'text-secondary': '#c2cdb9',
        'text-muted': '#9cab94',
      },
    },
  },
})

// Message colors that follow the mode: bamboo green for the person,
// panda white (or moonlit gray) for Claude.
theme.inputs.light = {
  ...theme.inputs.light,
  'bg-user-message': '#dcebc6',
  'text-user-message': '#1d2619',
  'bg-assistant-message': '#fbfcf6',
  'text-assistant-message': '#1d2619',
}
theme.inputs.dark = {
  ...theme.inputs.dark,
  'bg-user-message': '#24381f',
  'text-user-message': '#e8efe2',
  'bg-assistant-message': '#1a211d',
  'text-assistant-message': '#e8efe2',
}

// A pixel box: corners cut in two steps, a 2-unit outline, a hard shadow.
function pixelBox(bg: 'bg-user-message' | 'bg-assistant-message', text: 'text-user-message' | 'text-assistant-message'): ThemeMessageRule {
  return {
    color: text,
    backgroundColor: bg,
    paddingX: 18,
    paddingY: 12,
    shadow: { x: 4, y: 4, blur: 0, color: '#00000038' },
    fill: {
      vector: {
        viewBox: 24,
        slice: 8,
        paths: [
          { d: 'M4 0H20V2H22V4H24V20H22V22H20V24H4V22H2V20H0V4H2V2H4Z', color: 'border-stronger' },
          { d: 'M4 2H20V4H22V20H20V22H4V20H2V4H4Z', color: bg },
        ],
      },
    },
  }
}

const STYLE: ThemeStyle = {
  Heading: { fontFamily: ['mono'], fontWeight: 'bold', letterSpacing: 1 },
  UserMessage: pixelBox('bg-user-message', 'text-user-message'),
  AssistantMessage: pixelBox('bg-assistant-message', 'text-assistant-message'),
  ToolUse: { fontFamily: ['mono'], color: 'text-secondary', backgroundColor: 'surface-1', borderColor: 'border-strong', borderWidth: 2, radius: 0, paddingX: 8 },
}

// Wind in the bamboo, a wind chime now and then, leaves rustling; soft
// wooden and bell cues.
const SOUND: ThemeSound = {
  ambience: {
    layers: [
      { wave: 'pink', drone: true, gain: 0.07, filter: { type: 'lowpass', hz: 450, to: 1100 } },
      { wave: 'bell', notes: ['C5', 'D5', 'E5', 'G5', 'A5', 'C6'], scatter: 0.06, gain: 0.1, release: 2.5 },
      { wave: 'crackle', scatter: 0.12, gain: 0.04, release: 0.2, filter: { type: 'highpass', hz: 2500 } },
    ],
    reverb: 0.4,
  },
  cues: {
    send: { layers: [{ wave: 'triangle', notes: ['G5'], release: 0.15, gain: 0.22 }] },
    tool: { layers: [{ wave: 'triangle', notes: ['C6'], release: 0.05, gain: 0.07 }] },
    done: { layers: [{ wave: 'bell', notes: ['C5', 'E5', 'G5', 'C6'], step: 0.09, release: 1.2, gain: 0.28 }], reverb: 0.3 },
    ask: { layers: [{ wave: 'bell', notes: ['A5', 'E5'], step: 0.12, release: 0.8, gain: 0.22 }] },
    error: { layers: [{ wave: 'triangle', notes: ['E3', 'C3'], step: 0.15, release: 0.4, gain: 0.28, glide: -2 }] },
    compact: { layers: [{ wave: 'pink', attack: 0.2, release: 0.6, gain: 0.16, filter: { type: 'bandpass', hz: 400, to: 2000 } }] },
    click: { layers: [{ wave: 'bell', notes: ['C5', 'D5', 'E5', 'G5', 'A5', 'C6'], release: 0.8, gain: 0.22 }] },
  },
}

const LOOK: ThemeSetArgs = {
  colors: theme,
  backdrop: { scene: SCENE_ID, glass: { blur: 12, opacity: 0.62 } },
}
const UNPAINTED = problems.find(line => line.startsWith("Desktop won't paint"))

// ---------- state ----------

const REACT = { plugin: 'panda-pixel', key: 'react' } as const
const BUSY = { plugin: 'panda-pixel', key: 'busy' } as const
const WORKING = { plugin: 'panda-pixel', key: 'working' } as const
const PILE = { plugin: 'panda-pixel', key: 'pile' } as const
const TOOLS = { plugin: 'panda-pixel', key: 'tools' } as const
const SEASON = { plugin: 'panda-pixel', key: 'season' } as const
const SPECIAL = { plugin: 'panda-pixel', key: 'special' } as const
const SCENE = { plugin: 'panda-pixel', key: 'scene' } as const
const TICK = { plugin: 'panda-pixel', key: 'tick' } as const

// Kept across sessions.
const OFF_KEY = 'off'
const SEASON_KEY = 'season'
const SPECIAL_KEY = 'special'
const PLACE_KEY = 'lieu'
const LAST_KEY = 'dernier-lieu'
const PACE_KEY = 'rythme'

const TOOLS_PER_PIECE = 4
const TRAVEL_EVERY = 6
const PACES: Readonly<Record<string, number>> = { rapide: 40_000, normal: 90_000, lent: 180_000 }
// A busy look stays at least this long before the next tool changes it.
const BUSY_DWELL = 6_000

const ALIASES: Readonly<Record<string, PandaBiome>> = { lune: 'espace', mer: 'ocean', neige: 'montagne', bambous: 'bambou', japon: 'cerisiers', grotte: 'cristaux', ciel: 'nuages', toits: 'ville' }

const CALM: PandaReact = { mood: 'idle', variant: 0, at: 0, prev: 'idle', prevVariant: 0, prevAt: 0 }
const HOME: PandaScene = { biome: 'bambou', biomeAt: 0, leavingAt: 0, episode: 'arrivee', episodeAt: 0, prev: '', prevAt: 0 }

// A command that runs tests, whatever the language.
const TESTS =
  /\b(?:(?:npm|pnpm|yarn|bun)\s+(?:run\s+)?test|pytest|jest|vitest|mocha|rspec|phpunit|ctest|(?:cargo|go|dotnet|mix|deno|swift|flutter)\s+test|python3?\s+-m\s+(?:pytest|unittest)|claude\s+plugin\s+test|Invoke-Pester|gradlew?\s+test|mvn\s+test)\b/i

const HELP = [
  'Panda Pixel 🐼',
  '/panda — activer le thème',
  '/panda off — le retirer',
  '/panda voyage — partir tout de suite ailleurs',
  '/panda lieu <nom>|auto — aller (et rester) quelque part, ou voyager seul',
  '/panda lieux — la liste des lieux',
  '/panda hasard — un épisode au hasard, maintenant',
  '/panda event <nom> — jouer un épisode précis',
  '/panda events — tous les épisodes',
  '/panda rythme rapide|normal|lent — un épisode toutes les 40 s, 1 min 30 ou 3 min',
  '/panda fete — lancer la fête',
  '/panda saison auto|hiver|printemps|ete|automne',
  '/panda special auto|noel|halloween|nouvelan|valentin|aucun',
  '/panda aide — cette aide',
  'Cliquez sur le fond : à gauche le grand panda, à droite le petit, en haut le ciel.',
].join('\n')

function isSeason(word: string): word is PandaSeason {
  return (SEASONS as readonly string[]).includes(word)
}
function isSpecial(word: string): word is PandaSpecial {
  return (SPECIALS as readonly string[]).includes(word)
}
function biomeOf(word: string): PandaBiome | undefined {
  return (BIOME_IDS as readonly string[]).includes(word) ? (word as PandaBiome) : ALIASES[word]
}
function plain(word: string): string {
  return word
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z-]/gi, '')
    .toLowerCase()
}
function pick<T>(list: readonly T[]): T | undefined {
  return list[Math.floor(Math.random() * list.length)]
}

// Which busy look fits a tool: 1 at the computer, 2 the gears, 3 an idea,
// 5 questions, 6 binoculars, 7 painting, 8 reading with a magnifier, 0 thinking.
function busyFor(tool: string): number {
  if (/^(?:Bash|PowerShell|Monitor)$/.test(tool)) {
    return 1
  }
  if (/^(?:WebFetch|WebSearch)$/.test(tool) || /browser|chrome|web|fetch/i.test(tool)) {
    return 6
  }
  if (/^(?:Edit|Write|NotebookEdit)$/.test(tool)) {
    return 7
  }
  if (/^(?:Read|Grep|Glob|LSP|ToolSearch)$/.test(tool)) {
    return 8
  }
  if (/^(?:Agent|SendMessage|Workflow)$/.test(tool)) {
    return 2
  }
  if (tool === 'AskUserQuestion') {
    return 5
  }

  return /^(?:TodoWrite|Skill|EnterPlanMode|ExitPlanMode)$/.test(tool) || /update_plan|wrap_up/.test(tool) ? 3 : 0
}

type Dollar = Parameters<Hook<'session.start'>>[0]

// ---------- hooks ----------

let timer: { cancel: () => void } | undefined  // the episode clock; a reload starts a new one

async function reactOf($: Dollar): Promise<PandaReact> {
  const { value } = await $.state.get(REACT)

  return value ?? CALM
}

async function sceneOf($: Dollar): Promise<PandaScene> {
  const { value } = await $.state.get(SCENE)

  return value ?? HOME
}

// Sets the mood with one of its ways (at random unless named); the reaction
// before it fades out.
async function react($: Dollar, mood: PandaMood, variant?: number): Promise<number> {
  const was = await reactOf($)
  const now = await $.clock.now()
  const way = variant ?? Math.floor(Math.random() * variantCount(mood))
  const { version } = await $.state.set(REACT, { mood, variant: way, at: now, prev: was.mood, prevVariant: was.variant, prevAt: was.at })

  return version
}

// Back to calm (or to work) after a reaction, unless the mood moved on.
async function calm($: Dollar, version: number): Promise<void> {
  const { value: working = false } = await $.state.get(WORKING)
  const { value: busy = 0 } = await $.state.get(BUSY)
  const was = await reactOf($)
  const now = await $.clock.now()
  await $.state.set(REACT, { mood: working ? 'busy' : 'idle', variant: working ? busy : 0, at: now, prev: was.mood, prevVariant: was.variant, prevAt: was.at }, { ifVersion: version })
}

function settle($: Dollar, version: number, ms: number): void {
  $.clock.after(ms, () => {
    void calm($, version)
  })
}

function wait($: Dollar, ms: number): Promise<void> {
  return new Promise(resolve => {
    $.clock.after(ms, () => resolve())
  })
}

// Plays an episode, the one before fading out as it fades in. Somewhere else,
// the picture first fades away, then comes back there.
async function play($: Dollar, id: string, place?: PandaBiome): Promise<void> {
  const s = await sceneOf($)
  if (place !== undefined && place !== s.biome) {
    await $.state.set(SCENE, { ...s, leavingAt: await $.clock.now() })
    await wait($, LEAVE * 1000)
    const at = await $.clock.now()
    await $.state.set(SCENE, { biome: place, biomeAt: at, leavingAt: 0, episode: id, episodeAt: at, prev: '', prevAt: 0 })
    await $.store.set(LAST_KEY, place)

    return
  }
  const at = await $.clock.now()
  await $.state.set(SCENE, { ...s, leavingAt: 0, episode: id, episodeAt: at, prev: s.episode, prevAt: s.episodeAt })
}

async function travel($: Dollar, to?: PandaBiome): Promise<PandaBiome> {
  const { biome: here } = await sceneOf($)
  const place = to ?? pick(BIOME_IDS.filter(b => b !== here)) ?? 'bambou'
  await play($, 'arrivee', place)

  return place
}

// The next episode, and now and then a trip somewhere else.
async function step($: Dollar): Promise<void> {
  const { value: tick = 0 } = await $.state.get(TICK)
  await $.state.set(TICK, tick + 1)
  const fixed = await $.store.get(PLACE_KEY)
  if (typeof fixed !== 'string' && (tick + 1) % TRAVEL_EVERY === 0) {
    await travel($)

    return
  }
  const s = await sceneOf($)
  const chosen = pick(episodesFor(s.biome).filter(e => e.id !== s.episode))
  if (chosen !== undefined) {
    await play($, chosen.id)
  }
}

async function startTimer($: Dollar): Promise<void> {
  timer?.cancel()
  const pace = await $.store.get(PACE_KEY)
  timer = $.clock.every(PACES[typeof pace === 'string' ? pace : 'normal'] ?? 90_000, () => {
    void step($)
  })
}

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    await $.command.register({
      name: 'panda',
      description: 'Thème Panda Pixel : /panda aide pour tout voir',
    })
    const season = await $.store.get(SEASON_KEY)
    const special = await $.store.get(SPECIAL_KEY)
    const fixed = await $.store.get(PLACE_KEY)
    const last = await $.store.get(LAST_KEY)
    const now = await $.clock.now()
    await $.state.set(SEASON, typeof season === 'string' && isSeason(season) ? season : 'auto')
    await $.state.set(SPECIAL, typeof special === 'string' && isSpecial(special) ? special : 'auto')
    await $.state.set(REACT, { ...CALM, at: now, prevAt: now })
    await $.state.set(BUSY, 0)
    await $.state.set(WORKING, false)

    // A reload keeps the session's place and episode; a new session starts
    // where the last one was, or where the person settled, coming in softly.
    const { value: here } = await $.state.get(SCENE)
    if (here === undefined) {
      const start = (typeof fixed === 'string' ? biomeOf(fixed) : undefined) ?? (typeof last === 'string' ? biomeOf(last) : undefined) ?? 'bambou'
      await $.state.set(SCENE, { biome: start, biomeAt: now, leavingAt: 0, episode: pick(episodesFor(start))?.id ?? 'arrivee', episodeAt: now, prev: '', prevAt: 0 })
      await $.state.set(TICK, 0)
      await $.state.set(PILE, 0)
      await $.state.set(TOOLS, 0)
    } else if (here.leavingAt > 0) {
      await $.state.set(SCENE, { ...here, leavingAt: 0 })
    }
    await startTimer($)

    if ((await $.store.get(OFF_KEY)) !== true) {
      if (UNPAINTED !== undefined) {
        $.ui.toast(UNPAINTED)
      }
      // A build that takes no sound or no style refuses the whole set: try
      // with both, then without sound, then the bare look.
      const set = await $.theme
        .set({ ...LOOK, style: STYLE, sound: SOUND })
        .catch(async (error: unknown) => {
          $.ui.log(`sound refused: ${String(error)}`)
          return $.theme.set({ ...LOOK, style: STYLE })
        })
        .catch(async (error: unknown) => {
          $.ui.log(`style refused: ${String(error)}`)
          return $.theme.set(LOOK)
        })
      if (!set.isDrawn) {
        $.ui.status(set.reason)
      }
    }

    return next(e)
  })

  // Claude starts working: the pandas think first.
  on('turn.start', async ($, e, next) => {
    if (e.agentId !== undefined) {
      return next(e)
    }
    await $.state.set(WORKING, true)
    await $.state.set(BUSY, 0)
    await react($, 'busy', 0)

    return next(e)
  })

  // Each tool has its busy look: at the computer for a command, binoculars on
  // the web, painting for an edit, a magnifier for reading. Tests that pass or
  // fail get a word of their own. Only the tool's name and, for a command,
  // whether it runs tests are read; nothing leaves the computer.
  on('tool.call', async ($, e, next) => {
    const way = busyFor(e.tool)
    await $.state.set(BUSY, way)
    const was = await reactOf($)
    const now = await $.clock.now()
    if (was.mood === 'busy' && was.variant !== way && now - was.at >= BUSY_DWELL) {
      await react($, 'busy', way)
    }
    const result = await next(e)
    const command = 'command' in e && typeof e.command === 'string' ? e.command : ''
    if (command !== '' && TESTS.test(command)) {
      const version = await react($, result.isError === true ? 'testko' : 'testok')
      settle($, version, 6_000)
    }

    return result
  }).catch(($, e, next) => next(e))

  // Every few tool results, one more piece of bamboo on the pile.
  on('session.append', { door: 'tool-result' }, async ($, e, next) => {
    if (e.agentId === undefined) {
      const { value: tools = 0 } = await $.state.get(TOOLS)
      await $.state.set(TOOLS, tools + 1)
      const pieces = Math.min(MAX_PILE, Math.floor((tools + 1) / TOOLS_PER_PIECE))
      const { value: pile = 0 } = await $.state.get(PILE)
      if (pieces !== pile) {
        await $.state.set(PILE, pieces)
      }
    }

    return next(e)
  }).catch(($, e, next) => next(e))

  // The turn ends: a party, a big one after a long turn, a tumble on an
  // error, a yawn when interrupted. Then back to calm.
  on('turn.complete', async ($, e, next) => {
    if (e.agentId !== undefined) {
      return next(e)
    }
    await $.state.set(WORKING, false)
    const mood: PandaMood = e.reason === 'answer' ? (e.durationMs > 90_000 ? 'bigparty' : 'party') : e.reason === 'aborted' ? 'yawn' : 'oops'
    const version = await react($, mood)
    settle($, version, mood === 'bigparty' ? 11_000 : 8_500)

    return next(e)
  })

  // A click on the bare backdrop: left pets the big panda, right the cub,
  // the sky brings something new to the sky.
  on('ui.pointer', async ($, e, next) => {
    if (e.scene === SCENE_ID) {
      if (e.x < 0.34 || e.x > 0.66) {
        const version = await react($, e.x < 0.34 ? 'petL' : 'petR')
        settle($, version, 5_500)
      } else if (e.y < 0.5) {
        const s = await sceneOf($)
        const chosen = pick(skyFor(s.biome).filter(x => x.id !== s.episode))
        if (chosen !== undefined) {
          await play($, chosen.id)
        }
      }
    }

    return next(e)
  })

  on('command.run', { command: 'panda' }, async ($, e) => {
    const words = e.args.trim().split(/\s+/)
    const [verb = '', arg = ''] = words.map(plain)

    if (verb === 'aide' || verb === 'help') {
      return { text: HELP }
    }

    if (verb === 'off') {
      timer?.cancel()
      await $.store.set(OFF_KEY, true)
      await $.theme.clear()

      return { text: 'Thème Panda Pixel retiré. /panda pour le remettre.' }
    }

    if (verb === 'fete' || verb === 'party') {
      const version = await react($, 'bigparty')
      settle($, version, 11_000)

      return { text: 'C’est la fête chez les pandas 🎉🐼' }
    }

    if (verb === 'voyage') {
      const place = await travel($)

      return { text: `En route pour ${BIOMES[place].name} 🎈` }
    }

    if (verb === 'lieux') {
      return { text: ['Lieux :', ...BIOME_IDS.map(b => `• ${b} — ${BIOMES[b].name} (${episodesFor(b).length} épisodes)`)].join('\n') }
    }

    if (verb === 'lieu') {
      if (arg === 'auto') {
        await $.store.set(PLACE_KEY, null)

        return { text: 'Les pandas voyagent à nouveau tout seuls.' }
      }
      const place = biomeOf(arg)
      if (place === undefined) {
        return { text: `Lieux : ${BIOME_IDS.join(', ')}, ou auto.` }
      }
      await $.store.set(PLACE_KEY, place)
      await travel($, place)

      return { text: `Les pandas s’installent : ${BIOMES[place].name}. (/panda lieu auto pour qu’ils voyagent)` }
    }

    if (verb === 'hasard') {
      const s = await sceneOf($)
      const chosen = pick(episodesFor(s.biome).filter(x => x.id !== s.episode))
      if (chosen !== undefined) {
        await play($, chosen.id)
      }

      return { text: chosen === undefined ? 'Rien à jouer ici.' : `▶ ${chosen.name}` }
    }

    if (verb === 'events' || verb === 'episodes') {
      const kinds = Object.keys(KIND_NAMES) as (keyof typeof KIND_NAMES)[]
      const lines = [`${EPISODES.length} épisodes :`]
      for (const kind of kinds) {
        lines.push('', `${KIND_NAMES[kind]} :`)
        for (const ep of EPISODES.filter(x => x.kind === kind)) {
          lines.push(`• ${ep.id} — ${ep.name}${ep.where === undefined ? '' : ` (${ep.where.join(', ')})`}`)
        }
      }

      return { text: lines.join('\n') }
    }

    if (verb === 'event' || verb === 'episode') {
      const ep = episode(arg)
      if (ep === undefined) {
        return { text: `Je ne connais pas l’épisode « ${arg} ». /panda events pour la liste.` }
      }
      const s = await sceneOf($)
      const place = fits(ep, s.biome) ? undefined : BIOME_IDS.find(b => fits(ep, b))
      await play($, ep.id, place)

      return { text: `▶ ${ep.name}${place === undefined ? '' : ` (direction ${BIOMES[place].name})`}` }
    }

    if (verb === 'rythme') {
      if (PACES[arg] === undefined) {
        return { text: 'Rythmes : rapide (40 s), normal (1 min 30), lent (3 min).' }
      }
      await $.store.set(PACE_KEY, arg)
      await startTimer($)

      return { text: `Rythme : ${arg}.` }
    }

    if (verb === 'saison') {
      if (arg !== 'auto' && !isSeason(arg)) {
        return { text: 'Saisons : auto, hiver, printemps, ete, automne' }
      }
      await $.store.set(SEASON_KEY, arg)
      await $.state.set(SEASON, arg)

      return { text: arg === 'auto' ? 'Saison : selon la date.' : `Saison : ${arg}.` }
    }

    if (verb === 'special') {
      if (arg !== 'auto' && !isSpecial(arg)) {
        return { text: 'Fêtes : auto, noel, halloween, nouvelan, valentin, aucun' }
      }
      await $.store.set(SPECIAL_KEY, arg)
      await $.state.set(SPECIAL, arg)

      return { text: arg === 'auto' ? 'Fête : selon la date.' : `Fête : ${arg}.` }
    }

    if (verb !== '') {
      return { text: `Je ne connais pas « ${verb} ».\n\n${HELP}` }
    }

    await $.store.set(OFF_KEY, false)
    await startTimer($)
    const set = await $.theme
      .set({ ...LOOK, style: STYLE, sound: SOUND })
      .catch(async () => $.theme.set({ ...LOOK, style: STYLE }))
      .catch(async () => $.theme.set(LOOK))

    return { text: set.isDrawn ? 'Thème Panda Pixel activé 🐼  (/panda aide pour la suite)' : `Thème envoyé, mais rien ne s’affiche : ${set.reason}` }
  })

  // Each redraw says how long each part has been playing, so the picture goes
  // on where it was and only what changed fades in or out.
  on('ui.render', { component: 'Backdrop' }, async ($, e, next) => {
    if ((e.surface !== 'desktop' && e.surface !== 'mobile') || e.props.scene !== SCENE_ID) {
      return next(e)
    }
    const r = await reactOf($)
    const s = await sceneOf($)
    const { value: pile = 0 } = await $.state.get(PILE)
    const { value: season = 'auto' } = await $.state.get(SEASON)
    const { value: special = 'auto' } = await $.state.get(SPECIAL)
    const now = await $.clock.now()
    const date = new Date(now)
    const since = (ms: number): number => Math.max(0, (now - ms) / 1000)
    const leaving = s.leavingAt > 0 && now - s.leavingAt < 8_000
    const options: SceneOptions = {
      biome: BIOMES[s.biome] === undefined ? 'bambou' : s.biome,
      episode: s.episode,
      season: season === 'auto' ? seasonOf(date) : season,
      special: special === 'auto' ? specialOf(date) : special,
      mood: r.mood,
      variant: r.variant,
      pile,
      wall: (now / 1000) % 100_000,
      epAge: since(s.episodeAt),
      prevEpisode: s.prev === '' ? undefined : s.prev,
      prevEpAge: since(s.prevAt),
      moodAge: since(r.at),
      prevMood: r.prev,
      prevVariant: r.prevVariant,
      prevMoodAge: since(r.prevAt),
      arriveAge: since(s.biomeAt),
      leaveAge: leaving ? since(s.leavingAt) : undefined,
    }
    const { Svg } = $.ui.resolve(e)

    return <Svg source={buildScene(options)} alt={describe(options)} isInteractive />
  })
}
