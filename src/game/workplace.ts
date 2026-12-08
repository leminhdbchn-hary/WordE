import type { Level } from './types'
import type { OfficeGroup } from './office/types'
import { A1 } from './office/A1'
import { A2 } from './office/A2'
import { B1 } from './office/B1'
import { B2 } from './office/B2'
import { C1 } from './office/C1'

// Khóa giao tiếp công sở song ngữ, viết riêng cho Word Duel, chia theo khung CEFR.
// Mỗi trình độ có 15 tình huống × 4 câu. Sửa nội dung trong src/game/office/<trình độ>.ts
export const workplace: Record<Level, OfficeGroup[]> = { A1, A2, B1, B2, C1 }
