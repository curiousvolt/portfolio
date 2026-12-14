import { useCallback, useEffect, useRef, useState } from 'react'
import { LINES, type LineKey } from './lines'
import { play, setSoundEnabled, soundReady, unlock, type Sfx } from './sound'
import { consoleGreeting } from './console'

export type Mood = 'idle' | 'happy' | 'sleep' | 'surprised' | 'jolted' | 'smug' | 'excited' | 'annoyed' | 'wink' | 'cross' | 'dizzy'
export type Bubble = { id: number; text: string }

const LS = { seen: 'vivi:seen', muted: 'vivi:muted', hidden: 'vivi:hidden', sound: 'vivi:sound' }
const SLEEP_AFTER = 45_000
const SLEEP_AFTER_NIGHT = 20_000 // night owl hours: falls asleep sooner
const BUBBLE_MS = 4200
const MIN_GAP = 6000

const rnd = (min: number, max: number) => min + Math.random() * (max - min)
const readLS = (k: string) => {
  try {
    return window.localStorage.getItem(k)
  } catch {
    return null
  }
}
const writeLS = (k: string, v: string | null) => {
  try {
    if (v === null) window.localStorage.removeItem(k)
    else window.localStorage.setItem(k, v)
  } catch {
    /* storage unavailable */
  }
}

export function istNow() {
  const d = new Date()
  const hour = Number(
    new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Kolkata', hour: '2-digit', hourCycle: 'h23' }).format(d)
  )
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: 'Asia/Kolkata',
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  }).formatToParts(d)
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? ''
  return { hour, label: `${get('hour')}:${get('minute')} ${get('dayPeriod').toLowerCase()}` }
}

// Night owl hours, by the owner's clock (IST), not the visitor's.
export const isNightHour = (h: number) => h >= 1 && h < 5

const isPostPath = (p: string) => /^\/blog\/(?!\d+\/?$)[^/]+\/?$/.test(p)
const isProjectPost = (p: string) => /^\/projects\/(?!\d+\/?$)[^/]+\/?$/.test(p)

function routeKey(path: string): LineKey {
  if (document.title.includes('404')) return 'notFound'
  if (path === '/' || path === '') return 'home'
  if (isPostPath(path)) return 'post'
  if (path.startsWith('/blog')) return 'blogList'
  if (isProjectPost(path)) return 'projectPost'
  if (path.startsWith('/projects')) {
    // empty state: no project cards on the page
    return document.querySelector('main a[href^="/projects/"]') ? 'projects' : 'projectsEmpty'
  }
  if (path.startsWith('/about')) return 'about'
  if (path.startsWith('/tags')) return 'tags'
  return 'other'
}

function readMinutes(): string | null {
  const main = document.querySelector('main')
  if (!main) return null
  const els = Array.from(main.querySelectorAll<HTMLElement>('span,p,div,time,li'))
  for (const el of els) {
    if (el.children.length > 0) continue
    const m = (el.textContent || '').match(/(\d+)\s*min/)
    if (m) return m[1]
  }
  return null
}

