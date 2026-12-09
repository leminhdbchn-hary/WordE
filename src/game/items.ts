// Danh sách "mục học" chung cho cả hai khóa, dùng cho chế độ Học và trang tiến độ.
import type { Course, Level } from './types'
import { WORDS } from './vocab'
import { workplace } from './workplace'
import { dueIds } from './review'
import { learnedIds } from './progress'

export interface LearnItem {
  /** khóa nhận diện, trùng với Question.word.word */
  id: string
  en: string
  vi: string
  /** câu ví dụ (từ vựng) */
  example?: string
  /** tình huống (công sở) */
  context?: string
  pos?: string
  topic: string
}

export function learnItems(course: Course, level: Level): LearnItem[] {
  if (course === 'workplace') {
    return workplace[level].flatMap((g) => g.lines.map(([situation, en, vi]) => ({ id: en, en, vi, context: situation, topic: g.topic })))
  }
  return WORDS.filter((w) => w.level === level).map((w) => ({ id: w.word, en: w.word, vi: w.vi, example: w.example, pos: w.pos, topic: w.topic }))
}

/** Lượt học: mục đến hạn ôn trước, rồi mục chưa học theo thứ tự bài (tối đa n) */
export function nextBatch(course: Course, level: Level, n = 8): { items: LearnItem[]; review: number } {
  const all = learnItems(course, level)
  const due = dueIds()
  const learned = learnedIds()
  const rev = all.filter((i) => due.has(i.id)).slice(0, Math.floor(n / 2))
  const fresh = all.filter((i) => !learned.has(i.id) && !due.has(i.id)).slice(0, n - rev.length)
  return { items: [...rev, ...fresh], review: rev.length }
}

export function levelProgress(course: Course, level: Level) {
  const all = learnItems(course, level)
  const learned = learnedIds()
  return { total: all.length, learned: all.filter((i) => learned.has(i.id)).length }
}
