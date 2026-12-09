import { useEffect, useState } from 'react'
import { summary } from './game/activity'

/** Nút nhỏ ở màn hình đầu: chuỗi ngày + điểm hôm nay */
export function StreakChip({ onClick }: { onClick: () => void }) {
  const [s, setS] = useState(() => summary(1))
  useEffect(() => { const f = () => setS(summary(1)); window.addEventListener('wd-activity', f); return () => window.removeEventListener('wd-activity', f) }, [])
  const done = s.today.xp >= s.goal
  return (
    <button type="button" className={'streak-chip' + (done ? ' done' : '')} onClick={onClick} aria-label={`Tiến độ: chuỗi ${s.streak} ngày, hôm nay ${s.today.xp} trên ${s.goal} điểm`}>
      <span aria-hidden="true">🔥</span><b>{s.streak}</b><span className="streak-sep" />
      <span className="streak-bar"><i style={{ width: `${Math.min(100, (s.today.xp / s.goal) * 100)}%` }} /></span>
      <small>{s.today.xp}/{s.goal}</small><span className="streak-more">Tiến độ ›</span>
    </button>
  )
}