export function useViviBrain(anchorRef: React.RefObject<HTMLElement | null>, reduced: boolean) {
  const [ready, setReady] = useState(false)
  const [muted, setMutedState] = useState(false)
  const [soundOn, setSoundOnState] = useState(true)
  const [hidden, setHiddenState] = useState(false)
  const [mood, setMood] = useState<Mood>('idle')
  const [look, setLook] = useState<{ x: number; y: number }>({ x: 0, y: 0 })
  const [blink, setBlink] = useState(false)
  const [bob, setBob] = useState(false)
  const [glow, setGlow] = useState(false)
  const [walking, setWalking] = useState(false)
  const [waving, setWaving] = useState(false)
  const [reading, setReading] = useState(false)
  const [drowsy, setDrowsy] = useState(false)
  const [night, setNight] = useState(false)
  const [dragging, setDragging] = useState(false)
  const [docked, setDocked] = useState(false)
  const [bubble, setBubble] = useState<Bubble | null>(null)
  const [walkIn, setWalkIn] = useState(0)
  const [burst, setBurst] = useState(0)
  const [hop, setHop] = useState(0)
  const [shake, setShake] = useState(0)
  const [askOpen, setAskOpenState] = useState(false)

  const mutedRef = useRef(false)
  const hiddenRef = useRef(false)
  const moodRef = useRef<Mood>('idle')
  const readingRef = useRef(false)
  const askRef = useRef(false)
  const engaged = useRef(false)
  const lastBubbleAt = useRef(0)
  const lastByKey = useRef<Record<string, string>>({})
  const lastKeyAt = useRef<Record<string, number>>({})
  const bubbleTimer = useRef<number | undefined>(undefined)
  const moodTimer = useRef<number | undefined>(undefined)
  const waveTimer = useRef<number | undefined>(undefined)
  const walkTimer = useRef<number | undefined>(undefined)
  const bubbleId = useRef(0)
  const lastInput = useRef(0)
  const lastScroll = useRef(0)
  const lookRef = useRef({ x: 0, y: 0 })
  const nightRef = useRef(false)
  const draggingRef = useRef(false)

  const setMoodBoth = useCallback((m: Mood) => {
    moodRef.current = m
    setMood(m)
  }, [])

  const sfx = useCallback((s: Sfx) => play(s), [])

  const flash = useCallback(
    (m: Mood, ms: number) => {
      window.clearTimeout(moodTimer.current)
      setMoodBoth(m)
      moodTimer.current = window.setTimeout(() => {
        if (moodRef.current === m) setMoodBoth('idle')
      }, ms)
    },
    [setMoodBoth]
  )

  const wave = useCallback((ms = 1400) => {
    setWaving(true)
    window.clearTimeout(waveTimer.current)
    waveTimer.current = window.setTimeout(() => setWaving(false), ms)
  }, [])

  const say = useCallback(
    (
      key: LineKey,
      opts: { force?: boolean; vars?: Record<string, string>; cooldown?: number; text?: string } = {}
    ) => {
      if (mutedRef.current || hiddenRef.current) return false
      const now = Date.now()
      if (!opts.force && now - lastBubbleAt.current < MIN_GAP) return false
      if (opts.cooldown && now - (lastKeyAt.current[key] ?? 0) < opts.cooldown) return false
      let pick = opts.text
      if (!pick) {
        const pool = LINES[key] as readonly string[]
        pick = pool[Math.floor(Math.random() * pool.length)]
        if (pool.length > 1 && pick === lastByKey.current[key]) pick = pool[(pool.indexOf(pick) + 1) % pool.length]
        lastByKey.current[key] = pick
      }
      lastKeyAt.current[key] = now
      const text = pick.replace(/\{(\w+)\}/g, (_, k) => opts.vars?.[k] ?? '')
      lastBubbleAt.current = now
      setBubble({ id: ++bubbleId.current, text })
      if (engaged.current) play('boop')
      window.clearTimeout(bubbleTimer.current)
      bubbleTimer.current = window.setTimeout(() => setBubble(null), BUBBLE_MS)
      return true
    },
    []
  )

  const setMuted = useCallback((v: boolean) => {
    mutedRef.current = v
    setMutedState(v)
    writeLS(LS.muted, v ? '1' : null)
    if (v) setBubble(null)
  }, [])

  const setSoundOn = useCallback((v: boolean) => {
    setSoundEnabled(v)
    setSoundOnState(v)
    writeLS(LS.sound, v ? null : '0')
    if (v) {
      unlock()
      engaged.current = true
      window.setTimeout(() => play('chirp'), 30)
    }
  }, [])

  const setAskOpen = useCallback((v: boolean) => {
    askRef.current = v
    setAskOpenState(v)
    if (v) setBubble(null)
  }, [])

  const setHidden = useCallback(
    (v: boolean) => {
      hiddenRef.current = v
      setHiddenState(v)
      writeLS(LS.hidden, v ? '1' : null)
      if (v) {
        setBubble(null)
        setAskOpen(false)
      } else {
        setWalkIn((n) => n + 1)
        wave()
        window.setTimeout(() => say('restore', { force: true }), 500)
      }
    },
    [say, wave, setAskOpen]
  )

  const grumpyUntil = useRef(0)
  const forgiveTimer = useRef<number | undefined>(undefined)
  const pokeN = useRef(0)
  const lastPokeAt = useRef(0)
  const POKE_WINDOW = 5000 // quiet for this long and the counter resets
  const POKE_FAST = 1500 // pokes closer than this escalate; slower ones decay the counter

  // Counts pokes in a rolling window. Slow pokes (> POKE_FAST apart) decay the counter,
  // so normal petting never escalates.
  const registerPoke = useCallback(() => {
    const now = Date.now()
    const gap = now - lastPokeAt.current
    if (gap > POKE_WINDOW) pokeN.current = 0
    else if (gap > POKE_FAST) pokeN.current = Math.max(0, pokeN.current - Math.floor(gap / POKE_FAST))
    lastPokeAt.current = now
    pokeN.current += 1
    return pokeN.current
  }, [])

  // Poke temper: 1-2 laugh, 3-4 giggly-surprised, 5-7 annoyed warnings (no zaps),
  // the 8th is ANGRY (zaps, two zap sounds), then a ~6s sulk, then it forgives.
  const doPet = useCallback(() => {
    const now = Date.now()
    lastInput.current = now
    const wasAsleep = moodRef.current === 'sleep'
    if (now < grumpyUntil.current) {
      flash('cross', 900)
      say('grumpy', { force: true })
      return
    }
    const n = registerPoke()
    if (n >= 8) {
      pokeN.current = 0
      grumpyUntil.current = now + 6000
      flash('annoyed', 2600)
      setBurst((k) => k + 1)
      sfx('zap')
      window.setTimeout(() => sfx('zap'), 380)
      say('angry', { force: true })
      window.clearTimeout(forgiveTimer.current)
      forgiveTimer.current = window.setTimeout(() => {
        flash('smug', 1600)
        say('forgive', { force: true })
      }, 6300)
      return
    }
    if (n >= 5) {
      const step = n - 5 // 0, 1, 2
      flash(step === 0 ? 'smug' : 'cross', 1300)
      if (step > 0) setShake((k) => k + 1)
      sfx('boop')
      say('warn', { force: true, text: LINES.warn[step * 2 + (Math.random() < 0.5 ? 0 : 1)] })
      return
    }
    if (n >= 3) {
      flash('surprised', 1100)
      setHop((k) => k + 1)
      sfx('boop')
      say('poked', { force: true })
      return
    }
    flash(Math.random() < 0.25 ? 'wink' : 'happy', 1300)
    setHop((k) => k + 1)
    setBurst((k) => k + 1)
    sfx('chirp')
    say(wasAsleep ? 'wake' : Math.random() < 0.25 ? 'hire' : 'laugh', { force: true })
  }, [flash, say, sfx, registerPoke])

  useEffect(() => () => window.clearTimeout(forgiveTimer.current), [])

  // Click: first click opens Ask ViVi (and counts as a poke), a click while it is open is a pet.
  const click = useCallback(() => {
    unlock()
    if (!engaged.current) {
      engaged.current = true
    }
    if (askRef.current || Date.now() < grumpyUntil.current) {
      doPet()
      return
    }
    lastInput.current = Date.now()
    registerPoke()
    setAskOpen(true)
    flash('happy', 900)
    setHop((n) => n + 1)
    window.setTimeout(() => play('chirp'), 20)
  }, [doPet, flash, setAskOpen, registerPoke])

  // Long-press / hold: a hug.
  const hug = useCallback(() => {
    unlock()
    engaged.current = true
    lastInput.current = Date.now()
    flash('happy', 2200)
    setBurst((k) => k + 1)
    sfx('bling')
    say('hug', { force: true })
  }, [flash, say, sfx])

  // Right-click on ViVi.
  const noMenu = useCallback(() => {
    lastInput.current = Date.now()
    flash('surprised', 1200)
    say('noMenu', { force: true, cooldown: 4000 })
  }, [flash, say])

  // Dragging ViVi along the bottom edge.
  const dragStart = useCallback(() => {
    unlock()
    engaged.current = true
    lastInput.current = Date.now()
    draggingRef.current = true
    setDragging(true)
    window.clearTimeout(moodTimer.current)
    setMoodBoth('surprised')
    say('drag', { force: true, cooldown: 3500 })
  }, [say, setMoodBoth])

  const dragEnd = useCallback(
    (fast: boolean) => {
      draggingRef.current = false
      setDragging(false)
      lastInput.current = Date.now()
      if (fast) {
        flash('dizzy', 1600)
        setShake((k) => k + 1)
        sfx('boop')
        say('dizzy', { force: true })
      } else {
        flash('happy', 1000)
      }
    },
    [flash, say, sfx]
  )

  const answer = useCallback(
    () => {
      lastInput.current = Date.now()
      flash('wink', 1600)
      setBurst((n) => n + 1)
      sfx('bling')
    },
    [flash, sfx]
  )

  useEffect(() => {
    mutedRef.current = readLS(LS.muted) === '1'
    hiddenRef.current = readLS(LS.hidden) === '1'
    const sOn = readLS(LS.sound) !== '0'
    setSoundEnabled(sOn)
    setSoundOnState(sOn)
    setMutedState(mutedRef.current)
    setHiddenState(hiddenRef.current)
    setReady(true)
    consoleGreeting()

    const timers = new Set<number>()
    const later = (fn: () => void, ms: number) => {
      const id = window.setTimeout(() => {
        timers.delete(id)
        fn()
      }, ms)
      timers.add(id)
      return id
    }

    const mouseOk = window.matchMedia('(hover: hover) and (pointer: fine)').matches
    let nightSaid = false
    nightRef.current = isNightHour(istNow().hour)
    setNight(nightRef.current)
    setDrowsy(nightRef.current)

    // quiet while the visitor scrolls through an article
    const quiet = () => {
      if (!isPostPath(location.pathname) || Date.now() - lastScroll.current >= 3000) return false
      const art = document.querySelector('article.prose')
      if (!art) return false
      const r = art.getBoundingClientRect()
      return r.top < window.innerHeight && r.bottom > 0
    }
    const lastReact: Record<string, number> = {}
    const gate = (k: string, gap: number) => {
      const n = Date.now()
      if (n - (lastReact[k] ?? 0) < gap) return false
      lastReact[k] = n
      return true
    }
    lastInput.current = Date.now()
    let lastPath = ''
    let postObserver: IntersectionObserver | null = null
    let isDark = document.documentElement.classList.contains('dark')

    const wake = () => {
      if (moodRef.current === 'sleep') {
        setMoodBoth('idle')
        say('wake', { force: true })
      }
    }
    const touchInput = () => {
      lastInput.current = Date.now()
      wake()
    }

    // --- pointer: one rAF-throttled listener ---
    let raf = 0
    let px = 0
    let py = 0
    const computeLook = () => {
      raf = 0
      const el = anchorRef.current
      if (!el || !mouseOk || reduced || readingRef.current || moodRef.current !== 'idle') return
      const r = el.getBoundingClientRect()
      const dx = px - (r.left + r.width / 2)
      const dy = py - (r.top + r.height / 2)
      const nx = Math.abs(dx) > 14 ? (dx < 0 ? -1 : 1) : 0
      const ny = Math.abs(dy) > 14 ? (dy < 0 ? -1 : 1) : 0
      if (nx !== lookRef.current.x || ny !== lookRef.current.y) {
        lookRef.current = { x: nx, y: ny }
        setLook({ x: nx, y: ny })
      }
    }
    const onPointerMove = (e: PointerEvent) => {
      touchInput()
      px = e.clientX
      py = e.clientY
      if (!raf) raf = requestAnimationFrame(computeLook)
    }
    let sy = window.scrollY
    let st = performance.now()
    const onScroll = () => {
      lastScroll.current = Date.now()
      touchInput()
      const y = window.scrollY
      const t = performance.now()
      const dt = t - st
      const dy = Math.abs(y - sy)
      sy = y
      st = t
      // a big flick: > ~3 px/ms and a decent jump in one frame; rare
      if (dt > 0 && dt < 120 && dy > 90 && dy / dt > 3 && !askRef.current && !draggingRef.current && Math.random() < 0.5 && gate('whoosh', 45_000)) {
        flash('surprised', 900)
        if (!quiet()) say('whoosh')
      }
    }
    const onKey = (e: KeyboardEvent) => {
      touchInput()
      if (e.key === 'Escape' && askRef.current) setAskOpen(false)
    }
    const onDocDown = (e: PointerEvent) => {
      touchInput()
      if (!askRef.current) return
      const t = e.target as Element | null
      if (t && t.closest && t.closest('[data-vivi]')) return
      setAskOpen(false)
    }

    const onPointerOver = (e: PointerEvent) => {
      const t = e.target as Element | null
      if (!t || !t.closest) return
      if (t.closest('[data-vivi-sprite]')) {
        if (mouseOk && !askRef.current && !draggingRef.current && !quiet()) say('hover', { cooldown: 60_000 })
        return
      }
      if (t.closest('a[href*="resume"]')) {
        if (say('resume', { cooldown: 30_000 })) flash('smug', 1800)
        return
      }
      if (t.closest('[data-say-hi]')) {
        say('hiHover', { cooldown: 45_000 })
        return
      }
      if (t.closest('[data-spotlight]')) say('card', { cooldown: 25_000 })
    }

    // --- theme ---
    const themeObs = new MutationObserver(() => {
      const dark = document.documentElement.classList.contains('dark')
      if (dark === isDark) return
      isDark = dark
      lastInput.current = Date.now()
      flash(dark ? 'surprised' : 'annoyed', 1400)
      say(dark ? 'dark' : 'light', { force: true })
    })
    themeObs.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] })

    // --- logo spark ---
    const onSpark = () => {
      lastInput.current = Date.now()
      flash('jolted', 700)
      setShake((n) => n + 1)
      setBurst((n) => n + 1)
      play('zap')
      say('spark', { force: true })
    }
    window.addEventListener('cv:spark', onSpark)

    // --- footer "say hi" clicked ---
    const HI_LINES = { hi: 'hiHi' } as const
    const onHi = (e: Event) => {
      const intent = (e as CustomEvent<{ intent: keyof typeof HI_LINES }>).detail?.intent
      const key = HI_LINES[intent]
      if (!key) return
      lastInput.current = Date.now()
      flash('happy', 1600)
      setBurst((n) => n + 1)
      say(key, { force: true })
    }
    window.addEventListener('cv:hi', onHi)

    // --- navigation ---
    const onPage = () => {
      const path = location.pathname
      const changed = path !== lastPath
      const first = lastPath === ''
      lastPath = path

      const post = isPostPath(path)
      readingRef.current = post
      setReading(post)
      setDocked(post || isProjectPost(path))
      postObserver?.disconnect()
      postObserver = null

      if (post) {
        const target = document.getElementById('post-navigation')
        if (target && 'IntersectionObserver' in window) {
          let fired = false
          postObserver = new IntersectionObserver(
            (entries) => {
              if (fired || !entries.some((e) => e.isIntersecting)) return
              fired = true
              say('finishedPost', { force: true })
              flash('excited', 1600)
              setHop((n) => n + 1)
              play('bling')
              postObserver?.disconnect()
            },
            { threshold: 0.2 }
          )
          postObserver.observe(target)
        }
      }

      if (!changed) return
      if (!first) {
        setWalkIn((n) => n + 1)
        setWalking(true)
        window.clearTimeout(walkTimer.current)
        walkTimer.current = window.setTimeout(() => setWalking(false), 650)
      }
      later(
        () => {
          if (first && nightRef.current && !nightSaid) {
            nightSaid = true
            if (readLS(LS.seen) !== '1') {
              writeLS(LS.seen, '1')
              wave(2200)
              say('firstVisit', { force: true })
              later(() => say('nightOwl', { force: true }), 5200)
            } else {
              say('nightOwl', { force: true })
            }
            return
          }
          if (first && readLS(LS.seen) !== '1') {
            writeLS(LS.seen, '1')
            wave(2200)
            say('firstVisit', { force: true })
            return
          }
          const key = routeKey(path)
          if (key === 'home') wave(1200)
          if (key === 'post') {
            const n = readMinutes()
            if (n) say('post', { vars: { n }, force: true })
            else say('postNoTime', { force: true })
          } else say(key, { force: true })
        },
        first ? 2200 : 1100
      )
    }
    document.addEventListener('astro:page-load', onPage)
    onPage()

    document.addEventListener('pointermove', onPointerMove, { passive: true })
    document.addEventListener('pointerdown', onDocDown, { passive: true })
    document.addEventListener('keydown', onKey)
    window.addEventListener('scroll', onScroll, { passive: true })
    document.addEventListener('touchstart', touchInput, { passive: true })
    document.addEventListener('pointerover', onPointerOver, { passive: true })

    // --- an emotion for each action ---
    const onDbl = (e: MouseEvent) => {
      const t = e.target as Element | null
      if (!t || !t.closest || !t.closest('[data-vivi-sprite]')) return
      unlock()
      lastInput.current = Date.now()
      if (!gate('wink', 3000)) return
      flash('wink', 1500)
      setBurst((k) => k + 1)
      sfx('bling')
      say('wink', { force: true })
    }
    const onCopy = () => {
      const sel = window.getSelection?.()?.toString() ?? ''
      if (sel.trim().length < 4 || quiet() || !gate('copy', 30_000)) return
      flash('smug', 1800)
      say('copy')
    }
    let hiddenAt = 0
    const onVis = () => {
      if (document.hidden) {
        hiddenAt = Date.now()
        return
      }
      const away = hiddenAt ? Date.now() - hiddenAt : 0
      hiddenAt = 0
      if (away <= 60_000) return
      lastInput.current = Date.now()
      if (moodRef.current === 'sleep') setMoodBoth('idle')
      flash('happy', 1500)
      wave(1400)
      setHop((k) => k + 1)
      say('welcomeBack', { force: true })
    }
    let lastW = window.innerWidth
    let lastH = window.innerHeight
    let rsAcc = 0
    let rsTimer = 0
    const onResize = () => {
      rsAcc += Math.abs(window.innerWidth - lastW) + Math.abs(window.innerHeight - lastH)
      lastW = window.innerWidth
      lastH = window.innerHeight
      window.clearTimeout(rsTimer)
      rsTimer = window.setTimeout(() => {
        const acc = rsAcc
        rsAcc = 0
        // desktop windows only: phone URL bars and keyboards also resize the viewport
        if (!mouseOk || acc < 350 || draggingRef.current || quiet() || !gate('resize', 30_000)) return
        flash('surprised', 1200)
        say('resized')
      }, 400)
    }
    document.addEventListener('dblclick', onDbl)
    document.addEventListener('copy', onCopy)
    document.addEventListener('visibilitychange', onVis)
    window.addEventListener('resize', onResize, { passive: true })

    // --- blink + bob + crest flicker ---
    let blinkId = 0
    const scheduleBlink = () => {
      blinkId = window.setTimeout(() => {
        setBlink(true)
        later(() => setBlink(false), 140)
        scheduleBlink()
      }, rnd(2500, 6000))
    }
    scheduleBlink()
    const bobId = reduced ? 0 : window.setInterval(() => setBob((b) => !b), 650)
    const glowId = reduced
      ? 0
      : window.setInterval(() => {
          const m = moodRef.current
          if (m === 'happy' || m === 'excited' || m === 'jolted' || m === 'wink') setGlow((g) => !g)
          else if (Math.random() < 0.06) {
            setGlow(true)
            later(() => setGlow(false), 160)
          } else setGlow(false)
        }, 140)

    // --- night time (drowsy) ---
    const checkNight = () => {
      const n = isNightHour(istNow().hour)
      nightRef.current = n
      setNight(n)
      setDrowsy(n)
    }
    checkNight()
    const nightId = window.setInterval(checkNight, 60_000)

    // --- ticker: sleep, ambient, night line ---
    let nextAmbient = Date.now() + rnd(20_000, 32_000)
    const tick = window.setInterval(() => {
      const now = Date.now()
      if (draggingRef.current) return
      if (moodRef.current !== 'sleep' && now - lastInput.current > (nightRef.current ? SLEEP_AFTER_NIGHT : SLEEP_AFTER)) {
        window.clearTimeout(moodTimer.current)
        setMoodBoth('sleep')
        setAskOpen(false)
        play('snore')
        say('idle', { force: true })
        return
      }
      if (moodRef.current === 'sleep' || document.hidden) return
      const active = now - lastInput.current < 20_000
      if (!nightSaid && active && nightRef.current) {
        if (say('night', { vars: { time: istNow().label } })) {
          nightSaid = true
          return
        }
      }
      if (now < nextAmbient || !active || askRef.current) return
      if (quiet()) return
      const pitch = Math.random() < 0.5
      if (say(pitch ? 'hire' : 'ambient')) {
        if (pitch) flash('smug', 2400)
        nextAmbient = now + rnd(20_000, 32_000)
      }
    }, 2000)

    return () => {
      document.removeEventListener('astro:page-load', onPage)
      document.removeEventListener('pointermove', onPointerMove)
      document.removeEventListener('pointerdown', onDocDown)
      document.removeEventListener('keydown', onKey)
      window.removeEventListener('scroll', onScroll)
      document.removeEventListener('touchstart', touchInput)
      document.removeEventListener('pointerover', onPointerOver)
      document.removeEventListener('dblclick', onDbl)
      document.removeEventListener('copy', onCopy)
      document.removeEventListener('visibilitychange', onVis)
      window.removeEventListener('resize', onResize)
      window.clearTimeout(rsTimer)
      window.removeEventListener('cv:spark', onSpark)
      window.removeEventListener('cv:hi', onHi)
      themeObs.disconnect()
      postObserver?.disconnect()
      if (raf) cancelAnimationFrame(raf)
      window.clearTimeout(blinkId)
      window.clearInterval(bobId)
      window.clearInterval(glowId)
      window.clearInterval(nightId)
      window.clearInterval(tick)
      window.clearTimeout(bubbleTimer.current)
      window.clearTimeout(moodTimer.current)
      window.clearTimeout(waveTimer.current)
      window.clearTimeout(walkTimer.current)
      timers.forEach((t) => window.clearTimeout(t))
    }
  }, [anchorRef, reduced, say, flash, wave, setMoodBoth, setAskOpen])

  return {
    ready, muted, soundOn, hidden, mood, look, blink, bob, glow, walking, waving, reading, drowsy, docked, bubble,
    walkIn, burst, hop, shake, askOpen, night, dragging,
    setMuted, setSoundOn, setHidden, setAskOpen, click, answer, soundReady, hug, noMenu, dragStart, dragEnd,
  }
}
