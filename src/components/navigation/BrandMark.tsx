import { SITE } from '@/lib/constants'
import { cn } from '@/lib/utils'

interface BrandMarkProps {
  className?: string
}

/** Wordmark linking back to the top of the page. */
export function BrandMark({ className }: BrandMarkProps) {
  return (
    <a
      href="#home"
      className={cn(
        'group inline-flex shrink-0 items-baseline py-2.5 font-display text-lg font-semibold tracking-[-0.04em] text-foreground',
        className,
      )}
    >
      {SITE.name.split(' ')[0]}

      <span
        aria-hidden
        className="mx-[0.05em] inline-block text-primary transition-transform duration-500 ease-out-strong group-hover:-translate-y-1"
      >
        .
      </span>

      <span>Dev</span>
    </a>
  )
}
