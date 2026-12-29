import { useEffect, useState } from 'react'

import { useReducedMotion } from '@/hooks/useReducedMotion'
import { cn } from '@/lib/utils'

interface RotatingWordProps {
  words: readonly string[]
  /** Time each word stays on screen (ms). */
  interval?: number
  className?: string
}

/**
 * Cycles through words in place: the old word lifts and fades out while the
 * next rises in (CSS keyframes, overlapping). Screen readers get the full list
 * once instead of a live-changing word. Reduced motion: the first word stays;
 * hovering pauses it (WCAG 2.2.2).
 */
export function RotatingWord({ words, interval = 2800, className }: RotatingWordProps) {
  const [step, setStep] = useState(0)
  const [paused, setPaused] = useState(false)
  const reduce = useReducedMotion()

  useEffect(() => {
    if (words.length < 2 || reduce || paused) return

    const id = window.setInterval(() => {
      // Don't spin while the tab is hidden.
      if (document.visibilityState === 'visible') setStep((current) => current + 1)
    }, interval)

    return () => window.clearInterval(id)
  }, [words.length, interval, reduce, paused])

  const word = words[step % words.length] ?? ''
  const previous = step > 0 ? (words[(step - 1) % words.length] ?? '') : null

  return (
    <span
      className={cn('relative inline-flex', className)}
      onPointerEnter={() => setPaused(true)}
      onPointerLeave={() => setPaused(false)}
    >
      <span className="sr-only">{words.join(', ')}</span>

      {previous !== null ? (
        <span
          key={`out-${step}`}
          aria-hidden
          className="word-out absolute left-0 top-0 inline-block whitespace-nowrap"
        >
          {previous}
        </span>
      ) : null}

      <span
        key={`in-${step}`}
        aria-hidden
        className={cn('inline-block whitespace-nowrap', step > 0 && 'word-in')}
      >
        {word}
      </span>
    </span>
  )
}
