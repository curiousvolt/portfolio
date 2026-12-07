// ViVi: pixel-for-pixel recreation of the owner's reference art (owner-supplied reference PNGs, neutral pose),
// extracted from the 2048px image on its 22.75px pixel grid and quantised to its palette.
// Every frame is this SAME base sprite; variations only touch:
//   - the eyes / brows / mouth inside the cream face
//   - the right arm (raised for wave / cheer)
//   - a 1px squash/stretch row shift (bob / walk / sleep)
//   - overlay effects (sparkles, "?", zzz, zaps) and the peek box
export type Frame = string[]

export const W = 78
export const H = 62
const OX = 4 // base sprite offset inside the canvas (room for raised arm + effects)
const OY = 7

export const PALETTE: Record<string, string> = {
  a: '#130c2c', // outline
  b: '#170a2a',
  c: '#883e29', // tail deep
  d: '#4e4197', // helmet deep
  e: '#c16d29', // tail shade
  f: '#7e6dc3', // helmet shade
  g: '#e99d33', // tail mid
  h: '#feca2a', // tail gold
  i: '#f38f9a', // blush / mouth pink
  j: '#ada0eb', // helmet mid
  k: '#fde06a', // spark / tail light
  l: '#f1e6d0', // cream
  m: '#eadcfb', // helmet highlight
  K: '#fff7c4', // glowing spark
  W: '#ffffff', // eye shine
  M: '#c9405e', // mouth deep
  P: '#7d6df0', // ? and zzz
  S: '#ffd23f', // sparkle
  G: '#fff6c8', // sparkle glint
  Y: '#ffe45c', // zap
  Z: '#ffb21f', // zap shade
  X: '#4a3f9c', // box face
  D: '#30287a', // box dark
  L: '#6a5ec4', // box light
  N: '#8a5fe0', // nightcap purple
  n: '#4b2fa8', // nightcap shade
  w: '#ffffff', // nightcap trim / pom-pom
}

