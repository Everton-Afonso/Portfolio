import { AnimatePresence, motion } from 'motion/react'
import { useEffect, useState } from 'react'

import { EASE_OUT } from '@/lib/motion'
import { cn } from '@/lib/utils'

interface RotatingWordProps {
  words: readonly string[]
  /** Time each word stays on screen (ms). */
  interval?: number
  className?: string
}

/**
 * Cycles through words in place: the old word lifts and blurs out while the
 * next rises in (overlapping, popLayout). Screen readers get the full list once
 * instead of a live-changing word.
 */
export function RotatingWord({ words, interval = 2800, className }: RotatingWordProps) {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    if (words.length < 2) return

    const id = window.setInterval(() => {
      // Don't spin while the tab is hidden.
      if (document.visibilityState === 'visible') {
        setIndex((current) => (current + 1) % words.length)
      }
    }, interval)

    return () => window.clearInterval(id)
  }, [words.length, interval])

  const word = words[index % words.length] ?? ''

  return (
    <span className={cn('relative inline-flex', className)}>
      <span className="sr-only">{words.join(', ')}</span>
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={word}
          aria-hidden
          initial={{ y: '55%', opacity: 0, filter: 'blur(8px)' }}
          animate={{ y: '0%', opacity: 1, filter: 'blur(0px)' }}
          exit={{ y: '-55%', opacity: 0, filter: 'blur(8px)' }}
          transition={{ duration: 0.7, ease: EASE_OUT }}
          className="inline-block whitespace-nowrap"
        >
          {word}
        </motion.span>
      </AnimatePresence>
    </span>
  )
}
