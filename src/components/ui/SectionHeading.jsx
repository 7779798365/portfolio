import { motion } from 'framer-motion'
import { useReducedMotion } from '../../hooks/useReducedMotion'

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  highlight,
}) {
  const reduced = useReducedMotion()
  const alignment = align === 'center' ? 'text-center mx-auto' : 'text-left'

  return (
    <motion.div
      initial={reduced ? false : { opacity: 0, y: 20 }}
      whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className={`max-w-2xl ${alignment}`}
    >
      {eyebrow && (
        <div className="mb-3 inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-accent-1">
          <span className="h-px w-6 bg-gradient-brand" />
          {eyebrow}
          <span className="h-px w-6 bg-gradient-brand opacity-40" />
        </div>
      )}
      <h2 className="font-display text-3xl font-semibold tracking-tight text-text sm:text-4xl md:text-5xl">
        {title}{' '}
        {highlight && (
          <span className="text-gradient-animated">{highlight}</span>
        )}
      </h2>
      {description && (
        <p className="mt-4 text-base leading-relaxed text-text-dim sm:text-lg">{description}</p>
      )}
    </motion.div>
  )
}
