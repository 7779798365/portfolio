import { useEffect, useState } from 'react'

/**
 * Tracks which section is currently in the viewport.
 * @param {string[]} sectionIds - ordered list of section element ids
 * @param {string} [rootMargin] - IntersectionObserver root margin
 * @returns {string} the active section id
 */
export function useScrollSpy(sectionIds, rootMargin = '-40% 0px -55% 0px') {
  const [active, setActive] = useState(sectionIds[0] ?? '')

  useEffect(() => {
    if (typeof window === 'undefined') return
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean)

    if (elements.length === 0) return

    const observer = new IntersectionObserver(
      (entries) => {
        // Pick the entry closest to the top that's intersecting
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)
        if (visible[0]) setActive(visible[0].target.id)
      },
      { rootMargin, threshold: 0 }
    )

    elements.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [sectionIds, rootMargin])

  return active
}
