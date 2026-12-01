import { motion, useInView } from 'motion/react'
import { useRef } from 'react'
import { useTranslation } from 'react-i18next'

import { RollingNumber } from '@/components/motion/RollingNumber'
import { profileStats } from '@/data/profile'
import { useLocalizedText } from '@/hooks/useLocalization'
import { EASE_OUT } from '@/lib/motion'

interface HeroStatsProps {
  /** Seconds to wait before the first stat enters (hero choreography). */
  delay?: number
}

export function HeroStats({ delay = 0 }: HeroStatsProps) {
  const { t } = useTranslation()
  const localized = useLocalizedText()
  const ref = useRef<HTMLDListElement>(null)
  const inView = useInView(ref, { once: true, margin: '0px 0px -40px 0px' })

  return (
    <section aria-label={t('hero.statsLabel')}>
      <dl ref={ref} className="grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-4 lg:gap-x-8">
        {profileStats.map((stat, index) => {
          const itemDelay = delay + index * 0.09

          return (
            <motion.div
              key={stat.id}
              initial={{ opacity: 0, y: 16 }}
              animate={inView ? { opacity: 1, y: 0 } : undefined}
              transition={{ duration: 0.7, ease: EASE_OUT, delay: itemDelay }}
              className="flex flex-col-reverse justify-end border-t border-border pt-5"
            >
              <dt className="mt-3 max-w-[22ch] text-sm leading-snug text-muted-foreground">
                {localized(stat.label)}
              </dt>

              <dd className="flex items-start font-display text-5xl font-medium leading-none tracking-[-0.05em] text-foreground md:text-6xl xl:text-7xl">
                <span className="sr-only">
                  {stat.value}
                  
                  {stat.suffix}
                </span>

                <RollingNumber value={stat.value} active={inView} delay={itemDelay * 1000} />

                {stat.suffix ? (
                  <span aria-hidden className="ml-1 text-[0.5em] text-accent-text">
                    {stat.suffix}
                  </span>
                ) : null}
              </dd>
            </motion.div>
          )
        })}
      </dl>
    </section>
  )
}
