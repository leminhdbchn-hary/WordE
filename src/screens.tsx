import { useState } from 'react'
import type { ReactNode } from 'react'
import type { BotLevel, Course, HeroId, Level } from './game/types'
import { BOTS, HEROES, LEVELS } from './game/rules'
import { StreakChip } from './StreakChip'
import { BackButton } from './components'
import type { MatchSummary } from './Battle'
import { CHARACTERS } from './arena3d/characters'
import { canSpeak, speak } from './speech'
import { ShadowPanel } from './Shadow'

export function LevelScreen({ course, onCourse, initial, onNext, onLearn, onDialog, onProgress }: { course: Course; onCourse: (c: Course) => void; initial: Level; onNext: (l: Level) => void; onLearn: (l: Level) => void; onDialog: (l: Level) => void; onProgress: () => void }) {
  const [picked, setPicked] = useState<Level>(initial)
  return (
    <section className="screen entry-screen">
      <header className="entry-cover" style={{ backgroundImage: `url(${import.meta.env.BASE_URL}fx/arena-bg.webp)` }}>
        <img fetchPriority="high" className="entry-knight" src={import.meta.env.BASE_URL + 'sprites/knight-idle.webp'} alt="" />
        <div className="entry-title">
          <h1>Word <span>Duel</span></h1>
          <p>Đấu trí tiếng Anh · Đấu đơn & Tam Quốc</p>
        </div>
      </header>
      <section className="entry-menu" aria-labelledby="entry-level-title">
        <StreakChip onClick={onProgress} />
        <label className="course-select">Nội dung học
          <select value={course} onChange={e => onCourse(e.target.value as Course)}>
            <option value="workplace">Giao tiếp công sở</option>
            <option value="general">Từ vựng tổng hợp</option>
          </select>
        </label>
        <h2 id="entry-level-title">Chọn trình độ</h2>
        <div className="entry-options">
          {LEVELS.map((l) => (
            <button key={l.code} type="button" disabled={!l.ready} aria-pressed={picked === l.code}
              className="entry-option" onClick={() => setPicked(l.code)}>
              <span className="entry-medal">{l.code}</span>
              <span className="level-text"><b>{l.name}</b><small>{l.desc}</small></span>
              <span className="entry-check" aria-hidden="true">{picked === l.code ? '✓' : ''}</span>
            </button>
          ))}
        </div>
        <div className="entry-actions">
          <button type="button" className="secondary entry-learn" onClick={() => onLearn(picked)}>Học trước</button>
          <button type="button" className="secondary entry-learn" onClick={() => onDialog(picked)}>Nhập vai hội thoại</button>
        </div>
        <button type="button" className="primary entry-next" onClick={() => onNext(picked)}>Tiếp tục <span aria-hidden="true">→</span></button>
        <small className="entry-version">Phiên bản {__BUILD__}</small>
      </section>
    </section>
  )
}

export function HeroScreen({ level, initialHero, initialBot, invite, onBack, onStart, onFriend, onKingdom }: {
  level: Level; initialHero: HeroId; initialBot: BotLevel; onKingdom: () => void; invite?: string; onBack: () => void
  onStart: (h: HeroId, b: BotLevel) => void; onFriend: (h: HeroId) => void
}) {
  const [hero, setHero] = useState(initialHero)
  const [bot, setBot] = useState(initialBot)
  const h = HEROES.find((x) => x.id === hero)!
  return (
    <section className="screen guild">
      <div className="topbar"><BackButton onClick={onBack} /><h1 className="h2">Chọn nhân vật</h1><span className="chip">{level}</span></div>
      {!invite && <div className="grid2" aria-label="Chọn chế độ"><button className="pill on" type="button" aria-pressed="true">Đấu đơn</button><button className="pill" type="button" aria-pressed="false" onClick={onKingdom}>Tam Quốc · 5 đấu 5</button></div>}
      <div className="grid2 heroes">
        {HEROES.map((x) => (
          <button key={x.id} type="button" data-hero={x.id} aria-pressed={hero === x.id} className={`hero ${hero === x.id ? 'on' : ''}`} onClick={() => setHero(x.id)}>
            <span className="guild-portrait"><img src={import.meta.env.BASE_URL + 'sprites/portrait-' + x.id + '.webp'} alt="" /></span>
            {hero === x.id && <span className="guild-check" aria-hidden="true">✓</span>}
            <b>{x.name}</b>
            <small>{x.passive}</small>
          </button>
        ))}
      </div>
      <div className="guild-setup">
      <div className="guild-skill" aria-live="polite">
        <img src={import.meta.env.BASE_URL + 'fx/strike-' + hero + '.webp'} alt="" />
        <div><small>Chiêu đặc biệt</small><strong>{h.special.split(': ')[0]}</strong><p>{h.special.split(': ')[1]}</p></div>
      </div>
      <p className="label">Đối thủ máy</p>
      <div className="grid3">
        {(Object.keys(BOTS) as BotLevel[]).map((b) => (
          <button key={b} type="button" aria-pressed={bot === b} className={`pill ${bot === b ? 'on' : ''}`} onClick={() => setBot(b)}>{BOTS[b].name}</button>
        ))}
      </div>
      {invite
        ? <div className="stack push">
            <button type="button" className="primary" onClick={() => onFriend(hero)}>Vào phòng {invite}</button>
            <button type="button" className="secondary" onClick={() => onStart(hero, bot)}>Đấu với máy</button>
          </div>
        : <div className="stack push">
            <button type="button" className="primary" onClick={() => onStart(hero, bot)}>Đấu với máy</button>
            <button type="button" className="secondary" onClick={() => onFriend(hero)}>Đấu với bạn bè</button>
          </div>}
      </div>
    </section>
  )
}

