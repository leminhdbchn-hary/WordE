import assert from 'node:assert'
import { test } from 'node:test'

const mem = new Map<string, string>()
;(globalThis as any).localStorage = { getItem: (k: string) => mem.get(k) ?? null, setItem: (k: string, v: string) => mem.set(k, v), removeItem: (k: string) => mem.delete(k) }
const { logActivity, summary, setGoal } = await import('../src/game/activity')
const DAY = 86400000
const now = new Date('2026-12-09T10:00:00').getTime()

test('chuỗi ngày: đếm ngày liên tiếp đạt mục tiêu, hôm nay chưa đạt thì tính đến hôm qua', () => {
  setGoal(10, now - 5 * DAY)
  for (const back of [4, 3, 2, 1]) for (let i = 0; i < (back === 3 ? 4 : 10); i++) logActivity('correct', now - back * DAY)
  // ngày -3 chỉ 4 điểm: không đạt → chuỗi tính từ hôm qua là 2 (ngày -2, -1)
  let s = summary(14, now)
  assert.equal(s.streak, 2)
  assert.equal(s.today.xp, 0)
  logActivity('learned', now); logActivity('dialog', now); logActivity('spoke', now); logActivity('correct', now); logActivity('correct', now)
  s = summary(14, now)
  assert.equal(s.today.xp, 2 + 5 + 1 + 2)
  assert.equal(s.streak, 3)
  assert.equal(s.best, 3)
  assert.equal(s.days.length, 14)
  assert.equal(s.days[13].log?.xp, 10)
})
