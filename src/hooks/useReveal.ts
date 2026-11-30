import { useCallback, useEffect, useRef, useState } from 'react'

type RevealState = {
  ref: (node: HTMLElement | null) => void
  visible: boolean
}

/**
 * Flags an element as visible once it enters the viewport (one-shot).
 * Timing lives in CSS (`.reveal` + `transition-delay`), so it stays on the
 * compositor and respects `prefers-reduced-motion`.
 */
export function useReveal(): RevealState {
  const [visible, setVisible] = useState(false)
  const observerRef = useRef<IntersectionObserver | null>(null)

  const ref = useCallback((node: HTMLElement | null) => {
    observerRef.current?.disconnect()

    if (!node) return

    if (typeof IntersectionObserver === 'undefined') {
      setVisible(true)

      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setVisible(true)
            observer.disconnect()
          }
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -8% 0px' },
    )

    observer.observe(node)
    observerRef.current = observer
  }, [])

  useEffect(() => () => observerRef.current?.disconnect(), [])

  return { ref, visible }
}
