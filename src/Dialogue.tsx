import { useEffect, useRef, useState } from 'react'
import type { Level } from './game/types'
import { DIALOGUES, dialogScores, saveDialogScore, type Dialogue } from './game/dialogues'
import { canSpeak, speak, speakAndWait, stopSpeaking } from './speech'
import { canRecognize } from './recognize'
import { SayCheck } from './SayCheck'
import { BackButton } from './components'

const Speaker = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M11 5 6 9H2v6h4l5 4z" /><path d="M15.5 8.5a5 5 0 0 1 0 7" /></svg>
)

/** Danh sách hội thoại nhập vai của một trình độ */
export function DialogueScreen({ level, onBack }: { level: Level; onBack: () => void }) {
  const [open, setOpen] = useState<number | null>(null)
  const list = DIALOGUES[level]
  const scores = dialogScores()
  if (open !== null) return <DialoguePlay key={open} level={level} d={list[open]} onBack={() => setOpen(null)} onNext={open + 1 < list.length ? () => setOpen(open + 1) : undefined} />
  return (
    <section className="screen dialog-list">
      <div className="topbar"><BackButton onClick={onBack} /><h1 className="h2">Nhập vai hội thoại</h1><span className="chip">{level}</span></div>
      <p className="muted">Máy đóng vai đồng nghiệp hoặc khách. Bạn nói phần của mình, máy chấm điểm từng câu. Có gợi ý khi bí.</p>
      <div className="stack">
        {list.map((d, i) => {
          const sc = scores[`${level}:${i}`]
          return (
            <button key={i} type="button" className="dialog-item" onClick={() => setOpen(i)}>
              <span><b>{d.title}</b><small>{d.topic} · {Math.ceil(d.turns.length / 2)} lượt nói</small></span>
              {sc !== undefined ? <span className={'dialog-score' + (sc >= 80 ? ' pass' : '')}>{sc}</span> : <span className="dialog-go" aria-hidden="true">→</span>}
            </button>
          )
        })}
      </div>
    </section>
  )
}

type Line = { who: 'them' | 'me'; en: string; vi: string; score?: number }

function DialoguePlay({ level, d, onBack, onNext }: { level: Level; d: Dialogue; onBack: () => void; onNext?: () => void }) {
  const id = `${level}:${DIALOGUES[level].indexOf(d)}`
  const [t, setT] = useState(0) // lượt hiện tại
  const [log, setLog] = useState<Line[]>([])
  const [hint, setHint] = useState(0) // 0 không gợi ý, 1 vài từ đầu, 2 cả câu
  const [hideText, setHideText] = useState(false)
  const [playingAll, setPlayingAll] = useState(false)
  const endRef = useRef<HTMLDivElement>(null)
  const done = t >= d.turns.length
  const myTurn = !done && t % 2 === 1
  const [en, vi] = d.turns[Math.min(t, d.turns.length - 1)]

  // lượt của người kia: hiện và đọc, rồi chuyển sang lượt mình
  useEffect(() => {
    if (done || myTurn) return
    let cancelled = false
    setLog((l) => [...l, { who: 'them', en, vi }])
    ;(async () => {
      await speakAndWait(en)
      if (!cancelled) setT((x) => x + 1)
    })()
    return () => { cancelled = true }
  }, [t]) // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => { endRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' }) }, [log, t, hint])
  useEffect(() => () => stopSpeaking(), [])

  const finishMine = (score?: number) => {
    setLog((l) => [...l, { who: 'me', en, vi, score }])
    setHint(0)
    setT((x) => x + 1)
  }
  const mine = log.filter((l) => l.who === 'me' && l.score !== undefined)
  const avg = mine.length ? Math.round(mine.reduce((s, l) => s + (l.score ?? 0), 0) / mine.length) : null
  useEffect(() => { if (done && avg !== null) saveDialogScore(id, avg) }, [done]) // eslint-disable-line react-hooks/exhaustive-deps

  const playAll = async () => {
    setPlayingAll(true)
    for (const [e] of d.turns) { await speakAndWait(e); await new Promise((r) => setTimeout(r, 250)) }
    setPlayingAll(false)
  }
  const restart = () => { stopSpeaking(); setLog([]); setHint(0); setT(0) }
  const words = en.split(' ')

  return (
    <section className="screen dialog-play">
      <div className="topbar"><BackButton onClick={() => { stopSpeaking(); onBack() }} /><h1 className="h2">{d.title}</h1><span className="chip">{level}</span></div>
      <label className="dialog-toggle"><input type="checkbox" checked={hideText} onChange={(e) => setHideText(e.target.checked)} /> Ẩn chữ của người kia (luyện nghe)</label>
      <div className="chat" aria-live="polite">
        {log.map((l, i) => (
          <div key={i} className={'bubble ' + l.who}>
            {l.who === 'them' && hideText && !done ? <i className="muted">(đang nghe… bấm loa để nghe lại)</i> : <span>{l.en}</span>}
            <small>{l.vi}</small>
            {canSpeak() && <button type="button" className="bubble-play" aria-label="Nghe" onClick={() => speak(l.en)}><Speaker /></button>}
            {l.score !== undefined && <em className={'bubble-score' + (l.score >= 80 ? ' pass' : '')}>{l.score}/100</em>}
          </div>
        ))}
        {myTurn && <div className="my-turn">
          <small>Lượt của bạn. Hãy nói bằng tiếng Anh:</small>
          <b className="my-turn-vi">{vi}</b>
          {hint > 0 && <p className="my-turn-hint">{hint === 1 ? words.slice(0, Math.min(3, Math.ceil(words.length / 3))).join(' ') + ' …' : en}</p>}
          <SayCheck key={t} text={en} hidden compact onResult={(r) => setTimeout(() => finishMine(r.score), 1600)} />
          <div className="row-between">
            {hint < 2 && <button type="button" className="link-btn" onClick={() => setHint(hint + 1)}>{hint === 0 ? 'Gợi ý' : 'Xem cả câu'}</button>}
            <button type="button" className="link-btn" onClick={() => finishMine(undefined)}>{canRecognize() ? 'Bỏ qua lượt này' : 'Tôi đã nói xong'}</button>
          </div>
        </div>}
        <div ref={endRef} />
      </div>
      {done && <div className="learn-card">
        <h2>Hoàn thành hội thoại!</h2>
        {avg !== null ? <p>Điểm nói trung bình: <b className={avg >= 80 ? 'gold' : ''}>{avg}/100</b>{avg >= 80 ? ' · Rất tốt!' : ' · Hãy luyện lại để đạt 80 điểm nhé.'}</p> : <p className="muted">Bạn chưa nói lượt nào để chấm điểm.</p>}
        <div className="stack">
          {canSpeak() && <button type="button" className="secondary" disabled={playingAll} onClick={playAll}>{playingAll ? 'Đang phát…' : 'Nghe lại cả đoạn'}</button>}
          <button type="button" className="secondary" onClick={restart}>Luyện lại đoạn này</button>
          {onNext && <button type="button" className="primary" onClick={() => { stopSpeaking(); onNext() }}>Hội thoại tiếp theo</button>}
        </div>
      </div>}
    </section>
  )
}
