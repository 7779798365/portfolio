import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  ArrowDown,
  Sparkles,
  Terminal,
  Cpu,
  Cloud,
  ShieldCheck,
  Database,
  Boxes,
  Server,
} from 'lucide-react'
import { hero, brand } from '../../data/content'
import PrimaryButton from '../ui/PrimaryButton'
import GhostButton from '../ui/GhostButton'
import GradientOrb from '../effects/GradientOrb'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { useCountUp } from '../../hooks/useCountUp'

function scrollTo(id) {
  const el = document.getElementById(id)
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

const roles = [
  'Backend Engineers',
  'AI Builders',
  'API Architects',
  'System Designers',
  'Product Engineers',
]

const marqueeItems = [
  { label: 'Node.js', icon: Server },
  { label: 'Express', icon: Boxes },
  { label: 'MongoDB', icon: Database },
  { label: 'REST APIs', icon: Cloud },
  { label: 'Agentic AI', icon: Sparkles },
  { label: 'Robotics', icon: Cpu },
  { label: 'Auth & Security', icon: ShieldCheck },
]

const stats = [
  { end: 2, suffix: '', label: 'Engineers' },
  { end: 45, suffix: '+', label: 'Projects shipped' },
  { end: 3, suffix: '', label: 'Active programs' },
  { end: 100, suffix: '%', label: 'Backend-first' },
]

function RoleRotator() {
  const [index, setIndex] = useState(0)
  useEffect(() => {
    const id = setInterval(() => setIndex((i) => (i + 1) % roles.length), 2400)
    return () => clearInterval(id)
  }, [])

  return (
    <span className="relative inline-block min-w-[14ch] align-baseline">
      <AnimatePresence mode="wait">
        <motion.span
          key={roles[index]}
          initial={{ y: 18, opacity: 0, filter: 'blur(6px)' }}
          animate={{ y: 0, opacity: 1, filter: 'blur(0px)' }}
          exit={{ y: -18, opacity: 0, filter: 'blur(6px)' }}
          transition={{ duration: 0.45, ease: 'easeOut' }}
          className="inline-block bg-gradient-brand bg-clip-text text-transparent"
        >
          {roles[index]}
        </motion.span>
      </AnimatePresence>
      <span className="caret ml-1 inline-block align-baseline text-accent-1" />
    </span>
  )
}

function StatCounter({ end, suffix, label, delay = 0 }) {
  const { ref, value } = useCountUp({ end, suffix, duration: 1400 + delay })
  return (
    <div ref={ref}>
      <div className="bg-gradient-brand bg-clip-text font-display text-2xl font-semibold text-transparent sm:text-3xl">
        {value}
      </div>
      <div className="mt-1 text-[10px] uppercase tracking-[0.18em] text-text-dim sm:text-xs">
        {label}
      </div>
    </div>
  )
}

export default function Hero() {
  const reduced = useReducedMotion()

  return (
    <section
      id="home"
      className="relative isolate flex min-h-screen items-center overflow-hidden pt-24 pb-16"
    >
      {/* Background ambience */}
      <div className="absolute inset-0 -z-10">
        <GradientOrb
          color="from-accent-1/40 to-accent-2/30"
          size="h-[560px] w-[560px]"
          position="top-[-12%] left-[-12%]"
          speed="animate-float"
        />
        <GradientOrb
          color="from-accent-2/30 to-accent-3/20"
          size="h-[520px] w-[520px]"
          position="bottom-[-15%] right-[-10%]"
          speed="animate-float-slow"
          delay="1.5s"
        />
        <GradientOrb
          color="from-accent-1/20 to-transparent"
          size="h-[380px] w-[380px]"
          position="top-[40%] right-[20%]"
          speed="animate-float"
          delay="3s"
        />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,#05060A_75%)]" />
        <div
          className="absolute inset-0 opacity-[0.05]"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(255,255,255,0.6) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.6) 1px, transparent 1px)',
            backgroundSize: '48px 48px',
            maskImage: 'radial-gradient(ellipse at center, black 0%, transparent 70%)',
          }}
        />
      </div>

      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
        {/* Copy */}
        <div className="lg:col-span-7">
          <motion.div
            initial={reduced ? false : { opacity: 0, y: 16 }}
            animate={reduced ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs text-text-dim backdrop-blur-xl"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-glow rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            <span>Available for new opportunities</span>
            <Sparkles className="h-3 w-3 text-accent-2" />
          </motion.div>

          <motion.h1
            initial={reduced ? false : { opacity: 0, y: 24 }}
            animate={reduced ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: 'easeOut', delay: 0.05 }}
            className="font-display text-4xl font-semibold leading-[1.04] tracking-tight text-text sm:text-5xl md:text-6xl lg:text-[5.25rem]"
          >
            We build <br className="hidden sm:block" />
            <span className="text-gradient-animated">scalable backends</span>
            <br className="hidden sm:block" /> &amp; AI-driven products.
          </motion.h1>

          <motion.div
            initial={reduced ? false : { opacity: 0, y: 12 }}
            animate={reduced ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut', delay: 0.18 }}
            className="mt-5 flex items-center gap-2 font-display text-base text-text-dim sm:text-lg"
          >
            <span>We're</span>
            <RoleRotator />
          </motion.div>

          <motion.p
            initial={reduced ? false : { opacity: 0, y: 16 }}
            animate={reduced ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: 'easeOut', delay: 0.25 }}
            className="mt-6 max-w-xl text-base leading-relaxed text-text-dim sm:text-lg"
          >
            <span className="text-text">{brand.name}</span> — Muhammad Moosa &amp; Muhammad
            Shayan. Specialized in Node.js, REST APIs, modern web apps, and applied AI.
          </motion.p>

          <motion.div
            initial={reduced ? false : { opacity: 0, y: 16 }}
            animate={reduced ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: 'easeOut', delay: 0.32 }}
            className="mt-9 flex flex-wrap items-center gap-3"
          >
            <PrimaryButton onClick={() => scrollTo(hero.primaryCta.target)} className="shine">
              {hero.primaryCta.label}
              <ArrowDown className="h-4 w-4 -rotate-90" />
            </PrimaryButton>
            <GhostButton onClick={() => scrollTo(hero.secondaryCta.target)}>
              {hero.secondaryCta.label}
            </GhostButton>
          </motion.div>

          {/* Stat strip */}
          <motion.div
            initial={reduced ? false : { opacity: 0, y: 16 }}
            animate={reduced ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: 'easeOut', delay: 0.42 }}
            className="mt-12 grid max-w-xl grid-cols-2 gap-6 border-t border-white/5 pt-6 sm:grid-cols-4"
          >
            {stats.map((s, i) => (
              <StatCounter key={s.label} {...s} delay={i * 100} />
            ))}
          </motion.div>
        </div>

        {/* Right visual: terminal + orbiting chips */}
        <motion.div
          initial={reduced ? false : { opacity: 0, y: 30 }}
          animate={reduced ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: 'easeOut', delay: 0.25 }}
          className="relative mx-auto w-full max-w-xl lg:col-span-5"
        >
          <div
            className="absolute -inset-6 -z-10 rounded-[2rem] bg-gradient-aurora opacity-25 blur-3xl animate-aurora-pan"
            aria-hidden
          />
          {/* Orbiting chip */}
          <div className="pointer-events-none absolute -left-4 top-6 hidden sm:block">
            <motion.div
              animate={reduced ? undefined : { y: [0, -8, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-surface/70 px-3 py-1.5 text-xs text-text-dim backdrop-blur-xl"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              API · healthy
            </motion.div>
          </div>
          <div className="pointer-events-none absolute -right-3 bottom-10 hidden sm:block">
            <motion.div
              animate={reduced ? undefined : { y: [0, 8, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
              className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-surface/70 px-3 py-1.5 text-xs text-text-dim backdrop-blur-xl"
            >
              <Terminal className="h-3 w-3 text-accent-1" />
              deploy.sh — ok
            </motion.div>
          </div>

          <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-surface/80 shadow-glow backdrop-blur-xl">
            {/* Window chrome */}
            <div className="flex items-center justify-between border-b border-white/5 px-4 py-3">
              <div className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-red-500/70" />
                <span className="h-2.5 w-2.5 rounded-full bg-yellow-500/70" />
                <span className="h-2.5 w-2.5 rounded-full bg-green-500/70" />
              </div>
              <div className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-widest text-text-dim">
                <Terminal className="h-3 w-3" />
                devstack · zsh
              </div>
              <div className="w-12" />
            </div>
            {/* Code */}
            <pre className="overflow-x-auto p-5 font-mono text-[12px] leading-relaxed text-text-dim sm:text-sm">
              <code>
                <span className="text-text-dim">$</span>{' '}
                <span className="text-accent-1">whoami</span>
                {'\n'}
                <span className="text-text">devstack</span>
                <span className="text-text-dim">@</span>
                <span className="text-accent-2">karachi</span>
                {'\n\n'}
                <span className="text-text-dim">$</span>{' '}
                <span className="text-accent-1">team</span>{' '}
                <span className="text-text-dim">--describe</span>
                {'\n'}
                <span className="text-text">{'{'}</span>
                {'\n  '}
                <span className="text-accent-1">"name"</span>
                <span className="text-text-dim">:</span>{' '}
                <span className="text-emerald-300">"Moosa"</span>
                <span className="text-text">,</span>
                {'\n  '}
                <span className="text-accent-1">"stack"</span>
                <span className="text-text-dim">:</span>{' '}
                <span className="text-text">[</span>
                <span className="text-emerald-300">"Node"</span>
                <span className="text-text">,</span>{' '}
                <span className="text-emerald-300">"MongoDB"</span>
                <span className="text-text">,</span>{' '}
                <span className="text-emerald-300">"AI"</span>
                <span className="text-text">]</span>
                <span className="text-text">,</span>
                {'\n  '}
                <span className="text-accent-1">"vibe"</span>
                <span className="text-text-dim">:</span>{' '}
                <span className="text-emerald-300">"ship-it"</span>
                {'\n'}
                <span className="text-text">{'}'}</span>
                <span className="text-text">,</span>
                {'\n  '}
                <span className="text-text">{'{'}</span>
                {'\n    '}
                <span className="text-accent-1">"name"</span>
                <span className="text-text-dim">:</span>{' '}
                <span className="text-emerald-300">"Shayan"</span>
                <span className="text-text">,</span>
                {'\n    '}
                <span className="text-accent-1">"stack"</span>
                <span className="text-text-dim">:</span>{' '}
                <span className="text-text">[</span>
                <span className="text-emerald-300">"Express"</span>
                <span className="text-text">,</span>{' '}
                <span className="text-emerald-300">"REST"</span>
                <span className="text-text">,</span>{' '}
                <span className="text-emerald-300">"Web"</span>
                <span className="text-text">]</span>
                <span className="text-text">,</span>
                {'\n    '}
                <span className="text-accent-1">"vibe"</span>
                <span className="text-text-dim">:</span>{' '}
                <span className="text-emerald-300">"ship-it"</span>
                {'\n  '}
                <span className="text-text">{'}'}</span>
                {'\n'}
                <span className="text-text">]</span>
                {'\n\n'}
                <span className="text-text-dim">$</span>{' '}
                <span className="text-accent-1">./ship</span>{' '}
                <span className="text-emerald-300">"scalable backends"</span>
                {'\n'}
                <span className="text-emerald-300">✓</span>{' '}
                <span className="text-text">200 OK</span>
                <span className="text-text-dim"> — deployed in 1.2s</span>
                {'\n'}
                <span className="caret inline-block w-2 h-4 bg-accent-1 align-middle" />
              </code>
            </pre>
          </div>
        </motion.div>
      </div>

      {/* Marquee tech strip */}
      <div className="absolute inset-x-0 bottom-0 z-0 hidden border-t border-white/5 bg-background/40 py-4 backdrop-blur-sm md:block">
        <div className="marquee-mask overflow-hidden">
          <div className="flex w-max animate-marquee gap-10 px-6">
            {[...marqueeItems, ...marqueeItems, ...marqueeItems].map((item, i) => {
              const Icon = item.icon
              return (
                <div
                  key={i}
                  className="inline-flex shrink-0 items-center gap-2 text-sm text-text-dim"
                >
                  <Icon className="h-4 w-4 text-accent-1" />
                  <span className="font-mono uppercase tracking-widest">{item.label}</span>
                </div>
              )
            })}
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.button
        type="button"
        onClick={() => scrollTo('about')}
        aria-label="Scroll to about"
        initial={reduced ? false : { opacity: 0 }}
        animate={reduced ? undefined : { opacity: 1 }}
        transition={{ delay: 1, duration: 0.6 }}
        className="absolute bottom-24 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-text-dim transition hover:text-text md:flex"
      >
        <span className="text-[10px] uppercase tracking-[0.3em]">Scroll</span>
        <span className="relative flex h-8 w-5 items-start justify-center rounded-full border border-white/15 p-1">
          <span className="h-1.5 w-1 animate-float rounded-full bg-accent-1" />
        </span>
      </motion.button>
    </section>
  )
}
