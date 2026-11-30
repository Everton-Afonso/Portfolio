import { ArrowUp } from 'lucide-react'
import { useTranslation } from 'react-i18next'

import { useScrolledPast } from '@/hooks/useScrolledPast'
import { cn } from '@/lib/utils'

interface BackToTopButtonProps {
  /** Fraction of the scrollable height after which the button appears. */
  threshold?: number
  className?: string
}

/**
 * Floating "back to top" button fixed to the bottom-right corner of the
 * viewport, kept away from the window edges (and device safe areas).
 */
export function BackToTopButton({ threshold = 0.5, className }: BackToTopButtonProps) {
  const { t } = useTranslation()
  const visible = useScrolledPast(threshold)
  const label = t('navigation.backToTop')

  return (
    <div
      aria-hidden={!visible}
      className={cn(
        'group fixed z-40 flex justify-center transition-[opacity,transform,visibility] duration-250 ease-out motion-reduce:transform-none',
        'bottom-[max(1.5rem,env(safe-area-inset-bottom))] right-[max(1.5rem,env(safe-area-inset-right))]',
        'sm:bottom-[max(2rem,env(safe-area-inset-bottom))] sm:right-[max(2rem,env(safe-area-inset-right))]',
        visible
          ? 'visible translate-y-0 scale-100 opacity-100'
          : 'pointer-events-none invisible translate-y-2 scale-95 opacity-0',
        className,
      )}
    >
      <a
        href="#home"
        tabIndex={visible ? undefined : -1}
        aria-label={label}
        className="flex size-11 items-center justify-center rounded-full bg-foreground text-background shadow-card-hover transition-transform duration-160 ease-out active:scale-[0.94]"
      >
        <ArrowUp className="size-5" aria-hidden />
      </a>

      <span
        aria-hidden
        className="pointer-events-none absolute right-full top-1/2 mr-3 origin-right -translate-y-1/2 scale-[0.97] whitespace-nowrap rounded-full bg-foreground px-3 py-1.5 text-xs font-medium text-background opacity-0 shadow-card transition-[opacity,transform] duration-160 ease-out group-focus-within:scale-100 group-focus-within:opacity-100 [@media(hover:hover)]:group-hover:scale-100 [@media(hover:hover)]:group-hover:opacity-100"
      >
        {label}
      </span>
    </div>
  )
}
