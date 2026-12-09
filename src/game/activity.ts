// Nhật ký học theo ngày (lưu trên máy): điểm học (XP), mục tiêu ngày, chuỗi ngày liên tiếp đạt mục tiêu.
// XP: trả lời đúng 1 · học mục mới 2 · nói đạt 1 · xong một đoạn hội thoại 5
const KEY = 'wd-activity-v1'

export interface DayLog { xp: number; answered: number; correct: number; learned: number; spoke: number; dialogs: number; goal: number }
interface Store { goal: number; days: Record<string, DayLog> }
export const GOALS = [
  { xp: 10, name: 'Thong thả', desc: 'khoảng 5 phút' },
  { xp: 20, name: 'Đều đặn', desc: 'khoảng 10 phút' },
  { xp: 40, name: 'Chăm chỉ', desc: 'khoảng 20 phút' },
] as const

export const dayKey = (t = Date.now()) => {
  const d = new Date(t)
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}
function load(): Store {
  try { const s = JSON.parse(localStorage.getItem(KEY) || 'null'); if (s && s.days) return s } catch { /* hỏng thì làm lại */ }
  return { goal: 20, days: {} }
}
function save(s: Store) {
  try { localStorage.setItem(KEY, JSON.stringify(s)) } catch { /* bỏ qua */ }
  try { window.dispatchEvent(new Event('wd-activity')) } catch { /* không có window khi chạy test */ }
}
const blank = (goal: number): DayLog => ({ xp: 0, answered: 0, correct: 0, learned: 0, spoke: 0, dialogs: 0, goal })

type Kind = 'answer' | 'correct' | 'learned' | 'spoke' | 'dialog'
const XP: Record<Kind, number> = { answer: 0, correct: 1, learned: 2, spoke: 1, dialog: 5 }

export function logActivity(kind: Kind, now = Date.now()) {
  const s = load()
  const k = dayKey(now)
  const d = s.days[k] ?? blank(s.goal)
  d.xp += XP[kind]
  if (kind === 'answer' || kind === 'correct') d.answered++
  if (kind === 'correct') d.correct++
  if (kind === 'learned') d.learned++
  if (kind === 'spoke') d.spoke++
  if (kind === 'dialog') d.dialogs++
  s.days[k] = d
  save(s)
}

export function setGoal(xp: number, now = Date.now()) {
  const s = load()
  s.goal = xp
  const k = dayKey(now)
  if (s.days[k]) s.days[k].goal = xp
  save(s)
}

const met = (d?: DayLog) => !!d && d.xp >= d.goal

export interface Summary { goal: number; today: DayLog; streak: number; best: number; days: { key: string; log?: DayLog }[]; totalXp: number; activeDays: number }

/** Chuỗi = số ngày liên tiếp đạt mục tiêu, tính đến hôm nay (hôm nay chưa đạt thì tính đến hôm qua). */
export function summary(nDays = 14, now = Date.now()): Summary {
  const s = load()
  const dayAt = (i: number) => dayKey(now - i * 86400000)
  const todayKey = dayAt(0)
  let streak = 0
  for (let i = met(s.days[todayKey]) ? 0 : 1; met(s.days[dayAt(i)]); i++) streak++
  // chuỗi dài nhất từ trước tới nay
  const keys = Object.keys(s.days).filter((k) => met(s.days[k])).sort()
  let best = 0, run = 0, prev = ''
  for (const k of keys) {
    const p = new Date(k + 'T12:00:00'); p.setDate(p.getDate() - 1)
    run = prev === dayKey(p.getTime()) ? run + 1 : 1
    best = Math.max(best, run); prev = k
  }
  const days = Array.from({ length: nDays }, (_, j) => { const key = dayAt(nDays - 1 - j); return { key, log: s.days[key] } })
  const all = Object.values(s.days)
  return { goal: s.goal, today: s.days[todayKey] ?? blank(s.goal), streak, best: Math.max(best, streak), days,
    totalXp: all.reduce((a, d) => a + d.xp, 0), activeDays: all.filter((d) => d.xp > 0).length }
}

// ---- Sao lưu / chuyển máy: gói mọi dữ liệu học (wd-*) thành một đoạn mã ----
const BACKUP_KEYS = ['wd-activity-v1', 'wd-progress-v1', 'wd-review-v1', 'wd-dialog-v1']
export function exportBackup(): string {
  const o: Record<string, string> = {}
  for (const k of BACKUP_KEYS) { const v = localStorage.getItem(k); if (v) o[k] = v }
  return 'WD1.' + btoa(unescape(encodeURIComponent(JSON.stringify(o))))
}
export function importBackup(code: string): boolean {
  try {
    const t = code.trim()
    if (!t.startsWith('WD1.')) return false
    const o = JSON.parse(decodeURIComponent(escape(atob(t.slice(4))))) as Record<string, string>
    const keys = Object.keys(o).filter((k) => BACKUP_KEYS.includes(k))
    if (!keys.length) return false
    for (const k of keys) { JSON.parse(o[k]); localStorage.setItem(k, o[k]) }
    save(load())
    return true
  } catch { return false }
}
