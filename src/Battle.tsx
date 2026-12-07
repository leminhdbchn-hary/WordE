import { Suspense, lazy, useCallback, useEffect, useMemo, useRef, useState } from 'react'
import type { BotLevel, Fighter, HeroId, Level, Question } from './game/types'
import { makeMatch, shuffle } from './game/questions'
import { BOTS, KIND_LABEL, QUESTIONS_PER_MATCH, REVEAL_MS, SECONDS_PER_QUESTION, heroById } from './game/rules'
import { canSpeak, speak } from './speech'
import { botAnswer, finalScore, newFighter, outcome, resolveRound, castSpecial } from './game/engine'
import type { HitEvent, Outcome } from './game/engine'
import { Avatar, HpBar } from './components'
// 3D chỉ tải khi vào trận, để các màn hình chọn mở nhanh
const Arena3D = lazy(() => import('./arena3d/Arena3D'))
import type { ArenaHandle } from './arena3d/Arena3D'

export interface Mistake { word: string; vi: string; picked: string | null }
export interface MatchSummary {
  outcome: Outcome; score: number; correct: number; asked: number; timeMs: number; bestCombo: number
  mistakes: Mistake[]; koAt: number | null; level: Level; bot: BotLevel
}

type Phase = 'countdown' | 'question' | 'reveal'
interface Fx { id: number; target: 'me' | 'bot'; text: string; kind: 'dmg' | 'info' }

const QUESTION_HINT: Record<Question['kind'], string> = {
  'en-vi': 'Nghĩa của từ này là gì?', 'vi-en': 'Tiếng Anh của từ này là gì?',
  fill: 'Chọn từ điền vào chỗ trống', listen: 'Nghe và chọn từ bạn nghe được',
}

const BOT_HEROES: HeroId[] = ['knight', 'axe', 'ninja', 'mage']
const QUESTION_MS = SECONDS_PER_QUESTION * 1000

