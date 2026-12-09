import { Suspense, lazy, useCallback, useEffect, useMemo, useRef, useState } from 'react'
import type { BotLevel, Course, Fighter, HeroId, Level, Question } from './game/types'
import { makeCourseMatch, shuffle, spoken } from './game/questions'
import { MAX_HP, QUESTIONS_PER_MATCH, REVEAL_MS, SECONDS_PER_QUESTION, heroById } from './game/rules'
import { canSpeak, revealText, speak, stopSpeaking } from './speech'
import { recordResult } from './game/review'
import { AttackSprite } from './arena3d/AttackSprite'
import { strikeTiming } from './arena3d/attackMotion'
import { OrderBuilder } from './OrderBuilder'
import { SayCheck, PASS } from './SayCheck'
import { botAnswer, finalScore, newFighter, outcome, resolveRound, castSpecial } from './game/engine'
import type { HitEvent, Outcome } from './game/engine'
import { Avatar, BackButton, HpBar } from './components'
import { flipEvents } from './net'
import type { NetSession } from './net'
// 3D chỉ tải khi vào trận, để các màn hình chọn mở nhanh
const Arena3D = lazy(() => import('./arena3d/Arena3D'))
import type { ArenaHandle } from './arena3d/Arena3D'
import { CHARACTERS, FOOTWORK, MONSTERS, type Skin } from './arena3d/characters'

import KingdomArena, { factions, skillName, type Strike } from './KingdomArena'
import './kingdoms.css'
const noop = () => {}
function TeamBar({ label, hp }: { label: string; hp: number }) {
  return <div className="hp-details"><div className="hp-row"><span>{label}</span><b>{hp}/{MAX_HP}</b></div>
    <div className="hp-track" role="progressbar" aria-label={'Máu '+label} aria-valuenow={hp} aria-valuemin={0} aria-valuemax={MAX_HP}>
      <div className="hp-fill" style={{width: hp/MAX_HP*100+'%', background: hp<=25?'#f07863':'#55d990'}} />
    </div></div>
}
function teamSpecial(user: Fighter, foe: Fighter, by: 'me' | 'bot'): [Fighter, Fighter, HitEvent[]] {
  if (!user.specialReady) return [user, foe, []]
  return [{ ...user, specialReady: false }, { ...foe, hp: Math.max(0, foe.hp - 25) }, [{by, amount:25, blocked:false, label:'Tuyệt kỹ!'}]]
}

export interface Mistake { context?: string; word: string; vi: string; picked: string | null }
export interface MatchSummary {
  /** các câu công sở đã gặp trong trận, để luyện nói theo */
  practice?: { en: string; vi: string }[]
  outcome: Outcome; score: number; correct: number; asked: number; timeMs: number; bestCombo: number
  mistakes: Mistake[]; koAt: number | null; level: Level; bot: BotLevel
  /** Tên đối thủ khi đấu với bạn; leftEarly = đối thủ thoát giữa trận */
  vs?: string; leftEarly?: boolean
}

export interface PvpSetup { teams?: [number, number]; course?: Course; net: NetSession; questions: Question[]; oppHero: HeroId; oppName: string }

// wait: chờ máy chủ phòng ra câu; answered: đã trả lời, chờ đối thủ
type Phase = 'countdown' | 'wait' | 'question' | 'answered' | 'reveal'
interface Fx { id: number; target: 'me' | 'bot'; text: string; kind: 'dmg' | 'info' }

const QUESTION_HINT: Record<Question['kind'], string> = {
  'en-vi': 'Nghĩa của từ này là gì?', 'vi-en': 'Tiếng Anh của từ này là gì?',
  workplace: 'Chọn câu phù hợp', reply: 'Nghe đồng nghiệp nói, chọn câu đáp phù hợp', polite: 'Câu nào lịch sự, chuyên nghiệp hơn?', order: 'Sắp xếp thành câu đúng', say: 'Nói câu tiếng Anh', fill: 'Chọn từ điền vào chỗ trống', listen: 'Nghe và chọn từ bạn nghe được',
}

const BOT_HEROES: HeroId[] = ['knight', 'axe', 'ninja', 'mage']


