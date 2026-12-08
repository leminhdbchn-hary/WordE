import { CHARACTERS, type Skin, type Pose } from './characters'

export type Strike = 'attack' | 'special'
type Key = readonly [dx: number, dy: number, lean: number, sy: number]
const stand: Key = [0, 0, 0, 1]

// Local coordinates towards the opponent. Anticipation, extension and follow-through.
const style: Record<Skin, { back: Key; reach: Key; recoil: Key; hold: number; settle: number }> = {
  knight: { back: [-.19, 0, -.14, .94], reach: [.82, .04, .23, 1], recoil: [.65, 0, .32, .93], hold: .15, settle: .41 },
  axe: { back: [-.30, 0, .18, .85], reach: [1.15, .06, .29, .94], recoil: [.57, .08, -.13, .92], hold: .10, settle: .33 },
  ninja: { back: [-.14, .02, -.18, .98], reach: [.36, .10, .18, 1.03], recoil: [.20, .035, .24, .99], hold: .22, settle: .44 },
  mage: { back: [-.12, .09, -.13, .99], reach: [.22, .31, .07, 1.02], recoil: [.13, .15, -.06, 1], hold: .30, settle: .55 },
  'monster-green': { back: [-.16, .15, -.16, 1.05], reach: [.45, 0, .28, .83], recoil: [.36, 0, .32, .85], hold: .23, settle: .53 },
  'monster-purple': { back: [.08, 0, .16, .94], reach: [.16, .02, .10, 1.02], recoil: [-.30, .05, -.24, .96], hold: .14, settle: .48 },
}

export function strikeTiming(skin: Skin, move: Strike) {
  const cfg = CHARACTERS[skin]
  const special = move === 'special'
  const impact = (cfg.impactMs?.[move] ?? 340) / 1000
  const flight = cfg.projectile ? (special ? 1.3 : .65) : .12
  const release = impact - flight
  const follow = release + style[skin].hold * (special ? 1.5 : 1)
  const end = follow + style[skin].settle * (special ? 1.22 : 1)
  return { release, impact, flight, follow, end }
}

export function sampleStrike(skin: Skin, move: Strike, time: number) {
  const { release, follow, end } = strikeTiming(skin, move)
  const wind = release * .62
  const recoilAt = follow + (end - follow) * .32
  const { back, reach, recoil } = style[skin]
  const keys: [number, Key][] = [[0, stand], [wind, back], [release, reach], [follow, reach], [recoilAt, recoil], [end, stand]]
  let i = 1
  while (i < keys.length - 1 && time > keys[i][0]) i++
  const [a, start] = keys[i - 1], [b, finish] = keys[i]
  const t = Math.min(1, Math.max(0, (time - a) / (b - a)))
  const k = t * t * (3 - 2 * t)
  const mix = (j: number) => start[j] + (finish[j] - start[j]) * k
  const power = move === 'special' ? 1.15 : 1
  const frame: Pose = time < release ? 'charge' : time < follow ? 'attack' : time < recoilAt + (end - recoilAt) * .45 ? 'recover' : 'guard'
  return { frame, dx: mix(0) * power, dy: mix(1) * power, lean: mix(2) * power, sy: mix(3), sx: 1 }
}
