import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  ExternalLink,
  Github,
  Code2,
  Layers,
  ArrowUpRight,
  Check,
  Lock,
  Boxes,
  Server,
  ShoppingCart,
  ListTodo,
} from 'lucide-react'
import { projects } from '../../data/content'
import SectionHeading from '../ui/SectionHeading'
import PrimaryButton from '../ui/PrimaryButton'
import GhostButton from '../ui/GhostButton'
import Tilt from '../effects/Tilt'
import { useReducedMotion } from '../../hooks/useReducedMotion'

const microlinkUrl = (target) =>
  `https://api.microlink.io/?url=${encodeURIComponent(target)}&screenshot=true&meta=false&embed=screenshot.url`

const featureIconFor = (feature, title) => {
  const f = feature.toLowerCase()
  if (title.toLowerCase().includes('quickcart')) {
    if (f.includes('product')) return ShoppingCart
    if (f.includes('cart')) return ShoppingCart
    if (f.includes('responsive')) return Boxes
    if (f.includes('clean')) return SparklesIcon
    return Check
  }
  if (f.includes('authentication') || f.includes('auth')) return Lock
  if (f.includes('crud')) return ListTodo
  if (f.includes('rest')) return Server
  if (f.includes('clean')) return Check
  return Check
}

function SparklesIcon(props) {
  return <Code2 {...props} />
}

