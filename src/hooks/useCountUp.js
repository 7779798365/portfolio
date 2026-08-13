import { useEffect, useRef, useState } from 'react'
import { useReducedMotion } from './useReducedMotion'

/**
 * Animates a numeric value from 0 to `end` when the element scrolls into view.
 * Honors prefers-reduced-motion.
 */
export function useCountUp({ end, duration = 1500, decimals = 0, suffix = '' } = {}) {
  const ref = useRef(null)
  const [value, setValue] = useState(0)
  const reduced = useReducedMotion()
  const startedRef = useRef(false)

  useEffect(() => {
    const node = ref.current
    if (!node) return
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !startedRef.current) {
            startedRef.current = true
            if (reduced) {
              setValue(end)
              return
            }
            const start = performance.now()
            const tick = (now) => {
              const t = Math.min(1, (now - start) / duration)
              const eased = 1 - Math.pow(1 - t, 3)
              setValue(Number((end * eased).toFixed(decimals)))
              if (t < 1) requestAnimationFrame(tick)
            }
            requestAnimationFrame(tick)
          }
        })
      },
      { threshold: 0.4 }
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [end, duration, decimals, reduced])

  return { ref, value: `${value}${suffix}` }
}
