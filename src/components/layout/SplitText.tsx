import * as React from 'react'

import { useReveal } from '@/hooks/useReveal'
import { cn } from '@/lib/utils'

interface SplitTextProps {
  text: string
  className?: string
  /** Index of the first word — lets several SplitText share one stagger. */
  startIndex?: number
  /** Extra delay (ms) before the first word moves. */
  delay?: number
}

/**
 * Splits a string into words that rise out of a mask when scrolled into view.
 * Real spaces are kept between words, so copy/paste and screen readers get the
 * original sentence.
 */
export function SplitText({ text, className, startIndex = 0, delay = 0 }: SplitTextProps) {
  const { ref, visible } = useReveal<HTMLSpanElement>()
  const words = splitWords(text)

  return (
    <span
      ref={ref}
      data-visible={visible}
      className={cn('split', className)}
      style={{ '--split-delay': `${delay}ms` } as React.CSSProperties}
    >
      {words.map((word, index) => (
        <React.Fragment key={`${word}-${index}`}>
          <span className="split-word">
            <span style={{ '--i': startIndex + index } as React.CSSProperties}>{word}</span>
          </span>
          {index < words.length - 1 ? ' ' : null}
        </React.Fragment>
      ))}
    </span>
  )
}

function splitWords(text: string): string[] {
  return text.split(/\s+/).filter(Boolean)
}
