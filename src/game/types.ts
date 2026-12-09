export type Level = 'A1' | 'A2' | 'B1' | 'B2' | 'C1'
export type Pos = 'n' | 'v' | 'adj' | 'adv' | 'phrase'
export interface Word { word: string; pos: Pos; vi: string; level: Level; topic: string; example: string }

export type Course = 'workplace' | 'general'
export type QuestionKind = 'en-vi' | 'vi-en' | 'fill' | 'listen' | 'say'
export type OfficeKind = 'workplace' | 'reply' | 'polite' | 'order' | 'say'
export interface Question {
  kind: QuestionKind | OfficeKind
  /** câu thuộc khóa giao tiếp công sở */
  office?: boolean
  /** câu người kia nói trước (dạng nghe và đáp) */
  hear?: string
  /** các cụm từ cần sắp xếp (dạng sắp xếp câu) */
  chunks?: string[]
  /** mục tiêu can-do CEFR của tình huống */
  can?: string
  word: Pick<Word, 'word' | 'vi' | 'level' | 'topic'>
  prompt: string
  options: string[]
  answer: string
}

export type HeroId = 'knight' | 'axe' | 'ninja' | 'mage'
export type BotLevel = 'easy' | 'mid' | 'hard'

export interface Fighter {
  hero: HeroId
  hp: number
  combo: number
  bestCombo: number
  specialReady: boolean
  shield: boolean
  prophecyLeft: number
  score: number
  correct: number
  totalTimeMs: number
}

/** Kết quả trả lời một câu: null = hết giờ */
export interface Answer { correct: boolean; timeMs: number | null }
