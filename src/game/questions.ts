import type { Level, Question, QuestionKind, Word } from './types'
import type { Course } from './types'
import { workplace } from './workplace'
import { WORDS } from './vocab'
import { dueIds } from './review'
import { learnedIds, masteredIds } from './progress'
import { canRecognize } from '../recognize'
import type { OfficeKind } from './types'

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
const wordRe = (word: string) => new RegExp(`\\b${word.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`, 'i')
export function blankOut(sentence: string, word: string): string {
  return sentence.replace(wordRe(word), BLANK)
}
/** câu ví dụ có chứa đúng nguyên dạng từ/cụm từ để đục lỗ không */
export const canBlank = (w: Word) => !!w.example && wordRe(w.word).test(w.example)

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
    case 'say':
      // nói từ tiếng Anh; các đáp án chỉ dùng khi không nói được
      return { kind, word, prompt: word.vi, options: english(), answer: word.word }
  }
}

/** Chọn dạng câu: dịch 2 chiều luôn có; điền chỗ trống khi từ có câu ví dụ; nghe khi máy đọc được. */
export function pickKind(word: Word, canSpeak: boolean, rnd = Math.random): QuestionKind {
  const kinds: [QuestionKind, number][] = [['en-vi', 3], ['vi-en', 3]]
  if (canBlank(word)) kinds.push(['fill', 3])
  if (canSpeak) kinds.push(['listen', 2])
  if (canRecognize()) kinds.push(['say', 2])
  const total = kinds.reduce((s, [, w]) => s + w, 0)
  let r = rnd() * total
  for (const [k, w] of kinds) { if ((r -= w) < 0) return k }
  return 'en-vi'
}

/** 80% câu ở trình độ đã chọn, 20% ở trình độ thấp hơn một bậc; không lặp từ trong một trận */
export function makeMatch(level: Level, count: number, canSpeak = false, rnd = Math.random): Question[] {
  const due = dueIds()
  // từ đến hạn ôn (tối đa 5) được đưa lên đầu
  const mainAll = shuffle(WORDS.filter((w) => w.level === level), rnd)
  const dueWords = mainAll.filter((w) => due.has(w.word)).slice(0, 5)
  // sau đó là từ đã học (chưa thuộc hẳn), cuối cùng mới tới từ chưa học
  const learned = learnedIds(), mastered = masteredIds()
  const rank = (w: Word) => (learned.has(w.word) && !mastered.has(w.word) ? 0 : learned.has(w.word) ? 1 : 2)
  const rest = mainAll.filter((w) => !dueWords.includes(w)).sort((a, b) => rank(a) - rank(b))
  const main = [...dueWords, ...rest]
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

/** Phần đọc thành tiếng của câu người kia nói (bỏ phần mô tả trong ngoặc) */
export function spoken(hear: string): string {
  return hear.replace(/\([^)]*\)/g, '').trim()
}

/** Chia câu thành 3–6 cụm từ để sắp xếp */
export function chunkSentence(sentence: string): string[] {
  const words = sentence.split(/\s+/).filter(Boolean)
  if (words.length <= 3) return words
  const n = Math.max(3, Math.min(6, Math.round(words.length / 2)))
  const out: string[] = []
  let i = 0
  for (let k = 0; k < n; k++) {
    const size = Math.round((words.length - i) / (n - k))
    out.push(words.slice(i, i + size).join(' '))
    i += size
  }
  return out.filter(Boolean)
}

function pickOfficeKind(audio: boolean, rnd: () => number): OfficeKind {
  const kinds: [OfficeKind, number][] = [['workplace', 3], ['polite', 2], ['order', 2]]
  if (audio) kinds.push(['reply', 3])
  if (canRecognize()) kinds.push(['say', 2])
  const total = kinds.reduce((s, [, w]) => s + w, 0)
  let r = rnd() * total
  for (const [k, w] of kinds) { if ((r -= w) < 0) return k }
  return 'workplace'
}

export function makeCourseMatch(course: Course, level: Level, count: number, audio: boolean, rnd = Math.random): Question[] {
  if (course === 'general') return makeMatch(level, count, audio, rnd)
  const due = dueIds()
  const learned = learnedIds(), mastered = masteredIds()
  // ưu tiên: câu đến hạn ôn, rồi câu đã học (chưa thuộc), rồi mỗi tình huống còn lại một câu
  const groups = shuffle(workplace[level], rnd)
  const all = groups.flatMap((g) => g.lines.map((line) => ({ g, line })))
  const picks: { g: (typeof groups)[number]; line: (typeof all)[number]['line'] }[] = []
  const used = new Set<string>()
  const take = (p: (typeof all)[number]) => { if (picks.length < count && !used.has(p.line[1])) { used.add(p.line[1]); picks.push(p) } }
  shuffle(all.filter((p) => due.has(p.line[1])), rnd).forEach(take)
  shuffle(all.filter((p) => learned.has(p.line[1]) && !mastered.has(p.line[1])), rnd).forEach(take)
  for (const g of groups) if (!picks.some((p) => p.g === g)) take({ g, line: g.lines[Math.floor(rnd() * g.lines.length)] })
  shuffle(all, rnd).forEach(take)
  const qs = picks.slice(0, count).map(({ g, line }): Question => {
    const [situation, answer, vi, hear, blunt] = line
    const base = { office: true, answer, can: g.can, word: { word: answer, vi, topic: g.topic, level } }
    let kind = pickOfficeKind(audio, rnd)
    if (kind === 'reply' && !spoken(hear)) kind = 'workplace'
    const all = shuffle(g.lines.map((l) => l[1]), rnd)
    switch (kind) {
      case 'reply': return { ...base, kind, prompt: hear, hear, options: all }
      case 'say': return { ...base, kind, prompt: situation, options: all }
      case 'polite': return { ...base, kind, prompt: situation, options: shuffle([answer, blunt], rnd) }
      case 'order': {
        const chunks = chunkSentence(answer)
        let mixed = shuffle(chunks, rnd)
        for (let t = 0; t < 5 && mixed.join(' ') === answer; t++) mixed = shuffle(chunks, rnd)
        // đáp án sai dùng cho máy và để hiện khi lộ đáp án
        const wrong = new Set<string>()
        for (let t = 0; t < 20 && wrong.size < 3; t++) { const w = shuffle(chunks, rnd).join(' '); if (w !== answer) wrong.add(w) }
        return { ...base, kind, prompt: situation, chunks: mixed, options: [answer, ...wrong] }
      }
      default: return { ...base, kind: 'workplace', prompt: situation, options: all }
    }
  })
  return shuffle(qs, rnd)
}
