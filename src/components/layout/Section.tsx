import * as React from 'react'

import { cn } from '@/lib/utils'

interface SectionProps extends React.HTMLAttributes<HTMLElement> {
  id: string
  surface?: boolean
  /** Dark "ink" variant — swaps the colour tokens for everything inside. */
  ink?: boolean
  children: React.ReactNode
}

/** Page section — vertical rhythm plus the shared horizontal shell. */
export function Section({
  id,
  surface = false,
  ink = false,
  className,
  children,
  ...props
}: SectionProps) {
  return (
    <section
      id={id}
      className={cn('section', surface && 'section-surface', ink && 'theme-ink', className)}
      {...props}
    >
      <div className="shell">{children}</div>
    </section>
  )
}

interface SectionBodyProps {
  className?: string
  children: React.ReactNode
}

/**
 * Content column aligned with the section title (columns 4–12 on desktop),
 * so every section shares the same editorial indent.
 */
export function SectionBody({ className, children }: SectionBodyProps) {
  return (
    <div className="lg:grid lg:grid-cols-12 lg:gap-8">
      <div className={cn('lg:col-span-9 lg:col-start-4', className)}>{children}</div>
    </div>
  )
}
