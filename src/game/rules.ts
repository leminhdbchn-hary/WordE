import type { BotLevel, HeroId, Level } from './types'

export const MAX_HP = 100
export const QUESTIONS_PER_MATCH = 15
export const SECONDS_PER_QUESTION = 10
export const REVEAL_MS = 1500
export const COMBO_BOOST_AT = 3
export const COMBO_MULTIPLIER = 1.5
export const SPECIAL_AT = 5

export const LEVELS: { code: Level; name: string; desc: string; ready: boolean }[] = [
  { code: 'A1', name: 'Mới bắt đầu', desc: 'Từ quen thuộc hằng ngày', ready: true },
  { code: 'A2', name: 'Sơ cấp', desc: 'Giao tiếp đơn giản', ready: true },
  { code: 'B1', name: 'Trung cấp', desc: 'Học tập, công việc', ready: true },
  { code: 'B2', name: 'Trung cao cấp', desc: 'Đọc báo, thảo luận', ready: true },
  { code: 'C1', name: 'Cao cấp', desc: 'Học thuật, chuyên sâu', ready: true },
]

export interface Hero {
  id: HeroId
  name: string
  passive: string
  special: string
  color: string
}

export const HEROES: Hero[] = [
  { id: 'knight', name: 'Hiệp sĩ Lá Chắn', passive: 'Nhận ít hơn 15% sát thương', special: 'Giơ khiên: chặn trọn đòn kế tiếp', color: '#7FB2FF' },
  { id: 'axe', name: 'Sát thủ Áo Choàng', passive: 'Gây thêm 15% sát thương', special: 'Đâm xuyên: một đòn 25 sát thương', color: '#FF8A65' },
  { id: 'ninja', name: 'Phù thủy Tím', passive: 'Mốc "nhanh" nới lên 4 giây', special: 'Song phép: 2 đòn, mỗi đòn 10', color: '#C79BFF' },
  { id: 'mage', name: 'Pháp sư Tinh Tú', passive: 'Hồi 2 máu mỗi câu đúng', special: 'Tiên tri: bỏ 2 đáp án sai trong 2 câu, gây 10 sát thương', color: '#5FD4B0' },
]

export const heroById = (id: HeroId) => HEROES.find((h) => h.id === id)!

export const BOTS: Record<BotLevel, { name: string; accuracy: number; minS: number; maxS: number; scoreMult: number }> = {
  easy: { name: 'Dễ', accuracy: 0.55, minS: 5, maxS: 8, scoreMult: 0.7 },
  mid: { name: 'Vừa', accuracy: 0.7, minS: 3, maxS: 6, scoreMult: 1 },
  hard: { name: 'Khó', accuracy: 0.85, minS: 2, maxS: 4, scoreMult: 1.5 },
}

export const KIND_LABEL: Record<'en-vi' | 'vi-en' | 'fill' | 'listen', string> = {
  'en-vi': 'Anh → Việt', 'vi-en': 'Việt → Anh', fill: 'Điền chỗ trống', listen: 'Nghe chọn từ',
}
