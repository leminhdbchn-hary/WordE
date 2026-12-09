import { useEffect, useRef, useState } from 'react'
import type { Course, HeroId, Level } from './game/types'
import { QUESTIONS_PER_MATCH, heroById } from './game/rules'
import { makeCourseMatch } from './game/questions'
import { canSpeak } from './speech'
import { NetSession, cleanCode, preloadNet } from './net'
import type { Msg } from './net'
import type { PvpSetup } from './Battle'
import { CHARACTERS } from './arena3d/characters'
import { BackButton } from './components'

import { factions } from './KingdomArena'

const NAME_KEY = 'wordduel-name'

export function inviteCode() {
  return cleanCode(new URLSearchParams(location.search).get('room') ?? '')
}

export function FriendScreen({ course, level, hero, onBack, onStart }: {
  course: Course; level: Level; hero: HeroId; onBack: () => void; onStart: (p: PvpSetup, level: Level) => void
}) {
  const invited = inviteCode()
  const [tab, setTab] = useState<'host' | 'join'>(invited ? 'join' : 'host')
  const [name, setName] = useState(() => localStorage.getItem(NAME_KEY) || '')
  const [teamMode, setTeamMode] = useState(true)
  const [faction, setFaction] = useState(1)
  const [code, setCode] = useState(invited)
  const [hostCode, setHostCode] = useState('')
  const [status, setStatus] = useState<'idle' | 'busy' | 'waiting'>('idle')
  const [error, setError] = useState('')
  const [copied, setCopied] = useState(false)
  const session = useRef<NetSession | null>(null)
  const started = useRef(false)

  useEffect(() => { preloadNet() }, [])
  // rời màn hình mà chưa vào trận thì đóng phòng
  useEffect(() => () => { if (!started.current) session.current?.close() }, [])

  const myName = () => {
    const n = name.trim().slice(0, 16) || 'Người chơi'
    localStorage.setItem(NAME_KEY, n)
    return n
  }
  const reset = () => { session.current?.close(); session.current = null; setStatus('idle'); setHostCode(''); setError('') }

  const createRoom = () => {
    reset()
    setStatus('busy')
    const hostName = myName()
    session.current = NetSession.host(
      (s) => { setHostCode(s.code); setStatus('waiting') },
      (s) => {
        const off = s.on((m: Msg) => {
          if (m.t !== 'hello') return
          off()
          const questions = makeCourseMatch(course, level, QUESTIONS_PER_MATCH, canSpeak())
          const guestFaction = m.faction
          const teams: [number, number] | undefined = teamMode && guestFaction !== undefined && factions[guestFaction]
            ? [faction, guestFaction === faction ? (faction + 1) % factions.length : guestFaction] : undefined
          s.send({ t: 'start', teams, level, questions, hostHero: hero, hostName })
          started.current = true
          onStart({ net: s, teams, course, questions, oppHero: m.hero, oppName: m.name }, level)
        })
      },
      (e) => { setError(e); setStatus('idle') },
    )
  }

  const joinRoom = () => {
    const c = cleanCode(code)
    if (c.length < 5) { setError('Mã phòng gồm 5 ký tự.'); return }
    reset()
    setStatus('busy')
    const n = myName()
    session.current = NetSession.join(c, (s) => {
      const off = s.on((m: Msg) => {
        if (m.t !== 'start') return
        off()
        started.current = true
        onStart({ net: s, teams: m.teams && [m.teams[1], m.teams[0]], questions: m.questions, oppHero: m.hostHero, oppName: m.hostName }, m.level)
      })
      s.send({ t: 'hello', hero, faction, name: n })
    }, (e) => { setError(e); setStatus('idle') })
  }

  const link = `${location.origin}${location.pathname}?room=${hostCode}`
  const share = async () => {
    const text = `Vào đấu từ vựng tiếng Anh với mình nhé! Mã phòng: ${hostCode}`
    if (navigator.share) { try { await navigator.share({ title: 'Word Duel', text, url: link }); return } catch { /* người dùng hủy */ } }
    try { await navigator.clipboard.writeText(`${text}\n${link}`); setCopied(true); setTimeout(() => setCopied(false), 2000) } catch { /* bỏ qua */ }
  }

  return (
    <div className="screen friend-lobby">
      <div className="topbar"><BackButton onClick={() => { reset(); onBack() }} /><h1 className="h2">Đấu với bạn</h1><span className="chip">{level}</span></div>
      <figure className="lobby-scene" style={{ backgroundImage: `url(${import.meta.env.BASE_URL}fx/lobby.webp)` }}>
        <img src={import.meta.env.BASE_URL + CHARACTERS[hero].sprite!.url + '-idle.webp'} alt={heroById(hero).name} />
        <figcaption>{heroById(hero).name}</figcaption>
      </figure>
      <label className="lobby-name">Tên của bạn
        <input className="text-input" placeholder="Tên của bạn" maxLength={16} value={name} onChange={(e) => setName(e.target.value)} aria-label="Tên của bạn"  />
      </label>
      <div className="grid2">
        <button type="button" className={`pill ${tab === 'host' ? 'on' : ''}`} onClick={() => { reset(); setTab('host') }}>Tạo phòng</button>
        <button type="button" className={`pill ${tab === 'join' ? 'on' : ''}`} onClick={() => { reset(); setTab('join') }}>Vào phòng</button>
      </div>

      {tab === 'host' && <label className="lobby-name">Chế độ đấu
        <select className="text-input" disabled={status !== 'idle'} value={teamMode ? 'team' : 'solo'} onChange={e => setTeamMode(e.target.value === 'team')}>
          <option value="team">Tam Quốc · 5 đấu 5</option><option value="solo">Đấu đơn · 1 đấu 1</option>
        </select>
      </label>}
      {(tab === 'join' || teamMode) && <label className="lobby-name">{tab === 'join' ? 'Phe mong muốn nếu đấu Tam Quốc' : 'Phe của bạn'}
        <select className="text-input" disabled={status !== 'idle'} value={faction} onChange={e => setFaction(Number(e.target.value))}>
          {factions.map((f,i) => <option key={f} value={i}>{f}</option>)}
        </select>
        {tab === 'join' && <small>Chủ phòng chọn chế độ. Nếu trùng phe, bạn sẽ nhận phe kế tiếp.</small>}
      </label>}
      {tab === 'host' && (
        status === 'waiting'
          ? <div className="room-box">
              <small className="muted">Gửi mã này cho bạn của bạn</small>
              <div className="room-code">{hostCode}</div>
              <button type="button" className="primary" onClick={share}>{copied ? 'Đã chép lời mời' : 'Gửi lời mời'}</button>
              <p className="waiting">Đang chờ bạn vào phòng…</p>
              <small className="muted">Trình độ {level}: bạn của bạn sẽ chơi cùng bộ câu hỏi</small>
            </div>
          : <button type="button" className="primary" disabled={status === 'busy'} onClick={createRoom}>{status === 'busy' ? 'Đang tạo phòng…' : 'Tạo phòng mới'}</button>
      )}

      {tab === 'join' && <>
        {invited && <p className="invite">Bạn được mời vào phòng {invited}</p>}
        <input className="text-input code-input" placeholder="MÃ PHÒNG" value={code} maxLength={5} inputMode="text" autoCapitalize="characters"
          onChange={(e) => setCode(cleanCode(e.target.value))} aria-label="Mã phòng" />
        <button type="button" className="primary" disabled={status === 'busy'} onClick={joinRoom}>{status === 'busy' ? 'Đang vào phòng…' : 'Tham gia'}</button>
        <small className="muted">Trình độ do người tạo phòng chọn.</small>
      </>}

      {error && <p className="error" role="alert">{error}</p>}
    </div>
  )
}

