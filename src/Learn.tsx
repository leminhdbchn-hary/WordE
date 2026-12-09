import { useEffect, useMemo, useState } from 'react'
import type { Course, Level } from './game/types'
import { nextBatch, levelProgress, type LearnItem } from './game/items'
import { scheduleNew } from './game/review'
import { canSpeak, speak, stopSpeaking } from './speech'
import { BackButton } from './components'
import { SayCheck, PASS } from './SayCheck'

const POS: Record<string, string> = { n: 'danh từ', v: 'động từ', adj: 'tính từ', adv: 'trạng từ', phrase: 'cụm từ' }

const Speaker = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M11 5 6 9H2v6h4l5 4z" /><path d="M15.5 8.5a5 5 0 0 1 0 7M19 5a10 10 0 0 1 0 14" /></svg>
)

type Step = 'see' | 'say'

/**
 * Chế độ Học, không tính giờ. Mỗi lượt 8 mục:
 * 1) Xem và nghe  2) Nói theo (ghi âm, so sánh)  3) Tự nhớ lại: nhìn nghĩa tiếng Việt, nhớ câu tiếng Anh, tự chấm.
 * Học xong, mục được đưa vào lịch ôn (ngày mai, rồi 3 và 7 ngày) và được ưu tiên hỏi khi vào đấu.
 */