function ProjectVisual({ project }) {
  const [imgFailed, setImgFailed] = useState(false)

  if (project.screenshot && !imgFailed) {
    return (
      <div className="relative aspect-[16/9] w-full overflow-hidden rounded-xl border border-white/10 bg-surface-2">
        <img
          src={microlinkUrl(project.liveUrl)}
          alt={`${project.title} preview`}
          loading="lazy"
          onError={() => setImgFailed(true)}
          className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.04]"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background/80 via-background/10 to-transparent"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          style={{
            background:
              'radial-gradient(400px circle at 50% 0%, rgba(91,140,255,0.18), transparent 60%)',
          }}
        />
        <div className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-background/60 px-2.5 py-1 font-mono text-[10px] uppercase tracking-widest text-text-dim backdrop-blur">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
          live · vercel
        </div>
      </div>
    )
  }

  // Fallback / code-window mockup
  return (
    <div className="relative aspect-[16/9] w-full overflow-hidden rounded-xl border border-white/10 bg-surface-2">
      <div className="flex h-full flex-col">
        <div className="flex items-center justify-between border-b border-white/5 px-4 py-2.5">
          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-red-500/70" />
            <span className="h-2 w-2 rounded-full bg-yellow-500/70" />
            <span className="h-2 w-2 rounded-full bg-green-500/70" />
          </div>
          <div className="font-mono text-[10px] uppercase tracking-widest text-text-dim">
            {project.title.toLowerCase().replace(/\s+/g, '-')}
          </div>
          <div className="w-10" />
        </div>
        <div className="flex flex-1 items-center justify-center p-6">
          <div className="w-full max-w-md rounded-lg border border-white/10 bg-background/60 p-4 shadow-glow">
            <div className="flex items-center gap-2 text-xs text-text-dim">
              <Code2 className="h-3.5 w-3.5 text-accent-1" />
              <span className="font-mono">POST /api/tasks</span>
            </div>
            <pre className="mt-3 overflow-x-auto font-mono text-[11px] leading-relaxed text-text-dim">
{`{
  "title": "Ship backend",
  "status": "in_progress",
  "auth": "jwt",
  "owner": "devstack"
}`}
            </pre>
            <div className="mt-3 flex items-center gap-2 text-xs">
              <span className="inline-flex items-center gap-1 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-2 py-0.5 text-emerald-300">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-300" />
                200 OK
              </span>
              <span className="text-text-dim">auth: required</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function ProjectCard({ project, index }) {
  const reduced = useReducedMotion()
  const isPlaceholder = project.liveUrl === '#' || project.githubUrl === '#'

  return (
    <motion.article
      initial={reduced ? false : { opacity: 0, y: 30 }}
      whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.6, ease: 'easeOut', delay: index * 0.1 }}
      className="group relative h-full"
    >
      <Tilt className="h-full">
        <div className="relative flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/[0.02] p-4 backdrop-blur-xl shadow-card transition-all duration-500 hover:border-white/20 hover:shadow-glow sm:p-6">
          {/* Top accent line */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent-1/50 to-transparent opacity-60"
          />
          {/* Halo */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
            style={{
              background:
                'radial-gradient(500px circle at 50% 0%, rgba(91,140,255,0.10), transparent 60%)',
            }}
          />

          <div className="relative flex flex-1 flex-col">
            <ProjectVisual project={project} />

            <div className="mt-6 flex flex-wrap items-start justify-between gap-3">
              <div>
                <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-text-dim">
                  <Layers className="h-3 w-3" />
                  {project.subtitle}
                </div>
                <h3 className="mt-1 font-display text-2xl font-semibold tracking-tight text-text sm:text-3xl">
                  {project.title}
                </h3>
              </div>
              {project.comingSoon && (
                <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/30 bg-amber-400/10 px-2.5 py-1 text-[11px] text-amber-300">
                  <span className="h-1.5 w-1.5 rounded-full bg-amber-300" />
                  Demo coming soon
                </span>
              )}
            </div>

            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-text-dim sm:text-base">
              {project.description}
            </p>

            <ul className="mt-5 grid grid-cols-1 gap-2 sm:grid-cols-2">
              {project.features.map((f) => {
                const Icon = featureIconFor(f, project.title)
                return (
                  <li
                    key={f}
                    className="group/feat flex items-start gap-2.5 text-sm text-text-dim"
                  >
                    <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-white/[0.04] text-accent-1 ring-1 ring-inset ring-white/10">
                      <Icon className="h-3 w-3" />
                    </span>
                    {f}
                  </li>
                )
              })}
            </ul>

            <div className="mt-6 flex flex-wrap gap-1.5">
              {project.tech.map((t) => (
                <span
                  key={t}
                  className="rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-1 text-[11px] text-text-dim transition-colors hover:border-accent-1/40 hover:text-text"
                >
                  {t}
                </span>
              ))}
            </div>

            <div className="mt-auto flex flex-wrap items-center gap-3 pt-7">
              {isPlaceholder ? (
                <>
                  <PrimaryButton
                    onClick={(e) => e.preventDefault()}
                    href={undefined}
                    aria-disabled="true"
                    title="Demo coming soon"
                    className="cursor-not-allowed opacity-60"
                  >
                    Live Demo
                    <ExternalLink className="h-4 w-4" />
                  </PrimaryButton>
                  <GhostButton
                    onClick={(e) => e.preventDefault()}
                    disabled
                    title="Code coming soon"
                  >
                    GitHub
                    <Github className="h-4 w-4" />
                  </GhostButton>
                </>
              ) : (
                <>
                  <PrimaryButton
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="shine"
                  >
                    Live Demo
                    <ArrowUpRight className="h-4 w-4" />
                  </PrimaryButton>
                  <GhostButton
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer noopener"
                  >
                    GitHub
                    <Github className="h-4 w-4" />
                  </GhostButton>
                </>
              )}
            </div>
          </div>
        </div>
      </Tilt>
    </motion.article>
  )
}

export default function Projects() {
  return (
    <section id="projects" className="relative py-24 sm:py-32">
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-brand opacity-[0.06] blur-3xl"
      />
      <div className="divider-gradient mx-auto mb-24 max-w-7xl" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Projects"
          title="What we've built"
          description="A small selection of products and systems — focused on clean architecture, real functionality, and production-ready code."
          align="center"
        />

        <div className="mx-auto mt-14 grid max-w-6xl grid-cols-1 items-stretch gap-6 xl:grid-cols-2">
          {projects.map((p, i) => (
            <ProjectCard key={p.title} project={p} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
