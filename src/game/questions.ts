import type { Level, Question, QuestionKind, Word } from './types'
import type { Course } from './types'
import { workplace } from './workplace'
import { WORDS } from './words'

const LV: Record<Level, number> = { A1: 1, A2: 2, B1: 3, B2: 4, C1: 5 }
const parts = (w: Word) => new Set(w.vi.split(',').map((s) => s.trim()))
const overlaps = (a: Word, b: Word) => [...parts(a)].some((p) => parts(b).has(p))

export function shuffle<T>(arr: T[], rnd = Math.random): T[] {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

/**
 * 3 đáp án nhiễu: cùng loại từ, lệch tối đa 1 bậc, không trùng nghĩa, không trùng chữ.
 * Câu dịch nghĩa ưu tiên cùng chủ đề (dễ nhầm). Câu điền chỗ trống ưu tiên KHÁC chủ đề,
 * để giảm khả năng có hai từ cùng hợp nghĩa trong câu.
 */
export function pickDistractors(t: Word, pool: Word[] = WORDS, rnd = Math.random, preferSameTopic = true): Word[] {
  const ok = (w: Word) =>
    w.word !== t.word && w.pos === t.pos && Math.abs(LV[w.level] - LV[t.level]) <= 1 && !overlaps(w, t)
  const colour = (w: Word) => w.topic === 'Màu sắc'
  const same = shuffle(pool.filter((w) => ok(w) && w.topic === t.topic), rnd)
  const other = shuffle(pool.filter((w) => ok(w) && w.topic !== t.topic && !colour(w) && !colour(t)), rnd)
  const picked: Word[] = []
  for (const w of preferSameTopic ? [...same, ...other] : [...other, ...same]) {
    if (picked.length === 3) break
    if (picked.some((p) => p.word === w.word || p.vi === w.vi)) continue
    picked.push(w)
  }
  return picked
}

export const BLANK = '_____'
export function blankOut(sentence: string, word: string): string {
  const re = new RegExp(`\\b${word.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`, 'i')
  return sentence.replace(re, BLANK)
}

export function makeQuestion(word: Word, kind: QuestionKind, rnd = Math.random): Question {
  const d = pickDistractors(word, WORDS, rnd, kind !== 'fill')
  const english = () => shuffle([word.word, ...d.map((x) => x.word)], rnd)
  switch (kind) {
    case 'en-vi':
      return { kind, word, prompt: word.word, options: shuffle([word.vi, ...d.map((x) => x.vi)], rnd), answer: word.vi }
    case 'vi-en':
      return { kind, word, prompt: word.vi, options: english(), answer: word.word }
    case 'fill':
      return { kind, word, prompt: blankOut(word.example, word.word), options: english(), answer: word.word }
    case 'listen':
      return { kind, word, prompt: '', options: english(), answer: word.word }
  }
}

/** Chọn dạng câu: dịch 2 chiều luôn có; điền chỗ trống khi từ có câu ví dụ; nghe khi máy đọc được. */
export function pickKind(word: Word, canSpeak: boolean, rnd = Math.random): QuestionKind {
  const kinds: [QuestionKind, number][] = [['en-vi', 3], ['vi-en', 3]]
  if (word.example) kinds.push(['fill', 3])
  if (canSpeak) kinds.push(['listen', 2])
  const total = kinds.reduce((s, [, w]) => s + w, 0)
  let r = rnd() * total
  for (const [k, w] of kinds) { if ((r -= w) < 0) return k }
  return 'en-vi'
}

/** 80% câu ở trình độ đã chọn, 20% ở trình độ thấp hơn một bậc; không lặp từ trong một trận */
export function makeMatch(level: Level, count: number, canSpeak = false, rnd = Math.random): Question[] {
  const main = shuffle(WORDS.filter((w) => w.level === level), rnd)
  const lower = shuffle(WORDS.filter((w) => LV[w.level] === LV[level] - 1), rnd)
  const nLower = lower.length ? Math.round(count * 0.2) : 0
  const seen = new Set<string>()
  const chosen: Word[] = []
  for (const w of [...main.slice(0, count - nLower + 5), ...lower.slice(0, nLower + 5)]) {
    // tránh hai mục cùng chữ (ví dụ "patient" danh từ và tính từ) trong một trận
    if (seen.has(w.word)) continue
    seen.add(w.word)
    chosen.push(w)
  }
  const pick = [...chosen.filter((w) => w.level === level).slice(0, count - nLower), ...chosen.filter((w) => w.level !== level).slice(0, nLower)]
  return shuffle(pick, rnd).map((w) => makeQuestion(w, pickKind(w, canSpeak, rnd), rnd))
}

export function makeCourseMatch(course: Course, level: Level, count: number, audio: boolean, rnd = Math.random): Question[] {
  if (course === 'general') return makeMatch(level, count, audio, rnd)
  const groups = workplace[level].map(({ topic, lines }) =>
    shuffle(lines, rnd).map(([prompt, answer, vi]): Question => ({
      kind: 'workplace', prompt, answer, options: shuffle(lines.map(line => line[1]), rnd),
      word: { word: answer, vi, topic, level },
    }))
  )
  // Sample evenly across situations before shuffling their order in the match.
  const rounds = groups[0].flatMap((_, i) => shuffle(groups.map(group => group[i]), rnd))
  return shuffle(rounds.slice(0, count), rnd)
}
