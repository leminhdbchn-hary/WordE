import type { Level } from '../types'
import type { Dialogue } from './types'
import { logActivity } from '../activity'
import { A1 } from './A1'
import { A2 } from './A2'
import { B1 } from './B1'
import { B2 } from './B2'
import { C1 } from './C1'
export type { Dialogue }
export const DIALOGUES: Record<Level, Dialogue[]> = { A1, A2, B1, B2, C1 }

const KEY = 'wd-dialog-v1'
export function dialogScores(): Record<string, number> {
  try { return JSON.parse(localStorage.getItem(KEY) || '{}') } catch { return {} }
}
export function saveDialogScore(id: string, score: number) {
  logActivity('dialog')
  const s = dialogScores()
  if (!(id in s) || score > s[id]) { s[id] = score; try { localStorage.setItem(KEY, JSON.stringify(s)) } catch { /* bỏ qua */ } }
}
