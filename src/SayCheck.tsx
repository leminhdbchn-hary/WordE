import { useEffect, useRef, useState } from 'react'
import { logActivity } from './game/activity'
import { canRecognize, errorText, listenOnce, scoreSpeech, type Score } from './recognize'
import { canSpeak, speak, stopSpeaking } from './speech'
import { ShadowRow } from './Shadow'

export const PASS = 80

const Mic = () => (
  <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3z" /><path d="M19 10v2a7 7 0 0 1-14 0v-2M12 19v3" /></svg>
)

export function verdict(score: number) {
  return score >= 90 ? 'Tuyệt vời!' : score >= PASS ? 'Tốt lắm!' : score >= 50 ? 'Gần đúng rồi, thử lại nhé' : 'Chưa đúng, nghe mẫu rồi thử lại'
}

/**
 * Bấm micro, nói câu mẫu, máy chấm từng từ (xanh = đúng, đỏ = sai/thiếu).
 * hidden: không hiện câu mẫu cho tới khi chấm xong (dùng khi tự nhớ lại hoặc trong trận).
 * Trình duyệt không hỗ trợ nhận dạng giọng nói thì dùng ghi âm và tự so sánh.
 */
export function SayCheck({ text, hidden = false, compact = false, disabled = false, onResult }: {
  text: string; hidden?: boolean; compact?: boolean; disabled?: boolean; onResult?: (s: Score) => void
}) {
  const [state, setState] = useState<'idle' | 'listening' | 'done'>('idle')
  const [interim, setInterim] = useState('')
  const [res, setRes] = useState<Score | null>(null)
  const [err, setErr] = useState('')
  const [active, setActive] = useState<number | null>(null)
  const stopRef = useRef<() => void>(() => {})
  useEffect(() => () => stopRef.current(), [])
  useEffect(() => { setState('idle'); setRes(null); setErr(''); setInterim('') }, [text])

  if (!canRecognize()) {
    if (hidden) return <p className="muted say-note">Trình duyệt này chưa hỗ trợ chấm giọng nói (hãy dùng Chrome hoặc Safari).</p>
    return <>
      <p className="muted say-note">Trình duyệt này chưa hỗ trợ chấm giọng nói, bạn ghi âm rồi tự so sánh nhé.</p>
      <ShadowRow id={0} line={{ en: text, vi: '' }} active={active} setActive={setActive} />
    </>
  }

  const start = async () => {
    stopSpeaking()
    setErr(''); setRes(null); setInterim(''); setState('listening')
    const l = listenOnce(setInterim)
    stopRef.current = l.stop
    const h = await l.done
    stopRef.current = () => {}
    if (!h.alternatives.length) { setErr(errorText(h.error)); setState('idle'); return }
    const s = scoreSpeech(text, h.alternatives)
    setRes(s); setState('done')
    if (s.score >= PASS) logActivity('spoke')
    onResult?.(s)
  }

  return (
    <div className={'say' + (compact ? ' compact' : '')}>
      {res
        ? <p className="say-words" aria-label={`Điểm phát âm ${res.score} trên 100`}>{res.words.map((w, i) => <span key={i} className={w.ok ? 'ok' : 'miss'}>{w.w}</span>)}</p>
        : !hidden && <p className="say-target">{text}</p>}
      <div className="say-row">
        <button type="button" className={'say-mic' + (state === 'listening' ? ' on' : '')} disabled={disabled}
          aria-label={state === 'listening' ? 'Dừng nghe' : 'Bấm và nói'} onClick={() => (state === 'listening' ? stopRef.current() : start())}>
          <Mic /><span>{state === 'listening' ? 'Đang nghe… bấm để dừng' : res ? 'Nói lại' : 'Bấm và nói'}</span>
        </button>
        {canSpeak() && !hidden && <button type="button" className="say-model" onClick={() => speak(text)}>Nghe mẫu</button>}
        {canSpeak() && hidden && res && <button type="button" className="say-model" onClick={() => speak(text)}>Nghe mẫu</button>}
      </div>
      {state === 'listening' && interim && <p className="say-interim">“{interim}”</p>}
      {res && <p className={'say-score' + (res.score >= PASS ? ' pass' : '')}><b>{res.score}/100 · {verdict(res.score)}</b><small>Máy nghe được: “{res.heard}”</small></p>}
      {err && <p className="say-error" role="alert">{err}</p>}
    </div>
  )
}
