import { useEffect, useRef, useState } from 'react'
import type { HeroId, Level } from './game/types'
import { QUESTIONS_PER_MATCH, heroById } from './game/rules'
import { makeMatch } from './game/questions'
import { canSpeak } from './speech'
import { NetSession, cleanCode } from './net'
import type { Msg } from './net'
import type { PvpSetup } from './Battle'
import { Avatar, BackButton } from './components'

const NAME_KEY = 'wordduel-name'

export function inviteCode() {
  return cleanCode(new URLSearchParams(location.search).get('room') ?? '')
}

export function FriendScreen({ level, hero, onBack, onStart }: {
  level: Level; hero: HeroId; onBack: () => void; onStart: (p: PvpSetup, level: Level) => void
}) {
  const invited = inviteCode()
  const [tab, setTab] = useState<'host' | 'join'>(invited ? 'join' : 'host')
  const [name, setName] = useState(() => localStorage.getItem(NAME_KEY) || '')
  const [code, setCode] = useState(invited)
  const [hostCode, setHostCode] = useState('')
  const [status, setStatus] = useState<'idle' | 'busy' | 'waiting'>('idle')
  const [error, setError] = useState('')
  const [copied, setCopied] = useState(false)
  const session = useRef<NetSession | null>(null)
  const started = useRef(false)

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
          const questions = makeMatch(level, QUESTIONS_PER_MATCH, canSpeak())
          s.send({ t: 'start', level, questions, hostHero: hero, hostName })
          started.current = true
          onStart({ net: s, questions, oppHero: m.hero, oppName: m.name }, level)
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
        onStart({ net: s, questions: m.questions, oppHero: m.hostHero, oppName: m.hostName }, m.level)
      })
      s.send({ t: 'hello', hero, name: n })
    }, (e) => { setError(e); setStatus('idle') })
  }

  const link = `${location.origin}${location.pathname}?room=${hostCode}`
  const share = async () => {
    const text = `Vào đấu từ vựng tiếng Anh với mình nhé! Mã phòng: ${hostCode}`
    if (navigator.share) { try { await navigator.share({ title: 'Word Duel', text, url: link }); return } catch { /* người dùng hủy */ } }
    try { await navigator.clipboard.writeText(`${text}\n${link}`); setCopied(true); setTimeout(() => setCopied(false), 2000) } catch { /* bỏ qua */ }
  }

  return (
    <div className="screen">
      <div className="topbar"><BackButton onClick={() => { reset(); onBack() }} /><h1 className="h2">Đấu với bạn</h1><span className="chip">{level}</span></div>
      <div className="row-between">
        <Avatar hero={hero} size={56} />
        <input className="text-input" placeholder="Tên của bạn" maxLength={16} value={name} onChange={(e) => setName(e.target.value)} aria-label="Tên của bạn" style={{ marginLeft: 12 }} />
      </div>
      <p className="muted small">Bạn chơi {heroById(hero).name}</p>
      <div className="grid2">
        <button type="button" className={`pill ${tab === 'host' ? 'on' : ''}`} onClick={() => { reset(); setTab('host') }}>Tạo phòng</button>
        <button type="button" className={`pill ${tab === 'join' ? 'on' : ''}`} onClick={() => { reset(); setTab('join') }}>Vào phòng</button>
      </div>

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