// 66 x 54, straight from the reference (neutral, standing)
const BASE: string[] = [
  '................................aaaaaaaaaaaaaaaaaaaaaaaa..........',
  '...........................aaaaafmmmmmmmmmmmmmmjjjjjjjjdaa........',
  '........................aaadjfmmmmmmmmmmmmmmmmmmjjjjjjjjjdaa......',
  '......................aabfffmmmmmmmmmmmmmmmmmmmmmmjjjjjjjjjda.....',
  '.....................aafffjmmmmmmmmmmmmmmmmmmmmmmmjjjjjjjjjjda....',
  '....................aafjjjmmmmmmdddddddddddddddddddddddddjjjjaa...',
  '...................aafjjjmmmmmmdddddddddddddddddddddddddddjjjjda..',
  '...................afjjjmmmmmdddiillllllllllllllllllllliidddjjja..',
  '..................afjjjjmmmmjdfilllllllllllllllllllllllllifdjjjda.',
  '..................afjjjmmmmjdfillllllllllllllllllllllllllliddjjja.',
  '.................adffffmmmmddillllllllllllllllllllllllllllliddjja.',
  '.................afffffmmmmddlllllllllllllllllllllllllllllllddjja.',
  '.................afffffmmmmddlllllllllllllllllllllllllllllllddjjfa',
  '.................afffffmmmmddlllllllllllllllllllllllllllllllddjjja',
  '.................afffffmmmmddlllllllllllllllllllllllllllllllddjjja',
  '.................afffffmmmmddllllljaaalllllllllllllljaaallllddjjja',
  '.................afffffmmmmddlllllaaaallllllllllllllaaaallllddjjja',
  '.................afffffmmmmddlllllaaaallllllllllllllaaaallllddjjja',
  '.................afffffmmmmddlllllaaaallllllllllllllaaaallllddjjja',
  '.................afffffmmmmddlllllaaaallllllllllllllaaaallllddjjja',
  '.................afffffmmmmddlllllaaaallllllllllllllaaaallllddjjja',
  '.................afffffmmmmddlliiiaaablllllllllllllldaaaiiilddjjja',
  'aaa..............afffffmmmmddliiiiillllllllaaaaallllllliiiiiddjjja',
  'akgaa............afffffmmmmddiiiiiiilllllllllllllllllliiiiiiddjjja',
  'akkkgaa..........afffffmmmmddiiiiiiilllllllllllllllllliiiiiiddjjja',
  'akhhkkgaa........adffffmmmmddiiiiiiilllllllllllllllllliiiiiiddjjfa',
  'akhhhhkkeaa......aadfffjmmmmddiiiiilllllllllllllllllllliiiifdjjjfa',
  'akhhhhhhkhaa......addfffmmmmmddillllllllllllllllllllllllllidjjjda.',
  'akhhhhhhhkkgaa....aadddddjmmmmddiillllllllllllllllllllllifddjjjaa.',
  'akhhhhhhhhhkkeaa...aadddddjmmmmfdffffffffffffffffffffffffdjjjjda..',
  'ahhhhhhhhhhhhkgaa...aaddddddjmmjjjjjjjjjjjjjjjjjjjjjjjjjjjjjfaa...',
  'ahhhhhhhhhhhhhkkeaa..aaadddddjjjjjjjjjjjjjjjjjjjjjjjjjjjjjfdaa....',
  'ahhhhhhhhhhhhhhhhheaa..aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa......',
  'ahhhhhhhhhhhhgggghhgca........aadddadddddddddddddffdaaa...........',
  'aehhhhhhhgggggggggggga........adddddadddddddddddffddadba..........',
  'aaceggggggggggggggghea.......addddddadffffdddegddjffdada..........',
  '..aaaacegggggggggggha.......adffffddajffjdddekgdddfjjadda.........',
  '......aaaceggggggggea......aajjjjffadjllffffkkgfffflfadfda........',
  '........aaaabceeeggaa......ajllljjfaflllfffgkkkgfffllafffa........',
  '............aaacegga......aallllljadjlllffgkkkkkkffllfaffda.......',
  '..............acegea......ajllllljafllllffkkkkkkgfflljafjja.......',
  '..............acegeaa.....allllllfajllllffffgkkgfffllladjfa.......',
  '..............aeegcccaaaa.allllllaflllllffffgkgffffllladffa.......',
  '..............aeeeeegggea.ajllljfajllllllfffggfffflllladdaa.......',
  '..............aeeeeeeeeea.aafjjdafjlllllllffgfffflllllaaaa........',
  '..............aeeeccceceaacaaaaadjjllllllllffffflllllja...........',
  '..............aaaaaaaacccecccccafjjjllllllllllllllljjja...........',
  '.....................acccccccaaajjjjjmllllllllllljjjjfa...........',
  '.....................accccaaa..ajjjjjjjjaaaaaaaadjjjjda...........',
  '.....................aaaaaa....ajjjjjjjfa.....adjjjjjaa...........',
  '...............................afjjjjjjda.....adjjjjfa............',
  '...............................aajjjjjfaa.....aajjjjaa............',
  '................................aajjjjaa.......aaaaaa.............',
  '.................................aaaaaa...........................',
]

export type Pose = 'idle' | 'bob' | 'wave' | 'walkA' | 'walkB' | 'think' | 'cheer' | 'jolt' | 'sleep' | 'peek'
export type Expr = 'neutral' | 'blink' | 'happy' | 'smug' | 'think' | 'sleepy' | 'surprised' | 'angry' | 'wink' | 'excited' | 'dizzy'
export type Fx = 'none' | 'sparkle' | 'question' | 'zap' | 'zzz'
export type FrameSpec = {
  pose: Pose
  expr: Expr
  dx?: number // pupil look, -1..1
  dy?: number
  tail?: 0 | 1
  fx?: Fx
  fxFrame?: 0 | 1
  glow?: boolean // brighter chest spark
  nightcap?: boolean // tiny cap on the helmet (night owl hours)
}

