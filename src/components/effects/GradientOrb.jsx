import { useReducedMotion } from '../../hooks/useReducedMotion'

/**
 * Soft animated gradient blob for background ambience.
 * Pointer-events-none, decorative only.
 */
export default function GradientOrb({
  color = 'from-accent-1/30 to-accent-2/30',
  size = 'h-96 w-96',
  position = 'top-0 left-0',
  speed = 'animate-float',
  delay = '0s',
}) {
  const reduced = useReducedMotion()
  const animClass = reduced ? '' : speed

  return (
    <div
      aria-hidden
      className={`pointer-events-none absolute ${position} ${size} rounded-full bg-gradient-to-br ${color} blur-3xl ${animClass}`}
      style={{ animationDelay: delay }}
    />
  )
}
