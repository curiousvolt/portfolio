import { useState, useEffect, type ReactNode } from 'react'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import {
  getActiveRole,
  ROLE_LABELS,
  DEFAULT_ROLE,
  type UserRole
} from '@/lib/role'

interface VerbItem {
  id: string
  text: string
  color: string
  pillBorder: string
  pillBg: string
  renderSvg: (animateDraw: boolean) => ReactNode
}

// Ordered so "build" loads first, then cycles through design and ship
const VERBS: VerbItem[] = [
  {
    id: 'build',
    text: 'build',
    color: 'text-primary',
    pillBorder: 'border-border/70 hover:border-foreground/30',
    pillBg: 'bg-secondary/30 hover:bg-secondary/60',
    renderSvg: (animateDraw: boolean) => (
      <svg
        viewBox="0 0 24 24"
        className="size-3.5 text-primary shrink-0 transition-transform duration-200 motion-reduce:transition-none group-hover/pill:scale-110 motion-reduce:group-hover/pill:scale-100"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <motion.path
          d="m15 12-9.373 9.373a1 1 0 0 1-3.001-3L12 9"
          strokeDasharray={45}
          initial={animateDraw ? { strokeDashoffset: 45 } : { strokeDashoffset: 0 }}
          animate={{ strokeDashoffset: 0 }}
          transition={animateDraw ? { duration: 0.42, ease: [0.2, 0, 0, 1] } : { duration: 0 }}
        />
        <motion.path
          d="m21.5 11.5-1.914-1.914A2 2 0 0 1 19 8.172v-.344a2 2 0 0 0-.586-1.414l-1.657-1.657A6 6 0 0 0 12.516 3H9l1.243 1.243A6 6 0 0 1 12 8.485V10l2 2h1.172a2 2 0 0 1 1.414.586L18.5 14.5"
          strokeDasharray={55}
          initial={animateDraw ? { strokeDashoffset: 55 } : { strokeDashoffset: 0 }}
          animate={{ strokeDashoffset: 0 }}
          transition={animateDraw ? { duration: 0.42, delay: 0.05, ease: [0.2, 0, 0, 1] } : { duration: 0 }}
        />
        <motion.path
          d="m18 15 4-4"
          strokeDasharray={12}
          initial={animateDraw ? { strokeDashoffset: 12 } : { strokeDashoffset: 0 }}
          animate={{ strokeDashoffset: 0 }}
          transition={animateDraw ? { duration: 0.25, delay: 0.1, ease: [0.2, 0, 0, 1] } : { duration: 0 }}
        />
      </svg>
    ),
  },
  {
    id: 'design',
    text: 'design',
    color: 'text-primary',
    pillBorder: 'border-border/70 hover:border-foreground/30',
    pillBg: 'bg-secondary/30 hover:bg-secondary/60',
    renderSvg: (animateDraw: boolean) => (
      <svg
        viewBox="0 0 24 24"
        className="size-3.5 text-primary shrink-0 transition-transform duration-200 motion-reduce:transition-none group-hover/pill:scale-110 motion-reduce:group-hover/pill:scale-100"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <motion.path
          d="M12 22a1 1 0 0 1 0-20 10 9 0 0 1 10 9 5 5 0 0 1-5 5h-2.25a1.75 1.75 0 0 0-1.4 2.8l.3.4a1.75 1.75 0 0 1-1.4 2.8z"
          strokeDasharray={80}
          initial={animateDraw ? { strokeDashoffset: 80 } : { strokeDashoffset: 0 }}
          animate={{ strokeDashoffset: 0 }}
          transition={animateDraw ? { duration: 0.42, ease: [0.2, 0, 0, 1] } : { duration: 0 }}
        />
        <motion.circle
          cx="13.5"
          cy="6.5"
          r=".7"
          fill="currentColor"
          initial={animateDraw ? { opacity: 0 } : { opacity: 1 }}
          animate={{ opacity: 1 }}
          transition={animateDraw ? { duration: 0.2, delay: 0.12 } : { duration: 0 }}
        />
        <motion.circle
          cx="17.5"
          cy="10.5"
          r=".7"
          fill="currentColor"
          initial={animateDraw ? { opacity: 0 } : { opacity: 1 }}
          animate={{ opacity: 1 }}
          transition={animateDraw ? { duration: 0.2, delay: 0.18 } : { duration: 0 }}
        />
        <motion.circle
          cx="6.5"
          cy="12.5"
          r=".7"
          fill="currentColor"
          initial={animateDraw ? { opacity: 0 } : { opacity: 1 }}
          animate={{ opacity: 1 }}
          transition={animateDraw ? { duration: 0.2, delay: 0.24 } : { duration: 0 }}
        />
        <motion.circle
          cx="8.5"
          cy="7.5"
          r=".7"
          fill="currentColor"
          initial={animateDraw ? { opacity: 0 } : { opacity: 1 }}
          animate={{ opacity: 1 }}
          transition={animateDraw ? { duration: 0.2, delay: 0.3 } : { duration: 0 }}
        />
      </svg>
    ),
  },
  {
    id: 'ship',
    text: 'ship',
    color: 'text-primary',
    pillBorder: 'border-border/70 hover:border-foreground/30',
    pillBg: 'bg-secondary/30 hover:bg-secondary/60',
    renderSvg: (animateDraw: boolean) => (
      <svg
        viewBox="0 0 24 24"
        className="size-3.5 text-primary shrink-0 transition-transform duration-200 motion-reduce:transition-none group-hover/pill:scale-110 motion-reduce:group-hover/pill:scale-100"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <motion.path
          d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z"
          strokeDasharray={65}
          initial={animateDraw ? { strokeDashoffset: 65 } : { strokeDashoffset: 0 }}
          animate={{ strokeDashoffset: 0 }}
          transition={animateDraw ? { duration: 0.42, ease: [0.2, 0, 0, 1] } : { duration: 0 }}
        />
        <motion.path
          d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z"
          strokeDasharray={25}
          initial={animateDraw ? { strokeDashoffset: 25 } : { strokeDashoffset: 0 }}
          animate={{ strokeDashoffset: 0 }}
          transition={animateDraw ? { duration: 0.32, delay: 0.08, ease: [0.2, 0, 0, 1] } : { duration: 0 }}
        />
        <motion.path
          d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0"
          initial={animateDraw ? { opacity: 0 } : { opacity: 1 }}
          animate={{ opacity: 1 }}
          transition={animateDraw ? { duration: 0.22, delay: 0.16 } : { duration: 0 }}
        />
        <motion.path
          d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5"
          initial={animateDraw ? { opacity: 0 } : { opacity: 1 }}
          animate={{ opacity: 1 }}
          transition={animateDraw ? { duration: 0.22, delay: 0.22 } : { duration: 0 }}
        />
      </svg>
    ),
  },
]