export function ResultScreen({ hero, s, onReplay, onHome, rematch }: { hero: HeroId; s: MatchSummary; onReplay: () => void; onHome: () => void; rematch?: ReactNode }) {
  const title = s.outcome === 'win' ? 'Chiến thắng!' : s.outcome === 'lose' ? 'Thua rồi' : 'Hòa'
  const pose = s.outcome === 'win' ? 'victory' : s.outcome === 'lose' ? 'defeat' : 'idle'
  const foe = s.vs ?? `máy (${BOTS[s.bot].name})`
  const ended = s.leftEarly ? `${s.vs} đã thoát trận` : s.koAt ? `${s.outcome === 'win' ? 'Hạ' : 'Bị hạ bởi'} ${foe} ở câu ${s.koAt}` : `Hết ${s.asked} câu · đấu với ${foe}`
  return (
    <div className="screen match-results" data-outcome={s.outcome}>
      <header className="results-cover" style={{ backgroundImage: `linear-gradient(90deg,#10192cef,#10192c44),url(${import.meta.env.BASE_URL}fx/${s.outcome === 'win' ? 'podium' : 'arena-bg'}.webp)` }}>
        <div><small>Trình độ {s.level}</small><h1>{title}</h1><p>{ended}</p></div>
        <img src={import.meta.env.BASE_URL + CHARACTERS[hero].sprite!.url + '-' + pose + '.webp'} alt="" />
      </header>
      <div className="grid2">
        <div className="stat"><small>Điểm</small><b>{s.score.toLocaleString('vi-VN')}</b></div>
        <div className="stat"><small>Câu đúng</small><b>{s.correct}/{s.asked}</b></div>
        <div className="stat"><small>Thời gian</small><b>{Math.round(s.timeMs / 1000)} giây</b></div>
        <div className="stat"><small>Combo dài nhất</small><b>×{s.bestCombo}</b></div>
      </div>
      {s.mistakes.length > 0 && <details className="results-review">
        <summary>Ôn lại câu sai ({s.mistakes.length})</summary>
        <div className="stack review">
          {s.mistakes.map((m, i) => (
            <div key={i} className="mistake">
              {canSpeak() && <button type="button" className="icon-btn round" aria-label={`Nghe phát âm ${m.word}`} onClick={() => speak(m.word)}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M11 5 6 9H2v6h4l5 4z" /><path d="M15.5 8.5a5 5 0 0 1 0 7M19 5a10 10 0 0 1 0 14" /></svg>
              </button>}
              <div className="mistake-text">
                {m.context && <small>{m.context}</small>}
                <b>{m.word}</b>
                <span>{m.vi}{m.picked ? ` · bạn chọn "${m.picked}"` : ' · hết giờ'}</span>
              </div>
            </div>
          ))}
        </div>
      </details>}
      {s.mistakes.length > 0 && <p className="muted review-note">Các câu sai sẽ được hỏi lại trong trận của ngày mai, rồi sau 3 và 7 ngày nếu bạn trả lời đúng.</p>}
      {s.practice && <ShadowPanel lines={s.practice} />}
      <div className="stack push">
        {rematch ?? <button type="button" className="primary" onClick={onReplay}>{s.vs ? 'Tạo phòng mới' : 'Đấu lại'}</button>}
        <button type="button" className="secondary" onClick={onHome}>Đổi trình độ</button>
      </div>
    </div>
  )
}


