import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence, useScroll, useMotionValueEvent, useReducedMotion } from 'framer-motion'
import Link from './link'
import ThemeToggle from './theme-toggle'
import MobileMenu from './mobile-menu'
import { NAV_LINKS, SITE } from '../../consts'
import type { LatestItem } from '@/lib/menu-latest'
import { cn } from '@/lib/utils'
import debounce from 'lodash.debounce'
import { Button } from '@/components/ui/button'
import { Menu, X } from 'lucide-react'

const Navbar = ({ latest = [] }: { latest?: LatestItem[] }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [activePath, setActivePath] = useState("/")
  const [hidden, setHidden] = useState(false)
  const { scrollY } = useScroll()
  const shouldReduceMotion = useReducedMotion()
  const menuButtonRef = useRef<HTMLButtonElement>(null)

  useMotionValueEvent(scrollY, "change", (latest) => {
    if (shouldReduceMotion) return
    const previous = scrollY.getPrevious() ?? 0
    if (latest > previous && latest > 100) {
      setHidden(true)
    } else {
      setHidden(false)
    }
  })

  useEffect(() => {
    if (shouldReduceMotion) {
      setHidden(false)
    }
  }, [shouldReduceMotion])

  useEffect(() => {
    setActivePath(window.location.pathname)

    const handleRouteChange = () => {
      setActivePath(window.location.pathname)
    }
    const handleNavigation = () => {
      setActivePath(window.location.pathname)
      setMobileMenuOpen(false)
    }

    window.addEventListener('popstate', handleRouteChange)
    // Navbar persists across ClientRouter navigations, so sync on every page load
    document.addEventListener('astro:page-load', handleNavigation)
    document.addEventListener('astro:after-swap', handleNavigation)
    return () => {
      window.removeEventListener('popstate', handleRouteChange)
      document.removeEventListener('astro:page-load', handleNavigation)
      document.removeEventListener('astro:after-swap', handleNavigation)
    }
  }, [])

  useEffect(() => {
    const handleResize = debounce(() => {
      const isMobileView = window.matchMedia('(max-width: 768px)').matches
      if (!isMobileView && mobileMenuOpen) {
        setMobileMenuOpen(false)
      }
    }, 100)

    handleResize()
    window.addEventListener('resize', handleResize)
    return () => {
      window.removeEventListener('resize', handleResize)
    }
  }, [mobileMenuOpen])

  useEffect(() => {
    document.documentElement.dataset.mobileMenuOpen = mobileMenuOpen ? 'true' : 'false'
    if (mobileMenuOpen) {
      document.documentElement.style.overflow = 'hidden'
      document.body.style.overflow = 'hidden'
    } else {
      document.documentElement.style.overflow = ''
      document.body.style.overflow = ''
    }
    window.dispatchEvent(new CustomEvent('cv:mobile-menu', { detail: { open: mobileMenuOpen } }))

    return () => {
      document.documentElement.dataset.mobileMenuOpen = 'false'
      document.documentElement.style.overflow = ''
      document.body.style.overflow = ''
    }
  }, [mobileMenuOpen])



  useEffect(() => {
    if (!mobileMenuOpen) return
    const behind = document.querySelectorAll<HTMLElement>('main, footer')
    behind.forEach((el) => (el.inert = true))
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return
      setMobileMenuOpen(false)
      menuButtonRef.current?.focus()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      behind.forEach((el) => (el.inert = false))
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [mobileMenuOpen])

  return (
    <>
      <motion.header
        aria-label="Navigation"
        role="banner"
        variants={{
          visible: { y: 0 },
          hidden: { y: -150 },
        }}
        animate={!shouldReduceMotion && hidden && !mobileMenuOpen ? "hidden" : "visible"}
        transition={shouldReduceMotion ? { duration: 0 } : { duration: 0.35, ease: "easeInOut" }}
        className={cn(
          'fixed left-1/2 z-[65] -translate-x-1/2 transform',
          'rounded-full backdrop-blur-xl backdrop-saturate-[1.8] border border-foreground/15 bg-background/40 shadow-[inset_0_1px_0_rgb(255_255_255/0.12),0_8px_24px_rgb(0_0_0/0.18)]',
          'top-4 lg:top-6 w-[calc(100%-2.5rem)] sm:w-[calc(100%-3rem)] lg:w-[calc(100%-4rem)] max-w-[60rem]'
        )}
      >
        <div className="mx-auto flex items-center justify-between gap-4 py-2 px-5 sm:py-2.5 sm:px-6">
          <Link
            href="/"
            className="font-custom flex min-h-10 shrink-0 items-center gap-2 text-xl font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:rounded-md"
            aria-label="Home"
            title="Home"
          >
            <span className={
              'transition-opacity duration-200 motion-reduce:transition-none ease-in-out text-foreground/90 dark:text-white tracking-wide'}>
              {SITE.title}
            </span>
          </Link>

          <div className="flex items-center gap-1.5 sm:gap-2 md:gap-4">
              <nav className="hidden md:flex items-center gap-6" aria-label="Main navigation">
                {NAV_LINKS.map((item) => {
                const isActive = activePath.startsWith(item.href) && item.href !== "/";
                return (
                  <motion.div
                    key={item.href}
                    whileHover={shouldReduceMotion ? undefined : { y: -1 }}
                    transition={{ duration: 0.15, ease: 'easeOut' }}
                    className="relative"
                  >
                    <Link
                      href={item.href}
                      className={cn(
                        "text-sm font-medium capitalize transition-colors duration-200 motion-reduce:transition-none",
                        "relative inline-flex min-h-10 items-center px-1.5",
                        "after:absolute after:bottom-1.5 after:left-1.5 after:h-[2px] after:w-0 after:bg-primary after:transition-all after:duration-300 motion-reduce:after:transition-none",
                        "hover:after:w-[calc(100%-0.75rem)] hover:text-foreground",
                        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:rounded-md",
                        isActive
                          ? "text-foreground after:w-[calc(100%-0.75rem)] after:bg-primary"
                          : "text-foreground/70"
                      )}
                      onClick={() => setActivePath(item.href)}
                    >
                      {item.label}
                    </Link>
                  </motion.div>
                );
              })}
            </nav>

            <ThemeToggle />

              <Button
                ref={menuButtonRef}
                variant="ghost"
                size="icon"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
                aria-expanded={mobileMenuOpen}
                className={
                  "flex size-10 -mr-1.5 items-center justify-center rounded-full p-0 transition-colors duration-200 motion-reduce:transition-none ease-in-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background md:hidden"
                }
              >
                {mobileMenuOpen ? (
                  <X className="h-5 w-5" />
                ) : (
                  <Menu className="h-5 w-5" />
                )}
              </Button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {mobileMenuOpen && (
          <MobileMenu
            key="mobile-menu"
            activePath={activePath}
            latest={latest}
            onClose={() => setMobileMenuOpen(false)}
          />
        )}
      </AnimatePresence>

    </>
  )
}

export default Navbar