type Grid = string[][]
const blank = (): Grid => Array.from({ length: H }, () => Array<string>(W).fill('.'))
const put = (g: Grid, x: number, y: number, c: string) => {
  if (x >= 0 && y >= 0 && x < W && y < H) g[y][x] = c
}
// stamp pattern rows at base coords (x, y); '.' is skipped
const stamp = (g: Grid, x: number, y: number, rows: string[]) =>
  rows.forEach((r, j) => [...r].forEach((c, i) => c !== '.' && put(g, OX + x + i, OY + y + j, c)))

// ---- face features (base coords). Eyes: left box x34..37, right x52..55, y15..21. Mouth y22, x43..47
const EYE = ['jaaa', 'aaaa', 'aaaa', 'aaaa', 'aaaa', 'aaaa', 'aaab']
const EYE_R = ['jaaa', 'aaaa', 'aaaa', 'aaaa', 'aaaa', 'aaaa', 'daaa']
const MOUTH_LINE = ['aaaaa']
const MOUTH_OPEN = ['aaaaa', 'aiiia', '.aaa.']
const MOUTH_SMILE = ['a...a', '.aaa.']
const MOUTH_O = ['.a.', 'aia', '.a.']
const MOUTH_FROWN = ['.aaa.', 'a...a']
const MOUTH_SMIRK = ['....a', 'aaaa.']
const MOUTH_WAVE = ['.a...a', 'a.aaa.']
const MOUTH_TINY = ['aa']
const GT = ['aa..', '.aa.', '..aa', '.aa.', 'aa..'] // >
const LT = ['..aa', '.aa.', 'aa..', '.aa.', '..aa'] // <
const CLOSED_DOWN = ['a..a', '.aa.'] // sleeping arc
const CLOSED_UP = ['.aa.', 'a..a'] // happy arc ^
const HALF = ['aaaa', 'aaaa', 'aaab'] // half-lidded
const SPIRAL_L = ['aaaa', 'a..a', 'a.aa', 'a...', 'aaaa'] // @
const SPIRAL_R = ['aaaa', 'a..a', 'aa.a', '...a', 'aaaa']
const MOUTH_WOBBLE = ['.a.a.', 'a.a.a']
const ANGRY_L = ['aa..', 'aaa.', 'aaaa', 'aaaa', 'aaaa', 'aaab']
const ANGRY_R = ['..aa', '.aaa', 'aaaa', 'aaaa', 'aaaa', 'daaa']

function eraseFace(g: Grid) {
  for (let y = 12; y <= 24; y++)
    for (const [x0, x1] of [
      [31, 39],
      [49, 57],
      [41, 49],
    ] as const)
      for (let x = x0; x <= x1; x++) {
        const gx = OX + x
        const gy = OY + y
        const c = g[gy][gx]
        if (y >= 22 && x0 !== 41) continue // keep blush rows under the eyes
        if (y < 22 && x0 === 41) continue
        if (c === 'a' || c === 'b' || c === 'j' || c === 'd') g[gy][gx] = 'l'
      }
}

