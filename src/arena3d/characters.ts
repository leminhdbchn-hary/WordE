/**
 * CẤU HÌNH NHÂN VẬT 3D
 * ---------------------------------------------------------------
 * Muốn thay nhân vật tạm bằng mô hình của bạn:
 *  1. Chép file .glb vào thư mục public/models/, rồi chạy `npm run models` để tạo bản .glb.txt
 *  2. Sửa `url` của nhân vật đó thành 'models/knight.glb.txt'
 *  3. Sửa `clips` cho đúng tên các chuyển động trong file (xem hướng dẫn)
 *  4. Xóa dòng `tint` (chỉ dùng để tô màu cho nhân vật tạm)
 *  5. Chỉnh `scale` nếu nhân vật quá to/nhỏ, `turn` nếu nhân vật quay sai hướng
 */
import type { HeroId } from '../game/types'

export type Move = 'idle' | 'attack' | 'hit' | 'death' | 'victory' | 'special'

/** Nhân vật 2D: một ảnh PNG/WebP nền trong suốt, chuyển động do code tạo ra */
export interface Sprite2D {
  /** Đường dẫn ảnh, tính từ thư mục public/ */
  url: string
  /** Chiều cao trên sân (nhân vật 3D cao khoảng 1,8) */
  height: number
  /** Vị trí tay/đầu gậy trên ảnh, tính theo tỉ lệ [ngang, dọc] từ góc trên bên trái (0..1) */
  hand?: [number, number]
  /** Vị trí bàn tay xòe (phía đối thủ) — nơi ra chưởng */
  palm?: [number, number]
}

export interface CharacterModel {
  /** Nếu có: dùng ảnh 2D thay cho mô hình 3D (bỏ qua url/clips/scale) */
  sprite?: Sprite2D
  /** Đường dẫn file .glb, tính từ thư mục public/ */
  url: string
  /** Tên chuyển động trong file .glb ứng với từng hành động của game */
  clips: Record<Move, string>
  /** Phóng to/thu nhỏ để nhân vật cao khoảng 1,8 đơn vị */
  scale: number
  /** Xoay thêm (độ) nếu mô hình không quay mặt về phía trước (+Z) */
  turn?: number
  /** Tô màu lớp vật liệu có tên này (chỉ cho nhân vật tạm) */
  tint?: { material: string; color: string }
  /** Làm sáng màu nhân vật (1 = giữ nguyên, 1.4 = sáng hơn 40%) */
  brightness?: number
  /** Khoảng lao lên phía đối thủ khi đánh (robot 1.1; pháp sư chỉ bước nhẹ) */
  lunge?: number
  /** Tốc độ phát từng chuyển động (1 = gốc) */
  speed?: Partial<Record<Move, number>>
  /** Mili-giây từ lúc ra đòn đến lúc trúng đối thủ */
  impactMs?: { attack: number; special: number }
  /** Màu quả cầu phép bay sang đối thủ (bỏ trống = đánh tay không) */
  projectile?: string
  /** Màu vệt chém / hiệu ứng cho nhân vật đánh gần */
  fx?: string
}

// Nhân vật tạm: "RobotExpressive" của Quaternius (Tomás Laulhé), giấy phép CC0.
const ROBOT_CLIPS: Record<Move, string> = {
  idle: 'Idle', attack: 'Punch', hit: 'No', death: 'Death', victory: 'Dance', special: 'Jump',
}

// Tên chuyển động trong các file .glb ghép từ Mixamo
const MIXAMO_CLIPS: Record<Move, string> = {
  idle: 'Idle', attack: 'Attack', hit: 'Hit', death: 'Death', victory: 'Victory', special: 'Special',
}

const NONE = { url: '', clips: ROBOT_CLIPS, scale: 1 }

/** Mô hình 3D pháp sư (Meshy + Mixamo) */
export const MAGE_3D: CharacterModel = { url: 'models/mage.glb.txt', clips: MIXAMO_CLIPS, scale: 1.35, brightness: 1.1,
  lunge: 0.3, speed: { attack: 1.3, special: 1.35, hit: 1.25, victory: 1 },
  impactMs: { attack: 600, special: 1000 }, projectile: '#7ff0ff' }

/** Ông pháp sư râu trắng 2D (ảnh của Minh) — đang cất, muốn dùng thì gán vào `mage` ở dưới */
export const WIZARD_2D: CharacterModel = { ...NONE, sprite: { url: 'sprites/wizard.webp', height: 1.8, hand: [0.052, 0.22], palm: [0.965, 0.43] }, lunge: 0.35, impactMs: { attack: 680, special: 1000 }, projectile: '#8f7bff' }

export const CHARACTERS: Record<HeroId, CharacterModel> = {
  // Hiệp sĩ Lá Chắn: ảnh 2D của Minh, lao lên chém
  knight: { ...NONE, sprite: { url: 'sprites/knight.webp', height: 1.6, hand: [0.06, 0.16] }, lunge: 0.9, impactMs: { attack: 340, special: 520 }, fx: '#ffd36b' },
  axe: { url: 'models/robot.glb.txt', clips: ROBOT_CLIPS, scale: 0.5, tint: { material: 'Main', color: '#FF8A65' } },
  // Phù thủy Tím: ảnh 2D của Minh, bắn phép
  ninja: { ...NONE, sprite: { url: 'sprites/witch.webp', height: 1.75, hand: [0.035, 0.28], palm: [0.96, 0.45] }, lunge: 0.35, impactMs: { attack: 640, special: 950 }, projectile: '#e48bff' },
  // Pháp sư Tinh Tú: mô hình 3D của Minh (Meshy + Mixamo)
  mage: MAGE_3D,
}
