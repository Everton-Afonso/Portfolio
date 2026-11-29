import { Download } from 'lucide-react'
import { useTranslation } from 'react-i18next'

import { LanguageSwitcher } from '@/components/navigation/LanguageSwitcher'
import { useLocale } from '@/hooks/useLocalization'
import { NAV_ITEMS, RESUME_FILES, SITE } from '@/lib/constants'
import { useScrolled } from '@/hooks/useScrolled'
import { cn } from '@/lib/utils'

interface DesktopHeaderProps {
  activeId: string
  className?: string
}

/**
 * Desktop-only top bar (from `lg`). Sticky inside the content column so it
 * always lines up with the space between the fixed sidebars. Transparent at
 * the top of the page, gains a blurred background + border once scrolled.
 */
export function DesktopHeader({ activeId, className }: DesktopHeaderProps) {
  const { t } = useTranslation()
  const [locale] = useLocale()
  const scrolled = useScrolled()

  return (
    <header
      className={cn(
        'sticky top-0 z-40 hidden w-full border-b transition-[background-color,border-color,backdrop-filter] duration-300 lg:block',
        scrolled
          ? 'border-border bg-background/80 backdrop-blur-md'
          : 'border-transparent bg-transparent',
        className,
      )}
    >
      <div className="mx-auto flex h-16 w-full max-w-[1400px] items-center justify-between gap-6 px-8">
        <a href="#home" className="group flex shrink-0 items-center gap-2.5">
          <span className="font-display text-xl font-extrabold tracking-tight text-foreground">
            {SITE.name.split(' ')[0]}
            <span
              className="text-primary transition-colors group-hover:text-foreground"
              aria-hidden
            >
              .
            </span>
            Dev
          </span>
        </a>

        <nav aria-label={t('navigation.primary')}>
          <ul className="flex items-center gap-1">
            {NAV_ITEMS.map(({ id, labelKey }) => {
              const active = activeId === id

              return (
                <li key={id}>
                  <a
                    href={`#${id}`}
                    aria-current={active ? 'true' : undefined}
                    className={cn(
                      'relative block whitespace-nowrap rounded-full px-3.5 py-2 text-sm transition-colors',
                      active
                        ? 'bg-primary font-medium text-white'
                        : 'text-muted-foreground hover:text-foreground',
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
            className="inline-flex items-center gap-1.5 rounded-full border border-border px-4 py-2 text-sm text-foreground transition-colors hover:border-primary/60 hover:text-accent-text"
          >
            <Download className="size-3.5" aria-hidden />

            {t('navigation.resume')}
          </a>
        </div>
      </div>
    </header>
  )
}
