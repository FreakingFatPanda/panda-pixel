// Sprites shared by the scene, the biomes, the episodes and the moods.
// Panda pixels use palette classes (K black, W white, s shade, e eye shine),
// so pandas follow the mode; other art mostly brings its own colors.

import { disc, over, rect, type Colors, type Rows } from './pix'

export const PANDA_HEAD: Rows = [
  '..KKK..........KKK..',
  '.KKKKKWWWWWWWWKKKKK.',
  '.KKKWWWWWWWWWWWWKKK.',
  '..KWWWWWWWWWWWWWWK..',
  '..WWWKKKWWWWKKKWWW..',
  '..WWKKeKWWWWKeKKWW..',
  '..WWKKKKWWWWKKKKWW..',
  '..WWWKKWWWWWWKKWWW..',
  '..WWWWWWWKKWWWWWWW..',
  '...sWWWWWWWWWWWWs...',
  '....ssWWWWWWWWss....',
]

export const PANDA_BODY: Rows = [
  '...KKKKWWWWWWKKKK...',
  '..KKKKKWWWWWWKKKKK..',
  '..KKKKWWWWWWWWKKKK..',
  '..KKKWWWWWWWWWWKKK..',
  '...KWWWWWWWWWWWWK...',
  '..sWWWWWWWWWWWWWWs..',
  '.KKKKsWWWWWWWWsKKKK.',
  'KKKKKKsWWWWWWsKKKKKK',
  'KKKKKK........KKKKKK',
]

// The cub, and any small panda in an episode: 14 by 14.
export const CUB: Rows = [
  '.KK........KK.',
  'KKKKWWWWWWKKKK',
  '.KWWWWWWWWWWK.',
  '.WWKKWWWWKKWW.',
  '.WKeKWWWWKeKW.',
  '.WKKWWWWWWKKW.',
  '.WWWWWKKWWWWW.',
  '..sWWWWWWWWs..',
  '..KKKWWWWKKK..',
  '.KKKKWWWWKKKK.',
  '.KKKWWWWWWKKK.',
  '..WWWWWWWWWW..',
  '.KKKsWWWWsKKK.',
  '.KKKK....KKKK.',
]

// Arms up: cheering, juggling, holding something overhead.
export const CUB_UP: Rows = [
  'K.KK......KK.K',
  'KKKKWWWWWWKKKK',
  'KKWWWWWWWWWWKK',
  '.WWKKWWWWKKWW.',
  '.WKeKWWWWKeKW.',
  '.WKKWWWWWWKKW.',
  '.WWWWWKKWWWWW.',
  '..sWWWWWWWWs..',
  '...KWWWWWWK...',
  '...WWWWWWWW...',
  '..WWWWWWWWWW..',
  '..WWWWWWWWWW..',
  '.KKKsWWWWsKKK.',
  '.KKKK....KKKK.',
]

// Eyes shut: asleep, blissful, meditating.
export const CUB_SLEEP: Rows = over(CUB, ['.WWWWWWWWWWWW.', '.WKKKWWWWKKKW.', '.WWKKWWWWKKWW.'], 0, 3)

// Just the head of a small panda: 14 by 8.
export const CUB_HEAD: Rows = CUB.slice(0, 8)

// A panda on all fours, seen from the side, facing right; two steps.
const SIDE_TOP: Rows = [
  '.............KK...',
  '..WWWWWWWW..KWWWW.',
  '.WWWWWWWWWKKWWKeW.',
  'WWWWWWWWWKKKWWKKWW',
  'WWWWWWWWWKKKWWWWWK',
  'WWWWWWWWWKKKKWWWW.',
  '.WWWWWWWWKKKK.....',
]
export const SIDE_A: Rows = [...SIDE_TOP, '.KKK.....KKK......', '.KKK.....KKK......']
export const SIDE_B: Rows = [...SIDE_TOP, '..KKK...KKK.......', '...KK....KK.......']

export const SHOOT: Rows = [
  'LL.....',
  '.LLg...',
  '..gLL..',
  '..g.LL.',
  '..g....',
  '..d....',
  '..g....',
  '..g....',
  '..g....',
  '..d....',
  '..g....',
  '..g....',
  '..g....',
  '..g....',
  '..d....',
  '..g....',
  '..g....',
  '..g....',
]
export const PAW: Rows = ['KK', 'KK']

export const CLIMBER: Rows = [
  '.KK......KK.',
  'KKKWWWWWWKKK',
  '.WWWWWWWWWW.',
  '.WWWWWWWWWW.',
  '..sWWWWWWs..',
  'KKKKWWWWKKKK',
  'KKKKWWWWKKKK',
  '..KWWWWWWK..',
  '..WWWWWWWW..',
  '.KKKWWWWKKK.',
  'KKKK....KKKK',
]

// ---------- little things ----------

export const HEART: Rows = ['.XX.XX.', 'XXXXXXX', 'XXXXXXx', '.XXXXx.', '..XXx..', '...x...']
export const STAR: Rows = ['.Q.', 'QQQ', '.Q.']
export const SPARK: Rows = ['..Q..', '..Q..', 'QQyQQ', '..Q..', '..Q..']
export const NOTE: Rows = ['..KKK', '..K.K', '..K..', '..K..', 'KKK..', 'KKK..']
export const ZED: Rows = ['ZZZZ', '..Z.', '.Z..', 'ZZZZ']
export const DROP: Rows = ['.T', 'TT', 'TT']
export const BIRD: Rows = ['V...V', '.V.V.', '..V..']
export const BUTTERFLY: Rows = ['UU.UU', 'UUuUU', '.uuu.', 'UU.UU']
export const FLOWER: Rows = ['.F.', 'FfF', '.F.', '.d.']
export const PIECE: Rows = ['diiiiiid', 'dggggggd']
export const CLOUD: Rows = ['....CCC......', '..CCCCCCC.CC.', '.CCCCCCCCCCCC', 'CCCCCCCCCCCCC', '.ccccccccccc.']
export const BIG_CLOUD: Rows = [
  '.......CCCC..........',
  '....CCCCCCCCC..CCC...',
  '..CCCCCCCCCCCCCCCCCC.',
  '.CCCCCCCCCCCCCCCCCCCC',
  'CCCCCCCCCCCCCCCCCCCCC',
  '.ccccccccccccccccccc.',
]

