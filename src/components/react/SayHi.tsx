import { useEffect, useState, type FocusEvent, type PointerEvent } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { SITE } from '@/consts'

// Footer CTA: rests on "Say hi", cycles building-themed prompts on hover or keyboard focus;
// ViVi cheers when the button is clicked.
const REST_LABEL = 'Say hi'
const PROMPTS = ['An idea?', 'Agents?', "Let's go"]
const LONGEST = [REST_LABEL, ...PROMPTS].reduce((a, b) => (b.length > a.length ? b : a))

const BOLT = ['M13 2 4 14h7l-1 8 9-12h-7z']
const ARROW = ['M7 17 17 7', 'M8 7h9v9']

// An icon whose lines draw themselves: when it scrolls into view, and again whenever `run` changes.
function DrawnIcon({ paths, run, reduced, className }: { paths: string[]; run: number; reduced: boolean; className: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {paths.map((d, n) => (
        <motion.path
          key={`${run}-${d}`}
          d={d}
          initial={reduced ? false : { pathLength: 0, opacity: 0 }}
          whileInView={{ pathLength: 1, opacity: 1 }}
          viewport={{ once: true }}
          transition={{
            pathLength: { duration: 0.8, delay: n * 0.35, ease: 'easeInOut' },
            opacity: { duration: 0.01, delay: n * 0.35 },
          }}
        />
      ))}
    </svg>
  )
}

export default function SayHi() {
  const reduced = !!useReducedMotion()
  const [run, setRun] = useState(0)
  const redraw = () => setRun((n) => n + 1)

  const [hovered, setHovered] = useState(false)
  const [focused, setFocused] = useState(false)
  const [prompt, setPrompt] = useState(0)

  const active = !reduced && (hovered || focused)
  const label = active ? PROMPTS[prompt] : REST_LABEL

  useEffect(() => {
    if (!active) return
    const t = window.setInterval(() => {
      setPrompt((n) => (n + 1) % PROMPTS.length)
    }, 1600)
    return () => window.clearInterval(t)
  }, [active])

  const handlePointerEnter = (e: PointerEvent<HTMLAnchorElement>) => {
    if (e.pointerType === 'touch') return
    redraw()
    if (!reduced) {
      if (!active) setPrompt(0)
      setHovered(true)
    }
  }

  const handlePointerLeave = () => {
    setHovered(false)
  }

  const handleFocus = (e: FocusEvent<HTMLAnchorElement>) => {
    redraw()
    if (!reduced && e.currentTarget.matches(':focus-visible')) {
      if (!active) setPrompt(0)
      setFocused(true)
    }
  }

  const handleBlur = () => {
    setFocused(false)
  }

  return (
    <section className="flex w-full max-w-2xl flex-col items-center pt-10 text-center" aria-labelledby="say-hi-title">
      <p id="say-hi-title" className="font-custom text-foreground text-2xl sm:text-3xl font-semibold tracking-tight text-balance">
        Building something with AI?
      </p>
      <p className="text-muted-foreground mt-2 text-sm sm:text-base max-w-md text-balance">
        I reply to every email. Usually faster than ViVi wakes up.
      </p>

      <a
        href={`mailto:${SITE.email}?subject=${encodeURIComponent('Hi from your website')}`}
        data-say-hi
        aria-label="Say hi to Aman by email"
        onPointerEnter={handlePointerEnter}
        onPointerLeave={handlePointerLeave}
        onFocus={handleFocus}
        onBlur={handleBlur}
        onClick={() => window.dispatchEvent(new CustomEvent('cv:hi', { detail: { intent: 'hi' } }))}
        className="group relative mt-5 inline-flex items-center justify-center gap-2.5 h-12 px-8 rounded-full bg-primary text-primary-foreground text-sm sm:text-[15px] font-semibold shadow-sm transition-[transform,box-shadow] duration-300 motion-safe:hover:-translate-y-0.5 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
      >
        <DrawnIcon paths={BOLT} run={run} reduced={reduced} className="size-[18px] shrink-0 text-[#ffd23f] dark:text-primary-foreground" />
        <span className="inline-grid place-items-center text-center">
          <span className="invisible col-start-1 row-start-1 whitespace-nowrap select-none pointer-events-none" aria-hidden="true">
            {LONGEST}
          </span>
          <AnimatePresence initial={false}>
            <motion.span
              key={label}
              initial={reduced ? false : { y: 5, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={reduced ? { opacity: 0 } : { y: -5, opacity: 0 }}
              transition={{ duration: reduced ? 0 : 0.18, ease: [0.22, 1, 0.36, 1] }}
              className="col-start-1 row-start-1 whitespace-nowrap text-center"
            >
              {label}
            </motion.span>
          </AnimatePresence>
        </span>
        <DrawnIcon paths={ARROW} run={run} reduced={reduced} className="size-4 shrink-0" />
      </a>
    </section>
  )
}
