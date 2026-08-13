import { ServerCog, Bot, Trophy, TrendingUp, ArrowUpRight } from 'lucide-react'
import { focus } from '../../data/content'
import SectionHeading from '../ui/SectionHeading'
import GlowCard from '../ui/GlowCard'
import Tilt from '../effects/Tilt'
import { motion } from 'framer-motion'
import { useReducedMotion } from '../../hooks/useReducedMotion'

const iconMap = {
  'server-cog': ServerCog,
  bot: Bot,
  trophy: Trophy,
  'trending-up': TrendingUp,
}

export default function Focus() {
  const reduced = useReducedMotion()

  return (
    <section id="focus" className="relative py-24 sm:py-32">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-1/2 -z-10 mx-auto h-72 max-w-5xl -translate-y-1/2 bg-gradient-brand opacity-[0.06] blur-3xl"
      />
      <div className="divider-gradient mx-auto mb-24 max-w-7xl" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Focus"
          title="Where we put our energy"
          description="Four areas that define how we build, learn, and grow as engineers."
        />

        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2">
          {focus.map((item, i) => {
            const Icon = iconMap[item.icon] || ServerCog
            return (
              <motion.div
                key={item.title}
                initial={reduced ? false : { opacity: 0, y: 24 }}
                whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
              >
                <Tilt className="h-full">
                  <GlowCard className="h-full">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex items-start gap-4">
                        <div className="relative">
                          <div
                            className="absolute -inset-3 rounded-2xl bg-gradient-to-br from-accent-1/30 to-accent-2/0 blur-md"
                            aria-hidden
                          />
                          <span className="relative inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-brand-soft text-accent-1 ring-1 ring-inset ring-white/10">
                            <Icon className="h-6 w-6" />
                          </span>
                        </div>
                        <div>
                          <span className="font-mono text-[10px] uppercase tracking-widest text-text-muted">
                            {String(i + 1).padStart(2, '0')} · focus
                          </span>
                          <h3 className="mt-1 font-display text-lg font-medium text-text sm:text-xl">
                            {item.title}
                          </h3>
                          <p className="mt-2 text-sm leading-relaxed text-text-dim">
                            {item.description}
                          </p>
                        </div>
                      </div>
                      <ArrowUpRight className="hidden h-5 w-5 shrink-0 text-text-muted transition-colors group-hover:text-text sm:block" />
                    </div>
                  </GlowCard>
                </Tilt>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