export const BALLOON = (c: string): { rows: Rows; colors: Colors } => ({
  rows: [...disc(4, 'b').map((r, i) => (i === 1 ? r.replace('bb', 'hb') : r)), '...bb...', '....k...', '...k....', '....k...', '...k....'],
  colors: { b: c, h: '#ffffffaa', k: '#555555' },
})

export const SUN: Rows = [
  '...yyyy...',
  '.yyyYYYYY.',
  '.yyYYYYYY.',
  'yyYYYYYYYY',
  'yYYYYYYYYY',
  'YYYYYYYYYY',
  'YYYYYYYYYY',
  '.YYYYYYYY.',
  '.YYYYYYYY.',
  '...YYYY...',
]

export const MOON: Rows = [
  '...MMMM...',
  '.MMMMM....',
  '.MmMM.....',
  'MMMM......',
  'MMMm......',
  'MMMM......',
  'MmMM......',
  '.MMMM.....',
  '.MMMMM....',
  '...MMMM...',
]

export const LEAF_RIGHT: Rows = ['....LLL...', '..LLLLLLL.', 'dLLLLLLLLL', '..llllll..']
export const BUSH: Rows = ['...BBB......', '.BBBBBBB.BB.', 'BBBbBBBBBBBB', 'BBBBBBbBBBBB', 'bbbbbbbbbbbb']
export const BUSH_SNOW: Rows = ['...NNN......', '.NNNNnNN.NN.']

export const SCARF_BIG: Rows = ['.RRRRRRRRRRRRRR.', 'RRrRRrRRrRRrRRrR', '..........RRr...', '..........RrR...', '..........RRr...']
export const SCARF_CUB: Rows = ['RRRRRRRRRR', 'RrRRrRRrRR', '.......RR.']
export const HAT_BIG: Rows = ['........HHww', '......HHHHww', '....HHHHHH..', '..HHHHHHHH..', 'wwwwwwwwwwww']
export const HAT_CUB: Rows = ['......HHww', '....HHHH..', '..HHHHHH..', 'wwwwwwwwww']

export const SNOWMAN: Rows = [
  '...NNN...',
  '..NNNNN..',
  '..NKNKN..',
  '..NNOON..',
  '...NNN...',
  '.RRRRRRR.',
  'NNNNKNNNN',
  'NNNNNNNNN',
  'NNNNKNNNN',
  '.NnNNNNn.',
  '..nnnnn..',
]
export const PUMPKIN: Rows = ['....d....', '.ooOOOoo.', 'oOjOOOjOo', 'oOOOjOOOo', 'oOjjjjjOo', '.ooOOOoo.']

export const BUBBLE: Rows = [
  '..NNNNNNNNNN..',
  '.NNNNNNNNNNNN.',
  'NNNNNNNNNNNNNN',
  'NNNNNNNNNNNNNN',
  '.NNNNNNNNNNNN.',
  '..nnNNNNNNnn..',
  '...NN.........',
  '..NN..........',
]

// Accessories laid on the cub (14 wide), at the cub's own origin.
export const CUB_SHADES: Rows = ['', '', '', '.KKKKKKKKKKKK.', '.KKwKK..KwKKK.']
export const CUB_CROWN: Rows = ['...Q..QQ..Q...', '...QQQQQQQQ...']
export const CUB_HALO: Rows = ['...yyyyyyyy...', '..y........y..', '...yyyyyyyy...']

// Things a small panda holds or uses, drawn with raw colors.
export const GUITAR = { rows: ['......kk', '.....k..', '....k...', 'bbbk....', 'bbbbb...', 'bhbbbb..', 'bbbbb...', '.bbb....'], colors: { b: '#c8792f', h: '#5a3412', k: '#7a4a22' } }
export const BOOK = { rows: ['rrrrrwrrrrr', 'rpppwwwpppr', 'rpppwwwpppr', 'rrrrrwrrrrr'], colors: { r: '#7a3b9a', p: '#fdf6e3', w: '#e6dcc0' } }
export const BALL = { rows: disc(2, 'o'), colors: { o: '#ff7b54' } }
export const UMBRELLA = (c: string): { rows: Rows; colors: Colors } => ({
  rows: ['....uuuuuu....', '..uuuuuuuuuu..', '.uuuuuuuuuuuu.', 'uuuuuuuuuuuuuu', 'u.u..u.u..u..u', '......k.......', '......k.......', '......k.......', '......k.......', '......k.......', '.....kk.......'],
  colors: { u: c, k: '#5b4a3a' },
})

export const WOOD = '#8a5a34'
export const WOOD_DARK = '#5e3b20'

// A row of colored squares from a palette of chars, for confetti-like things.
export function squares(n: number, chars: string): string[][] {
  return Array.from({ length: n }, (_, i) => rect(2, 2, chars[i % chars.length] ?? 'Q'))
}
