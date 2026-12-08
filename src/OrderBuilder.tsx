import { useState } from 'react'

/** Dạng bài sắp xếp câu: bấm các cụm từ theo đúng thứ tự, bấm cụm đã chọn để bỏ ra. */
export function OrderBuilder({ chunks, answer, phase, picked, onDone }: {
  chunks: string[]; answer: string; phase: string; picked: string | null; onDone: (s: string) => void
}) {
  const [placed, setPlaced] = useState<number[]>([])
  const live = phase === 'question'
  const built = placed.map((i) => chunks[i]).join(' ')
  const add = (i: number) => {
    if (!live) return
    const next = [...placed, i]
    setPlaced(next)
    if (next.length === chunks.length) onDone(next.map((k) => chunks[k]).join(' '))
  }
  const remove = (pos: number) => { if (live) setPlaced(placed.filter((_, k) => k !== pos)) }
  const revealed = phase === 'reveal'
  const right = picked === answer
  return (
    <div className="order">
      <div className={'order-line' + (revealed ? (right ? ' right' : ' wrong') : '')} aria-label="Câu bạn đang ghép">
        {placed.length === 0 && <span className="order-hint">Bấm các cụm từ bên dưới theo đúng thứ tự</span>}
        {placed.map((i, pos) => (
          <button key={pos} type="button" className="chip-word placed" disabled={!live} onClick={() => remove(pos)}>{chunks[i]}</button>
        ))}
      </div>
      {revealed && !right && <p className="order-answer">✓ {answer}</p>}
      {revealed && picked === null && built && <p className="order-answer dim">Hết giờ</p>}
      <div className="order-pool">
        {chunks.map((c, i) => (
          <button key={i} type="button" className="chip-word" disabled={!live || placed.includes(i)} style={placed.includes(i) ? { visibility: 'hidden' } : undefined} onClick={() => add(i)}>{c}</button>
        ))}
      </div>
    </div>
  )
}
