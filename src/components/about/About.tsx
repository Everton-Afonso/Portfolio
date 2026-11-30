import { useTranslation } from 'react-i18next'

import { Reveal } from '@/components/layout/Reveal'
import { Section, SectionBody } from '@/components/layout/Section'
import { SectionHeading } from '@/components/layout/SectionHeading'
import { profileFacts } from '@/data/profile'
import { useLocalizedText } from '@/hooks/useLocalization'

export function About() {
  const { t } = useTranslation()
  const localized = useLocalizedText()

  return (
    <Section id="about">
      <SectionHeading index="01" eyebrow={t('about.eyebrow')} title={t('about.title')} />

      <SectionBody>
        <Reveal>
          <p className="max-w-[44ch] text-pretty text-lead text-foreground">
            {t('about.paragraph1')}
          </p>
        </Reveal>

        <div className="mt-14 grid gap-14 md:mt-20 md:grid-cols-2 md:gap-8">
          <Reveal delay={100}>
            <p className="max-w-[52ch] text-pretty text-base leading-relaxed text-muted-foreground md:text-lg">
              {t('about.paragraph2')}
            </p>
          </Reveal>

          <Reveal delay={200}>
            <p className="label-mono text-muted-foreground">{t('about.factsTitle')}</p>

            <dl className="mt-5 border-b border-border">
              {profileFacts.map(({ id, value }) => (
                <div
                  key={id}
                  className="grid grid-cols-[7.5rem_1fr] items-baseline gap-4 border-t border-border py-4"
                >
                  <dt className="label-mono text-muted-foreground">{t(`about.facts.${id}`)}</dt>
                  <dd className="text-[0.9375rem] leading-relaxed text-foreground">
                    {localized(value)}
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </SectionBody>
    </Section>
  )
}
