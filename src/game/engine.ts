import type { Answer, BotLevel, Fighter, HeroId } from './types'
import {
  BOTS, COMBO_BOOST_AT, COMBO_MULTIPLIER, MAX_HP, SECONDS_PER_QUESTION, SPECIAL_AT,
} from './rules'

export function newFighter(hero: HeroId): Fighter {
  return { hero, hp: MAX_HP, combo: 0, bestCombo: 0, specialReady: false, shield: false, prophecyLeft: 0, score: 0, correct: 0, totalTimeMs: 0 }
}

/** Sát thương gốc theo tốc độ: 12 / 10 / 8. Ninja được tính "nhanh" tới 4 giây. */
export function baseDamage(hero: HeroId, timeMs: number): number {
  const fast = hero === 'ninja' ? 4000 : 3000
  if (timeMs <= fast) return 12
  if (timeMs <= 6000) return 10
  return 8
}

/** Áp nội tại của người đánh và người nhận. */
export function finalDamage(raw: number, attacker: HeroId, defender: HeroId): number {
  let d = raw
  if (attacker === 'axe') d *= 1.15
  if (defender === 'knight') d *= 0.85
  return Math.round(d)
}

export interface HitEvent { by: 'me' | 'bot'; amount: number; blocked: boolean; label: string }

/** Một đòn đánh vào target; khiên chặn trọn một đòn. Trả về target mới và sự kiện. */
export function hit(target: Fighter, attacker: HeroId, raw: number, by: 'me' | 'bot', label: string): [Fighter, HitEvent] {
  if (target.shield) return [{ ...target, shield: false }, { by, amount: 0, blocked: true, label: 'Khiên chặn!' }]
  const amount = finalDamage(raw, attacker, target.hero)
  return [{ ...target, hp: Math.max(0, target.hp - amount) }, { by, amount, blocked: false, label }]
}

export function scoreFor(timeMs: number, comboAfter: number): number {
  const secondsLeft = Math.max(0, Math.floor((SECONDS_PER_QUESTION * 1000 - timeMs) / 1000))
  return 100 + Math.min(50, secondsLeft * 5) + 20 * comboAfter
}

/** Cập nhật combo, điểm, hồi máu cho một người sau khi trả lời. */
export function applyAnswer(f: Fighter, a: Answer): Fighter {
  const t = a.timeMs ?? SECONDS_PER_QUESTION * 1000
  if (!a.correct) return { ...f, combo: 0, totalTimeMs: f.totalTimeMs + t }
  const combo = f.combo + 1
  return {
    ...f,
    combo,
    bestCombo: Math.max(f.bestCombo, combo),
    correct: f.correct + 1,
    score: f.score + scoreFor(t, combo),
    totalTimeMs: f.totalTimeMs + t,
    hp: f.hero === 'mage' ? Math.min(MAX_HP, f.hp + 2) : f.hp,
    specialReady: f.specialReady || combo % SPECIAL_AT === 0,
  }
}

export function attackRaw(f: Fighter, timeMs: number): number {
  const base = baseDamage(f.hero, timeMs)
  return f.combo >= COMBO_BOOST_AT ? base * COMBO_MULTIPLIER : base
}

export interface RoundResult { me: Fighter; bot: Fighter; events: HitEvent[] }

/** Giải quyết một câu: cả hai cập nhật, ai đúng thì đánh, ai nhanh đánh trước; gục thì không đánh lại. */
export function resolveRound(me: Fighter, bot: Fighter, myA: Answer, botA: Answer, teamBattle = false): RoundResult {
  let m = applyAnswer(me, myA)
  let b = applyAnswer(bot, botA)
  const events: HitEvent[] = []
  const attackers: { who: 'me' | 'bot'; t: number }[] = []
  if (myA.correct && myA.timeMs !== null) attackers.push({ who: 'me', t: myA.timeMs })
  if (botA.correct && botA.timeMs !== null) attackers.push({ who: 'bot', t: botA.timeMs })
  if (teamBattle && !attackers.length) {
    m = { ...m, hp: Math.max(0, m.hp - 8) }
    b = { ...b, hp: Math.max(0, b.hp - 8) }
  }
  const scale = teamBattle ? 2 : 1
  attackers.sort((x, y) => x.t - y.t)
  for (const a of attackers) {
    if (a.who === 'me') {
      if (m.hp <= 0) continue
      const [nb, ev] = hit(b, m.hero, attackRaw(m, a.t) * scale, 'me', m.combo >= COMBO_BOOST_AT ? 'Combo!' : '')
      b = nb; events.push(ev)
    } else {
      if (b.hp <= 0) continue
      const [nm, ev] = hit(m, b.hero, attackRaw(b, a.t) * scale, 'bot', b.combo >= COMBO_BOOST_AT ? 'Combo!' : '')
      m = nm; events.push(ev)
    }
  }
  return { me: m, bot: b, events }
}

/** Dùng chiêu đặc biệt. Trả về [người dùng, đối thủ, sự kiện]. */
export function castSpecial(user: Fighter, foe: Fighter, by: 'me' | 'bot'): [Fighter, Fighter, HitEvent[]] {
  if (!user.specialReady) return [user, foe, []]
  let u: Fighter = { ...user, specialReady: false }
  let f = foe
  const events: HitEvent[] = []
  const strike = (raw: number, label: string) => {
    const [nf, ev] = hit(f, u.hero, raw, by, label)
    f = nf; events.push(ev)
  }
  switch (u.hero) {
    case 'knight': u = { ...u, shield: true }; events.push({ by, amount: 0, blocked: false, label: 'Giơ khiên!' }); break
    case 'axe': strike(25, 'Đâm xuyên!'); break
    case 'ninja': strike(10, 'Song phép!'); if (f.hp > 0) strike(10, 'Song phép!'); break
    case 'mage': u = { ...u, prophecyLeft: 2 }; strike(10, 'Tiên tri!'); break
  }
  return [u, f, events]
}

/** Máy trả lời: đúng theo tỉ lệ, thời gian ngẫu nhiên trong khoảng của độ khó. */
export function botAnswer(level: BotLevel, rnd = Math.random): Answer {
  const b = BOTS[level]
  const timeMs = Math.round((b.minS + rnd() * (b.maxS - b.minS)) * 1000)
  return { correct: rnd() < b.accuracy, timeMs }
}

export type Outcome = 'win' | 'lose' | 'draw'
export function outcome(me: Fighter, bot: Fighter): Outcome {
  if (me.hp !== bot.hp) return me.hp > bot.hp ? 'win' : 'lose'
  if (me.score !== bot.score) return me.score > bot.score ? 'win' : 'lose'
  return 'draw'
}

export function finalScore(me: Fighter, result: Outcome, bot: BotLevel): number {
  return Math.round((me.score + (result === 'win' ? 200 : 0)) * BOTS[bot].scoreMult)
}
