import type { CSSProperties } from 'react'
import { useTranslation } from 'react-i18next'

import { profileStats } from '@/data/profile'
import { useLocalizedText } from '@/hooks/useLocalization'

interface HeroStatsProps {
  /** Milliseconds to wait before the first stat enters (hero choreography). */
  delay?: number
}

export function HeroStats({ delay = 0 }: HeroStatsProps) {
  const { t } = useTranslation()
  const localized = useLocalizedText()

  return (
    <section aria-label={t('hero.statsLabel')}>
      <dl className="grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-4 lg:gap-x-8">
        {profileStats.map((stat, index) => (
          <div
            key={stat.id}
            style={{ '--d': `${delay + index * 90}ms` } as CSSProperties}
            className="hero-in flex flex-col-reverse justify-end border-t border-border pt-5"
          >
            <dt className="mt-3 max-w-[24ch] text-sm leading-snug text-muted-foreground">
              {localized(stat.label)}
            </dt>

            <dd className="flex items-start font-display text-5xl font-medium leading-none tracking-[-0.05em] text-foreground tabular-nums md:text-6xl xl:text-7xl">
              {stat.value}
              {stat.suffix ? (
                <span className="ml-1 text-[0.5em] text-accent-text">{stat.suffix}</span>
              ) : null}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
