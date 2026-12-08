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

/** Bộ tư thế 2D: mỗi tư thế là một ảnh "<tên>-<tư thế>.webp" */
export type Pose = 'idle' | 'charge' | 'attack' | 'hit' | 'victory' | 'defeat' | 'guard' | 'recover'
export const POSES: Pose[] = ['idle', 'charge', 'attack', 'hit', 'victory', 'defeat', 'guard', 'recover']

/** Nhân vật 2D: ảnh nền trong suốt; chuyển động do code tạo ra, có bộ tư thế thì đổi ảnh theo động tác */
export interface Sprite2D {
  /** Ảnh đơn (vd 'sprites/knight.webp') hoặc tiền tố bộ tư thế (vd 'sprites/witch' → sprites/witch-idle.webp ...) */
  url: string
  /** true: `url` là tiền tố bộ tư thế chiến đấu */
  poses?: boolean
  /** Chiều cao trên sân (nhân vật 3D cao khoảng 1,8) */
  height: number
  /** Vị trí tay/đầu gậy trên ảnh, tính theo tỉ lệ [ngang, dọc] từ góc trên bên trái (0..1) */
  hand?: [number, number]
  /** Vị trí bàn tay xòe (phía đối thủ) — nơi ra chưởng */
  palm?: [number, number]
}

export interface CharacterModel {
  /** Chiều cao trên sân (mô hình 3D tự co giãn cho bằng chiều cao này) */
  height?: number
  /** Chiêu đặc biệt hiện hình: rồng hoặc phượng hoàng bay tới đối thủ */
  beast?: 'dragon' | 'phoenix'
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

/** Mọi nhân vật cao bằng nhau trên sân (đơn vị cảnh 3D) */
export const FIGHTER_HEIGHT = 1.8

/** Ngoài các anh hùng, máy có thể mặc "áo" quái vật */
export type Skin = HeroId | 'monster-green' | 'monster-purple'
export const MONSTERS: Skin[] = ['monster-green', 'monster-purple']

/** Mô hình 3D pháp sư (Meshy + Mixamo) */
export const MAGE_3D: CharacterModel = { url: 'models/mage.glb.txt', clips: MIXAMO_CLIPS, scale: 1.35, height: FIGHTER_HEIGHT * 1.12, brightness: 1.1,
  lunge: 0.3, speed: { attack: 1.3, special: 1.35, hit: 1.25, victory: 1 },
  impactMs: { attack: 1000, special: 1800 }, projectile: '#7ff0ff', beast: 'phoenix' }

const H = FIGHTER_HEIGHT * 1.08 // ảnh có khoảng trống cho hiệu ứng nên cao hơn một chút

/** Ông pháp sư râu trắng 2D (bộ tư thế của Minh) — đang cất, muốn dùng thì gán vào `mage` ở dưới */
export const WIZARD_2D: CharacterModel = { ...NONE, sprite: { url: 'sprites/wizard', poses: true, height: H, hand: [0.16, 0.18], palm: [0.85, 0.42] },
  lunge: 0.3, impactMs: { attack: 1000, special: 1800 }, projectile: '#c78bff', beast: 'phoenix' }

export const CHARACTERS: Record<Skin, CharacterModel> = {
  // Hiệp sĩ Lá Chắn: ảnh 2D của Minh, lao lên chém
  knight: { ...NONE, sprite: { url: 'sprites/knight', poses: true, height: H, hand: [0.60, 0.53] }, lunge: 0.9, impactMs: { attack: 340, special: 520 }, fx: '#ffd36b' },
  // Sát thủ Áo Choàng: bộ tư thế của Minh, lao lên chém dao
  axe: { ...NONE, sprite: { url: 'sprites/assassin', poses: true, height: H, hand: [0.15, 0.25] }, lunge: 0.95, impactMs: { attack: 360, special: 560 }, fx: '#c99bff' },
  // Phù thủy Tím (Phù thủy rừng): bộ tư thế của Minh, ra chưởng lá xanh
  ninja: { ...NONE, sprite: { url: 'sprites/witch', poses: true, height: H, hand: [0.1, 0.2], palm: [0.88, 0.38] },
    lunge: 0.3, impactMs: { attack: 1000, special: 1800 }, projectile: '#9dff6b', beast: 'dragon' },
  // Pháp sư Tinh Tú dùng bộ tư thế theo chân dung ở màn chọn nhân vật.
  mage: { ...NONE, sprite: { url: 'sprites/moonwitch', poses: true, height: H, hand: [0.16, 0.25], palm: [0.78, 0.46] },
    lunge: 0.3, impactMs: MAGE_3D.impactMs, projectile: MAGE_3D.projectile, beast: MAGE_3D.beast },
  // Quái vật cho chế độ đấu với máy
  'monster-green': { ...NONE, sprite: { url: 'sprites/monster-green', poses: true, height: H * 1.05, hand: [0.24, 0.6], palm: [0.86, 0.55] },
    lunge: 0.35, impactMs: { attack: 1000, special: 1800 }, projectile: '#a6ff4d', beast: 'dragon' },
  'monster-purple': { ...NONE, sprite: { url: 'sprites/monster-purple', poses: true, height: H * 0.98, hand: [0.12, 0.65], palm: [0.85, 0.6] },
    lunge: 0.35, impactMs: { attack: 1000, special: 1800 }, projectile: '#d78bff', beast: 'phoenix' },
}

/** Nhịp bước chờ (giây), độ dài bước và độ hạ trọng tâm trên sân. */
export const FOOTWORK: Record<Skin, { period: number; stride: number; dip: number }> = {
  knight: { period: 4.3, stride: 0.18, dip: 0.035 },
  axe: { period: 3.5, stride: 0.32, dip: 0.065 },
  ninja: { period: 5.0, stride: 0.12, dip: 0.018 },
  mage: { period: 5.4, stride: 0.10, dip: 0.015 },
  'monster-green': { period: 4.1, stride: 0.22, dip: 0.05 },
  'monster-purple': { period: 4.7, stride: 0.25, dip: 0.04 },
}
