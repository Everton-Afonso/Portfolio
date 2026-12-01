import { useReveal } from '@/hooks/useReveal'
import { cn } from '@/lib/utils'

interface RuleProps {
  className?: string
}

/** Hairline divider that draws itself from left to right on first view. */
export function Rule({ className }: RuleProps) {
  const { ref, visible } = useReveal<HTMLSpanElement>()

  return <span ref={ref} aria-hidden data-visible={visible} className={cn('rule', className)} />
}
