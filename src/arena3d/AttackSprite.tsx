import { useLayoutEffect, useRef } from 'react'
import { CHARACTERS, type Skin } from './characters'
import { sampleStrike, strikeTiming, type Strike } from './attackMotion'

/** Same pose and release clock as the WebGL renderer, in the mirrored local sprite space. */
export function AttackSprite({ skin, move }: { skin: Skin; move: Strike }) {
  const body = useRef<HTMLImageElement>(null)
  const fx = useRef<HTMLImageElement>(null)
  const base = import.meta.env.BASE_URL + CHARACTERS[skin].sprite!.url
  useLayoutEffect(() => {
    const fighter = body.current!, effect = fx.current!
    const timing = strikeTiming(skin, move)
    const start = performance.now()
    let lastFrame = ''
    let raf = 0
    function paint(now: number) {
      const t = (now - start) / 1000
      const pose = sampleStrike(skin, move, t)
      if (lastFrame !== pose.frame) {
        fighter.src = base + '-' + pose.frame + '.webp'
        lastFrame = pose.frame
      }
      fighter.style.transform = `translate(${pose.dx * 38}%,${-pose.dy * 48}%) rotate(${pose.lean * .45}rad) scaleY(${pose.sy})`
      const progress = (t - timing.release) / timing.flight
      effect.style.visibility = progress >= 0 && progress <= 1 ? 'visible' : 'hidden'
      effect.style.transform = `translateX(${progress * 100}%)`
      if (t < Math.max(timing.end, timing.impact) + .05) raf = requestAnimationFrame(paint)
    }
    paint(start)
    return () => cancelAnimationFrame(raf)
  }, [base, move, skin])
  return <>
    <img ref={body} src={base + '-charge.webp'} alt="" style={{ transformOrigin: 'center bottom' }} />
    <img ref={fx} className={'impact-trail trail-' + skin} src={import.meta.env.BASE_URL + 'fx/strike-' + skin + '.webp'} alt="" />
  </>
}