export default function Battle({ level, hero, botLevel, onDone, onQuit }: {
  level: Level; hero: HeroId; botLevel: BotLevel; onDone: (s: MatchSummary) => void; onQuit: () => void
}) {
  const questions = useMemo<Question[]>(() => makeMatch(level, QUESTIONS_PER_MATCH, canSpeak()), [level])
  const botHero = useMemo(() => BOT_HEROES[Math.floor(Math.random() * 4)], [])
  const [fighters, setFighters] = useState<{ me: Fighter; bot: Fighter }>(() => ({ me: newFighter(hero), bot: newFighter(botHero) }))
  const [idx, setIdx] = useState(0)
  const [phase, setPhase] = useState<Phase>('countdown')
  const [count, setCount] = useState(3)
  const [leftMs, setLeftMs] = useState(QUESTION_MS)
  const [picked, setPicked] = useState<string | null>(null)
  const [botPick, setBotPick] = useState<string | null>(null)
  const [hidden, setHidden] = useState<string[]>([])
  const [fx, setFx] = useState<Fx[]>([])
  const [anim, setAnim] = useState<{ me: string; bot: string }>({ me: '', bot: '' })

  const startRef = useRef(0)
  const botRef = useRef<{ correct: boolean; timeMs: number }>({ correct: false, timeMs: 0 })
  const stateRef = useRef(fighters)
  stateRef.current = fighters
  const mistakes = useRef<Mistake[]>([])
  const fxId = useRef(0)
  const ended = useRef(false)
  const arena = useRef<ArenaHandle>(null)

  const q = questions[idx]

  const showEvents = useCallback((events: HitEvent[]) => {
    events.forEach((e, i) => {
      setTimeout(() => {
        const target = e.label === 'Giơ khiên!' ? e.by : e.by === 'me' ? 'bot' : 'me'
        const id = ++fxId.current
        const text = e.blocked ? 'Chặn!' : e.amount ? `−${e.amount}${e.label ? ' ' + e.label : ''}` : e.label
        setFx((f) => [...f, { id, target, text, kind: e.amount ? 'dmg' : 'info' }])
        if (e.amount || e.blocked) setAnim(e.by === 'me' ? { me: 'lunge-r', bot: 'shake' } : { me: 'shake', bot: 'lunge-l' })
        const isSpecial = e.label.endsWith('!') && e.label !== 'Combo!' && e.label !== 'Khiên chặn!'
        if (e.label === 'Giơ khiên!') arena.current?.play(e.by, 'special')
        else if (e.amount || e.blocked) {
          arena.current?.strike(e.by, isSpecial ? 'special' : 'attack', !!e.amount)
        }
        setTimeout(() => setAnim({ me: '', bot: '' }), 450)
        setTimeout(() => setFx((f) => f.filter((x) => x.id !== id)), 1100)
      }, i * 380)
    })
  }, [])

  const finishMatch = useCallback((me: Fighter, bot: Fighter, asked: number) => {
    if (ended.current) return
    ended.current = true
    const res = outcome(me, bot)
    const ko = me.hp <= 0 || bot.hp <= 0
    if (res === 'win') { if (ko) arena.current?.play('bot', 'death'); arena.current?.play('me', 'victory') }
    else if (res === 'lose') { if (ko) arena.current?.play('me', 'death'); arena.current?.play('bot', 'victory') }
    setTimeout(() => onDone({
      outcome: res, score: finalScore(me, res, botLevel), correct: me.correct, asked, timeMs: me.totalTimeMs,
      bestCombo: me.bestCombo, mistakes: mistakes.current, koAt: ko ? asked : null, level, bot: botLevel,
    }), 2600)
  }, [botLevel, level, onDone])

  useEffect(() => { arena.current?.setShield('me', fighters.me.shield) }, [fighters.me.shield])
  useEffect(() => { arena.current?.setShield('bot', fighters.bot.shield) }, [fighters.bot.shield])

  // đếm ngược 3 giây
  useEffect(() => {
    if (phase !== 'countdown') return
    if (count === 0) { setPhase('question'); return }
    const t = setTimeout(() => setCount((c) => c - 1), 700)
    return () => clearTimeout(t)
  }, [phase, count])

  // bắt đầu mỗi câu
  useEffect(() => {
    if (phase !== 'question') return
    startRef.current = performance.now()
    setLeftMs(QUESTION_MS)
    setPicked(null)
    setBotPick(null)
    const a = botAnswer(botLevel)
    botRef.current = { correct: a.correct, timeMs: a.timeMs! }
    const { me, bot } = stateRef.current
    if (q.kind === 'listen') speak(q.word.word)
    setHidden(me.prophecyLeft > 0 ? shuffle(q.options.filter((o) => o !== q.answer)).slice(0, 2) : [])
    if (bot.specialReady) {
      const [b2, m2, ev] = castSpecial(bot, me, 'bot')
      setFighters({ me: m2, bot: b2 })
      showEvents(ev)
      if (m2.hp <= 0) setTimeout(() => finishMatch(m2, b2, idx), 1200)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase, idx])

  const resolve = useCallback((opt: string | null) => {
    if (phase !== 'question' || ended.current) return
    const t = Math.min(QUESTION_MS, Math.round(performance.now() - startRef.current))
    const myA = { correct: opt === q.answer, timeMs: opt === null ? null : t }
    const b = botRef.current
    const wrong = q.options.filter((o) => o !== q.answer)
    setPicked(opt)
    setBotPick(b.correct ? q.answer : wrong[Math.floor(Math.random() * wrong.length)])
    const { me, bot } = stateRef.current
    const r = resolveRound(me, bot, myA, { correct: b.correct, timeMs: b.timeMs })
    const meNext = { ...r.me, prophecyLeft: Math.max(0, r.me.prophecyLeft - (me.prophecyLeft > 0 ? 1 : 0)) }
    setFighters({ me: meNext, bot: r.bot })
    if (!myA.correct) mistakes.current.push({ word: q.word.word, vi: q.word.vi, picked: opt })
    showEvents(r.events)
    setPhase('reveal')
    const asked = idx + 1
    setTimeout(() => {
      if (meNext.hp <= 0 || r.bot.hp <= 0 || asked >= questions.length) finishMatch(meNext, r.bot, asked)
      else { setIdx(asked); setPhase('question') }
    }, REVEAL_MS + r.events.length * 250)
  }, [phase, q, idx, questions.length, showEvents, finishMatch])

  // đồng hồ
  useEffect(() => {
    if (phase !== 'question') return
    const iv = setInterval(() => {
      const left = QUESTION_MS - (performance.now() - startRef.current)
      setLeftMs(Math.max(0, left))
      if (left <= 0) resolve(null)
    }, 100)
    return () => clearInterval(iv)
  }, [phase, resolve])

  const special = () => {
    if (phase !== 'question') return
    const { me, bot } = stateRef.current
    const [m2, b2, ev] = castSpecial(me, bot, 'me')
    setFighters({ me: m2, bot: b2 })
    if (m2.hero === 'mage') setHidden(shuffle(q.options.filter((o) => o !== q.answer)).slice(0, 2))
    showEvents(ev)
    if (b2.hp <= 0) { setPhase('reveal'); setTimeout(() => finishMatch(m2, b2, idx + 1), 1200) }
  }

  const { me, bot } = fighters
  const optClass = (o: string) => {
    if (phase !== 'reveal') return ''
    if (o === q.answer) return 'right'
    if (o === picked) return 'wrong'
    return 'dim'
  }

  const center = (
    <div className="arena-center">
      {phase === 'countdown'
        ? <span className="countdown">{count || 'Đấu!'}</span>
        : <>
          <small>Câu {idx + 1}/{questions.length}</small>
          <span className="timer">{Math.ceil(leftMs / 1000)}s</span>
        </>}
    </div>
  )
  const arena2D = (
    <div className="arena">
      <div className={`fighter ${anim.me}`}>
        <Avatar hero={me.hero} size={92} className={me.shield ? 'shielded' : ''} />
        <small>{heroById(me.hero).name}</small>
        {fx.filter((f) => f.target === 'me').map((f) => <span key={f.id} className={`float ${f.kind}`}>{f.text}</span>)}
      </div>
      {center}
      <div className={`fighter ${anim.bot}`}>
        <Avatar hero={bot.hero} size={92} className={bot.shield ? 'shielded' : ''} />
        <small>{heroById(bot.hero).name}</small>
        {fx.filter((f) => f.target === 'bot').map((f) => <span key={f.id} className={`float ${f.kind}`}>{f.text}</span>)}
      </div>
    </div>
  )

  return (
    <div className="screen battle">
      <div className="grid2 tight">
        <HpBar label="Bạn" hp={me.hp} color="#5FD4B0" />
        <HpBar label={`Máy (${BOTS[botLevel].name})`} hp={bot.hp} color="#FF8A65" right />
      </div>
      <Suspense fallback={arena2D}>
        <Arena3D ref={arena} me={me.hero} bot={botHero} fallback={arena2D}>
          {center}
          <div className="fx-left">{fx.filter((f) => f.target === 'me').map((f) => <span key={f.id} className={`float ${f.kind}`}>{f.text}</span>)}</div>
          <div className="fx-right">{fx.filter((f) => f.target === 'bot').map((f) => <span key={f.id} className={`float ${f.kind}`}>{f.text}</span>)}</div>
        </Arena3D>
      </Suspense>
      <div className="timebar"><div style={{ width: `${(leftMs / QUESTION_MS) * 100}%` }} /></div>
      <div className="row-between">
        <span className="chip">Combo ×{me.combo}</span>
        <span className="muted small">{KIND_LABEL[q.kind]}</span>
      </div>
      {phase !== 'countdown' && <>
        <div className="question">
          <small>{QUESTION_HINT[q.kind]}</small>
          {q.kind === 'listen'
            ? <button type="button" className="speak-big" onClick={() => speak(q.word.word)} aria-label="Nghe lại">
                <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M11 5 6 9H2v6h4l5 4z" /><path d="M15.5 8.5a5 5 0 0 1 0 7M19 5a10 10 0 0 1 0 14" /></svg>
                <span>Nghe lại</span>
              </button>
            : <b className={q.kind === 'fill' ? 'sentence' : ''}>{q.prompt}</b>}
          {phase === 'reveal' && q.kind !== 'en-vi' && q.kind !== 'vi-en' && <em className="meaning">{q.word.word} = {q.word.vi}</em>}
        </div>
        <div className="grid2 answers">
          {q.options.map((o) => (
            <button key={o} type="button" className={`answer ${optClass(o)}`} disabled={phase !== 'question' || hidden.includes(o)} style={hidden.includes(o) ? { visibility: 'hidden' } : undefined} onClick={() => resolve(o)}>
              {o}
              {phase === 'reveal' && botPick === o && <span className="bot-tag">Máy</span>}
            </button>
          ))}
        </div>
      </>}
      <div className="row-between push">
        <button type="button" className={`special ${me.specialReady ? 'ready' : ''}`} disabled={!me.specialReady || phase !== 'question'} onClick={special}>
          {me.specialReady ? `Dùng chiêu: ${heroById(me.hero).special.split(':')[0]}` : `Chiêu đặc biệt (đúng ${5 - (me.combo % 5)} câu nữa)`}
        </button>
        <button type="button" className="link" onClick={onQuit}>Thoát</button>
      </div>
    </div>
  )
}
