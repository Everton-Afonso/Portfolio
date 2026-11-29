import { Briefcase, Building2, Clock, MapPin, type LucideIcon } from 'lucide-react'
import { useTranslation } from 'react-i18next'

import { Reveal } from '@/components/layout/Reveal'
import { Section } from '@/components/layout/Section'
import { SectionHeading } from '@/components/layout/SectionHeading'
import { profileFacts } from '@/data/profile'
import { useLocalizedText } from '@/hooks/useLocalization'
import type { ProfileFactId } from '@/types/profile'

const FACT_ICONS: Record<ProfileFactId, LucideIcon> = {
  experience: Briefcase,
  current: Building2,
  location: MapPin,
  availability: Clock,
}

const PARAGRAPHS = ['paragraph1', 'paragraph2'] as const

export function About() {
  const { t } = useTranslation()
  const localized = useLocalizedText()

  return (
    <Section id="about" surface>
      <div className="mx-auto grid w-full max-w-[1400px] gap-10 px-4 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
        <div>
          <SectionHeading eyebrow={t('about.eyebrow')} title={t('about.title')} className="mb-8" />

          <Reveal delay={80} className="flex flex-col gap-4">
            {PARAGRAPHS.map((key) => (
              <p key={key} className="text-base leading-relaxed text-muted-foreground text-justify md:text-lg">
                {t(`about.${key}`)}
              </p>
            ))}
          </Reveal>
        </div>

        <Reveal delay={200}>
          <div className="relative rounded-2xl border border-border bg-card p-6 shadow-card md:p-8">
            <div
              aria-hidden
              className="absolute -right-3 -top-3 size-8 rotate-[26deg] border-2 border-primary/70 max-lg:-right-1"
            />

            <p className="font-display text-lg font-extrabold text-foreground">
              {t('about.factsTitle')}
            </p>

            <dl className="mt-6 flex flex-col gap-5">
              {profileFacts.map(({ id, value }) => {
                const Icon = FACT_ICONS[id]

                return (
                  <div key={id} className="flex items-start gap-3">
                    <span
                      aria-hidden
                      className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-full bg-primary-soft text-accent-text"
                    >
                      <Icon className="size-4" />
                    </span>

                    <div className="flex flex-col gap-0.5">
                      <dt className="text-xs font-semibold uppercase tracking-wider text-accent-text">
                        {t(`about.facts.${id}`)}
                      </dt>
                      <dd className="text-sm leading-relaxed text-foreground/80">
                        {localized(value)}
                      </dd>
                    </div>
                  </div>
                )
              })}
            </dl>
          </div>
        </Reveal>
      </div>
    </Section>
  )
}
