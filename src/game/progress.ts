// Tiến độ học, lưu trên máy: mục nào đã học (qua chế độ Học), mục nào đã thuộc (qua hết các lần ôn).
const KEY = 'wd-progress-v1'

export interface ProgressItem { learned: number; mastered?: number }
type Store = Record<string, ProgressItem>

function load(): Store {
  try { return JSON.parse(localStorage.getItem(KEY) || '{}') as Store } catch { return {} }
}
function save(s: Store) { try { localStorage.setItem(KEY, JSON.stringify(s)) } catch { /* bỏ qua */ } }

export function markLearned(id: string, now = Date.now()): boolean {
  const s = load()
  if (s[id]) return false
  s[id] = { learned: now }; save(s); return true
}
export function markMastered(id: string, now = Date.now()) {
  const s = load()
  s[id] = { learned: s[id]?.learned ?? now, mastered: now }
  save(s)
}
export function learnedIds(): Set<string> { return new Set(Object.keys(load())) }
export function masteredIds(): Set<string> { const s = load(); return new Set(Object.keys(s).filter((k) => s[k].mastered)) }
export function progressStore(): Store { return load() }
