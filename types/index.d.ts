export type PandaSeason = 'hiver' | 'printemps' | 'ete' | 'automne'
export type PandaSpecial = 'noel' | 'halloween' | 'nouvelan' | 'valentin' | 'aucun'
export type PandaMood = 'idle' | 'busy' | 'party' | 'bigparty' | 'oops' | 'yawn' | 'petL' | 'petR'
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

declare module 'claude-code' {
  interface PluginState {
    'panda-pixel': {
      /** What the pandas are doing now, in answer to the conversation. */
      mood: PandaMood
      /** Which of the mood's ways to show it, picked at random. */
      variant: number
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
      /** Where the pandas are now. */
      biome: PandaBiome
      /** The episode playing now, by id. */
      episode: string
      /** Counts the episodes, so the same one drawn twice looks different. */
      tick: number
    }
  }
}
