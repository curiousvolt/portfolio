import { useState, useEffect } from 'react'
import { motion, AnimatePresence, useScroll, useMotionValueEvent, useReducedMotion } from 'framer-motion'
import Link from './link'
import ThemeToggle from './theme-toggle'
import { NAV_LINKS, SITE, SOCIAL_LINKS } from '../../consts'
import { cn } from '@/lib/utils'
import debounce from 'lodash.debounce'
import { Button } from '@/components/ui/button'
import { Menu, X, Github, Linkedin, Mail, Instagram, Rss } from 'lucide-react'
import type { ComponentType } from 'react'

const XLogo = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <path d="M4 4l11.733 16h4.267l-11.733 -16z" />
    <path d="M4 20l6.768 -6.768m2.46 -2.46l6.772 -6.772" />
  </svg>
)

const SOCIAL_ICONS: Record<string, ComponentType<{ className?: string }>> = {
  GitHub: Github,
  LinkedIn: Linkedin,
  X: XLogo,
  Instagram,
  Email: Mail,
  RSS: Rss,
}

const Navbar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [activePath, setActivePath] = useState("/")
  const [hidden, setHidden] = useState(false)
  const { scrollY } = useScroll()
  const shouldReduceMotion = useReducedMotion()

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
          <motion.div
            key="mobile-menu"
            initial={shouldReduceMotion ? false : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
            transition={shouldReduceMotion ? { duration: 0 } : { duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-[55] flex flex-col items-center justify-start bg-background/75 backdrop-blur-2xl backdrop-saturate-150 h-dvh overflow-y-auto"
          >
            <div className="mx-auto flex flex-col items-start justify-start min-h-full pt-24 pb-[calc(2rem+env(safe-area-inset-bottom,0px))] px-5 sm:px-6 w-full max-w-5xl">
              <nav className="flex flex-col items-start justify-start gap-1 w-full" aria-label="Mobile navigation">
                {NAV_LINKS.map((item) => {
                  const isActive = activePath.startsWith(item.href) && item.href !== "/";
                  return (
                    <div
                      key={item.href}
                      className="w-full text-start"
                    >
                      <Link
                        href={item.href}
                        onClick={() => setMobileMenuOpen(false)}
                        className={cn(
                          "font-sans text-base font-normal capitalize text-foreground/75 hover:text-foreground transition-colors motion-reduce:transition-none flex items-center min-h-[44px] w-full py-2.5 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:rounded-md",
                          isActive && "text-primary hover:text-primary font-medium"
                        )}
                      >
                        <span className="relative inline-block">
                          {item.label}
                          <span className="absolute left-0 -bottom-0.5 w-0 h-0.5 bg-current group-hover:w-full transition-all duration-300 motion-reduce:transition-none ease-in-out"></span>
                        </span>
                      </Link>
                    </div>
                  );
                })}
              </nav>

              <div className="mt-auto flex flex-col items-center gap-5 w-full">
                <div className="flex flex-nowrap items-center justify-center gap-1.5 sm:gap-3 w-full">
                  {SOCIAL_LINKS.map((link) => {
                    const Icon = SOCIAL_ICONS[link.label] ?? Rss
                    return (
                      <a
                        key={link.label}
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex size-10 items-center justify-center rounded-full border border-border/60 bg-secondary/30 text-foreground transition-colors motion-reduce:transition-none hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                        aria-label={link.label}
                      >
                        <Icon className="w-5 h-5" />
                      </a>
                    )
                  })}
                </div>

                <p className="text-muted-foreground mx-auto text-center text-sm">
                  &copy; {new Date().getFullYear()} CuriousVolt
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </>
  )
}

export default Navbar