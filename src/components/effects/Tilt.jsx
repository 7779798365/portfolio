import { useRef } from 'react'
import { useReducedMotion } from '../../hooks/useReducedMotion'

/**
 * Subtle 3D tilt-on-hover effect.
 * Wrap any element; it preserves children rendering.
 */
export default function Tilt({ children, max = 6, className = '' }) {
  const ref = useRef(null)
  const reduced = useReducedMotion()

  const onMove = (e) => {
    const el = ref.current
    if (!el || reduced) return
    const rect = el.getBoundingClientRect()
    const x = (e.clientX - rect.left) / rect.width - 0.5
    const y = (e.clientY - rect.top) / rect.height - 0.5
    el.style.transform = `perspective(900px) rotateX(${(-y * max).toFixed(2)}deg) rotateY(${(x * max).toFixed(2)}deg)`
  }
  const onLeave = () => {
    const el = ref.current
    if (!el) return
    el.style.transform = 'perspective(900px) rotateX(0deg) rotateY(0deg)'
  }

  return (
    <div ref={ref} onMouseMove={onMove} onMouseLeave={onLeave} className={`tilt ${className}`}>
      {children}
    </div>
  )
}
