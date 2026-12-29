import { useTranslation } from 'react-i18next'

import { Reveal } from '@/components/layout/Reveal'
import { Section } from '@/components/layout/Section'
import { SectionHeading } from '@/components/layout/SectionHeading'
import { profileFacts } from '@/data/profile'
import { useLocalizedText } from '@/hooks/useLocalization'

export function About() {
  const { t } = useTranslation()

  return (
    <Section id="about">
      <SectionHeading eyebrow={t('about.eyebrow')} title={t('about.title')} />

      <Reveal>
        <p className="text-center text-pretty font-display text-[clamp(1.25rem,2.5vw,2rem)] font-medium leading-[1.22] tracking-[-0.03em] text-foreground">
          {t('about.paragraph1')}
        </p>
      </Reveal>

      <div className="mt-14 grid gap-14 md:mt-20 md:grid-cols-2 md:gap-10">
        <Reveal>
          <p className="max-w-[50ch] text-pretty text-base leading-relaxed text-muted-foreground md:text-lg">
            {t('about.paragraph2')}
          </p>
        </Reveal>

        <Reveal delay={120}>
          <p className="label-mono text-muted-foreground">{t('about.factsTitle')}</p>

          <FactsList />
        </Reveal>
      </div>

    </Section>
  )
}

/** Facts as hairline rows; the row under the pointer gets a soft surface. */
function FactsList() {
  const { t } = useTranslation()
  const localized = useLocalizedText()

  return (
    <dl className="mt-5 border-b border-border">
      {profileFacts.map(({ id, value }) => (
        <div
          key={id}
          className="group relative isolate grid grid-cols-1 gap-1 border-t border-border py-4 sm:grid-cols-[9rem_minmax(0,1fr)] sm:items-baseline sm:gap-6"
        >
          <span
            aria-hidden
            className="absolute -inset-x-3 inset-y-0 -z-10 rounded-xl bg-surface opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          />
          <dt className="label-mono text-muted-foreground">{t(`about.facts.${id}`)}</dt>
          <dd className="text-pretty text-[0.9375rem] leading-relaxed text-foreground">
            {localized(value)}
          </dd>
        </div>
      ))}
    </dl>
  )
}
