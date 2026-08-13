import { motion } from 'framer-motion'
import { useReducedMotion } from '../../hooks/useReducedMotion'

/**
 * Glass card with optional hover lift, accent border, and gradient halo.
 */
export default function GlowCard({
  children,
  className = '',
  hover = true,
  delay = 0,
  as: Tag = 'div',
}) {
  const reduced = useReducedMotion()
  const MotionTag = motion[Tag] || motion.div

  return (
    <MotionTag
      initial={reduced ? false : { opacity: 0, y: 24 }}
      whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.5, ease: 'easeOut', delay }}
      whileHover={hover && !reduced ? { y: -4 } : undefined}
      className={[
        'group relative h-full overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur-xl shadow-card',
        'transition-all duration-300 hover:border-white/20 hover:shadow-glow',
        className,
      ].join(' ')}
    >
      {/* Gradient halo on hover */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{
          background:
            'radial-gradient(600px circle at var(--mx,50%) var(--my,50%), rgba(91,140,255,0.12), transparent 40%)',
        }}
      />
      {/* Subtle top accent line */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent-1/40 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
      />
      <div className="relative z-10 h-full">{children}</div>
    </MotionTag>
  )
}
