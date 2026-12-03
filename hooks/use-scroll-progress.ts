'use client'

import { useEffect, useRef } from 'react'

/**
 * Writes `--p` (0 → 1) onto the element as it scrolls through the viewport.
 * Updating a CSS variable instead of React state keeps scroll effects off the render path.
 */
export function useScrollProgress<T extends HTMLElement>() {
  const ref = useRef<T>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    let frame = 0

    const update = () => {
      frame = 0
      const rect = el.getBoundingClientRect()
      const distance = rect.height - window.innerHeight
      const progress = distance > 0 ? -rect.top / distance : 0
      el.style.setProperty('--p', Math.min(1, Math.max(0, progress)).toFixed(4))
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      cancelAnimationFrame(frame)
    }
  }, [])

  return ref
}
