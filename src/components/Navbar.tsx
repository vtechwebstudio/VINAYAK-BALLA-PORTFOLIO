import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Menu, MoveUpRight, X } from 'lucide-react'
import { navigation, profile } from '../data/portfolio'

export default function Navbar() {
  const [activeSection, setActiveSection] = useState('home')
  const [menuOpen, setMenuOpen] = useState(false)
  const prefersReducedMotion = useReducedMotion()

  useEffect(() => {
    const sections = navigation
      .map(({ id }) => document.getElementById(id))
      .filter((section): section is HTMLElement => section !== null)

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleSections = entries
          .filter((entry) => entry.isIntersecting)
          .sort((left, right) => right.intersectionRatio - left.intersectionRatio)

        if (visibleSections[0]?.target instanceof HTMLElement) {
          setActiveSection(visibleSections[0].target.id)
        }
      },
      { rootMargin: '-24% 0px -64% 0px', threshold: [0, 0.2, 0.5, 0.8] },
    )

    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!menuOpen) return

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }

    window.addEventListener('keydown', closeOnEscape)
    return () => window.removeEventListener('keydown', closeOnEscape)
  }, [menuOpen])

  const closeMenu = () => setMenuOpen(false)

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/[0.07] bg-ink/90 backdrop-blur-xl">
      <nav
        aria-label="Main navigation"
        className="mx-auto flex h-[4.5rem] max-w-7xl items-center justify-between px-5 sm:px-8 lg:h-20 lg:px-12"
      >
        <a
          href="#home"
          onClick={closeMenu}
          className="group inline-flex items-center gap-3"
          aria-label={`${profile.name}, home`}
        >
          <span className="grid h-9 w-9 place-items-center border border-accent/50 font-display text-sm text-accent transition-colors group-hover:bg-accent group-hover:text-ink">
            VB
          </span>
          <span className="text-[0.62rem] font-semibold uppercase tracking-[0.14em] text-muted sm:text-[0.68rem] sm:tracking-[0.2em]">
            {profile.name}
          </span>
        </a>

        <div className="hidden items-center gap-7 md:flex lg:gap-9">
          {navigation.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              aria-current={activeSection === item.id ? 'location' : undefined}
              className={`relative py-2 text-xs transition-colors after:absolute after:inset-x-0 after:-bottom-1 after:h-px after:origin-left after:transition-transform ${
                activeSection === item.id
                  ? 'text-accent after:scale-x-100 after:bg-accent'
                  : 'text-muted/80 after:scale-x-0 after:bg-accent hover:text-ivory hover:after:scale-x-100'
              }`}
            >
              {item.label}
            </a>
          ))}
          <a
            href="#contact"
            className="inline-flex items-center gap-2 border border-accent/60 px-4 py-2.5 text-[0.68rem] font-semibold uppercase tracking-[0.13em] text-accent transition-colors hover:bg-accent hover:text-ink"
          >
            Let&apos;s talk <MoveUpRight size={13} aria-hidden="true" />
          </a>
        </div>

        <button
          type="button"
          className="grid h-10 w-10 place-items-center border border-white/10 text-ivory transition-colors hover:border-accent/50 hover:text-accent md:hidden"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X size={19} /> : <Menu size={19} />}
        </button>
      </nav>

      <AnimatePresence initial={false}>
        {menuOpen && (
          <motion.div
            id="mobile-navigation"
            key="mobile-navigation"
            initial={prefersReducedMotion ? false : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="border-t border-white/[0.07] bg-ink px-5 pb-5 pt-3 md:hidden"
          >
            <div className="mx-auto flex max-w-7xl flex-col">
              {navigation.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={closeMenu}
                  aria-current={activeSection === item.id ? 'location' : undefined}
                  className={`border-b border-white/[0.06] py-3.5 text-sm ${
                    activeSection === item.id ? 'text-accent' : 'text-muted'
                  }`}
                >
                  {item.label}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
