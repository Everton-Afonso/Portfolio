import { useTranslation } from 'react-i18next'

import { Reveal } from '@/components/layout/Reveal'
import { Section } from '@/components/layout/Section'
import { SectionHeading } from '@/components/layout/SectionHeading'
import { profileFacts } from '@/data/profile'
import { useLocalizedText } from '@/hooks/useLocalization'

export function About() {
  const { t } = useTranslation()
  const localized = useLocalizedText()

  return (
    <Section id="about">
      <div className="mx-auto w-full max-w-[1400px] px-4 md:px-8">
        <SectionHeading index={1} eyebrow={t('about.eyebrow')} title={t('about.title')} />

        <div className="grid gap-14 lg:grid-cols-12 lg:gap-10">
          <Reveal className="flex flex-col gap-6 lg:col-span-7">
            <p className="text-xl leading-[1.5] tracking-[-0.01em] text-foreground md:text-2xl md:leading-[1.45]">
              {t('about.paragraph1')}
            </p>

            <p className="max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">
              {t('about.paragraph2')}
            </p>
          </Reveal>

          <Reveal delay={120} className="lg:col-span-4 lg:col-start-9">
            <p className="label text-foreground">{t('about.factsTitle')}</p>

            <dl className="mt-5 border-t border-foreground/15">
              {profileFacts.map(({ id, value }) => (
                <div
                  key={id}
                  className="grid grid-cols-[7.5rem_1fr] gap-4 border-b border-foreground/15 py-4"
                >
                  <dt className="label pt-0.5">{t(`about.facts.${id}`)}</dt>
                  <dd className="text-sm leading-relaxed text-foreground">{localized(value)}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </div>
    </Section>
  )
}
