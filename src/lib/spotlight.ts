/**
 * Cursor-spotlight hover effect.
 *
 * One delegated, passive pointermove listener on `document` updates `--mx` / `--my`
 * on the nearest `[data-spotlight]` ancestor (rAF-throttled, no framework state).
 * Delegation means it works for static SSR cards, hydrated React cards and Astro
 * ClientRouter navigations without any per-element binding. Idempotent.
 */

declare global {
  interface Window {
    __spotlightBound?: boolean
  }
}

/** Glow layer classes. Place as first child of a `relative isolate group` card. */
export const SPOTLIGHT_GLOW_CLASS =
  'pointer-events-none absolute inset-0 -z-10 rounded-[inherit] opacity-0 transition-opacity duration-300 ' +
  'group-hover:opacity-100 motion-reduce:group-hover:opacity-50 ' +
  'bg-[image:radial-gradient(420px_circle_at_var(--mx,50%)_var(--my,50%),color-mix(in_oklch,var(--primary)_10%,transparent),transparent_60%)] ' +
  'dark:bg-[image:radial-gradient(420px_circle_at_var(--mx,50%)_var(--my,50%),color-mix(in_oklch,var(--primary)_15%,transparent),transparent_60%)]'

export function initSpotlight(): void {
  if (typeof window === 'undefined' || window.__spotlightBound) return
  window.__spotlightBound = true

  const fine = window.matchMedia('(hover: hover) and (pointer: fine)')
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')

  let frame = 0
  let target: HTMLElement | null = null
  let x = 0
  let y = 0

  const flush = () => {
    frame = 0
    if (!target) return
    const rect = target.getBoundingClientRect()
    target.style.setProperty('--mx', `${x - rect.left}px`)
    target.style.setProperty('--my', `${y - rect.top}px`)
  }

  document.addEventListener(
    'pointermove',
    (e: PointerEvent) => {
      if (e.pointerType === 'touch' || !fine.matches || reduced.matches) return
      const el = (e.target as Element | null)?.closest?.('[data-spotlight]') as HTMLElement | null
      if (!el) return
      target = el
      x = e.clientX
      y = e.clientY
      if (!frame) frame = requestAnimationFrame(flush)
    },
    { passive: true },
  )
}

initSpotlight()