/** Ở màn kết quả: hai người cùng bấm "Đấu tiếp" thì vào trận mới trong cùng phòng */
export function RematchPanel({ pvp, level, hero, onStart }: {
  pvp: PvpSetup; level: Level; hero: HeroId; onStart: (p: PvpSetup, level: Level) => void
}) {
  const course = pvp.course ?? (pvp.questions[0]?.office ? 'workplace' : 'general')
  const net = pvp.net
  const [me, setMe] = useState(false)
  const [them, setThem] = useState(false)
  const [gone, setGone] = useState(net.closed)
  const meRef = useRef(false), themRef = useRef(false)
  const startRef = useRef<() => void>(() => {})

  useEffect(() => {
    const tryStart = () => {
      if (net.role !== 'host' || !meRef.current || !themRef.current) return
      const questions = makeCourseMatch(course, level, QUESTIONS_PER_MATCH, canSpeak())
      net.send({ t: 'start', level, questions, hostHero: hero, hostName: localStorage.getItem(NAME_KEY) || 'Người chơi' })
      onStart({ ...pvp, questions }, level)
    }
    const off = net.on((m: Msg) => {
      if (m.t === 'rematch') { themRef.current = true; setThem(true); tryStart() }
      else if (m.t === 'start' && net.role === 'guest') onStart({ ...pvp, questions: m.questions }, m.level)
      else if (m.t === 'bye') setGone(true)
    })
    const offClose = net.onClose(() => setGone(true))
    startRef.current = tryStart
    return () => { off(); offClose() }
  }, [net, level, hero, pvp, onStart, course])

  const want = () => {
    meRef.current = true
    setMe(true)
    net.send({ t: 'rematch' })
    startRef.current()
  }

  if (gone) return <p className="muted center">{pvp.oppName} đã rời phòng.</p>
  return (
    <div className="stack">
      {them && !me && <p className="invite">{pvp.oppName} muốn đấu tiếp!</p>}
      <button type="button" className="primary" disabled={me} onClick={want}>
        {me ? `Đang chờ ${pvp.oppName} đồng ý…` : `Đấu tiếp với ${pvp.oppName}`}
      </button>
    </div>
  )
}
