import { useState } from 'react'
import type { BotLevel, HeroId, Level } from './game/types'
import { LevelScreen, HeroScreen, ResultScreen } from './screens'
import Battle from './Battle'
import type { MatchSummary } from './Battle'

type Screen = 'level' | 'hero' | 'battle' | 'result'

export default function App() {
  const [screen, setScreen] = useState<Screen>('level')
  const [level, setLevel] = useState<Level>('A1')
  const [hero, setHero] = useState<HeroId>('knight')
  const [bot, setBot] = useState<BotLevel>('mid')
  const [summary, setSummary] = useState<MatchSummary | null>(null)
  const [matchKey, setMatchKey] = useState(0)

  return (
    <main className="app">
      {screen === 'level' && <LevelScreen initial={level} onNext={(l) => { setLevel(l); setScreen('hero') }} />}
      {screen === 'hero' && <HeroScreen level={level} initialHero={hero} initialBot={bot} onBack={() => setScreen('level')}
        onStart={(h, b) => { setHero(h); setBot(b); setMatchKey((k) => k + 1); setScreen('battle') }} />}
      {screen === 'battle' && <Battle key={matchKey} level={level} hero={hero} botLevel={bot}
        onQuit={() => setScreen('hero')} onDone={(s) => { setSummary(s); setScreen('result') }} />}
      {screen === 'result' && summary && <ResultScreen s={summary}
        onReplay={() => { setMatchKey((k) => k + 1); setScreen('battle') }} onHome={() => setScreen('level')} />}
    </main>
  )
}
