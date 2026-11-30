import { useTranslation } from 'react-i18next'

import { Rule } from '@/components/layout/Rule'
import { profileStats } from '@/data/profile'
import { useCountUp } from '@/hooks/useCountUp'
import { useLocalizedText } from '@/hooks/useLocalization'
import { useReveal } from '@/hooks/useReveal'
import type { ProfileStat } from '@/types/profile'

export function HeroStats() {
  const { t } = useTranslation()

  return (
    <section aria-label={t('hero.statsLabel')}>
      <dl className="grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-4 lg:gap-x-8">
        {profileStats.map((stat, index) => (
          <Stat key={stat.id} stat={stat} index={index} />
        ))}
      </dl>
    </section>
  )
}

function Stat({ stat, index }: { stat: ProfileStat; index: number }) {
  const localized = useLocalizedText()
  const { ref, visible } = useReveal<HTMLDivElement>(index * 90)
  const numberRef = useCountUp<HTMLSpanElement>(stat.value, visible)
  const digits = String(stat.value).length

  return (
    <div ref={ref} data-visible={visible} className="reveal flex flex-col-reverse justify-end">
      <dt className="mt-3 max-w-[22ch] text-sm leading-snug text-muted-foreground">
        {localized(stat.label)}
      </dt>

      <dd className="flex flex-col gap-5">
        <Rule />
        <span className="flex items-start font-display text-5xl font-medium leading-none tracking-[-0.05em] text-foreground tabular-nums md:text-6xl xl:text-7xl">
          <span className="sr-only">
            {stat.value}
            {stat.suffix}
          </span>
          {/* Reserve the final width so counting never shifts the layout. */}
          <span
            ref={numberRef}
            aria-hidden
            className="inline-block text-right"
            style={{ minWidth: `${digits}ch` }}
          />
          {stat.suffix ? (
            <span aria-hidden className="ml-0.5 text-[0.55em] text-accent-text">
              {stat.suffix}
            </span>
          ) : null}
        </span>
      </dd>
    </div>
  )
}
