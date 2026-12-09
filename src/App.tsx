import { lazy, Suspense, useState } from 'react'
import type { BotLevel, Course, HeroId, Level } from './game/types'
import { LevelScreen, HeroScreen, ResultScreen } from './screens'
import './interface.css'
import type { MatchSummary, PvpSetup } from './Battle'
import { cleanCode } from './net'
const Battle = lazy(() => import('./Battle'))
const FriendScreen = lazy(() => import('./FriendScreen').then(m => ({ default: m.FriendScreen })))
const RematchPanel = lazy(() => import('./FriendScreen').then(m => ({ default: m.RematchPanel })))

const Kingdoms = lazy(() => import('./Kingdoms'))
const DialogueScreen = lazy(() => import('./Dialogue').then(m => ({ default: m.DialogueScreen })))
const ProgressScreen = lazy(() => import('./Progress').then(m => ({ default: m.ProgressScreen })))
const LearnScreen = lazy(() => import('./Learn').then(m => ({ default: m.LearnScreen })))

type Screen = 'progress' | 'dialog' | 'learn' | 'kingdom' | 'level' | 'hero' | 'friend' | 'battle' | 'result'

export default function App() {
  // mở bằng link mời (?room=MÃ) thì vào thẳng bước chọn nhân vật
  const [invite, setInvite] = useState(() => cleanCode(new URLSearchParams(location.search).get('room') ?? ''))
  const [screen, setScreen] = useState<Screen>(invite ? 'hero' : 'level')
  const [level, setLevel] = useState<Level>('A1')
  const [course, setCourse] = useState<Course>('workplace')
  const [hero, setHero] = useState<HeroId>('knight')
  const [bot, setBot] = useState<BotLevel>('mid')
  const [summary, setSummary] = useState<MatchSummary | null>(null)
  const [matchKey, setMatchKey] = useState(0)
  const [pvp, setPvp] = useState<PvpSetup | undefined>()

  const clearInvite = () => {
    if (!invite) return
    setInvite('')
    history.replaceState(null, '', location.pathname)
  }
  const endPvp = (silent = false) => { pvp?.net.close(silent); setPvp(undefined) }

  return (
    <main className={`app ${screen === 'battle' ? 'app-battle' : ''}`}>
      <div className="backdrop" aria-hidden="true" style={{ backgroundImage: `url(${import.meta.env.BASE_URL}fx/arena-bg.webp)` }} />
      <Suspense fallback={<p className="route-loading" role="status">Đang tải…</p>}>
      {screen === 'level'  && <LevelScreen course={course} onCourse={setCourse} initial={level} onNext={(l) => { setLevel(l); setScreen('hero') }} onLearn={(l) => { setLevel(l); setScreen('learn') }} onDialog={(l) => { setLevel(l); setScreen('dialog') }} onProgress={() => setScreen('progress')} />}
      {screen === 'progress' && <ProgressScreen course={course} level={level} onBack={() => setScreen('level')} onLearn={(c, l) => { setCourse(c); setLevel(l); setScreen('learn') }} />}
      {screen === 'dialog' && <DialogueScreen level={level} onBack={() => setScreen('level')} />}
      {screen === 'learn' && <LearnScreen course={course} level={level} onBack={() => setScreen('level')} onBattle={() => setScreen('hero')} />}
      {screen === 'kingdom' && <Suspense fallback={<p>Đang mở đấu trường…</p>}><Kingdoms level={level} course={course} onBack={() => setScreen('hero')} /></Suspense>}
      {screen === 'hero' && <HeroScreen onKingdom={() => setScreen('kingdom')} level={level} initialHero={hero} initialBot={bot} invite={invite || undefined}
        onBack={() => { clearInvite(); setScreen('level') }}
        onStart={(h, b) => { clearInvite(); setHero(h); setBot(b); setPvp(undefined); setMatchKey((k) => k + 1); setScreen('battle') }}
        onFriend={(h) => { setHero(h); setScreen('friend') }} />}
      {screen === 'friend' && <FriendScreen course={course} level={level} hero={hero} onBack={() => setScreen('hero')}
        onStart={(p, l) => { clearInvite(); setLevel(l); setPvp(p); setMatchKey((k) => k + 1); setScreen('battle') }} />}
      {screen === 'battle' && <Battle course={course} key={matchKey} level={level} hero={hero} botLevel={bot} pvp={pvp}
        onQuit={() => { endPvp(); setScreen('hero') }} onDone={(s) => { if (s.leftEarly) endPvp(true); setSummary(s); setScreen('result') }} />}
      {screen === 'result' && summary && <ResultScreen hero={hero} s={summary}
        rematch={pvp && !pvp.net.closed ? <RematchPanel pvp={pvp} level={level} hero={hero}
          onStart={(p, l) => { setLevel(l); setPvp(p); setMatchKey((k) => k + 1); setScreen('battle') }} /> : undefined}
        onReplay={() => { if (summary.vs) { endPvp(); setScreen('friend') } else { setMatchKey((k) => k + 1); setScreen('battle') } }}
        onHome={() => { endPvp(); setScreen('level') }} />}
      </Suspense>
    </main>
  )
}