function BattleSprite({ skin, action, won, lost, shield }: { skin: Skin; action: string; won: boolean; lost: boolean; shield: boolean }) {
  const sprite = CHARACTERS[skin].sprite
  if (!sprite) return <Avatar hero={skin.startsWith('monster-') ? 'mage' : skin as HeroId} size={92} />
  const base = import.meta.env.BASE_URL + sprite.url
  const attacking = !won && !lost && action.startsWith('strike')
  const pose = lost ? 'defeat' : won ? 'victory' : attacking ? 'charge' : action.startsWith('hit-') ? 'hit' : 'idle'
  return <span style={{ '--ready-period': FOOTWORK[skin].period + 's' } as React.CSSProperties} className={'battle-sprite' + (shield ? ' has-shield' : '')}>
    {attacking ? <AttackSprite key={action} skin={skin} move={action.includes('special') ? 'special' : 'attack'} /> : <img src={base + '-' + pose + '.webp'} alt="" />}
    {pose === 'idle' && <img className="guard-pose" style={{ animationDuration: FOOTWORK[skin].period + 's' }} src={base + '-guard.webp'} alt="" />}
  </span>
}

function SpeakerIcon({ muted = false }: { muted?: boolean }) {
  return <svg width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
    <path d="M11 5 6 9H2v6h4l5 4z" />
    <path d={muted ? 'm16 9 6 6m0-6-6 6' : 'M15.5 8.5a5 5 0 0 1 0 7M19 5a10 10 0 0 1 0 14'} />
  </svg>
}

