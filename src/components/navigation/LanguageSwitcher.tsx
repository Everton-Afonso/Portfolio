import { useTranslation } from 'react-i18next'

import { useLocale } from '@/hooks/useLocalization'
import { LOCALES } from '@/lib/constants'
import { cn } from '@/lib/utils'
import type { Locale } from '@/types/locale'

interface LanguageSwitcherProps {
  className?: string
}

/**
 * Two-state toggle: both languages are visible, the active one is inked.
 * Shows where you are and where you'll go in a single glance.
 */
export function LanguageSwitcher({ className }: LanguageSwitcherProps) {
  const { t } = useTranslation()
  const [locale, setLocale] = useLocale()

  const nextLocale = LOCALES.find((item) => item !== locale) ?? 'en-US'

  return (
    <button
      type="button"
      onClick={() => setLocale(nextLocale as Locale)}
      aria-label={t('navigation.switchLanguage')}
      // The label is written in the language it switches to.
      lang={nextLocale}
      className={cn(
        'group relative inline-flex h-11 items-center rounded-full border border-foreground/15 p-0.5 font-mono text-xs lg:h-9 uppercase tracking-[0.08em] transition-[border-color,transform] duration-200 hover:border-foreground/40 active:scale-[0.96]',
        className,
      )}
    >
      {/* Sliding thumb under the active language. */}
      <span
        aria-hidden
        className={cn(
          'absolute bottom-0.5 left-0.5 top-0.5 w-[calc(50%-2px)] rounded-full bg-foreground transition-transform duration-300 ease-out-strong',
          locale === 'en-US' && 'translate-x-full',
        )}
      />
      {LOCALES.map((item) => (
        <span
          key={item}
          aria-hidden
          className={cn(
            'relative z-10 w-9 text-center transition-colors duration-300',
            item === locale
              ? 'text-background'
              : 'text-muted-foreground group-hover:text-foreground',
          )}
        >
          {item === 'pt-BR' ? 'PT' : 'EN'}
        </span>
      ))}
    </button>
  )
}