const LONGEST_VERB = VERBS.reduce(
  (longest, item) => (item.text.length > longest.length ? item.text : longest),
  VERBS[0].text
)

export const HeroKineticRole = () => {
  const [index, setIndex] = useState(0)
  const [drawTick, setDrawTick] = useState(0)
  const [hasInteractedOrCycled, setHasInteractedOrCycled] = useState(false)
  const [resetTick, setResetTick] = useState(0)
  const [role, setRole] = useState<UserRole>(DEFAULT_ROLE)
  const shouldReduceMotion = useReducedMotion()

  useEffect(() => {
    setRole(getActiveRole())

    const handleRoleChanged = (e: Event) => {
      const customEvent = e as CustomEvent<{ role: UserRole }>
      if (customEvent.detail?.role) {
        setRole(customEvent.detail.role)
      }
    }

    window.addEventListener('cv_role_changed', handleRoleChanged)
    return () => window.removeEventListener('cv_role_changed', handleRoleChanged)
  }, [])

  // Auto-rotate verbs cleanly; pause automatic cycling when user prefers reduced motion
  useEffect(() => {
    if (shouldReduceMotion) return

    const timer = window.setInterval(() => {
      setHasInteractedOrCycled(true)
      setIndex((prev) => (prev + 1) % VERBS.length)
    }, 2900)

    return () => window.clearInterval(timer)
  }, [shouldReduceMotion, resetTick])

  const current = VERBS[index]
  const animateIconDraw = !shouldReduceMotion && (hasInteractedOrCycled || drawTick > 0)

  const handlePillClick = () => {
    setHasInteractedOrCycled(true)
    setIndex((prev) => (prev + 1) % VERBS.length)
    setResetTick((prev) => prev + 1)
  }

  return (
    <div className="flex flex-wrap items-center justify-start text-start gap-x-2 gap-y-2 py-0.5 w-full min-h-[32px]">
      {/* "i [pill] stuff" sentence */}
      <div className="inline-flex items-center gap-1.5 shrink-0">
        {/* Small lowercase "i" */}
        <span className="text-[13px] sm:text-sm font-medium text-foreground/80 pl-0.5 select-none">
          i
        </span>

        {/* Stable-width Pill: sized from longest verb so "stuff" never shifts */}
        <button
          type="button"
          onClick={handlePillClick}
          onMouseEnter={() => {
            if (!shouldReduceMotion) setDrawTick((prev) => prev + 1)
          }}
          className={`group/pill relative inline-flex items-center gap-1.5 min-h-[28px] px-2.5 py-1 rounded-full border shadow-2xs backdrop-blur-xs transition-colors duration-200 motion-reduce:transition-none cursor-pointer select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background before:content-[''] before:absolute before:-inset-y-1.5 before:inset-x-0 ${current.pillBg} ${current.pillBorder}`}
          title="Click to cycle next verb"
          aria-label={`Currently: i ${current.text} stuff. Click to cycle verb.`}
        >
          {/* Animated SVG icon */}
          <span key={`${current.id}-${drawTick}`} className="size-3.5 flex items-center justify-center shrink-0">
            {current.renderSvg(animateIconDraw)}
          </span>

          {/* Crossfade text slot: sized by longest verb ("design"), never clipped, never blank */}
          <span className="relative inline-grid place-items-center">
            <span
              className="col-start-1 row-start-1 invisible select-none pointer-events-none text-[13px] sm:text-sm font-semibold tracking-tight leading-none whitespace-nowrap"
              aria-hidden="true"
            >
              {LONGEST_VERB}
            </span>
            <AnimatePresence initial={false} mode="wait">
              <motion.span
                key={current.id}
                initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -4 }}
                transition={
                  shouldReduceMotion
                    ? { duration: 0 }
                    : { duration: 0.15, ease: [0.22, 1, 0.36, 1] }
                }
                className={`col-start-1 row-start-1 text-[13px] sm:text-sm font-semibold tracking-tight leading-none text-center whitespace-nowrap ${current.color}`}
              >
                {current.text}
              </motion.span>
            </AnimatePresence>
          </span>
        </button>

        {/* "stuff" - stays completely still, 0 jitter */}
        <span className="text-[13px] sm:text-sm font-medium text-foreground/90 select-none">
          stuff
        </span>
      </div>

      {/* Sleek, centered dot separator - visible on both mobile and desktop */}
      <span
        className="hidden sm:block w-1 h-1 rounded-full bg-foreground/30 dark:bg-foreground/40 shrink-0 select-none mx-0.5"
        aria-hidden="true"
      />

      {/* Role: a plain label. Default is AI Engineer; a ?role=pm link shows Product Manager. */}
      <span className="inline-flex items-center min-h-[28px] px-3 py-1 rounded-full border border-border/80 bg-secondary/40 text-foreground text-[13px] sm:text-sm font-medium tracking-tight leading-none whitespace-nowrap shadow-2xs">
        {ROLE_LABELS[role]}
      </span>
    </div>
  )
}
