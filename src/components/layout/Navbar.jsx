import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X, ArrowUpRight } from 'lucide-react'
import { brand, nav } from '../../data/content'
import { useScrollSpy } from '../../hooks/useScrollSpy'

const sectionIds = nav.map((n) => n.id)

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const active = useScrollSpy(sectionIds)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  const handleNav = (e, id) => {
    e.preventDefault()
    setOpen(false)
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <header
      className={[
        'fixed inset-x-0 top-0 z-50 transition-all duration-300',
        scrolled
          ? 'border-b border-white/5 bg-background/70 backdrop-blur-xl'
          : 'bg-transparent',
      ].join(' ')}
    >
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <a
          href="#home"
          onClick={(e) => handleNav(e, 'home')}
          className="group inline-flex items-center gap-1.5 font-display text-lg font-semibold tracking-tight"
        >
          <span className="relative inline-flex h-7 w-7 items-center justify-center rounded-md bg-gradient-brand text-background">
            <span className="font-display text-sm font-bold">D</span>
            <span className="absolute -inset-0.5 rounded-md bg-gradient-brand opacity-40 blur-md transition-opacity group-hover:opacity-70" />
          </span>
          <span className="bg-gradient-brand bg-clip-text text-transparent">{brand.name}</span>
          <span className="text-accent-1 transition-transform group-hover:rotate-12">/</span>
        </a>

        {/* Desktop links */}
        <ul className="hidden items-center gap-1 md:flex">
          {nav.map((item) => {
            const isActive = active === item.id
            return (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  onClick={(e) => handleNav(e, item.id)}
                  className={[
                    'relative inline-flex items-center rounded-full px-3 py-1.5 text-sm transition-colors',
                    isActive
                      ? 'text-text'
                      : 'text-text-dim hover:text-text hover:bg-white/[0.04]',
                  ].join(' ')}
                >
                  {item.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active"
                      className="absolute inset-0 -z-10 rounded-full border border-white/10 bg-white/[0.04]"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                </a>
              </li>
            )
          })}
        </ul>

        {/* Right CTA (desktop) */}
        <a
          href="#contact"
          onClick={(e) => handleNav(e, 'contact')}
          className="hidden md:inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5 text-sm text-text transition hover:border-accent-1/50 hover:text-white"
        >
          Let's talk
          <ArrowUpRight className="h-3.5 w-3.5" />
        </a>

        {/* Mobile toggle */}
        <button
          type="button"
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-text md:hidden"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22 }}
            className="fixed inset-x-0 top-16 z-40 h-[calc(100vh-4rem)] border-t border-white/5 bg-background/95 backdrop-blur-2xl md:hidden"
          >
            <ul className="flex flex-col gap-1 p-6">
              {nav.map((item, i) => (
                <motion.li
                  key={item.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.04 }}
                >
                  <a
                    href={`#${item.id}`}
                    onClick={(e) => handleNav(e, item.id)}
                    className="group flex items-center justify-between rounded-xl px-4 py-3 font-display text-2xl text-text transition hover:bg-white/5"
                  >
                    <span>{item.label}</span>
                    <ArrowUpRight className="h-5 w-5 text-text-dim transition group-hover:text-text" />
                  </a>
                </motion.li>
              ))}
            </ul>
            <div className="px-6 pt-2">
              <a
                href="#contact"
                onClick={(e) => handleNav(e, 'contact')}
                className="shine inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-brand px-5 py-3 text-sm font-medium text-white shadow-glow"
              >
                Let's talk <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
