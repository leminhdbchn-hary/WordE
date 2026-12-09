import { useEffect, useRef, useState } from 'react'
import { canSpeak, speak, speakAndWait, stopSpeaking } from './speech'
import { canRecognize } from './recognize'
import { SayCheck } from './SayCheck'

export interface PracticeLine { en: string; vi: string }

const canRecord = () => typeof window !== 'undefined' && !!navigator.mediaDevices?.getUserMedia && typeof MediaRecorder !== 'undefined'
const MAX_MS = 10000

const Icon = ({ d }: { d: string }) => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={d} /></svg>
)
const SPEAKER = 'M11 5 6 9H2v6h4l5 4zM15.5 8.5a5 5 0 0 1 0 7'
const MIC = 'M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3zM19 10v2a7 7 0 0 1-14 0v-2M12 19v3'
const PLAY = 'M6 4l14 8-14 8z'
const STOP = 'M6 6h12v12H6z'

/** Luyện nói theo (shadowing): nghe câu mẫu, tự nói và ghi âm, rồi nghe nối tiếp mẫu và giọng mình để so sánh. */
export function ShadowRow({ line, active, setActive, id }: { line: PracticeLine; active: number | null; setActive: (n: number | null) => void; id: number }) {
  const [url, setUrl] = useState<string | null>(null)
  const [err, setErr] = useState('')
  const rec = useRef<MediaRecorder | null>(null)
  const timer = useRef(0)
  const recording = active === id
  const mine = useRef<HTMLAudioElement | null>(null)

  useEffect(() => () => { if (url) URL.revokeObjectURL(url) }, [url])
  useEffect(() => { if (!recording && rec.current?.state === 'recording') rec.current.stop() }, [recording])

  const start = async () => {
    setErr('')
    stopSpeaking()
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
      const chunks: Blob[] = []
      const r = new MediaRecorder(stream)
      r.ondataavailable = (e) => { if (e.data.size) chunks.push(e.data) }
      r.onstop = () => {
        stream.getTracks().forEach((t) => t.stop())
        clearTimeout(timer.current)
        if (chunks.length) setUrl(URL.createObjectURL(new Blob(chunks, { type: r.mimeType || 'audio/webm' })))
        rec.current = null
        setActive(null)
      }
      rec.current = r
      r.start()
      setActive(id)
      timer.current = window.setTimeout(() => { if (r.state === 'recording') r.stop() }, MAX_MS)
    } catch {
      setErr('Chưa được dùng micro. Hãy cho phép micro trong trình duyệt rồi thử lại.')
    }
  }
  const stop = () => { if (rec.current?.state === 'recording') rec.current.stop() }
  const playMine = () => { if (!url) return; stopSpeaking(); mine.current?.pause(); const a = new Audio(url); mine.current = a; a.play().catch(() => {}) }
  const compare = async () => { await speakAndWait(line.en); playMine() }

  return (
    <div className="shadow-row">
      <div className="mistake-text">
        <b>{line.en}</b>
        <span>{line.vi}</span>
      </div>
      <div className="shadow-btns">
        {canSpeak() && <button type="button" className="icon-btn round" aria-label="Nghe câu mẫu" onClick={() => speak(line.en)}><Icon d={SPEAKER} /></button>}
        {canRecord() && (recording
          ? <button type="button" className="icon-btn round rec on" aria-label="Dừng ghi âm" onClick={stop}><Icon d={STOP} /></button>
          : <button type="button" className="icon-btn round rec" aria-label="Ghi âm giọng của bạn" disabled={active !== null} onClick={start}><Icon d={MIC} /></button>)}
        {url && <button type="button" className="icon-btn round" aria-label="Nghe giọng của bạn" onClick={playMine}><Icon d={PLAY} /></button>}
        {url && <button type="button" className="shadow-compare" onClick={compare}>So sánh</button>}
      </div>
      {err && <small className="error">{err}</small>}
    </div>
  )
}

export function ShadowPanel({ lines }: { lines: PracticeLine[] }) {
  const [active, setActive] = useState<number | null>(null)
  if (!lines.length) return null
  return (
    <details className="results-review shadow">
      <summary>Luyện nói theo ({lines.length} câu)</summary>
      <p className="muted shadow-tip">{canRecognize() ? 'Bấm “Nghe mẫu”, rồi bấm micro và nói lại. Máy chấm từng từ: xanh là đúng, đỏ là cần nói lại.' : 'Bấm loa để nghe mẫu, bấm micro và nói lại y như vậy, rồi bấm “So sánh” để nghe mẫu và giọng bạn liền nhau. Giọng ghi âm chỉ lưu tạm trên máy này.'}</p>
      <div className="stack review">
        {lines.map((l, i) => canRecognize()
          ? <div key={i} className="shadow-row"><div className="mistake-text"><span>{l.vi}</span></div><SayCheck text={l.en} compact /></div>
          : <ShadowRow key={i} id={i} line={l} active={active} setActive={setActive} />)}
      </div>
    </details>
  )
}
