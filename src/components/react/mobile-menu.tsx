import { useEffect, useRef, useState } from 'react'
import type { ComponentType, PointerEvent } from 'react'
import { motion, useDragControls, useReducedMotion } from 'framer-motion'
import { Github, Mail } from 'lucide-react'
import Link from './link'
import { NAV_LINKS, SOCIAL_LINKS } from '../../consts'
import type { LatestItem } from '@/lib/menu-latest'
import { cn } from '@/lib/utils'

const XLogo = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <path d="M4 4l11.733 16h4.267l-11.733 -16z" />
    <path d="M4 20l6.768 -6.768m2.46 -2.46l6.772 -6.772" />
  </svg>
)

// The footer carries the full set; the menu keeps these three, in this order
const MENU_SOCIALS: { label: string; Icon: ComponentType<{ className?: string }> }[] = [
  { label: 'X', Icon: XLogo },
  { label: 'Email', Icon: Mail },
  { label: 'GitHub', Icon: Github },
]

const FOCUS_RING = 'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring'

interface Props {
  activePath: string
  latest: LatestItem[]
  onClose: () => void
}

const MobileMenu = ({ activePath, latest, onClose }: Props) => {
  const shouldReduceMotion = useReducedMotion()
  const dragControls = useDragControls()
  const scrollRef = useRef<HTMLDivElement>(null)

  // Swipe down from anywhere, unless the content has to scroll (then only the handle drags)
  const [scrollable, setScrollable] = useState(false)
  useEffect(() => {
    const el = scrollRef.current
    if (!el) return
    const measure = () => setScrollable(el.scrollHeight > el.clientHeight)
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(el)
    return () => observer.disconnect()
  }, [])
  const dragFromContent = (event: PointerEvent) => {
    if (!scrollable) dragControls.start(event)
  }

  return (
    <motion.div
      className="fixed inset-0 z-[55] flex h-dvh flex-col justify-end md:hidden"
      initial="closed"
      animate="open"
      exit="closed"
    >
      <motion.div
        data-menu-backdrop
        aria-hidden="true"
        onClick={onClose}
        className="absolute inset-0 bg-background/45 backdrop-blur-[6px]"
        variants={{ closed: { opacity: 0 }, open: { opacity: 1 } }}
        transition={{ duration: shouldReduceMotion ? 0.15 : 0.25 }}
      />

      <motion.div
        role="dialog"
        aria-label="Menu"
        className="relative flex max-h-[calc(100dvh-5.5rem)] w-full flex-col rounded-t-[28px] border-t border-foreground/15 bg-background/40 shadow-[inset_0_1px_0_rgb(255_255_255/0.12),0_-8px_24px_rgb(0_0_0/0.18)] backdrop-blur-xl backdrop-saturate-[1.8]"
        variants={
          shouldReduceMotion
            ? { closed: { opacity: 0 }, open: { opacity: 1 } }
            : {
                closed: { y: '100%', transition: { duration: 0.25, ease: 'easeIn' } },
                open: { y: 0, transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] } },
              }
        }
        drag={shouldReduceMotion ? false : 'y'}
        dragControls={dragControls}
        dragListener={false}
        dragConstraints={{ top: 0, bottom: 0 }}
        dragElastic={{ top: 0, bottom: 0.8 }}
        onDragEnd={(_, info) => {
          if (info.offset.y > 80 || info.velocity.y > 500) onClose()
        }}
      >
        <div
          data-menu-handle
          aria-hidden="true"
          onPointerDown={(event) => dragControls.start(event)}
          className="flex shrink-0 touch-none justify-center pb-3.5 pt-2.5"
        >
          <span className="h-1 w-9 rounded-full bg-foreground/25" />
        </div>

        <div
          ref={scrollRef}
          onPointerDown={dragFromContent}
          className={cn(
            'overflow-y-auto overscroll-contain px-5 pb-[calc(1rem+env(safe-area-inset-bottom,0px))] sm:px-6',
            !scrollable && 'touch-none'
          )}
        >
          {latest.length > 0 && (
            <section aria-label="Latest">
              <p className="mb-2.5 text-[11px] uppercase tracking-widest text-muted-foreground">Latest</p>
              <ul className="grid grid-cols-3 gap-2.5">
                {latest.map((item) => (
                  <li key={item.href} className="min-w-0">
                    <a
                      href={item.href}
                      target={item.external ? '_blank' : undefined}
                      rel={item.external ? 'noopener noreferrer' : undefined}
                      onClick={onClose}
                      draggable={false}
                      className={cn('block rounded-[14px]', FOCUS_RING)}
                    >
                      <span className="block aspect-square overflow-hidden rounded-[14px] border border-foreground/10 bg-secondary/30">
                        {item.image && (
                          <img src={item.image} alt="" draggable={false} className="size-full object-cover" />
                        )}
                      </span>
                      <span className="mt-1.5 line-clamp-2 text-xs leading-snug">{item.title}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          )}

          <nav
            className="mx-auto mt-5 flex w-fit rounded-full border border-foreground/15 bg-foreground/[0.03] p-[3px]"
            aria-label="Mobile navigation"
          >
            {NAV_LINKS.map((item) => {
              const isActive = activePath.startsWith(item.href) && item.href !== '/'
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={onClose}
                  draggable={false}
                  aria-current={isActive ? 'page' : undefined}
                  className={cn(
                    'flex h-8 items-center justify-center rounded-full px-4 text-[13px] capitalize',
                    FOCUS_RING,
                    isActive ? 'bg-foreground/10 font-medium text-primary' : 'text-foreground/75'
                  )}
                >
                  {item.label}
                </Link>
              )
            })}
          </nav>

          <div className="mt-3.5 flex justify-center gap-10">
            {MENU_SOCIALS.map(({ label, Icon }) => {
              const link = SOCIAL_LINKS.find((social) => social.label === label)
              if (!link) return null
              const isWeb = link.href.startsWith('http')
              return (
                <a
                  key={label}
                  href={link.href}
                  target={isWeb ? '_blank' : undefined}
                  rel={isWeb ? 'noopener noreferrer' : undefined}
                  aria-label={label}
                  draggable={false}
                  className={cn('inline-flex size-11 items-center justify-center rounded-full', FOCUS_RING)}
                >
                  <Icon className="size-5" />
                </a>
              )
            })}
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}

export default MobileMenu
