// Ôn ngắt quãng (kiểu hộp Leitner), lưu ngay trên máy:
// câu trả lời sai được hỏi lại sau 1 ngày; trả lời đúng khi ôn thì giãn ra 3 rồi 7 ngày, đúng lần nữa thì coi như đã thuộc.
import { markLearned, markMastered } from './progress'
import { logActivity } from './activity'

const KEY = 'wd-review-v1'
const DAY = 86400000
const STEPS = [1, 3, 7]

type Item = { box: number; due: number }
type Store = Record<string, Item>

function load(): Store {
  try { return JSON.parse(localStorage.getItem(KEY) || '{}') as Store } catch { return {} }
}
function save(s: Store) { try { localStorage.setItem(KEY, JSON.stringify(s)) } catch { /* bộ nhớ đầy hoặc bị chặn */ } }

/** Ghi kết quả một câu. Trả về số ngày đến lần ôn kế tiếp (null = không cần ôn). */
export function recordResult(id: string, correct: boolean, now = Date.now()): number | null {
  logActivity(correct ? 'correct' : 'answer', now)
  const s = load()
  const it = s[id]
  if (!correct) { s[id] = { box: 0, due: now + STEPS[0] * DAY }; save(s); return STEPS[0] }
  if (!it) return null
  if (it.due > now) return Math.ceil((it.due - now) / DAY) // trả lời đúng nhưng chưa đến hạn: giữ nguyên lịch
  const box = it.box + 1
  if (box >= STEPS.length) { delete s[id]; save(s); markMastered(id, now); return null }
  s[id] = { box, due: now + STEPS[box] * DAY }
  save(s)
  return STEPS[box]
}

/** Đưa mục vừa học vào lịch ôn: ôn lần đầu vào ngày mai */
export function scheduleNew(id: string, now = Date.now()) {
  const s = load()
  if (markLearned(id, now)) logActivity('learned', now)
  if (!s[id]) { s[id] = { box: 0, due: now + STEPS[0] * DAY }; save(s) }
}

/** Các câu đến hạn ôn */
export function dueIds(now = Date.now()): Set<string> {
  const s = load()
  return new Set(Object.keys(s).filter((k) => s[k].due <= now))
}

export function reviewCount(): { due: number; total: number } {
  const s = load()
  const now = Date.now()
  const keys = Object.keys(s)
  return { due: keys.filter((k) => s[k].due <= now).length, total: keys.length }
}
