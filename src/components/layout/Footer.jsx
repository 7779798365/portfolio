import { ArrowUp, Github, Linkedin, Sparkles } from 'lucide-react'
import { brand, contact } from '../../data/content'

export default function Footer() {
  const scrollTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className="relative border-t border-white/5 bg-background">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 -top-24 -z-10 mx-auto h-48 max-w-4xl bg-gradient-brand opacity-10 blur-3xl"
      />
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-8 sm:flex-row sm:items-center">
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5 font-display text-lg font-semibold">
              <span className="relative inline-flex h-7 w-7 items-center justify-center rounded-md bg-gradient-brand text-background">
                <span className="font-display text-sm font-bold">D</span>
              </span>
              <span className="bg-gradient-brand bg-clip-text text-transparent">{brand.name}</span>
              <span className="text-accent-1">/</span>
            </div>
            <span className="hidden text-sm text-text-dim sm:inline">
              — {brand.shortTagline}
            </span>
          </div>

          <div className="flex items-center gap-3">
            <a
              href={contact.socials.github}
              target="_blank"
              rel="noreferrer noopener"
              aria-label="GitHub"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-text-dim transition hover:-translate-y-0.5 hover:border-accent-1/50 hover:text-text"
            >
              <Github className="h-4 w-4" />
            </a>
            <a
              href={contact.socials.linkedin}
              target="_blank"
              rel="noreferrer noopener"
              aria-label="LinkedIn"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-text-dim transition hover:-translate-y-0.5 hover:border-accent-1/50 hover:text-text"
            >
              <Linkedin className="h-4 w-4" />
            </a>
            <button
              type="button"
              onClick={scrollTop}
              aria-label="Back to top"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-text-dim transition hover:-translate-y-0.5 hover:border-accent-1/50 hover:text-text"
            >
              <ArrowUp className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-3 border-t border-white/5 pt-6 text-xs text-text-dim sm:flex-row">
          <p>© {new Date().getFullYear()} {brand.name}. All rights reserved.</p>
          <p className="inline-flex items-center gap-1.5">
            <Sparkles className="h-3 w-3 text-accent-2" />
            Built with care · Karachi, PK
          </p>
        </div>
      </div>
    </footer>
  )
}
