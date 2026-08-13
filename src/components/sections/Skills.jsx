import { Server, Layout, Database, Sparkles, Wrench, CheckCircle2 } from 'lucide-react'
import { skills } from '../../data/content'
import SectionHeading from '../ui/SectionHeading'
import GlowCard from '../ui/GlowCard'
import Tilt from '../effects/Tilt'
import { motion } from 'framer-motion'
import { useReducedMotion } from '../../hooks/useReducedMotion'

const iconMap = {
  server: Server,
  layout: Layout,
  database: Database,
  sparkles: Sparkles,
  wrench: Wrench,
}

const accentByCategory = {
  Backend: 'from-accent-1/20 to-accent-1/0 text-accent-1',
  Frontend: 'from-accent-2/20 to-accent-2/0 text-accent-2',
  Databases: 'from-accent-3/20 to-accent-3/0 text-accent-3',
  'AI & Emerging Tech': 'from-fuchsia-400/20 to-fuchsia-400/0 text-fuchsia-300',
  'Tools & Platforms': 'from-amber-300/20 to-amber-300/0 text-amber-200',
}

export default function Skills() {
  const reduced = useReducedMotion()

  return (
    <section id="skills" className="relative py-24 sm:py-32">
      {/* faint background gradient */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-1/3 -z-10 mx-auto h-72 max-w-5xl bg-gradient-brand opacity-[0.08] blur-3xl"
      />
      <div className="divider-gradient mx-auto mb-24 max-w-7xl" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Capabilities"
          title="What we work with"
          description="A focused stack across backend, frontend, data, and applied AI — plus the tools we use to ship."
          align="center"
        />

        <div className="mx-auto mt-14 grid max-w-6xl grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {skills.map((group, i) => {
            const Icon = iconMap[group.icon] || Sparkles
            const accent =
              accentByCategory[group.category] ||
              'from-accent-1/20 to-accent-1/0 text-accent-1'
            const [from, to, color] = accent.split(' ')
            return (
              <motion.div
                key={group.category}
                initial={reduced ? false : { opacity: 0, y: 24 }}
                whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="h-full"
              >
                <Tilt className="h-full">
                  <GlowCard className="h-full">
                    {/* Top icon + count */}
                    <div className="mb-5 flex items-center justify-between">
                      <div className="relative">
                        <div
                          className={`absolute -inset-3 rounded-2xl bg-gradient-to-br ${from} ${to} blur-md`}
                          aria-hidden
                        />
                        <div
                          className={`relative inline-flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-brand-soft ring-1 ring-inset ring-white/10 ${color}`}
                        >
                          <Icon className="h-5 w-5" />
                        </div>
                      </div>
                      <span className="font-mono text-[10px] uppercase tracking-widest text-text-muted">
                        {String(i + 1).padStart(2, '0')}
                      </span>
                    </div>

                    <h3 className="font-display text-xl font-medium tracking-tight text-text">
                      {group.category}
                    </h3>
                    <p className="mt-1 text-xs uppercase tracking-[0.18em] text-text-muted">
                      {group.items.length} skills
                    </p>

                    <ul className="mt-5 space-y-2.5">
                      {group.items.map((item) => (
                        <li
                          key={item}
                          className="group/item flex items-center gap-2.5 text-sm text-text-dim transition-colors hover:text-text"
                        >
                          <CheckCircle2 className="h-3.5 w-3.5 text-accent-1/70 transition-colors group-hover/item:text-accent-1" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </GlowCard>
                </Tilt>
              </motion.div>
            )
          })}
        </div>

        {/* Bottom tag strip */}
        <div className="mx-auto mt-12 flex max-w-3xl flex-wrap items-center justify-center gap-2 text-xs text-text-dim">
          <span className="rounded-full border border-white/10 bg-white/[0.02] px-3 py-1.5">
            Always learning
          </span>
          <span className="rounded-full border border-white/10 bg-white/[0.02] px-3 py-1.5">
            Production-minded
          </span>
          <span className="rounded-full border border-white/10 bg-white/[0.02] px-3 py-1.5">
            Clean architecture
          </span>
          <span className="rounded-full border border-white/10 bg-white/[0.02] px-3 py-1.5">
            Ship &gt; perfect
          </span>
        </div>
      </div>
    </section>
  )
}
