import { ArrowDown } from 'lucide-react'
import { useCallback, useLayoutEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'

import { LanguageSwitcher } from '@/components/navigation/LanguageSwitcher'
import { useLocale } from '@/hooks/useLocalization'
import { useScrolled } from '@/hooks/useScrolled'
import { NAV_ITEMS, RESUME_FILES, SITE } from '@/lib/constants'
import { cn } from '@/lib/utils'

interface DesktopHeaderProps {
  activeId: string
  className?: string
}

/**
 * Active-section indicator (Emil Kowalski's "tabs with perfect color
 * transitions"): the nav list is duplicated and styled as active, then the
 * copy is clipped so only the active item shows. Moving the clip moves the
 * pill and swaps the text colour in one motion — no per-link colour timing.
 */
function NavIndicator({ activeId }: { activeId: string }) {
  const { t, i18n } = useTranslation()
  const listRef = useRef<HTMLUListElement>(null)
  const [clip, setClip] = useState<string>('inset(0 100% 0 0 round 999px)')
  const [ready, setReady] = useState(false)

  const measure = useCallback(() => {
    const list = listRef.current
    const item = list?.querySelector<HTMLElement>(`[data-id="${activeId}"]`)

    if (!list || !item) return

    const left = item.offsetLeft
    const right = list.offsetWidth - (left + item.offsetWidth)

    setClip(`inset(0 ${right}px 0 ${left}px round 999px)`)
  }, [activeId])

  useLayoutEffect(() => {
    measure()

    // Enable the transition only after the first placement, so the pill
    // doesn't sweep in from the left edge on page load.
    const frame = requestAnimationFrame(() => setReady(true))

    window.addEventListener('resize', measure)
    void document.fonts?.ready.then(measure)

    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('resize', measure)
    }
  }, [measure, i18n.language])

  const linkClass = 'block whitespace-nowrap rounded-full px-3.5 py-1.5 text-[13px]'

  return (
    <nav aria-label={t('navigation.primary')} className="relative">
      <ul ref={listRef} className="flex items-center">
        {NAV_ITEMS.map(({ id, labelKey }) => (
          <li key={id} data-id={id}>
            <a
              href={`#${id}`}
              aria-current={activeId === id ? 'true' : undefined}
              className={cn(
                linkClass,
                'text-muted-foreground transition-colors duration-160 ease-out hover:text-foreground',
              )}
            >
              {t(labelKey)}
            </a>
          </li>
        ))}
      </ul>

      <ul
        aria-hidden
        className={cn(
          'pointer-events-none absolute inset-0 flex items-center',
          ready && 'transition-[clip-path] duration-250 ease-out motion-reduce:transition-none',
        )}
        style={{ clipPath: clip }}
      >
        {NAV_ITEMS.map(({ id, labelKey }) => (
          <li key={id}>
            <span className={cn(linkClass, 'bg-foreground text-background')}>{t(labelKey)}</span>
          </li>
        ))}
      </ul>
    </nav>
  )
}

/**
 * Desktop-only top bar (from `lg`). Transparent at the top of the page, gains
 * a blurred paper background and a hairline once scrolled.
 */
export function DesktopHeader({ activeId, className }: DesktopHeaderProps) {
  const { t } = useTranslation()
  const [locale] = useLocale()
  const scrolled = useScrolled()

  return (
    <header
      className={cn(
        'sticky top-0 z-40 hidden w-full border-b transition-[background-color,border-color] duration-250 ease-out lg:block',
        scrolled
          ? 'border-foreground/10 bg-background/75 backdrop-blur-xl backdrop-saturate-150'
          : 'border-transparent bg-transparent',
        className,
      )}
    >
      <div className="mx-auto grid h-16 w-full max-w-[1400px] grid-cols-[1fr_auto_1fr] items-center gap-6 px-8">
        <a href="#home" className="group flex w-fit items-baseline gap-3">
          <span className="text-[15px] font-semibold tracking-[-0.02em] text-foreground">
            {SITE.name.split(' ')[0]}
            <span className="text-primary" aria-hidden>
              .
            </span>
            Dev
          </span>
          <span className="label hidden xl:inline">{t('hero.badge').split('·')[0].trim()}</span>
        </a>

        <NavIndicator activeId={activeId} />

        <div className="flex items-center justify-end gap-2">
          <LanguageSwitcher />

          <a
            href={RESUME_FILES[locale]}
            download
            className="group inline-flex h-9 items-center gap-1.5 rounded-full border border-foreground/15 px-4 text-[13px] text-foreground transition-[transform,border-color] duration-160 ease-out hover:border-foreground/40 active:scale-[0.97]"
          >
            {t('navigation.resume')}
            <ArrowDown className="nudge nudge-down size-3.5" aria-hidden />
          </a>
        </div>
      </div>
    </header>
  )
}
