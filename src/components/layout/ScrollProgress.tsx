import { cn } from '@/lib/utils'

interface ScrollProgressProps {
  className?: string
}

/**
 * Hairline reading-progress bar driven entirely by a CSS scroll timeline
 * (no JS, compositor-only). Hidden where scroll timelines are unsupported.
 */
export function ScrollProgress({ className }: ScrollProgressProps) {
  return (
    <span
      aria-hidden
      className={cn('scroll-progress absolute inset-x-0 bottom-0 h-px bg-primary', className)}
    />
  )
}
