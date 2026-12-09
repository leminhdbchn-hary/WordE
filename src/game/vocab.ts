// Toàn bộ từ vựng: bảng gốc (words.ts, xuất từ Google Sheets) + từ bổ sung theo CEFR-J và cụm từ (wordsExtra.ts)
import { WORDS as BASE } from './words'
import { EXTRA_WORDS } from './wordsExtra'
import type { Word } from './types'

const seen = new Set(BASE.map((w) => w.word.toLowerCase()))
export const WORDS: Word[] = [...BASE, ...EXTRA_WORDS.filter((w) => !seen.has(w.word.toLowerCase()))]
