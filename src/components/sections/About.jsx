import { motion } from 'framer-motion'
import { MapPin, Server, BrainCircuit, Lightbulb, Sparkles, Code2 } from 'lucide-react'
import { about, team } from '../../data/content'
import SectionHeading from '../ui/SectionHeading'
import ProfileAvatar from '../ui/ProfileAvatar'
import ScrollReveal from '../effects/ScrollReveal'
import Tilt from '../effects/Tilt'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { useCountUp } from '../../hooks/useCountUp'

const iconMap = {
  'map-pin': MapPin,
  server: Server,
  'brain-circuit': BrainCircuit,
  lightbulb: Lightbulb,
}

function StatChip({ end, suffix, label }) {
  const { ref, value } = useCountUp({ end, suffix, duration: 1400 })
  return (
    <div
      ref={ref}
      className="rounded-2xl border border-white/10 bg-white/[0.03] p-4 backdrop-blur-xl"
    >
      <div className="bg-gradient-brand bg-clip-text font-display text-2xl font-semibold text-transparent sm:text-3xl">
        {value}
      </div>
      <div className="mt-1 text-[10px] uppercase tracking-[0.18em] text-text-dim sm:text-xs">
        {label}
      </div>
    </div>
  )
}

export default function About() {
  const reduced = useReducedMotion()

  return (
    <section id="about" className="relative py-24 sm:py-32">
      {/* Decorative orb */}
      <div
        aria-hidden
        className="pointer-events-none absolute right-0 top-1/3 -z-10 h-72 w-72 rounded-full bg-gradient-brand opacity-[0.08] blur-3xl"
      />
      <div className="divider-gradient mx-auto mb-24 max-w-7xl" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-5 lg:gap-16">
          {/* Left: copy + highlights */}
          <div className="lg:col-span-3">
            <SectionHeading eyebrow="About" title={about.heading} />

            <ScrollReveal delay={0.1}>
              <p className="mt-6 max-w-2xl text-base leading-relaxed text-text-dim sm:text-lg">
                {about.body}
              </p>
            </ScrollReveal>

            <ul className="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {about.highlights.map((h, i) => {
                const Icon = iconMap[h.icon] || Sparkles
                return (
                  <motion.li
                    key={h.label}
                    initial={reduced ? false : { opacity: 0, y: 16 }}
                    whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-60px' }}
                    transition={{ duration: 0.4, delay: i * 0.08 }}
                    className="group shine flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.02] p-3 transition-colors hover:border-white/20 hover:bg-white/[0.04]"
                  >
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-brand-soft text-accent-1 ring-1 ring-inset ring-white/10">
                      <Icon className="h-4 w-4" />
                    </span>
                    <span className="text-sm text-text">{h.label}</span>
                  </motion.li>
                )
              })}
            </ul>

            {/* Stat row */}
            <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3">
              <StatChip end={2} suffix="" label="Engineers" />
              <StatChip end={12} suffix="+" label="Projects shipped" />
              <StatChip end={3} suffix="" label="Active programs" />
            </div>
          </div>

          {/* Right: stacked avatars */}
          <div className="relative lg:col-span-2">
            <Tilt className="relative mx-auto flex w-full max-w-sm flex-col gap-4">
              {/* Decorative ring */}
              <div
                aria-hidden
                className="absolute -inset-6 -z-10 rounded-3xl bg-gradient-aurora opacity-20 blur-2xl animate-spin-slow"
              />
              {team.map((member, i) => (
                <motion.div
                  key={member.name}
                  initial={reduced ? false : { opacity: 0, x: i === 0 ? -16 : 16, y: 12 }}
                  whileInView={reduced ? undefined : { opacity: 1, x: 0, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className={i === 1 ? 'ml-auto w-[88%] sm:w-[78%]' : 'mr-auto w-[88%] sm:w-[78%]'}
                >
                  <ProfileAvatar
                    name={member.name}
                    role={member.role}
                    initials={member.initials}
                    gradient={member.gradient}
                  />
                </motion.div>
              ))}

              {/* Tagline chip */}
              <motion.div
                initial={reduced ? false : { opacity: 0, y: 12 }}
                whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.4, delay: 0.3 }}
                className="mx-auto mt-2 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-xs text-text-dim backdrop-blur-xl"
              >
                <span className="dot-pulse inline-block h-1.5 w-1.5 rounded-full bg-accent-1 text-accent-1" />
                A duo shipping as one
              </motion.div>

              {/* Code-ish line card */}
              <motion.div
                initial={reduced ? false : { opacity: 0, y: 12 }}
                whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.4, delay: 0.4 }}
                className="mx-auto mt-2 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.02] px-4 py-2 font-mono text-[11px] text-text-dim"
              >
                <Code2 className="h-3.5 w-3.5 text-accent-2" />
                <span>
                  <span className="text-accent-1">const</span>{' '}
                  <span className="text-text">focus</span> ={' '}
                  <span className="text-emerald-300">"backend · AI"</span>
                </span>
              </motion.div>
            </Tilt>
          </div>
        </div>
      </div>
    </section>
  )
}
