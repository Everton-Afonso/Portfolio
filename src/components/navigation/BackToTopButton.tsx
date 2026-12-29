import { ArrowUp } from 'lucide-react'
import { useEffect, useState } from 'react'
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
  const past = useScrolledPast(threshold)
  const footerInView = useFooterInView()
  // The footer is the end of the page: the button would only cover its content.
  const visible = past && !footerInView
  const label = t('navigation.backToTop')

  return (
    <div
      aria-hidden={!visible}
      className={cn(
        'group fixed z-40 flex justify-center transition-[opacity,transform,visibility] duration-500 ease-out-strong',
        'bottom-[max(1.5rem,env(safe-area-inset-bottom))] right-[max(1.5rem,env(safe-area-inset-right))]',
        'sm:bottom-[max(2rem,env(safe-area-inset-bottom))] sm:right-[max(2rem,env(safe-area-inset-right))]',
        visible
          ? 'visible translate-y-0 scale-100 opacity-100'
          : 'pointer-events-none invisible translate-y-4 scale-75 opacity-0',
        className,
      )}
    >
      <a
        href="#home"
        tabIndex={visible ? undefined : -1}
        aria-label={label}
        className="group/top flex size-11 items-center justify-center rounded-full bg-foreground text-background shadow-card transition-[background-color,transform] duration-200 hover:bg-foreground/85 active:scale-[0.94]"
      >
        <ArrowUp
          className="size-5 transition-transform duration-300 ease-out-strong group-hover/top:-translate-y-0.5"
          aria-hidden
        />
      </a>

      <span
        aria-hidden
        className="pointer-events-none absolute right-full top-1/2 mr-3 -translate-x-1 -translate-y-1/2 whitespace-nowrap rounded-md bg-foreground px-2.5 py-1.5 text-xs font-medium text-background opacity-0 shadow-card transition-all duration-200 group-focus-within:translate-x-0 group-focus-within:opacity-100 group-hover:translate-x-0 group-hover:opacity-100"
      >
        {label}
      </span>
    </div>
  )
}

/** True while the contact footer is on screen. */
function useFooterInView(): boolean {
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const footer = document.getElementById('contact')
    if (!footer) return

    const observer = new IntersectionObserver(([entry]) =>
      setInView(entry?.isIntersecting ?? false),
    )
    observer.observe(footer)

    return () => observer.disconnect()
  }, [])

  return inView
}