function faceLayer(g: Grid, expr: Expr, dx: number, dy: number) {
  eraseFace(g)
  const eyes = (l: string[], r: string[], y = 15, ox = 0, oy = 0) => {
    stamp(g, 34 + ox, y + oy, l)
    stamp(g, 52 + ox, y + oy, r)
  }
  switch (expr) {
    case 'neutral':
      eyes(EYE, EYE_R, 15, dx, dy)
      stamp(g, 43, 22, MOUTH_LINE)
      break
    case 'blink':
      eyes(['aaaa'], ['aaaa'], 19)
      stamp(g, 43, 22, MOUTH_LINE)
      break
    case 'happy':
      eyes(GT, LT, 16)
      stamp(g, 43, 22, MOUTH_OPEN)
      break
    case 'excited':
      eyes(EYE, EYE_R)
      stamp(g, 35, 16, ['W', 'W'])
      stamp(g, 53, 16, ['W', 'W'])
      stamp(g, 43, 22, MOUTH_OPEN)
      break
    case 'smug':
      eyes(HALF, HALF, 19)
      stamp(g, 33, 17, ['aaaaa'])
      stamp(g, 51, 17, ['aaaaa'])
      stamp(g, 43, 22, MOUTH_SMIRK)
      break
    case 'think':
      eyes(EYE, EYE_R, 15, 1, 0)
      stamp(g, 33, 11, ['.aa.', 'a..a'])
      stamp(g, 42, 22, MOUTH_WAVE)
      break
    case 'sleepy':
      eyes(CLOSED_DOWN, CLOSED_DOWN, 18)
      stamp(g, 44, 23, MOUTH_TINY)
      break
    case 'surprised':
      eyes(EYE, EYE_R, 14, dx, dy)
      stamp(g, 44, 22, MOUTH_O)
      break
    case 'angry':
      eyes(ANGRY_L, ANGRY_R, 16)
      stamp(g, 31, 12, ['aa....', '..aa..', '....aa'])
      stamp(g, 52, 12, ['....aa', '..aa..', 'aa....'])
      stamp(g, 43, 22, MOUTH_FROWN)
      break
    case 'dizzy':
      eyes(SPIRAL_L, SPIRAL_R, 16)
      stamp(g, 43, 22, MOUTH_WOBBLE)
      break
    case 'wink':
      stamp(g, 34, 15, EYE)
      stamp(g, 52, 17, CLOSED_UP)
      stamp(g, 43, 22, MOUTH_SMILE)
      break
  }
}

const cache = new Map<string, Rect[]>()

// ---- raised right arm: lifted pixel-for-pixel from the owner's raised.png reference
// (same 66x54 sprite, only this block differs). Rows 29..45, cols 53..65 in base coords;
// '.' here clears the resting arm.
const ARM_UP = [
  'ffffdjjjaaa..',
  'jjjjjjaallfa.',
  'jjjjjadllllfa',
  'aaaaadlllllla',
  'aaaffjlllllla',
  'dddfjjlllllaa',
  'adffjjjlllda.',
  'adfffjjjfaa..',
  'addffffdaa...',
  'addddaaa.....',
  'faaaa........',
  'ja...........',
  'la...........',
  'la...........',
  'la...........',
  'la...........',
  'ja...........',
]
function raiseArm(g: Grid) {
  ARM_UP.forEach((r, j) => [...r].forEach((c, i) => put(g, OX + 53 + i, OY + 29 + j, c)))
}

// ---- effects (canvas coords)
const STAR = ['..S..', '..S..', 'SSGSS', '..S..', '..S..']
const STAR_S = ['.S.', 'SGS', '.S.']
const QUESTION = ['.PPP.', 'P...P', '...P.', '..P..', '.....', '..P..']
const Z_BIG = ['PPPP', '..P.', '.P..', 'PPPP']
const Z_SMALL = ['PPP', '.P.', 'PPP']
const ZAP = ['..Y', '.YY', 'YZ.', '.YY', 'YZ.', 'Z..']
const ZAP_R = ['Y..', 'YY.', '.ZY', 'YY.', '.ZY', '..Z']

function fxLayer(g: Grid, fx: Fx, f: 0 | 1) {
  const at = (x: number, y: number, rows: string[]) =>
    rows.forEach((r, j) => [...r].forEach((c, i) => c !== '.' && put(g, x + i, y + j, c)))
  if (fx === 'sparkle') {
    at(f ? 2 : 4, f ? 3 : 1, STAR)
    at(66, f ? 10 : 12, f ? STAR_S : STAR)
    at(f ? 70 : 72, f ? 50 : 52, f ? STAR_S : STAR)
    at(26, f ? 0 : 1, STAR_S)
  } else if (fx === 'question') {
    at(67, f ? 0 : 1, QUESTION)
  } else if (fx === 'zzz') {
    at(64, f ? 7 : 8, Z_SMALL)
    at(68, f ? 0 : 1, Z_BIG)
  } else if (fx === 'zap') {
    at(f ? 1 : 3, 2, ZAP)
    at(f ? 24 : 22, 0, ZAP_R)
    at(70, f ? 8 : 10, ZAP_R)
    at(f ? 70 : 69, 38, ZAP)
  }
}

