import * as React from 'react'

import { useReveal } from '@/hooks/useReveal'
import { cn } from '@/lib/utils'

interface RevealProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Delay in ms. Keep it short and non-uniform across a group. */
  delay?: number
}

export function Reveal({ delay = 0, className, style, children, ...props }: RevealProps) {
  const { ref, visible } = useReveal()

  return (
    <div
      ref={ref}
      data-visible={visible}
      className={cn('reveal', className)}
      style={delay ? { transitionDelay: `${delay}ms`, ...style } : style}
      {...props}
    >
      {children}
    </div>
  )
}

interface RevealItemProps extends React.LiHTMLAttributes<HTMLLIElement> {
  delay?: number
}

/**
 * List item with the same reveal animation — keeps `<ul>`/`<ol>` semantics valid.
 */
export function RevealItem({ delay = 0, className, style, children, ...props }: RevealItemProps) {
  const { ref, visible } = useReveal()

  return (
    <li
      ref={ref}
      data-visible={visible}
      className={cn('reveal', className)}
      style={delay ? { transitionDelay: `${delay}ms`, ...style } : style}
      {...props}
    >
      {children}
    </li>
  )
}
