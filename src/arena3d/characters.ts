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

export interface CharacterModel {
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
}

// Nhân vật tạm: "RobotExpressive" của Quaternius (Tomás Laulhé), giấy phép CC0.
const ROBOT_CLIPS: Record<Move, string> = {
  idle: 'Idle', attack: 'Punch', hit: 'No', death: 'Death', victory: 'Dance', special: 'Jump',
}

// Tên chuyển động trong các file .glb ghép từ Mixamo
const MIXAMO_CLIPS: Record<Move, string> = {
  idle: 'Idle', attack: 'Attack', hit: 'Hit', death: 'Death', victory: 'Victory', special: 'Special',
}

export const CHARACTERS: Record<HeroId, CharacterModel> = {
  knight: { url: 'models/robot.glb.txt', clips: ROBOT_CLIPS, scale: 0.5, tint: { material: 'Main', color: '#7FB2FF' } },
  axe: { url: 'models/robot.glb.txt', clips: ROBOT_CLIPS, scale: 0.5, tint: { material: 'Main', color: '#FF8A65' } },
  ninja: { url: 'models/robot.glb.txt', clips: ROBOT_CLIPS, scale: 0.5, tint: { material: 'Main', color: '#B39DFF' } },
  // Pháp sư Tinh Tú: mô hình của Minh (Meshy + Mixamo), màu chiếu từ ảnh gốc
  mage: { url: 'models/mage.glb.txt', clips: MIXAMO_CLIPS, scale: 1.35, brightness: 1.1,
    lunge: 0.3, speed: { attack: 1.3, special: 1.35, hit: 1.25, victory: 1 },
    impactMs: { attack: 600, special: 1000 }, projectile: '#7ff0ff' },
}
