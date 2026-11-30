import { ArrowDown } from 'lucide-react'
import { useTranslation } from 'react-i18next'

import { Reveal } from '@/components/layout/Reveal'
import { Section } from '@/components/layout/Section'
import { SectionHeading } from '@/components/layout/SectionHeading'
import { education, profileLanguages } from '@/data/profile'
import { useLocale, useLocalizedText } from '@/hooks/useLocalization'
import { RESUME_FILES } from '@/lib/constants'

export function Resume() {
  const { t } = useTranslation()
  const [locale] = useLocale()
  const localized = useLocalizedText()

  return (
    <Section id="resume" surface>
      <div className="mx-auto w-full max-w-[1400px] px-4 md:px-8">
        <SectionHeading
          index={5}
          eyebrow={t('resume.eyebrow')}
          title={t('resume.title')}
          description={t('resume.description')}
        />

        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          <Reveal className="grid gap-12 sm:grid-cols-2 lg:col-span-7 lg:gap-10">
            <section aria-labelledby="resume-education">
              <h3
                id="resume-education"
                className="label border-b border-foreground/15 pb-3 text-foreground"
              >
                {t('resume.sections.education')}
              </h3>

              <ul className="flex flex-col">
                {education.map((item) => (
                  <li
                    key={item.id}
                    className="flex flex-col gap-1 border-b border-foreground/15 py-5"
                  >
                    <p className="text-lg font-medium leading-snug tracking-[-0.015em] text-foreground">
                      {localized(item.degree)}
                    </p>
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      {localized(item.institution)}
                    </p>
                    <p className="label tabular mt-2">{item.period}</p>
                  </li>
                ))}
              </ul>
            </section>

            <section aria-labelledby="resume-languages">
              <h3
                id="resume-languages"
                className="label border-b border-foreground/15 pb-3 text-foreground"
              >
                {t('resume.sections.languages')}
              </h3>

              <ul className="flex flex-col">
                {profileLanguages.map((language) => (
                  <li
                    key={language.id}
                    className="flex flex-col gap-1 border-b border-foreground/15 py-5"
                  >
                    <p className="text-lg font-medium tracking-[-0.015em] text-foreground">
                      {localized(language.name)}
                    </p>
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      {localized(language.level)}
                    </p>
                  </li>
                ))}
              </ul>
            </section>
          </Reveal>

          {/* Download: the whole card is the target, with press feedback. */}
          <Reveal delay={120} className="lg:col-span-4 lg:col-start-9">
            <a
              href={RESUME_FILES[locale]}
              download
              hrefLang={locale}
              className="theme-ink group flex h-full min-h-64 flex-col justify-between gap-10 rounded-2xl p-7 shadow-card-hover transition-transform duration-160 ease-out active:scale-[0.985] md:p-8"
            >
              <div className="flex items-start justify-between gap-6">
                <span className="label text-foreground">
                  PDF · {locale === 'pt-BR' ? 'PT' : 'EN'}
                </span>

                <span
                  aria-hidden
                  className="flex size-11 items-center justify-center rounded-full bg-primary text-primary-foreground"
                >
                  <ArrowDown className="nudge nudge-down size-5" />
                </span>
              </div>

              <div>
                <p className="font-display text-display-md font-medium">{t('resume.download')}</p>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {t('resume.downloadDescription')}
                </p>
                <p className="mt-6 inline-flex text-sm font-medium">
                  <span className="link-underline" data-static="true">
                    {t(`resume.files.${locale}`)}
                  </span>
                </p>
              </div>
            </a>
          </Reveal>
        </div>
      </div>
    </Section>
  )
}