export default function Battle({ course, level, hero, botLevel, pvp, onDone, onQuit }: {
  course: Course; level: Level; hero: HeroId; botLevel: BotLevel; pvp?: PvpSetup; onDone: (s: MatchSummary) => void; onQuit: () => void
}) {
  const questions = useMemo<Question[]>(() => pvp?.questions ?? makeCourseMatch(course, level, QUESTIONS_PER_MATCH, canSpeak()), [course, level, pvp])
  const isOffice = !!questions[0]?.office
  // câu nói (say) cần thêm thời gian để bấm micro và nói
  const msFor = (k?: string) => (isOffice ? 30 : k === 'say' ? 20 : SECONDS_PER_QUESTION) * 1000
  const botHero = useMemo(() => pvp?.oppHero ?? BOT_HEROES[Math.floor(Math.random() * 4)], [pvp])
  // đấu với máy: đối thủ mang hình quái vật
  const botSkin = useMemo<Skin>(() => (pvp ? botHero : MONSTERS[Math.floor(Math.random() * MONSTERS.length)]), [pvp, botHero])
  const net = pvp?.net
  const isHost = net?.role === 'host'
  const isGuest = net?.role === 'guest'
  const [oppLeft, setOppLeft] = useState(false)
  const [oppDone, setOppDone] = useState(false)
  const teams = pvp?.teams
  const specialAttack = teams ? teamSpecial : castSpecial
  const [strikes, setStrikes] = useState<Strike[]>([])
  const nextStrike = useCallback(() => setStrikes(queue => queue.slice(1)), [])
  const buildFighter = (id: HeroId) => teams ? { ...newFighter('ninja'), hp: MAX_HP } : newFighter(id)
  const [fighters, setFighters] = useState<{ me: Fighter; bot: Fighter }>(() => ({ me: buildFighter(hero), bot: buildFighter(botHero) }))
  const [idx, setIdx] = useState(0)
  const [sayChoices, setSayChoices] = useState(false)
  const [phase, setPhase] = useState<Phase>('countdown')
  const [count, setCount] = useState(3)
  const [leftMs, setLeftMs] = useState(msFor(questions[0]?.kind))
  const [picked, setPicked] = useState<string | null>(null)
  const [botPick, setBotPick] = useState<string | null>(null)
  const [autoRead, setAutoRead] = useState(true)
  const autoReadRef = useRef(true)
  const [roundDamage, setRoundDamage] = useState<number | null>(null)
  const [hidden, setHidden] = useState<string[]>([])
  const [fx, setFx] = useState<Fx[]>([])
  const [winner, setWinner] = useState<'me' | 'bot' | null>(null)
  const [anim, setAnim] = useState<{ me: string; bot: string }>({ me: '', bot: '' })

  const startRef = useRef(0)
  const botRef = useRef<{ correct: boolean; timeMs: number }>({ correct: false, timeMs: 0 })
  const stateRef = useRef(fighters)
  stateRef.current = fighters
  const mistakes = useRef<Mistake[]>([])
  const fxId = useRef(0)
  const active = useRef(true)
  useEffect(() => { active.current = true; return () => { active.current = false } }, [])
  const ended = useRef(false)
  const arena = useRef<ArenaHandle>(null)
  // trạng thái đấu với bạn (máy chủ phòng giữ câu trả lời của hai bên)
  const myAns = useRef<{ opt: string | null; timeMs: number | null } | null>(null)
  const oppAns = useRef<{ opt: string | null; timeMs: number | null } | null>(null)
  const idxRef = useRef(0)
  idxRef.current = idx
  const pendingQ = useRef<number | null>(null)
  const phaseRef = useRef<Phase>('countdown')
  phaseRef.current = phase
  const graceTimer = useRef(0)

  const q = questions[idx]
  const questionMs = msFor(q?.kind)

  const showEvents = useCallback((events: HitEvent[]) => {
    if (teams) {
      const actor = idxRef.current % 5
      const batch = events.map(e => ({ side: e.by === 'me' ? 0 : 1, actor, target: actor, empowered: e.label === 'Combo!', special: e.label === 'Tuyệt kỹ!' }))
      setStrikes(queue => [...queue, ...batch])
      return
    }
    events.forEach((e, i) => {
      setTimeout(() => {
        const target = e.label === 'Giơ khiên!' ? e.by : e.by === 'me' ? 'bot' : 'me'
        const id = ++fxId.current
        const text = e.blocked ? 'Chặn!' : e.amount ? `−${e.amount}${e.label ? ' ' + e.label : ''}` : e.label
        setFx((f) => [...f, { id, target, text, kind: e.amount ? 'dmg' : 'info' }])
        const isSpecial = e.label.endsWith('!') && e.label !== 'Combo!' && e.label !== 'Khiên chặn!'
        if (e.label === 'Giơ khiên!') arena.current?.play(e.by, 'special')
        else if (e.amount || e.blocked) {
          const move = isSpecial ? 'special' : 'attack'
          const timing = strikeTiming(e.by === 'me' ? hero : botSkin, move)
          const action = 'strike-' + move + '-' + id
          setAnim(prev => ({ ...prev, [e.by]: action }))
          const other = e.by === 'me' ? 'bot' : 'me'
          if (e.amount) setTimeout(() => {
            const hit = 'hit-' + id
            setAnim(prev => ({ ...prev, [other]: hit }))
            setTimeout(() => setAnim(prev => prev[other] === hit ? { ...prev, [other]: '' } : prev), 380)
          }, timing.impact * 1000)
          setTimeout(() => setAnim(prev => prev[e.by] === action ? { ...prev, [e.by]: '' } : prev),
            Math.max(timing.end, timing.impact + .05) * 1000)
          arena.current?.strike(e.by, move, !!e.amount)
        }
        setTimeout(() => setFx((f) => f.filter((x) => x.id !== id)), 1100)
      }, i * 380)
    })
  }, [hero, botSkin, teams])

  const finishMatch = useCallback((me: Fighter, bot: Fighter, asked: number, leftEarly = false) => {
    if (!active.current || ended.current) return
    ended.current = true
    const res = outcome(me, bot)
    setWinner(res === 'win' ? 'me' : res === 'lose' ? 'bot' : null)
    const ko = me.hp <= 0 || bot.hp <= 0
    if (res === 'win') { arena.current?.play('bot', 'death'); arena.current?.play('me', 'victory') }
    else if (res === 'lose') { arena.current?.play('me', 'death'); arena.current?.play('bot', 'victory') }
    setTimeout(() => active.current && onDone({
      outcome: res, score: finalScore(me, res, botLevel), correct: me.correct, asked, timeMs: me.totalTimeMs,
      bestCombo: me.bestCombo, mistakes: mistakes.current, koAt: ko ? asked : null, level, bot: botLevel,
      vs: pvp?.oppName, leftEarly,
      practice: isOffice ? questions.slice(0, Math.max(asked, 1)).map((qq) => ({ en: qq.answer, vi: qq.word.vi })) : undefined,
    }), leftEarly ? 1200 : 2600)
  }, [botLevel, level, onDone, pvp, isOffice, questions])

  useEffect(() => { arena.current?.setShield('me', fighters.me.shield) }, [fighters.me.shield])
  useEffect(() => { arena.current?.setShield('bot', fighters.bot.shield) }, [fighters.bot.shield])

  // đếm ngược 3 giây
  useEffect(() => {
    if (phase !== 'countdown') return
    if (count === 0) {
      if (isGuest) { setPhase((p) => (p === 'countdown' ? 'wait' : p)); net!.send({ t: 'ready' }) } else setPhase('question')
      return
    }
    const t = setTimeout(() => setCount((c) => c - 1), 700)
    return () => clearTimeout(t)
  }, [phase, count])

  // hiện đáp án: đọc từ/câu tiếng Anh đúng (câu nghe thì đã nghe rồi)
  useEffect(() => {
    if (phase === 'reveal' && autoReadRef.current && q && q.kind !== 'listen') speak(revealText(q))
  }, [phase]) // eslint-disable-line react-hooks/exhaustive-deps

  // bắt đầu mỗi câu
  useEffect(() => {
    if (phase !== 'question') return
    startRef.current = performance.now()
    setLeftMs(questionMs)
    setPicked(null)
    setBotPick(null)
    setSayChoices(false)
    const { me, bot } = stateRef.current
    setRoundDamage(null)
    if (q.kind === 'listen' && autoReadRef.current) speak(q.word.word)
    if (q.kind === 'reply' && q.hear && autoReadRef.current) speak(spoken(q.hear))
    setHidden(me.prophecyLeft > 0 ? shuffle(q.options.filter((o) => o !== q.answer)).slice(0, 2) : [])
    if (net) {
      myAns.current = null
      setOppDone(false)
      if (isHost) {
        oppAns.current = null
        net.send({ t: 'q', idx })
        // đối thủ mất mạng giữa câu: coi như hết giờ
        clearTimeout(graceTimer.current)
        graceTimer.current = window.setTimeout(() => {
          if (!oppAns.current) { oppAns.current = { opt: null, timeMs: null }; hostResolveRef.current() }
        }, questionMs + 3000)
      }
      return
    }
    const a = botAnswer(botLevel)
    botRef.current = { correct: a.correct, timeMs: a.timeMs! }
    if (bot.specialReady) {
      const [b2, m2, ev] = specialAttack(bot, me, 'bot')
      setFighters({ me: m2, bot: b2 })
      showEvents(ev)
      if (m2.hp <= 0) { setPhase('reveal'); setTimeout(() => finishMatch(m2, b2, idx), 1200) }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase, idx])

  // Máy chủ phòng: khi đủ câu trả lời của hai bên thì tính kết quả và gửi cho khách
  const hostResolve = () => {
    if (!net || !isHost || !myAns.current || !oppAns.current || ended.current) return
    const i = idxRef.current
    const qq = questions[i]
    const mine = myAns.current, theirs = oppAns.current
    myAns.current = null; oppAns.current = null
    clearTimeout(graceTimer.current)
    const { me, bot } = stateRef.current
    const r = resolveRound(me, bot,
      { correct: mine.opt === qq.answer, timeMs: mine.timeMs ?? questionMs },
      { correct: theirs.opt === qq.answer, timeMs: theirs.timeMs ?? questionMs }, !!teams)
    const meNext = { ...r.me, prophecyLeft: Math.max(0, r.me.prophecyLeft - (me.prophecyLeft > 0 ? 1 : 0)) }
    const botNext = { ...r.bot, prophecyLeft: Math.max(0, r.bot.prophecyLeft - (bot.prophecyLeft > 0 ? 1 : 0)) }
    net.send({ t: 'r', idx: i, host: meNext, guest: botNext, events: r.events, hostPick: mine.opt, guestPick: theirs.opt })
    showRound(meNext, botNext, r.events, mine.opt, theirs.opt, i)
  }
  const hostResolveRef = useRef(hostResolve)
  hostResolveRef.current = hostResolve

  /** Hiện kết quả một câu (dùng chung cho máy chủ và khách) */
  const showRound = (meNext: Fighter, botNext: Fighter, events: HitEvent[], myOpt: string | null, oppOpt: string | null, i: number) => {
    const qq = questions[i]
    setPicked(myOpt)
    setBotPick(oppOpt)
    setFighters({ me: meNext, bot: botNext })
    recordResult(qq.word.word, myOpt === qq.answer)
    if (myOpt !== qq.answer) mistakes.current.push({ context: qq.office ? qq.prompt : undefined, word: qq.word.word, vi: qq.word.vi, picked: myOpt })
    setRoundDamage(events.reduce((sum, hit) => sum + (hit.by === 'me' && !hit.blocked ? hit.amount : 0), 0))
    showEvents(events)
    setPhase('reveal')
    const asked = i + 1
    setTimeout(() => {
      if (ended.current) return
      if (meNext.hp <= 0 || botNext.hp <= 0 || asked >= questions.length) finishMatch(meNext, botNext, asked)
      else if (isHost) { setIdx(asked); setPhase('question') }
      else if (pendingQ.current !== null) { const n = pendingQ.current; pendingQ.current = null; setIdx(n); setPhase('question') }
      else setPhase('wait')
    }, REVEAL_MS + (qq.office ? 1500 : 0) + events.length * (teams ? 2100 : 250))
  }

  const resolve = useCallback((opt: string | null) => {
    if (phase !== 'question' || ended.current) return
    const t = Math.min(questionMs, Math.round(performance.now() - startRef.current))
    if (net) {
      const a = { opt, timeMs: opt === null ? null : t }
      setPicked(opt)
      setPhase('answered')
      if (isHost) { myAns.current = a; net.send({ t: 'done', idx }); hostResolveRef.current() }
      else net.send({ t: 'a', idx, ...a })
      return
    }
    const myA = { correct: opt === q.answer, timeMs: opt === null ? questionMs : t }
    const b = botRef.current
    const wrong = q.options.filter((o) => o !== q.answer)
    setPicked(opt)
    setBotPick(b.correct ? q.answer : wrong[Math.floor(Math.random() * wrong.length)])
    const { me, bot } = stateRef.current
    const r = resolveRound(me, bot, myA, { correct: b.correct, timeMs: b.timeMs })
    const meNext = { ...r.me, prophecyLeft: Math.max(0, r.me.prophecyLeft - (me.prophecyLeft > 0 ? 1 : 0)) }
    setFighters({ me: meNext, bot: r.bot })
    recordResult(q.word.word, myA.correct)
    if (!myA.correct) mistakes.current.push({ context: isOffice ? q.prompt : undefined, word: q.word.word, vi: q.word.vi, picked: opt })
    setRoundDamage(r.events.reduce((sum, hit) => sum + (hit.by === 'me' && !hit.blocked ? hit.amount : 0), 0))
    showEvents(r.events)
    setPhase('reveal')
    const asked = idx + 1
    setTimeout(() => {
      if (meNext.hp <= 0 || r.bot.hp <= 0 || asked >= questions.length) finishMatch(meNext, r.bot, asked)
      else { setIdx(asked); setPhase('question') }
    }, REVEAL_MS + (q.office ? 1500 : 0) + r.events.length * 250)
  }, [phase, q, idx, questions.length, questionMs, isOffice, showEvents, finishMatch, net, isHost])

  // nhận tin nhắn từ máy đối thủ
  useEffect(() => {
    if (!net) return
    const off = net.on((m) => {
      // trận đã xong: tin nhắn "đấu tiếp" để dành cho màn kết quả
      if (ended.current) { if (m.t === 'rematch' || m.t === 'start' || m.t === 'bye') net.requeue(m); return }
      const { me, bot } = stateRef.current
      if (isHost) {
        if (m.t === 'ready' && !oppAns.current && (phaseRef.current === 'question' || phaseRef.current === 'answered')) {
          // khách vào muộn / lỡ câu hỏi: gửi lại câu hiện tại
          net.send({ t: 'q', idx: idxRef.current })
        } else if (m.t === 'a' && m.idx === idxRef.current && !oppAns.current) {
          oppAns.current = { opt: m.opt, timeMs: m.timeMs }
          setOppDone(true)
          hostResolveRef.current()
        } else if (m.t === 'sp') {
          const [b2, m2, ev] = specialAttack(bot, me, 'bot')
          if (!ev.length) return
          setFighters({ me: m2, bot: b2 })
          showEvents(ev)
          net.send({ t: 's', host: m2, guest: b2, events: ev })
          if (m2.hp <= 0) { setPhase('reveal'); setTimeout(() => finishMatch(m2, b2, idxRef.current + 1), 1200) }
        }
      } else {
        if (m.t === 'q') {
          const ph = phaseRef.current
          // câu mới tới khi mình còn đang xem kết quả câu trước: đợi xem xong rồi mới chuyển
          if (ph === 'reveal') { if (m.idx > idxRef.current) pendingQ.current = m.idx; return }
          if (m.idx === idxRef.current && ph !== 'wait' && ph !== 'countdown') return
          setIdx(m.idx); setPhase('question')
        } else if (m.t === 'done') { if (m.idx === idxRef.current) setOppDone(true) }
        else if (m.t === 'r') showRound(m.guest, m.host, flipEvents(m.events), m.guestPick, m.hostPick, m.idx)
        else if (m.t === 's') {
          setFighters({ me: m.guest, bot: m.host })
          showEvents(flipEvents(m.events))
          if (m.guest.hp <= 0 || m.host.hp <= 0) { setPhase('reveal'); setTimeout(() => finishMatch(m.guest, m.host, idxRef.current + 1), 1200) }
        }
      }
      if (m.t === 'bye') leave()
    })
    const leave = () => {
      if (ended.current) return
      setOppLeft(true)
      const s = stateRef.current
      finishMatch(s.me, { ...s.bot, hp: 0 }, idxRef.current + 1, true)
    }
    const offClose = net.onClose(leave)
    return () => { off(); offClose() }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [net])

  useEffect(() => () => { clearTimeout(graceTimer.current) }, [])

  // khách đang chờ câu hỏi: cứ 2 giây hỏi lại máy chủ phòng một lần
  useEffect(() => {
    if (!isGuest || phase !== 'wait') return
    const iv = setInterval(() => net!.send({ t: 'ready' }), 2000)
    return () => clearInterval(iv)
  }, [isGuest, phase, net])

  // đồng hồ
  useEffect(() => {
    if (phase !== 'question') return
    const iv = setInterval(() => {
      const left = questionMs - (performance.now() - startRef.current)
      setLeftMs(Math.max(0, Math.ceil(left / 1000)) * 1000)
      if (left <= 0) resolve(null)
    }, 100)
    return () => clearInterval(iv)
  }, [phase, resolve, questionMs])

  const special = () => {
    if (phase !== 'question') return
    const { me, bot } = stateRef.current
    if (me.hero === 'mage' && me.specialReady) setHidden(shuffle(q.options.filter((o) => o !== q.answer)).slice(0, 2))
    if (isGuest) { net!.send({ t: 'sp' }); setFighters({ me: { ...me, specialReady: false }, bot }); return }
    const [m2, b2, ev] = specialAttack(me, bot, 'me')
    setFighters({ me: m2, bot: b2 })
    if (isHost) net!.send({ t: 's', host: m2, guest: b2, events: ev })
    showEvents(ev)
    if (b2.hp <= 0) { setPhase('reveal'); setTimeout(() => finishMatch(m2, b2, idx + 1), 1200) }
  }

  const { me, bot } = fighters
  const optClass = (o: string) => {
    if (phase === 'answered') return o === picked ? 'chosen' : 'dim'
    if (phase !== 'reveal') return ''
    if (o === q.answer) return 'right'
    if (o === picked) return 'wrong'
    return 'dim'
  }

  const opponent = pvp?.oppName ?? (botSkin === 'monster-green' ? 'Quái rừng' : 'Quái một mắt')
  const timerText = phase === 'countdown' ? count || 'Đấu!' : phase === 'wait' ? '…' : Math.ceil(leftMs / 1000) + 's'
  const feedback = oppLeft ? 'Đối thủ đã thoát' : phase === 'answered' ? 'Đã chọn. Chờ đối thủ trả lời…'
    : phase === 'wait' ? 'Chờ câu hỏi…' : phase === 'question' && oppDone ? opponent + ' đã trả lời!'
    : phase !== 'reveal' || roundDamage === null ? ''
    : picked === q.answer ? 'Chính xác!' + (roundDamage ? ' +' + roundDamage + ' sát thương' : '')
    : (picked === null ? 'Hết giờ' : 'Chưa đúng') + ' · ' + q.answer
  const arena2D = (
    <div className="arena sprite-arena" style={{ backgroundImage: `url(${import.meta.env.BASE_URL}fx/arena-bg.webp)` }}>
      <div className={`fighter ${anim.me}`}>
        <BattleSprite skin={me.hero} action={anim.me} won={winner === 'me'} lost={winner === 'bot'} shield={me.shield} />
        <small>{heroById(me.hero).name}</small>
        {fx.filter((f) => f.target === 'me').map((f) => <span key={f.id} className={`float ${f.kind}`}>{f.text}</span>)}
      </div>
      <div className={`fighter ${anim.bot}`}>
        <BattleSprite skin={botSkin} action={anim.bot} won={winner === 'bot'} lost={winner === 'me'} shield={bot.shield} />
        <small>{opponent}</small>
        {fx.filter((f) => f.target === 'bot').map((f) => <span key={f.id} className={`float ${f.kind}`}>{f.text}</span>)}
      </div>
    </div>
  )

  return (
    <div className={'screen battle' + (isOffice ? ' workplace-battle' : '')}>
      <div className="battle-stage">
      <header className="duel-header">
        <BackButton onClick={() => { net?.close(); onQuit() }} />
        <h1>{teams ? 'Tam Quốc · 5 đấu 5' : 'Word Duel'}</h1>
        {canSpeak() && <button type="button" className="icon-btn voice-toggle" aria-label="Tự động đọc tiếng Anh" aria-pressed={autoRead} onClick={() => {
          autoReadRef.current = !autoRead
          setAutoRead(!autoRead)
          if (autoRead) stopSpeaking()
          else if (q.kind === 'listen' && phase === 'question') speak(q.word.word)
        }}><SpeakerIcon muted={!autoRead} /></button>}
      </header>
      <div className="duel-hud">
        {teams ? <TeamBar label={'Bạn · '+factions[teams[0]]} hp={me.hp} /> : <HpBar skin={me.hero} label="Bạn" hp={me.hp} color="#55d990" />}
        <span className="duel-clock" aria-label="Thời gian">{timerText}</span>
        {teams ? <TeamBar label={opponent+' · '+factions[teams[1]]} hp={bot.hp} /> : <HpBar skin={botSkin} label={opponent} hp={bot.hp} color="#55d990" right />}
      </div>
      {teams ? <KingdomArena left={teams[0]} right={teams[1]} strike={strikes[0] ?? null} onRest={nextStrike} onHit={noop} onReady={noop} /> : <Suspense fallback={arena2D}>
        <Arena3D ref={arena} me={me.hero} bot={botSkin} fallback={arena2D}>
          <div className="fx-left">{fx.filter((f) => f.target === 'me').map((f) => <span key={f.id} className={`float ${f.kind}`}>{f.text}</span>)}</div>
          <div className="fx-right">{fx.filter((f) => f.target === 'bot').map((f) => <span key={f.id} className={`float ${f.kind}`}>{f.text}</span>)}</div>
        </Arena3D>
      </Suspense>}
      {teams && phase === 'reveal' && picked !== q.answer && botPick !== q.answer && <small role="status">Cả hai trả lời sai hoặc hết giờ · mỗi phe mất 8 HP</small>}
      <div className="duel-progress">
        <progress aria-label="Tiến độ trận đấu" value={idx + 1} max={questions.length} />
        <b>Câu {idx + 1}/{questions.length}</b>
      </div>
      </div>
      <div className="battle-panel">
      {phase !== 'countdown' && phase !== 'wait' && <>
        <div className="question">
          <small>{isOffice ? q.word.topic + ' · ' : ''}{QUESTION_HINT[q.kind]}</small>
          {q.kind === 'listen'
            ? <button type="button" className="speak-big" onClick={() => speak(q.word.word)} aria-label="Nghe lại">
                <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M11 5 6 9H2v6h4l5 4z" /><path d="M15.5 8.5a5 5 0 0 1 0 7M19 5a10 10 0 0 1 0 14" /></svg>
                <span>Nghe lại</span>
              </button>
            : q.kind === 'reply'
              ? <button type="button" className="hear-line" onClick={() => q.hear && speak(spoken(q.hear))} aria-label="Nghe lại câu đồng nghiệp nói">
                  <SpeakerIcon /><span>“{q.prompt}”</span>
                </button>
              : <b className={q.kind === 'fill' || isOffice ? 'sentence' : ''}>{q.prompt}</b>}
          {q.kind === 'en-vi' && canSpeak() && <button type="button" className="word-audio" aria-label="Nghe phát âm" onClick={() => speak(q.word.word)}><SpeakerIcon /></button>}
          {phase === 'reveal' && q.kind !== 'en-vi' && q.kind !== 'vi-en' && <em className="meaning">{q.word.word} = {q.word.vi}</em>}
          {phase === 'reveal' && q.kind !== 'en-vi' && canSpeak() && <button type="button" className="word-audio" aria-label="Nghe câu tiếng Anh" onClick={() => speak(revealText(q))}><SpeakerIcon /></button>}
        </div>
        {q.kind === 'say' && !sayChoices
          ? <div className="say-battle">
              <SayCheck key={idx} text={q.answer} hidden compact disabled={phase !== 'question'}
                onResult={(r) => { if (phaseRef.current === 'question') resolve(r.score >= PASS ? q.answer : '🎤 ' + (r.heard || '…')) }} />
              {phase === 'question' && <button type="button" className="link-btn" onClick={() => setSayChoices(true)}>Không nói được? Chọn đáp án</button>}
              {phase !== 'question' && <p className="order-answer">✓ {q.answer}</p>}
            </div>
          : q.kind === 'order' && q.chunks
          ? <OrderBuilder key={idx} chunks={q.chunks} answer={q.answer} phase={phase} picked={picked} onDone={(s) => resolve(s)} />
          : <div className={'grid2 answers' + (q.kind === 'polite' ? ' two' : '')}>
          {q.options.map((o) => (
            <button key={o} type="button" className={`answer ${optClass(o)}`} disabled={phase !== 'question' || hidden.includes(o)} style={hidden.includes(o) ? { visibility: 'hidden' } : undefined} onClick={() => resolve(o)}>
              {o}{phase === 'reveal' && o === q.answer && ' ✓'}
              {phase === 'reveal' && botPick === o && <span className="bot-tag">{pvp ? 'Bạn ấy' : 'Quái vật'}</span>}
            </button>
          ))}
        </div>}
      </>}
      <div role="status" className={'duel-feedback' + (phase === 'reveal' && picked === q.answer ? ' correct' : '')}>{feedback}</div>
      <div className="row-between duel-tools">
        <span className="chip">Combo ×{me.combo}</span>
        <button type="button" className={`special ${me.specialReady ? 'ready' : ''}`} disabled={!me.specialReady || phase !== 'question'} onClick={special}>
          {me.specialReady ? `Dùng chiêu: ${teams ? skillName(teams[0],idx % 5) : heroById(me.hero).special.split(':')[0]}` : `Chiêu đặc biệt (đúng ${5 - (me.combo % 5)} câu nữa)`}
        </button>

      </div>
      </div>
    </div>
  )
}
