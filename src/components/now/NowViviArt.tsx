import { useEffect, useMemo, useRef, useState } from 'react'
import { getRects, H, W, type FrameSpec } from '@/components/react/vivi/sprites'

const STATIC_SPEC: FrameSpec = { pose: 'idle', expr: 'neutral' }

function getAnimatedSpec(tick: number, hovered: boolean): FrameSpec {
  const tail: 0 | 1 = (Math.floor(tick / 2) % 2) as 0 | 1
  const fxFrame: 0 | 1 = (tick % 2) as 0 | 1

  if (hovered) {
    const phase = tick % 4
    if (phase === 1) {
      return { pose: 'cheer', expr: 'happy', tail, fx: 'sparkle', fxFrame, glow: true }
    }
    if (phase === 3) {
      return { pose: 'wave', expr: 'wink', tail, fx: 'sparkle', fxFrame, glow: true }
    }
    return { pose: 'wave', expr: 'happy', tail, fx: 'sparkle', fxFrame, glow: true }
  }

  const step = tick % 16
  if (step === 10) {
    return { pose: 'idle', expr: 'blink', tail }
  }
  if (step === 5 || step === 6 || step === 14) {
    return { pose: 'bob', expr: 'neutral', tail }
  }
  return { pose: 'idle', expr: 'neutral', tail }
}

export default function NowViviArt() {
  const rootRef = useRef<HTMLDivElement>(null)
  const [inView, setInView] = useState(false)
  const [hovered, setHovered] = useState(false)
  const [reduced, setReduced] = useState(true)
  const [tick, setTick] = useState(0)

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const syncMotion = () => setReduced(mq.matches)
    syncMotion()
    mq.addEventListener('change', syncMotion)

    const el = rootRef.current
    const card = el?.closest('.now-card')

    let observer: IntersectionObserver | undefined
    if (el && typeof IntersectionObserver !== 'undefined') {
      observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.target === el) {
              setInView(entry.isIntersecting)
            }
          }
        },
        { threshold: 0.1 },
      )
      observer.observe(el)
    } else {
      setInView(true)
    }

    const onEnter = () => setHovered(true)
    const onLeave = () => setHovered(false)

    if (card) {
      card.addEventListener('pointerenter', onEnter)
      card.addEventListener('pointerleave', onLeave)
      card.addEventListener('focusin', onEnter)
      card.addEventListener('focusout', onLeave)
    }

    return () => {
      mq.removeEventListener('change', syncMotion)
      observer?.disconnect()
      if (card) {
        card.removeEventListener('pointerenter', onEnter)
        card.removeEventListener('pointerleave', onLeave)
        card.removeEventListener('focusin', onEnter)
        card.removeEventListener('focusout', onLeave)
      }
    }
  }, [])

  useEffect(() => {
    if (reduced || !inView) return
    const ms = hovered ? 280 : 420
    const id = window.setInterval(() => {
      setTick((t) => (t + 1) % 64)
    }, ms)
    return () => window.clearInterval(id)
  }, [reduced, inView, hovered])

  const spec = useMemo(
    () => (reduced ? STATIC_SPEC : getAnimatedSpec(tick, hovered)),
    [reduced, tick, hovered],
  )
  const rects = useMemo(() => getRects(spec), [spec])

  return (
    <div
      ref={rootRef}
      className="w-16 h-[51px] sm:w-20 sm:h-16 opacity-65 dark:opacity-55 group-hover:opacity-90 transition-opacity motion-reduce:transition-none"
      aria-hidden="true"
    >
      <svg
        viewBox={`0 0 ${W} ${H}`}
        shapeRendering="crispEdges"
        className="block size-full"
        aria-hidden="true"
        focusable="false"
      >
        {rects.map((r, i) => (
          <rect key={i} x={r.x} y={r.y} width={r.w} height={1} fill={r.fill} />
        ))}
      </svg>
    </div>
  )
}
