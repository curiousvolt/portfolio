import { memo, useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { MessageCircle, MessageCircleOff, Volume2, VolumeX, X } from 'lucide-react'
import { getRects, H, W, type Expr, type Fx, type FrameSpec, type Pose } from './sprites'
import { ASK } from './lines'
import { useViviBrain } from './useViviBrain'

const Sprite = memo(function Sprite({ spec }: { spec: FrameSpec }) {
  const rects = getRects(spec)
  return (
    <svg viewBox={`0 0 ${W} ${H}`} shapeRendering="crispEdges" className="block size-full" aria-hidden="true" focusable="false">
      {rects.map((r, i) => (
        <rect key={i} x={r.x} y={r.y} width={r.w} height="1" fill={r.fill} />
      ))}
    </svg>
  )
})

const SPARKS = 5

function Sparks({ burst, reduced }: { burst: number; reduced: boolean }) {
  const refs = useRef<(HTMLSpanElement | null)[]>([])
  useEffect(() => {
    if (!burst || reduced) return
    refs.current.forEach((el, i) => {
      if (!el || typeof el.animate !== 'function') return
      const a = (-70 + (i * 140) / (SPARKS - 1) + (Math.random() * 20 - 10)) * (Math.PI / 180)
      const d = 26 + Math.random() * 24
      const dx = Math.sin(a) * d
      const dy = -Math.cos(a) * d
      el.animate(
        [
          { opacity: 0, transform: 'translate(-50%,-50%) scale(0.4)' },
          { opacity: 1, transform: `translate(calc(-50% + ${dx / 2}px), calc(-50% + ${dy / 2}px)) scale(1)`, offset: 0.35 },
          { opacity: 0, transform: `translate(calc(-50% + ${dx}px), calc(-50% + ${dy}px)) scale(0.5)` },
        ],
        { duration: 450 + Math.random() * 150, delay: i * 30, easing: 'ease-out' }
      )
    })
  }, [burst, reduced])
  return (
    <div className="pointer-events-none absolute inset-0 overflow-visible" aria-hidden="true">
      {Array.from({ length: SPARKS }).map((_, i) => (
        <span
          key={i}
          ref={(el) => {
            refs.current[i] = el
          }}
          className="absolute left-1/2 top-[8%] opacity-0"
        >
          <svg width="10" height="7" viewBox="0 0 16 10" fill="none" className="block">
            <path d="M0 5 L4 1 L7 8 L11 2 L16 5" stroke="#ffd23f" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
      ))}
    </div>
  )
}

const btn =
  'flex size-6 items-center justify-center rounded-full border border-border bg-card text-muted-foreground shadow-sm transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary [-webkit-tap-highlight-color:transparent]'

const LS_POS = 'vivi:pos'
const LS_X = 'vivi:x'
const MARGIN = 8 // keep ViVi fully on screen
const DRAG_PX = 6 // movement before a press becomes a drag (plain clicks still click)
const HOLD_MS = 600 // press and hold = hug
const FLING = 1.4 // release speed (px/ms) that makes it dizzy

type Pos = { x: number; y: number }

const measureSize = (el: HTMLElement | null, hidden: boolean) => {
  const small = typeof window !== 'undefined' && window.innerWidth < 640
  const fb = hidden ? (small ? 48 : 56) : (small ? 60 : 80)
  return {
    w: el?.offsetWidth || fb,
    h: el?.offsetHeight || fb,
  }
}

const readPos = (): Pos | null => {
  try {
    const raw = window.localStorage.getItem(LS_POS)
    if (raw) {
      const p = JSON.parse(raw) as Partial<Pos>
      if (typeof p?.x === 'number' && Number.isFinite(p.x) && typeof p?.y === 'number' && Number.isFinite(p.y)) {
        return { x: p.x, y: p.y }
      }
    }
    const vx = parseFloat(window.localStorage.getItem(LS_X) ?? '')
    if (Number.isFinite(vx)) {
      return { x: vx, y: Math.max(MARGIN, window.innerHeight - 96) }
    }
    return null
  } catch {
    return null
  }
}
const writePos = (p: Pos) => {
  try {
    window.localStorage.setItem(LS_POS, JSON.stringify({ x: Math.round(p.x), y: Math.round(p.y) }))
  } catch {
    /* storage unavailable */
  }
}
const clampX = (x: number, w: number) => Math.max(MARGIN, Math.min(x, Math.max(MARGIN, window.innerWidth - w - MARGIN)))
const clampY = (y: number, h: number) => Math.max(MARGIN, Math.min(y, Math.max(MARGIN, window.innerHeight - h - MARGIN)))

// Same row as the mobile reading pill on post/project pages (below xl), so one position fits everywhere.
const BOTTOM = 'calc(1rem + env(safe-area-inset-bottom, 0px))'
const DOCKED_BOTTOM = 'calc(4.5rem + env(safe-area-inset-bottom, 0px))'

export default function Vivi() {
  const reducedMotion = useReducedMotion()
  const reduced = !!reducedMotion
  const anchorRef = useRef<HTMLDivElement>(null)
  const bodyRef = useRef<HTMLDivElement>(null)
  const squashRef = useRef<HTMLDivElement>(null)
  const [tick, setTick] = useState(0)
  const b = useViviBrain(anchorRef, reduced)
  const [touchOpen, setTouchOpen] = useState(false)
  const touchTimer = useRef<number | undefined>(undefined)
  const [ghost, setGhost] = useState(false)
  const [step, setStep] = useState(false)
  const [picked, setPicked] = useState<number | null>(null)
  const [pos, setPos] = useState<Pos | null>(null) // dragged 2D offset in px (null = default corner)
  const [wide, setWide] = useState(false) // xl and up: ViVi is not docked beside the reading pill
  const posRef = useRef<Pos | null>(null)
  const drag = useRef<{ id: number; sx: number; sy: number; ox: number; oy: number; moved: boolean; lx: number; ly: number; lt: number; v: number } | null>(null)
  const holdTimer = useRef<number | undefined>(undefined)
  const held = useRef(false)
  const suppressUntil = useRef(0)
  const bubbleEl = useRef<HTMLDivElement>(null)
  const bubbleArrowEl = useRef<HTMLSpanElement>(null)
  const askEl = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const saved = readPos()
    if (saved) {
      const { w, h } = measureSize(anchorRef.current, b.hidden)
      const clamped = { x: clampX(saved.x, w), y: clampY(saved.y, h) }
      posRef.current = clamped
      setPos(clamped)
    }
    const mq = window.matchMedia('(min-width: 1280px)')
    const on = () => setWide(mq.matches)
    on()
    mq.addEventListener('change', on)
    return () => {
      mq.removeEventListener('change', on)
      window.clearTimeout(holdTimer.current)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps -- initial load only; reclamp runs on b.ready/b.hidden
  }, [])

  // keep ViVi on screen when the viewport changes
  const reclamp = useCallback(() => {
    const { w, h } = measureSize(anchorRef.current, b.hidden)
    setPos((prev) => {
      if (prev === null) return prev
      const c = { x: clampX(prev.x, w), y: clampY(prev.y, h) }
      if (c.x === prev.x && c.y === prev.y) return prev
      posRef.current = c
      return c
    })
  }, [b.hidden])

  // the speech bubble and Ask card follow ViVi and never leave the screen
  const layoutPopovers = useCallback(() => {
    const a = anchorRef.current
    if (!a) return
    const r = a.getBoundingClientRect()
    const vw = window.innerWidth
    const vh = window.innerHeight
    for (const el of [bubbleEl.current, askEl.current]) {
      if (!el) continue
      const isAsk = el === askEl.current
      if (isAsk) el.style.maxHeight = ''
      const w = el.offsetWidth
      const h = el.offsetHeight
      const idealLeft = r.left + r.width / 2 - w / 2
      const left = Math.max(MARGIN, Math.min(idealLeft, Math.max(MARGIN, vw - w - MARGIN)))
      const off = left - r.left
      el.style.left = `${off}px`
      const centerInBubble = r.left + r.width / 2 - left
      const arrowMax = Math.max(8, w - 18)
      const arrowLeft = Math.max(8, Math.min(arrowMax, centerInBubble - 5))
      el.style.setProperty('--arrow', `${arrowLeft}px`)

      const spaceAbove = r.top - MARGIN
      const spaceBelow = vh - r.bottom - MARGIN
      const putBelow = spaceAbove < h + 12 && spaceBelow > spaceAbove
      if (putBelow) {
        el.style.bottom = 'auto'
        el.style.top = '100%'
        el.style.marginBottom = '0px'
        el.style.marginTop = '10px'
      } else {
        el.style.top = 'auto'
        el.style.bottom = '100%'
        el.style.marginTop = '0px'
        el.style.marginBottom = '10px'
      }
      if (isAsk) {
        const avail = Math.max(80, Math.floor((putBelow ? spaceBelow : spaceAbove) - 12))
        el.style.maxHeight = `${avail}px`
      }
      if (el === bubbleEl.current && bubbleArrowEl.current) {
        const arrow = bubbleArrowEl.current
        arrow.style.top = putBelow ? '-5px' : 'auto'
        arrow.style.bottom = putBelow ? 'auto' : '-5px'
        arrow.style.borderTopWidth = putBelow ? '1px' : '0px'
        arrow.style.borderLeftWidth = putBelow ? '1px' : '0px'
        arrow.style.borderBottomWidth = putBelow ? '0px' : '1px'
        arrow.style.borderRightWidth = putBelow ? '0px' : '1px'
      }
    }
  }, [])

  useEffect(() => {
    const onResize = () => {
      reclamp()
      layoutPopovers()
      requestAnimationFrame(layoutPopovers)
    }
    window.addEventListener('resize', onResize, { passive: true })
    const vv = window.visualViewport
    vv?.addEventListener('resize', onResize, { passive: true })
    return () => {
      window.removeEventListener('resize', onResize)
      vv?.removeEventListener('resize', onResize)
    }
  }, [reclamp, layoutPopovers])
  useLayoutEffect(() => {
    reclamp()
  }, [b.ready, b.hidden, reclamp])
  useLayoutEffect(() => {
    layoutPopovers()
  }, [b.bubble, b.askOpen, picked, pos, b.hidden, b.ready, layoutPopovers])

  const onDown = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return
    const r = anchorRef.current?.getBoundingClientRect()
    drag.current = {
      id: e.pointerId,
      sx: e.clientX,
      sy: e.clientY,
      ox: r?.left ?? 0,
      oy: r?.top ?? 0,
      moved: false,
      lx: e.clientX,
      ly: e.clientY,
      lt: performance.now(),
      v: 0,
    }
    held.current = false
    try {
      e.currentTarget.setPointerCapture(e.pointerId)
    } catch {
      /* capture unsupported */
    }
    window.clearTimeout(holdTimer.current)
    holdTimer.current = window.setTimeout(() => {
      if (!drag.current || drag.current.moved) return
      held.current = true
      b.hug()
    }, HOLD_MS)
  }
  const onMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    const d = drag.current
    if (!d || d.id !== e.pointerId) return
    const dx = e.clientX - d.sx
    const dy = e.clientY - d.sy
    if (!d.moved) {
      if (Math.hypot(dx, dy) < DRAG_PX) return
      window.clearTimeout(holdTimer.current)
      if (held.current) return
      d.moved = true
      b.dragStart()
    }
    const { w, h } = measureSize(anchorRef.current, b.hidden)
    const next = { x: clampX(d.ox + dx, w), y: clampY(d.oy + dy, h) }
    posRef.current = next
    setPos(next)
    const now = performance.now()
    const dt = now - d.lt
    if (dt > 0) d.v = 0.6 * d.v + 0.4 * (Math.hypot(e.clientX - d.lx, e.clientY - d.ly) / dt)
    d.lx = e.clientX
    d.ly = e.clientY
    d.lt = now
  }
  const onUp = (e: React.PointerEvent<HTMLButtonElement>) => {
    window.clearTimeout(holdTimer.current)
    const d = drag.current
    drag.current = null
    try {
      e.currentTarget.releasePointerCapture(e.pointerId)
    } catch {
      /* not captured */
    }
    if (e.pointerType !== 'mouse') {
      setTouchOpen(true)
      window.clearTimeout(touchTimer.current)
      touchTimer.current = window.setTimeout(() => setTouchOpen(false), 4000)
    }
    if (held.current) suppressUntil.current = performance.now() + 400
    if (d?.moved) {
      suppressUntil.current = performance.now() + 400
      if (posRef.current !== null) writePos(posRef.current)
      const stale = performance.now() - d.lt > 100
      b.dragEnd(!stale && d.v > FLING)
    }
  }
  const onClick = () => {
    if (held.current || performance.now() < suppressUntil.current) {
      held.current = false
      return
    }
    b.click()
  }

  // Phones: ViVi overlaps content, so it ghosts out while you scroll and returns when you stop.
  useEffect(() => {
    const small = window.matchMedia('(max-width: 639px)')
    let t: number | undefined
    const onScroll = () => {
      if (!small.matches) return
      setGhost(true)
      window.clearTimeout(t)
      t = window.setTimeout(() => setGhost(false), 1200)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.clearTimeout(t)
      window.clearTimeout(touchTimer.current)
    }
  }, [])

  // walk cycle while walking in
  useEffect(() => {
    if (!b.walking || reduced) return
    const id = window.setInterval(() => setStep((s) => !s), 140)
    return () => window.clearInterval(id)
  }, [b.walking, reduced])

  useEffect(() => {
    if (!b.askOpen) setPicked(null)
  }, [b.askOpen])

  // hop / shake / walk-in via WAAPI on the body
  useEffect(() => {
    if (!b.hop || reduced) return
    bodyRef.current?.animate?.(
      [{ transform: 'translateY(0)' }, { transform: 'translateY(-14px)', offset: 0.4 }, { transform: 'translateY(0)', offset: 0.7 }, { transform: 'translateY(-5px)', offset: 0.85 }, { transform: 'translateY(0)' }],
      { duration: 520, easing: 'ease-out' }
    )
  }, [b.hop, reduced])
  useEffect(() => {
    if (!b.shake || reduced) return
    bodyRef.current?.animate?.(
      [0, -4, 4, -3, 3, -2, 0].map((x) => ({ transform: `translateX(${x}px)` })),
      { duration: 420, easing: 'linear' }
    )
  }, [b.shake, reduced])
  useEffect(() => {
    if (!b.walkIn || reduced) return
    bodyRef.current?.animate?.(
      [
        { transform: 'translateX(-90px)', opacity: 0 },
        { transform: 'translateX(0)', opacity: 1 },
      ],
      { duration: 650, easing: 'cubic-bezier(.2,.9,.3,1.2)' }
    )
  }, [b.walkIn, reduced])

  // one shared clock for tail wag + effect flicker (static when reduced motion is on)
  useEffect(() => {
    if (reduced) return
    const id = window.setInterval(() => setTick((t) => (t + 1) % 3600), 240)
    return () => window.clearInterval(id)
  }, [reduced])

  const asking = b.askOpen
  const lively = b.mood === 'happy' || b.mood === 'excited' || b.mood === 'wink' || b.mood === 'annoyed' || b.mood === 'jolted' || b.walking
  const tail: 0 | 1 = reduced || b.mood === 'sleep' ? 0 : lively ? ((tick % 2) as 0 | 1) : ((Math.floor(tick / 3) % 2) as 0 | 1)
  const fxFrame: 0 | 1 = reduced ? 0 : b.mood === 'jolted' || b.mood === 'annoyed' ? ((tick % 2) as 0 | 1) : ((Math.floor(tick / 2) % 2) as 0 | 1)

  const spec: FrameSpec = useMemo(() => {
    const m = b.mood
    let pose: Pose = !reduced && b.bob ? 'bob' : 'idle'
    let expr: Expr = 'neutral'
    let fx: Fx = 'none'
    let dx = 0
    let dy = 0
    if (b.dragging) {
      // being carried: legs dangling (bob pose), startled face
      pose = 'bob'
      expr = 'surprised'
    } else if (m === 'jolted') {
      pose = 'jolt'
      expr = 'surprised'
      fx = 'zap'
    } else if (m === 'cross') expr = 'angry'
    else if (m === 'dizzy') expr = 'dizzy'
    else if (m === 'annoyed') {
      pose = 'jolt'
      expr = 'angry'
      fx = 'zap'
    } else if (m === 'sleep') {
      pose = 'sleep'
      expr = 'sleepy'
      fx = 'zzz'
    } else if (m === 'excited') {
      pose = reduced ? 'idle' : 'cheer'
      expr = 'excited'
      fx = reduced ? 'none' : 'sparkle'
    } else if (m === 'happy') expr = 'happy'
    else if (m === 'wink') expr = 'wink'
    else if (m === 'surprised') expr = 'surprised'
    else if (m === 'smug') expr = 'smug'
    else {
      // idle: pose first (swaps only the arm layer / 1px offsets), then the face layer
      if (b.walking && !reduced) pose = step ? 'walkA' : 'walkB'
      else if (b.waving && !reduced) pose = 'wave'
      else if (asking || b.reading) pose = 'think'
      if (b.blink) expr = 'blink'
      else if (asking) {
        expr = 'think'
        fx = 'question'
      } else if (b.reading) dy = 1
      else if (b.drowsy) expr = 'sleepy'
      else if (!reduced) {
        dx = b.look.x
        dy = b.look.y
      }
    }
    return { pose, expr, dx, dy, fx, glow: b.glow || m === 'jolted', nightcap: b.night }
  }, [b.dragging, b.night, b.mood, b.blink, b.reading, b.drowsy, b.look, b.bob, b.glow, b.walking, b.waving, step, reduced, asking])
  const shown: FrameSpec = useMemo(() => ({ ...spec, tail, fxFrame }), [spec, tail, fxFrame])

  // squash + stretch whenever the pet changes state (same body, quick elastic transition)
  const shapeKey = `${b.dragging ? 1 : 0}|${b.mood}|${b.waving ? 1 : 0}|${asking ? 1 : 0}|${b.hidden ? 1 : 0}`
  const lastShape = useRef(shapeKey)
  useEffect(() => {
    if (lastShape.current === shapeKey) return
    lastShape.current = shapeKey
    if (reduced) return
    squashRef.current?.animate?.(
      [
        { transform: 'scale(1, 1)' },
        { transform: 'scale(1.1, 0.88)', offset: 0.25 },
        { transform: 'scale(0.94, 1.08)', offset: 0.55 },
        { transform: 'scale(1.02, 0.98)', offset: 0.8 },
        { transform: 'scale(1, 1)' },
      ],
      { duration: 360, easing: 'ease-out' }
    )
  }, [shapeKey, reduced])

  if (!b.ready) return null

  // on post pages below xl the reading pill owns the bottom row until ViVi is dragged elsewhere
  const posStyle: React.CSSProperties =
    pos !== null
      ? { left: pos.x, top: pos.y }
      : { left: 'max(1rem, env(safe-area-inset-left, 0px))', bottom: b.docked && !wide ? DOCKED_BOTTOM : BOTTOM }
  const { w: currentW } = measureSize(anchorRef.current, b.hidden)
  const flip = pos !== null && typeof window !== 'undefined' && pos.x + currentW / 2 > window.innerWidth / 2 // controls open toward the screen's middle

  if (b.hidden) {
    return (
      <div ref={anchorRef} data-vivi className="fixed z-[15] print:hidden" style={posStyle}>
        <button
          type="button"
          aria-label="Bring ViVi back"
          onClick={() => b.setHidden(false)}
          className="relative block size-12 cursor-pointer select-none rounded-lg transition-transform hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary motion-reduce:transition-none sm:size-14 [-webkit-tap-highlight-color:transparent]"
        >
          <Sprite spec={{ pose: 'sleep', expr: 'sleepy', fx: 'zzz', fxFrame, tail: 0, nightcap: b.night }} />
        </button>
      </div>
    )
  }

  const show = touchOpen ? 'opacity-100' : 'opacity-0 group-hover:opacity-100 group-focus-within:opacity-100'
  const item = picked !== null ? ASK[picked] : null

  return (
    <div
      ref={anchorRef}
      data-vivi
      className={`group fixed z-[15] print:hidden transition-opacity duration-300 motion-reduce:transition-none ${ghost ? 'opacity-20' : 'opacity-100'}`}
      style={{ ...posStyle, maxWidth: 'calc(100vw - 2rem)' }}
      onContextMenu={(e) => {
        // only ever on ViVi itself
        e.preventDefault()
        const pt = (e.nativeEvent as PointerEvent).pointerType
        if (drag.current || held.current || (pt && pt !== 'mouse')) return // touch long-press, not a right-click
        b.noMenu()
      }}
    >
      <AnimatePresence>
        {b.bubble && !b.askOpen && (
          <motion.div
            key={b.bubble.id}
            ref={bubbleEl}
            aria-hidden="true"
            initial={reduced ? false : { opacity: 0, y: 6, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduced ? { opacity: 0, transition: { duration: 0 } } : { opacity: 0, y: 4 }}
            transition={reduced ? { duration: 0 } : { duration: 0.18 }}
            className="pointer-events-none absolute bottom-full left-0 mb-2.5 w-max max-w-[min(240px,calc(100vw-2rem))] rounded-lg border border-border bg-card px-2.5 py-1.5 font-mono text-[12px] leading-snug text-foreground shadow-md"
          >
            {b.bubble.text}
            <span
              ref={bubbleArrowEl}
              className="absolute -bottom-[5px] size-2.5 rotate-45 border-solid border-border bg-card"
              style={{ left: 'var(--arrow, 1rem)', borderBottomWidth: '1px', borderRightWidth: '1px' }}
            />
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {b.askOpen && (
          <motion.div
            key="ask"
            ref={askEl}
            role="dialog"
            aria-label="Ask ViVi"
            initial={reduced ? false : { opacity: 0, y: 6, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduced ? { opacity: 0, transition: { duration: 0 } } : { opacity: 0, y: 4 }}
            transition={reduced ? { duration: 0 } : { duration: 0.16 }}
            className="absolute bottom-full left-0 mb-2.5 w-[min(264px,calc(100vw-2rem))] overflow-y-auto rounded-xl border border-border bg-card p-3 font-mono text-[12px] leading-snug text-foreground shadow-lg"
          >
            <div className="mb-2 flex items-center justify-between gap-2">
              <span className="text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">ask vivi</span>
              <button type="button" aria-label="Close Ask ViVi" onClick={() => b.setAskOpen(false)} className={btn}>
                <X className="size-3" aria-hidden="true" />
              </button>
            </div>
            {item ? (
              <div>
                <p className="mb-1 font-semibold text-primary">{item.q}</p>
                <p className="mb-2.5">{item.a}</p>
                <div className="flex items-center justify-between gap-2">
                  <a
                    href={item.href}
                                        className="rounded-md bg-primary px-2 py-1 text-[11px] font-semibold text-primary-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-card"
                  >
                    {item.cta} →
                  </a>
                  <button type="button" onClick={() => setPicked(null)} className="text-[11px] text-muted-foreground underline underline-offset-2 hover:text-foreground">
                    back
                  </button>
                </div>
              </div>
            ) : (
              <div className="flex flex-wrap gap-1.5">
                {ASK.map((a, i) => (
                  <button
                    key={a.q}
                    type="button"
                    onClick={() => {
                      setPicked(i)
                      b.answer()
                    }}
                    className="rounded-full border border-border bg-background px-2.5 py-1 text-[11px] transition-colors hover:border-primary hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                  >
                    {a.q}
                  </button>
                ))}
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      <div ref={bodyRef} className="relative">
        <button
          type="button"
          aria-label="ViVi, the site's pet spark. Click to talk."
          aria-expanded={b.askOpen}
          data-vivi-sprite
          onClick={onClick}
          onPointerDown={onDown}
          onPointerMove={onMove}
          onPointerUp={onUp}
          onPointerCancel={onUp}
          className="relative block size-[60px] cursor-grab select-none rounded-lg outline-none active:cursor-grabbing focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background sm:size-20 [-webkit-tap-highlight-color:transparent]"
          style={{ filter: 'drop-shadow(0 0 6px rgba(157,148,234,0.4))', touchAction: 'none' }}
        >
          <div ref={squashRef} className="size-full origin-bottom will-change-transform">
            <Sprite spec={shown} />
          </div>
        </button>
        <Sparks burst={b.burst} reduced={reduced} />
        
        {/* close sits on ViVi's outer top corner; speech + sound stack beside ViVi, vertically centred */}
        <button
          type="button"
          className={`${btn} absolute top-0 z-10 ${flip ? 'right-0' : 'left-0'} transition-opacity duration-150 motion-reduce:transition-none ${show}`}
          aria-label="Dismiss ViVi"
          onClick={() => b.setHidden(true)}
        >
          <X className="size-3" aria-hidden="true" />
        </button>
        <div className={`absolute top-1/2 -translate-y-1/2 flex flex-col gap-1 ${flip ? 'right-full mr-1' : 'left-full ml-1'} transition-opacity duration-150 motion-reduce:transition-none ${show}`}>
          <button
            type="button"
            className={btn}
            aria-label={b.muted ? "Turn on ViVi's speech bubbles" : "Mute ViVi's speech bubbles"}
            aria-pressed={b.muted}
            onClick={() => b.setMuted(!b.muted)}
          >
            {b.muted ? <MessageCircleOff className="size-3" aria-hidden="true" /> : <MessageCircle className="size-3" aria-hidden="true" />}
          </button>
          <button
            type="button"
            className={btn}
            aria-label={b.soundOn ? "Turn off ViVi's sounds" : "Turn on ViVi's sounds"}
            aria-pressed={!b.soundOn}
            onClick={() => b.setSoundOn(!b.soundOn)}
          >
            {b.soundOn ? <Volume2 className="size-3" aria-hidden="true" /> : <VolumeX className="size-3" aria-hidden="true" />}
          </button>
        </div>
      </div>
    </div>
  )
}
