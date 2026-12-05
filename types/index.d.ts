export type PandaSeason = 'hiver' | 'printemps' | 'ete' | 'automne'
export type PandaSpecial = 'noel' | 'halloween' | 'nouvelan' | 'valentin' | 'aucun'
export type PandaMood = 'idle' | 'busy' | 'party' | 'bigparty' | 'oops' | 'yawn' | 'petL' | 'petR' | 'testok' | 'testko'
export type PandaBiome =
  | 'bambou'
  | 'plage'
  | 'montagne'
  | 'espace'
  | 'ocean'
  | 'bonbons'
  | 'nuages'
  | 'foret'
  | 'desert'
  | 'ville'
  | 'iles'
  | 'volcan'
  | 'cristaux'
  | 'cerisiers'

/** Where the pandas are and what plays there; times in ms on the clock. */
export type PandaScene = {
  biome: PandaBiome
  /** When they got there. */
  biomeAt: number
  /** When they started to leave for another place; 0 while they stay. */
  leavingAt: number
  /** The episode playing, by id, and when it started. */
  episode: string
  episodeAt: number
  /** The episode before it, fading out, and when that one had started. */
  prev: string
  prevAt: number
}

/** How the pandas answer the conversation; times in ms on the clock. */
export type PandaReact = {
  mood: PandaMood
  /** Which of the mood's ways to show it. */
  variant: number
  at: number
  /** The reaction before it, fading out, and when that one had started. */
  prev: PandaMood
  prevVariant: number
  prevAt: number
}

declare module 'claude-code' {
  interface PluginState {
    'panda-pixel': {
      /** What the pandas are doing now, in answer to the conversation. */
      react: PandaReact
      /** The way to look busy that fits the tool Claude used last. */
      busy: number
      /** True while Claude works on a turn of the main conversation. */
      working: boolean
      /** Pieces of bamboo eaten this session, one per few tool calls. */
      pile: number
      /** Tool results seen this session. */
      tools: number
      /** A season chosen with /panda saison, or auto. */
      season: PandaSeason | 'auto'
      /** A holiday chosen with /panda special, or auto. */
      special: PandaSpecial | 'auto'
      /** Where the pandas are and the episode playing there. */
      scene: PandaScene
      /** Counts the episodes, so the same one drawn twice looks different. */
      tick: number
    }
  }
}
