import { useEffect, useLayoutEffect, useRef } from 'react'

/**
 * Counts a number up from 0 once `active` turns true.
 *
 * The value is written straight to the element's text (no React state per
 * frame), so the animation never re-renders the tree. With reduced motion the
 * final value is shown immediately.
 */
export function useCountUp<T extends HTMLElement = HTMLSpanElement>(
  target: number,
  active: boolean,
  duration = 1600,
) {
  const ref = useRef<T | null>(null)

  // Always render the final value first: correct without JS timing, no flash.
  useLayoutEffect(() => {
    if (ref.current) ref.current.textContent = String(target)
  }, [target])

  useEffect(() => {
    const node = ref.current
    if (!active || !node) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    let frame = 0
    const start = performance.now()

    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / duration)
      // easeOutQuart: fast start, long soft landing.
      const eased = 1 - Math.pow(1 - progress, 4)
      node.textContent = String(Math.round(target * eased))
      if (progress < 1) frame = window.requestAnimationFrame(tick)
    }

    node.textContent = '0'
    frame = window.requestAnimationFrame(tick)

    return () => {
      window.cancelAnimationFrame(frame)
      node.textContent = String(target)
    }
  }, [active, target, duration])

  return ref
}
