import type { Skin } from './arena3d/characters'
import type { HeroId } from './game/types'
import { heroById } from './game/rules'

export function Avatar({ hero, size = 72, className = '' }: { hero: HeroId; size?: number; className?: string }) {
  return (
    <img className={`avatar portrait ${className}`} src={`${import.meta.env.BASE_URL}sprites/portrait-${hero}.webp`}
      alt={heroById(hero).name} width={size} height={size} />
  )
}

export function HpBar({ skin, label, hp, color, right = false }: { skin: Skin; label: string; hp: number; color: string; right?: boolean }) {
  return (
    <div className={'hp hp-portrait' + (right ? ' hp-opponent' : '')}>
      <img className="hp-face" src={import.meta.env.BASE_URL + 'sprites/portrait-' + skin + '.webp'} alt="" />
      <div className="hp-details">
      <div className="hp-row"><span>{label}</span><span>{hp}/100</span></div>
      <div className="hp-track"><div className="hp-fill" style={{ width: `${hp}%`, background: color, marginLeft: right ? 'auto' : 0 }} /></div>
      </div>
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