// ---- nightcap: overlay on the helmet's top-right (base coords, may poke above row 0). Base art untouched.
const NIGHTCAP = [
  '....aaa.....',
  '...aNNNaa...',
  '..aNNNNNNaa.',
  '.aNNNNNNNNNa',
  'aNNNNNNNNnna',
  'awwwwwwwwwwa',
  'aaaaaaaaaaaa',
]
const NIGHTCAP_POM = ['.aaa.', 'awwwa', 'awwwa', '.aaa.']
function nightcapLayer(g: Grid) {
  stamp(g, 44, -5, NIGHTCAP)
  stamp(g, 55, -2, NIGHTCAP_POM) // pom-pom flops over the helmet's top-right corner
}

// ---- peek: crate covering the body, hands on the rim
function peekLayer(g: Grid) {
  const x0 = 22, x1 = 60, y0 = 33, y1 = 53 // base coords
  for (let y = y0; y <= y1; y++)
    for (let x = x0; x <= x1; x++) {
      const edge = y === y0 || y === y1 || x === x0 || x === x1
      const c = edge ? 'a' : y === y0 + 1 ? 'L' : y >= y1 - 2 || x >= x1 - 3 ? 'D' : 'X'
      put(g, OX + x, OY + y, c)
    }
  // bolt on the crate
  stamp(g, 39, 39, ['...kk', '..kk.', '.kkkk', '..kk.', '.kk..', 'kk...'])
  // hands over the rim
  stamp(g, 28, 31, ['.aaaa.', 'alllla', 'alllla'])
  stamp(g, 50, 31, ['.aaaa.', 'alllla', 'alllla'])
}

export function buildFrame(spec: FrameSpec): Frame {
  const { pose, expr } = spec
  const dx = Math.max(-1, Math.min(1, Math.round(spec.dx ?? 0)))
  const dy = Math.max(-1, Math.min(1, Math.round(spec.dy ?? 0)))
  let g = blank()
  BASE.forEach((r, y) =>
    [...r].forEach((c, x) => {
      if (c !== '.') put(g, OX + x, OY + y, spec.glow && c === 'k' && y > 33 ? 'K' : c)
    }),
  )
  faceLayer(g, expr, dx, dy)
  if (pose === 'wave' || pose === 'cheer') raiseArm(g)
  if (spec.nightcap) nightcapLayer(g)
  // 1px squash / stretch of everything above the feet
  if (pose === 'bob' || pose === 'walkA' || pose === 'cheer') {
    const feet = OY + 46
    g = g.map((row, y) => (y < feet ? g[y + 1].slice() : row))
  }
  if (pose === 'peek' || pose === 'sleep') peekLayer(g)
  fxLayer(g, spec.fx ?? 'none', spec.fxFrame ?? 0)
  return g.map((r) => r.join(''))
}

export type Rect = { x: number; y: number; w: number; fill: string }
// Merge horizontal runs of the same colour into one rect per run.
export function toRects(frame: Frame): Rect[] {
  const out: Rect[] = []
  frame.forEach((row, y) => {
    let x = 0
    while (x < row.length) {
      const c = row[x]
      if (c === '.' || !PALETTE[c]) {
        x++
        continue
      }
      let e = x + 1
      while (e < row.length && row[e] === c) e++
      out.push({ x, y, w: e - x, fill: PALETTE[c] })
      x = e
    }
  })
  return out
}

export const frameKey = (s: FrameSpec) =>
  `${s.pose}|${s.expr}|${s.dx ?? 0}|${s.dy ?? 0}|${s.fx ?? 'none'}|${s.fxFrame ?? 0}|${s.glow ? 1 : 0}|${s.nightcap ? 1 : 0}`
export function getRects(s: FrameSpec): Rect[] {
  const k = frameKey(s)
  let r = cache.get(k)
  if (!r) {
    r = toRects(buildFrame(s))
    cache.set(k, r)
  }
  return r
}
