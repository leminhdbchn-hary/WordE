import { useMemo, useState } from 'react'
import { BackButton } from './components'
import { GOALS, exportBackup, importBackup, setGoal, summary } from './game/activity'
import { learnItems } from './game/items'
import { learnedIds, masteredIds } from './game/progress'
import { reviewCount } from './game/review'
import { DIALOGUES, dialogScores } from './game/dialogues'
import type { Course, Level } from './game/types'
import { getVoice, setVoice, speak, type VoiceChoice } from './speech'

const LV: Level[] = ['A1', 'A2', 'B1', 'B2', 'C1']
const COURSES: [Course, string][] = [['workplace', 'Giao tiếp công sở'], ['general', 'Từ vựng tổng hợp']]
const dayLabel = (key: string) => { const [, m, d] = key.split('-'); return `${+d}/${+m}` }
const WEEKDAY = ['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7']

export function ProgressScreen({ course, level, onBack, onLearn }: { course: Course; level: Level; onBack: () => void; onLearn: (c: Course, l: Level) => void }) {
  const [tick, setTick] = useState(0)
  const s = useMemo(() => summary(14), [tick])
  const rev = useMemo(() => reviewCount(), [tick])
  const [code, setCode] = useState('')
  const [msg, setMsg] = useState('')
  const [voice, setV] = useState<VoiceChoice>(getVoice)
  const pickVoice = (v: VoiceChoice) => { setVoice(v); setV(v); speak('Can you speak more slowly, please?') }
  const learned = learnedIds(), mastered = masteredIds()
  const dlg = dialogScores()
  const max = Math.max(s.goal, ...s.days.map((d) => d.log?.xp ?? 0))
  const pct = Math.min(100, Math.round((s.today.xp / s.goal) * 100))
  const left = Math.max(0, s.goal - s.today.xp)

  const copy = async () => {
    const c = exportBackup()
    setCode(c)
    try { await navigator.clipboard.writeText(c); setMsg('Đã chép mã sao lưu. Dán mã này vào máy kia ở ô bên dưới.') }
    catch { setMsg('Chọn và chép đoạn mã trong ô bên dưới.') }
  }
  const restore = () => {
    if (!code.trim()) { setMsg('Dán mã sao lưu vào ô trước đã.'); return }
    if (importBackup(code)) { setMsg('Đã khôi phục tiến độ.'); setCode(''); setTick((t) => t + 1) }
    else setMsg('Mã không đúng. Hãy chép lại cả đoạn, bắt đầu bằng WD1.')
  }

  return (
    <section className="screen progress-screen">
      <div className="topbar"><BackButton onClick={onBack} /><h1 className="h2">Tiến độ và cài đặt</h1></div>

      <div className="prog-hero">
        <div className="prog-streak"><span aria-hidden="true">🔥</span><b>{s.streak}</b><small>ngày liên tiếp</small></div>
        <div className="prog-today">
          <div className="row-between"><b>Hôm nay</b><span>{s.today.xp}/{s.goal} điểm</span></div>
          <div className="prog-bar" role="progressbar" aria-valuemin={0} aria-valuemax={s.goal} aria-valuenow={s.today.xp}><i style={{ width: pct + '%' }} /></div>
          <small className="muted">{left ? `Còn ${left} điểm nữa là đạt mục tiêu.` : 'Đã đạt mục tiêu hôm nay. Giỏi lắm!'} Kỷ lục: {s.best} ngày.</small>
        </div>
      </div>

      <div>
        <p className="label">Mục tiêu mỗi ngày</p>
        <div className="grid3 goal-pick">
          {GOALS.map((g) => (
            <button key={g.xp} type="button" className="pill" aria-pressed={s.goal === g.xp} onClick={() => { setGoal(g.xp); setTick((t) => t + 1) }}>
              <b>{g.name}</b><small>{g.xp} điểm · {g.desc}</small>
            </button>
          ))}
        </div>
        <small className="muted">Trả lời đúng +1 · học mục mới +2 · nói đạt +1 · xong một đoạn hội thoại +5</small>
      </div>

      <div>
        <p className="label">14 ngày qua</p>
        <div className="xp-chart" role="img" aria-label={'Điểm học 14 ngày qua: ' + s.days.map((d) => `${dayLabel(d.key)} ${d.log?.xp ?? 0}`).join(', ')}>
          <span className="xp-goal" style={{ bottom: `${(s.goal / max) * 100}%` }}><small>mục tiêu</small></span>
          {s.days.map((d) => {
            const xp = d.log?.xp ?? 0
            const ok = !!d.log && xp >= d.log.goal
            const wd = WEEKDAY[new Date(d.key + 'T12:00:00').getDay()]
            return (
              <div key={d.key} className="xp-col" title={`${wd} ${dayLabel(d.key)}: ${xp} điểm${d.log ? ` · ${d.log.correct}/${d.log.answered} câu đúng · ${d.log.learned} mục mới` : ''}`}>
                <div className="xp-track"><i className={ok ? 'met' : ''} style={{ height: xp ? `max(4px, ${(xp / max) * 100}%)` : 0 }} /></div>
                <small>{wd}</small>
              </div>
            )
          })}
        </div>
        <div className="grid3 prog-stats">
          <div><b>{s.totalXp}</b><small>tổng điểm</small></div>
          <div><b>{s.activeDays}</b><small>ngày đã học</small></div>
          <div><b>{s.today.correct}/{s.today.answered}</b><small>đúng hôm nay</small></div>
        </div>
      </div>

      <div className="prog-review">
        <div><b>{rev.due}</b> mục đến hạn ôn<small className="muted"> · {rev.total} mục đang trong lịch ôn</small></div>
        <button type="button" className="primary" onClick={() => onLearn(course, level)}>{rev.due ? 'Ôn ngay' : 'Học tiếp'}</button>
      </div>

      {COURSES.map(([c, name]) => (
        <div key={c}>
          <p className="label">{name}</p>
          <div className="stack level-prog">
            {LV.map((l) => {
              const items = learnItems(c, l)
              const total = items.length
              const L = items.filter((i) => learned.has(i.id)).length
              const M = items.filter((i) => mastered.has(i.id)).length
              return (
                <button key={l} type="button" className="level-prog-row" onClick={() => onLearn(c, l)} aria-label={`${name} ${l}: đã học ${L} trên ${total}, đã thuộc ${M}`}>
                  <span className="entry-medal">{l}</span>
                  <span className="lp-bar"><i className="lp-l" style={{ width: `${(L / total) * 100}%` }} /><i className="lp-m" style={{ width: `${(M / total) * 100}%` }} /></span>
                  <small>{L}/{total}</small>
                </button>
              )
            })}
          </div>
        </div>
      ))}
      <small className="muted lp-legend"><i className="lp-l" /> đã học <i className="lp-m" /> đã thuộc (đúng qua 3 lần ôn)</small>

      <div>
        <p className="label">Hội thoại nhập vai</p>
        <div className="grid3 prog-stats">
          {LV.map((l) => {
            const ds = DIALOGUES[l]; const done = ds.filter((_, i) => `${l}:${i}` in dlg)
            return <div key={l}><b>{done.length}/{ds.length}</b><small>{l}</small></div>
          })}
        </div>
      </div>

      <div>
        <p className="label">Giọng đọc tiếng Anh</p>
        <div className="grid3 goal-pick">
          {([['f', 'Nữ', 'giọng Mỹ'], ['m', 'Nam', 'giọng Mỹ'], ['mix', 'Luân phiên', 'nghe cả hai']] as [VoiceChoice, string, string][]).map(([v, name, desc]) => (
            <button key={v} type="button" className="pill" aria-pressed={voice === v} onClick={() => pickVoice(v)}><b>{name}</b><small>{desc}</small></button>
          ))}
        </div>
        <small className="muted">Bấm để nghe thử. Nghe nhiều giọng giúp quen tai khi nói chuyện thật.</small>
      </div>

      <div className="prog-backup">
        <p className="label">Chuyển sang máy khác</p>
        <small className="muted">Tiến độ đang lưu trên máy này. Chép mã sao lưu rồi dán vào máy kia để học tiếp.</small>
        <textarea value={code} onChange={(e) => setCode(e.target.value)} rows={3} placeholder="Dán mã sao lưu (WD1...) vào đây" aria-label="Mã sao lưu" />
        <div className="grid2"><button type="button" className="secondary" onClick={copy}>Chép mã sao lưu</button><button type="button" className="secondary" onClick={restore}>Khôi phục từ mã</button></div>
        {msg && <small className="muted" role="status">{msg}</small>}
      </div>
    </section>
  )
}
