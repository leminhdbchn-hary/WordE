import { forwardRef, useEffect, useImperativeHandle, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import type { HeroId } from '../game/types'
import type { Move } from './characters'
import { ArenaScene, webglAvailable } from './scene'
import type { Side } from './scene'

export interface ArenaHandle { play: (side: Side, move: Move) => void; setShield: (side: Side, on: boolean) => void; strike: (side: Side, move: 'attack' | 'special', hits: boolean) => void }

/** Sân đấu 3D. Nếu máy không hỗ trợ 3D hoặc tải mô hình lỗi thì hiện `fallback` (bản 2D). */
const Arena3D = forwardRef<ArenaHandle, { me: HeroId; bot: HeroId; fallback: ReactNode; children?: ReactNode }>(
  function Arena3D({ me, bot, fallback, children }, ref) {
    const host = useRef<HTMLDivElement>(null)
    const scene = useRef<ArenaScene | null>(null)
    const [state, setState] = useState<'loading' | 'ready' | 'failed'>(() => (webglAvailable() ? 'loading' : 'failed'))

    useEffect(() => {
      if (state === 'failed' || !host.current) return
      const s = new ArenaScene(host.current)
      scene.current = s
      // ?debug: mở sân đấu từ bảng điều khiển trình duyệt để thử chuyển động
      if (new URLSearchParams(location.search).has('debug')) (window as unknown as { arena: ArenaScene }).arena = s
      s.setHeroes(me, bot).then(() => setState('ready')).catch((e) => { console.error(e); setState('failed') })
      return () => { s.dispose(); scene.current = null }
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [me, bot])

    useImperativeHandle(ref, () => ({
      play: (side, move) => scene.current?.play(side, move),
      setShield: (side, on) => scene.current?.setShield(side, on),
      strike: (side, move, hits) => scene.current?.strike(side, move, hits),
    }), [])

    if (state === 'failed') return <>{fallback}</>
    return (
      <div className="arena3d">
        <div ref={host} className="arena3d-canvas" />
        {state === 'loading' && <div className="arena3d-loading">Đang tải sân đấu…</div>}
        {children}
      </div>
    )
  })

export default Arena3D
