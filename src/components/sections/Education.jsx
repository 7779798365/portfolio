import { motion } from 'framer-motion'
import { GraduationCap, Cpu, Cloud, Code2, Sparkles } from 'lucide-react'
import { education } from '../../data/content'
import SectionHeading from '../ui/SectionHeading'
import { useReducedMotion } from '../../hooks/useReducedMotion'

const orgIconMap = {
  PIAIC: Cpu,
  GIAIC: Sparkles,
  'Saylani Mass IT Training (SMIT)': Code2,
}

function TimelineEntry({ entry, index, side }) {
  const reduced = useReducedMotion()
  const isLeft = side === 'left'
  const OrgIcon = orgIconMap[entry.org] || GraduationCap

  return (
    <motion.div
      initial={reduced ? false : { opacity: 0, x: isLeft ? -30 : 30 }}
      whileInView={reduced ? undefined : { opacity: 1, x: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.55, delay: index * 0.08 }}
      className="relative md:grid md:grid-cols-2 md:gap-12"
    >
      <div className={isLeft ? 'md:col-start-1 md:text-right' : 'md:col-start-2'}>
        <div className="group relative inline-block w-full max-w-md rounded-2xl border border-white/10 bg-white/[0.03] p-5 text-left backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-white/20 hover:shadow-glow">
          <div className="flex flex-wrap items-center gap-2 text-xs uppercase tracking-widest text-text-dim">
            <span className="inline-flex h-6 w-6 items-center justify-center rounded-md bg-gradient-brand-soft text-accent-1 ring-1 ring-inset ring-white/10">
              <OrgIcon className="h-3 w-3" />
            </span>
            <span>{entry.org}</span>
            <span className="inline-flex items-center gap-1 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-2 py-0.5 text-[10px] text-emerald-300">
              <span className="relative inline-flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-glow rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400" />
              </span>
              {entry.status}
            </span>
          </div>
          <h3 className="mt-3 font-display text-lg font-medium leading-snug text-text sm:text-xl">
            {entry.title}
          </h3>
          <div className="mt-2 inline-flex items-center gap-1.5 font-mono text-xs text-accent-1">
            <span className="h-px w-3 bg-gradient-brand" />
            {entry.date}
          </div>
        </div>
      </div>
    </motion.div>
  )
}

export default function Education() {
  return (
    <section id="education" className="relative py-24 sm:py-32">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-1/2 -z-10 mx-auto h-72 max-w-5xl -translate-y-1/2 bg-gradient-brand opacity-[0.06] blur-3xl"
      />
      <div className="divider-gradient mx-auto mb-24 max-w-7xl" />

      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Education"
          title="Programs & training"
          description="Continuous learning across AI, cloud, and full-stack development."
          align="center"
        />

        <div className="relative mt-16">
          {/* Vertical line */}
          <div
            aria-hidden
            className="absolute left-4 top-0 h-full w-px bg-gradient-to-b from-accent-1/70 via-accent-2/40 to-transparent md:left-1/2"
          />
          {/* Pulsing end cap */}
          <div
            aria-hidden
            className="absolute -left-0.5 top-0 hidden h-3 w-3 md:left-1/2 md:-translate-x-1/2"
          >
            <span className="absolute inset-0 animate-pulse-ring rounded-full bg-accent-1" />
            <span className="relative inline-flex h-3 w-3 rounded-full bg-gradient-brand" />
          </div>

          <div className="space-y-10">
            {education.map((entry, i) => (
              <div key={entry.title} className="relative pl-12 md:pl-0">
                {/* Dot */}
                <span
                  aria-hidden
                  className="absolute left-[14px] top-6 z-10 h-2.5 w-2.5 -translate-x-1/2 rounded-full bg-gradient-brand shadow-glow md:left-1/2"
                />
                {/* Halo around dot */}
                <span
                  aria-hidden
                  className="absolute left-[14px] top-6 -z-10 h-6 w-6 -translate-x-1/2 rounded-full bg-accent-1/30 blur-md md:left-1/2"
                />
                <TimelineEntry entry={entry} index={i} side={i % 2 === 0 ? 'left' : 'right'} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
