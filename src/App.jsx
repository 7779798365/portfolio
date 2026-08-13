import { useEffect } from 'react'
import Lenis from 'lenis'
import { useReducedMotion } from './hooks/useReducedMotion'
import Navbar from './components/layout/Navbar'
import Footer from './components/layout/Footer'
import Hero from './components/sections/Hero'
import About from './components/sections/About'
import Skills from './components/sections/Skills'
import Projects from './components/sections/Projects'
import Education from './components/sections/Education'
import Focus from './components/sections/Focus'
import Contact from './components/sections/Contact'
import WhatsAppChat from './components/effects/WhatsAppChat'

export default function App() {
  const reduced = useReducedMotion()

  useEffect(() => {
    if (reduced) return
    const lenis = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    })
    let rafId
    function raf(time) {
      lenis.raf(time)
      rafId = requestAnimationFrame(raf)
    }
    rafId = requestAnimationFrame(raf)
    return () => {
      cancelAnimationFrame(rafId)
      lenis.destroy()
    }
  }, [reduced])

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-background font-sans text-text antialiased noise">
      {/* Ambient backdrop */}
      <div
        aria-hidden
        className="pointer-events-none fixed inset-0 -z-50 bg-background"
      />
      <div
        aria-hidden
        className="pointer-events-none fixed inset-0 -z-40 opacity-[0.04]"
        style={{
          backgroundImage:
            'radial-gradient(rgba(255,255,255,0.6) 1px, transparent 1px)',
          backgroundSize: '32px 32px',
          maskImage:
            'radial-gradient(ellipse at top, black 0%, transparent 60%)',
        }}
      />

      <Navbar />

      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Education />
        <Focus />
        <Contact />
      </main>

      <Footer />

      <WhatsAppChat phone="923332172037" owner="Moosa" />
    </div>
  )
}
