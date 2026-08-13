import { motion } from 'framer-motion'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { Sparkles } from 'lucide-react'

export default function ProfileAvatar({
  name,
  role,
  initials,
  gradient = 'from-accent-1 to-accent-2',
  status = 'Open to work',
}) {
  const reduced = useReducedMotion()

  return (
    <motion.div
      initial={reduced ? false : { opacity: 0, y: 20 }}
      whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className="shine relative flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.04] p-4 backdrop-blur-xl transition-colors hover:border-white/20"
    >
      <div
        className={`relative h-14 w-14 shrink-0 overflow-hidden rounded-full bg-gradient-to-br ${gradient} p-[2px]`}
      >
        <div className="flex h-full w-full items-center justify-center rounded-full bg-background font-display text-lg font-semibold text-text">
          {initials}
        </div>
        <span className="absolute -bottom-0.5 -right-0.5 inline-flex h-3.5 w-3.5 items-center justify-center rounded-full bg-background">
          <span className="h-2 w-2 rounded-full bg-emerald-400" />
        </span>
      </div>
      <div className="min-w-0 flex-1">
        <div className="truncate font-display text-base font-medium text-text">{name}</div>
        <div className="mt-0.5 inline-flex items-center gap-1.5 text-xs text-text-dim">
          <Sparkles className="h-3 w-3 text-accent-2" />
          {role}
        </div>
      </div>
      <div className="hidden flex-col items-end gap-1 sm:flex">
        <span className="rounded-full border border-emerald-400/30 bg-emerald-400/10 px-2 py-0.5 text-[10px] font-medium uppercase tracking-wider text-emerald-300">
          {status}
        </span>
      </div>
    </motion.div>
  )
}
