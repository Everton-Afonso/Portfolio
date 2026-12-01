import { Download } from 'lucide-react'
import { useLayoutEffect, useRef } from 'react'
import { useTranslation } from 'react-i18next'

import { ScrollProgress } from '@/components/layout/ScrollProgress'
import { BrandMark } from '@/components/navigation/BrandMark'
import { LanguageSwitcher } from '@/components/navigation/LanguageSwitcher'
import { useLocale } from '@/hooks/useLocalization'
import { useScrolled } from '@/hooks/useScrolled'
import { NAV_ITEMS, RESUME_FILES } from '@/lib/constants'
import { cn } from '@/lib/utils'

interface DesktopHeaderProps {
  activeId: string
  className?: string
}

/**
 * Desktop-only top bar (from `lg`). Transparent at the top of the page, gains
 * a blurred background + hairline once scrolled. The active section is marked
 * by a single pill that glides between links.
 */
export function DesktopHeader({ activeId, className }: DesktopHeaderProps) {
  const { t } = useTranslation()
  const [locale] = useLocale()
  const scrolled = useScrolled()
  const listRef = useRef<HTMLElement>(null)
  const indicatorRef = useRef<HTMLSpanElement>(null)

  // Position the indicator by writing styles directly — measuring needs the
  // DOM, and this keeps re-renders out of the loop. Re-measures on resize and
  // language change (label widths differ per locale).
  useLayoutEffect(() => {
    const list = listRef.current
    const indicator = indicatorRef.current
    if (!list || !indicator) return

    let enableTransitions = 0

    const update = () => {
      const link = list.querySelector<HTMLElement>(`[data-nav-id="${activeId}"]`)

      if (!link) {
        indicator.style.opacity = '0'
        return
      }

      indicator.style.opacity = '1'
      indicator.style.width = `${link.offsetWidth}px`
      indicator.style.transform = `translateX(${link.offsetLeft}px)`
    }

    update()
    // Only animate after the first placement, so it never slides in from 0.
    enableTransitions = window.requestAnimationFrame(() => {
      indicator.dataset.ready = 'true'
    })

    const observer = new ResizeObserver(update)
    observer.observe(list)

    return () => {
      window.cancelAnimationFrame(enableTransitions)
      observer.disconnect()
    }
  }, [activeId, locale])

  return (
    <header
      className={cn(
        'sticky top-0 z-40 hidden w-full border-b transition-[background-color,border-color] duration-300 lg:block',
        scrolled
          ? 'border-border bg-background/80 backdrop-blur-md'
          : 'border-transparent bg-transparent',
        className,
      )}
    >
      <div className="shell flex h-16 items-center justify-between gap-6">
        <BrandMark />

        <nav ref={listRef} aria-label={t('navigation.primary')} className="relative">
          <span
            ref={indicatorRef}
            aria-hidden
            className="absolute left-0 top-0 h-full rounded-full bg-foreground opacity-0 data-[ready=true]:transition-[transform,width,opacity] data-[ready=true]:duration-500 data-[ready=true]:ease-out-strong"
          />

          <ul className="flex items-center">
            {NAV_ITEMS.map(({ id, labelKey }) => {
              const active = activeId === id

              return (
                <li key={id}>
                  <a
                    href={`#${id}`}
                    data-nav-id={id}
                    aria-current={active ? 'true' : undefined}
                    className={cn(
                      'relative block whitespace-nowrap rounded-full px-3 py-1.5 text-base transition-colors duration-300',
                      active ? 'text-background' : 'text-muted-foreground hover:text-foreground',
                    )}
                  >
                    {t(labelKey)}
                  </a>
                </li>
              )
            })}
          </ul>
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <LanguageSwitcher />

          <a
            href={RESUME_FILES[locale]}
            download
            className="group inline-flex h-9 items-center gap-1.5 rounded-full border border-foreground/15 px-4 text-sm text-foreground transition-[border-color,transform] duration-200 hover:border-foreground/40 active:scale-[0.97]"
          >
            <Download
              className="size-3.5 transition-transform duration-300 ease-out-strong group-hover:translate-y-0.5"
              aria-hidden
            />
            {t('navigation.resume')}
          </a>
        </div>
      </div>

      <ScrollProgress />
    </header>
  )
}
