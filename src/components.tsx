import type { HeroId } from './game/types'
import { heroById } from './game/rules'

const ICONS: Record<HeroId, string> = {
  knight: 'M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z',
  axe: 'M14 4 4 14l6 6 10-10M14 4l6 6M3 21l5-5',
  ninja: 'M12 2l3 7 7 3-7 3-3 7-3-7-7-3 7-3z',
  mage: 'M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M6 18l2.5-2.5M15.5 8.5 18 6',
}

// Nhân vật 2D: khung tròn chỉ lấy phần đầu (vị trí tính theo % ảnh, zoom = phóng to)
const FACES: Partial<Record<HeroId, { url: string; x: number; y: number; zoom: number }>> = {
  knight: { url: 'sprites/knight.webp', x: 46, y: 14, zoom: 300 },
  axe: { url: 'sprites/assassin-idle.webp', x: 50, y: 12, zoom: 230 },
  ninja: { url: 'sprites/witch-idle.webp', x: 50, y: 12, zoom: 220 },
  mage: { url: 'sprites/moonwitch-idle.webp', x: 52, y: 14, zoom: 220 },
}

export function Avatar({ hero, size = 72, className = '' }: { hero: HeroId; size?: number; className?: string }) {
  const f = FACES[hero]
  if (f) return (
    <span className={`avatar ${className}`} role="img" aria-label={heroById(hero).name} style={{
      width: size, height: size, backgroundColor: heroById(hero).color,
      backgroundImage: `url(${import.meta.env.BASE_URL}${f.url})`, backgroundRepeat: 'no-repeat',
      backgroundSize: `${f.zoom}% auto`, backgroundPosition: `${f.x}% ${f.y}%`,
    }} />
  )
  return (
    <span className={`avatar ${className}`} style={{ width: size, height: size, background: heroById(hero).color }}>
      <svg width={size / 2} height={size / 2} viewBox="0 0 24 24" fill="none" stroke="#12172B" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d={ICONS[hero]} />
      </svg>
    </span>
  )
}

export function HpBar({ label, hp, color, right = false }: { label: string; hp: number; color: string; right?: boolean }) {
  return (
    <div className="hp" style={{ backgroundImage: `url(${import.meta.env.BASE_URL}fx/hp-frame.webp)` }}>
      <div className="hp-row"><span>{label}</span><span>{hp}/100</span></div>
      <div className="hp-track"><div className="hp-fill" style={{ width: `${hp}%`, background: color, marginLeft: right ? 'auto' : 0 }} /></div>
    </div>
  )
}

export function BackButton({ onClick }: { onClick: () => void }) {
  return (
    <button type="button" className="icon-btn" aria-label="Quay lại" onClick={onClick}>
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="m15 18-6-6 6-6" /></svg>
    </button>
  )
}