export function LearnScreen({ course, level, onBack, onBattle }: { course: Course; level: Level; onBack: () => void; onBattle: () => void }) {
  const [round, setRound] = useState(0)
  const batch = useMemo(() => nextBatch(course, level), [course, level, round]) // eslint-disable-line react-hooks/exhaustive-deps
  const items = batch.items
  const [i, setI] = useState(0)
  const [step, setStep] = useState<Step>('see')
  const [phase, setPhase] = useState<'study' | 'recall' | 'done'>('study')
  const [queue, setQueue] = useState<LearnItem[]>([])
  const [shown, setShown] = useState(false)
  const [again, setAgain] = useState(0)
  const [said, setSaid] = useState<number | null>(null)
  const prog = useMemo(() => levelProgress(course, level), [course, level, phase]) // eslint-disable-line react-hooks/exhaustive-deps

  const it = items[i]
  useEffect(() => { if (phase === 'study' && it) speak(it.en) }, [phase, i, step]) // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => () => stopSpeaking(), [])

  const restart = () => { setRound((r) => r + 1); setI(0); setStep('see'); setPhase('study'); setQueue([]); setShown(false); setAgain(0) }

  if (!items.length) return (
    <section className="screen learn">
      <div className="topbar"><BackButton onClick={onBack} /><h1 className="h2">Học trước khi đấu</h1><span className="chip">{level}</span></div>
      <div className="learn-card"><h2>Bạn đã học hết trình độ {level}!</h2><p className="muted">Các mục sẽ được nhắc ôn đúng hạn. Hãy vào đấu hoặc chọn trình độ khác.</p></div>
      <button type="button" className="primary" onClick={onBattle}>Vào đấu</button>
    </section>
  )

  const next = () => {
    stopSpeaking()
    if (step === 'see') { setStep('say'); return }
    if (i + 1 < items.length) { setI(i + 1); setStep('see'); return }
    setQueue(items); setPhase('recall'); setShown(false)
  }
  const grade = (ok: boolean) => {
    const [cur, ...rest] = queue
    stopSpeaking()
    if (ok) scheduleNew(cur.id)
    else setAgain((a) => a + 1)
    const nq = ok ? rest : [...rest, cur]
    setQueue(nq); setShown(false); setSaid(null)
    if (!nq.length) setPhase('done')
  }

  const total = items.length
  const pct = phase === 'study' ? ((i + (step === 'say' ? 0.5 : 0)) / total) * 50 : phase === 'recall' ? 50 + ((total - queue.length) / total) * 50 : 100

  return (
    <section className="screen learn">
      <div className="topbar"><BackButton onClick={onBack} /><h1 className="h2">Học trước khi đấu</h1><span className="chip">{level}</span></div>
      <div className="learn-progress"><progress value={pct} max={100} aria-label="Tiến độ lượt học" />
        <small>{phase === 'study' ? `Mục ${i + 1}/${total} · ${step === 'see' ? 'Bước 1: xem và nghe' : 'Bước 2: nói theo'}` : phase === 'recall' ? `Bước 3: tự nhớ lại · còn ${queue.length}` : 'Xong lượt học'}</small>
      </div>

      {phase === 'study' && it && <div className="learn-card">
        {it.context && <small className="learn-context">{it.topic} · {it.context}</small>}
        {!it.context && <small className="learn-context">{it.topic}{it.pos ? ` · ${POS[it.pos] ?? it.pos}` : ''}</small>}
        <div className="learn-en">
          <b>{it.en}</b>
          {canSpeak() && <button type="button" className="icon-btn round" aria-label="Nghe lại" onClick={() => speak(it.en)}><Speaker /></button>}
        </div>
        <p className="learn-vi">{it.vi}</p>
        {it.example && <button type="button" className="learn-example" onClick={() => speak(it.example!)}><Speaker /><span>{it.example}</span></button>}
        {step === 'say' && <div className="learn-say">
          <p className="muted">Nghe mẫu rồi bấm micro, nói to và rõ. Máy sẽ chấm từng từ: xanh là đúng, đỏ là cần nói lại.</p>
          <SayCheck key={it.id} text={it.en} />
        </div>}
      </div>}
      {phase === 'study' && <button type="button" className="primary" onClick={next}>{step === 'see' ? 'Tiếp: nói theo' : i + 1 < total ? 'Mục tiếp theo' : 'Sang bước tự nhớ lại'}</button>}

      {phase === 'recall' && queue[0] && <div className="learn-card">
        <small className="learn-context">{queue[0].context ?? queue[0].topic}</small>
        <p className="learn-prompt">{queue[0].vi}</p>
        <p className="muted">Hãy tự nói câu tiếng Anh: bấm micro để máy chấm, hoặc nói thầm rồi bấm xem đáp án.</p>
        <SayCheck key={queue[0].id + queue.length} text={queue[0].en} hidden onResult={(r) => { setSaid(r.score); setShown(true) }} />
        {shown && <div className="learn-en"><b>{queue[0].en}</b>{canSpeak() && <button type="button" className="icon-btn round" aria-label="Nghe" onClick={() => speak(queue[0].en)}><Speaker /></button>}</div>}
      </div>}
      {phase === 'recall' && (!shown
        ? <button type="button" className="primary" onClick={() => { setShown(true); speak(queue[0].en) }}>Xem đáp án</button>
        : <div className="grid2"><button type="button" className={said !== null && said < PASS ? 'primary' : 'secondary'} onClick={() => grade(false)}>Chưa nhớ</button><button type="button" className={said === null || said >= PASS ? 'primary' : 'secondary'} onClick={() => grade(true)}>Nhớ rồi</button></div>)}

      {phase === 'done' && <div className="learn-card">
        <h2>Xong {total} mục!</h2>
        <p>{batch.review ? `Có ${batch.review} mục ôn lại. ` : ''}{again ? `Bạn đã nhắc lại ${again} lần cho các mục khó. ` : ''}Các mục này sẽ được hỏi lại vào ngày mai, và được ưu tiên khi bạn vào đấu.</p>
        <p className="muted">Trình độ {level}: đã học {prog.learned}/{prog.total} mục.</p>
      </div>}
      {phase === 'done' && <div className="stack">
        <button type="button" className="primary" onClick={onBattle}>Vào đấu với những gì vừa học</button>
        <button type="button" className="secondary" onClick={restart}>Học tiếp 8 mục</button>
      </div>}
    </section>
  )
}
