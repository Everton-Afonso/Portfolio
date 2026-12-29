import { Download } from 'lucide-react'
import { useTranslation } from 'react-i18next'

import { Reveal, RevealItem } from '@/components/layout/Reveal'
import { Section } from '@/components/layout/Section'
import { SectionHeading } from '@/components/layout/SectionHeading'
import { ResumePreview } from '@/components/resume/ResumePreview'
import { Button } from '@/components/ui/button'
import { education, profileLanguages } from '@/data/profile'
import { useLocale, useLocalizedText } from '@/hooks/useLocalization'
import { LOCALES, RESUME_FILES } from '@/lib/constants'

export function Resume() {
  const { t } = useTranslation()
  const [locale] = useLocale()
  const localized = useLocalizedText()
  const file = RESUME_FILES[locale]
  const otherLocale = LOCALES.find((item) => item !== locale) ?? 'en-US'

  return (
    <Section id="resume">
      <SectionHeading
        eyebrow={t('resume.eyebrow')}
        title={t('resume.title')}
        description={t('resume.description')}
      />

      <div className="grid grid-cols-1 gap-16 lg:grid-cols-12 lg:gap-8">
        {/* Same hairline rhythm as the experience timeline. */}
        <ul className="border-b border-border lg:col-span-7 lg:self-start">
          <RevealItem className="grid gap-4 border-t border-border py-8 md:grid-cols-[minmax(0,11rem)_minmax(0,1fr)] md:gap-10">
            <h3 className="label-mono text-sm text-muted-foreground md:pt-1">
              {t('resume.sections.education')}
            </h3>

            <ul className="flex flex-col gap-6">
              {education.map((item) => (
                <li key={item.id} className="flex flex-col gap-1.5">
                  <p className="font-display text-2xl font-medium tracking-[-0.03em] text-foreground md:text-3xl">
                    {localized(item.degree)}
                  </p>
                  <p className="text-[0.9375rem] text-muted-foreground">
                    {localized(item.institution)}
                  </p>
                  <p className="label-mono mt-1 text-foreground/70 tabular-nums">{item.period}</p>
                </li>
              ))}
            </ul>
          </RevealItem>

          <RevealItem
            delay={80}
            className="grid gap-4 border-t border-border py-8 md:grid-cols-[minmax(0,11rem)_minmax(0,1fr)] md:gap-10"
          >
            <h3 className="label-mono text-sm text-muted-foreground md:pt-1">
              {t('resume.sections.languages')}
            </h3>

            <ul className="flex flex-col gap-6">
              {profileLanguages.map((language) => (
                <li key={language.id} className="flex flex-col gap-1.5">
                  <p className="font-display text-2xl font-medium tracking-[-0.03em] text-foreground md:text-3xl">
                    {localized(language.name)}
                  </p>

                  <p className="max-w-[48ch] text-pretty text-[0.9375rem] leading-relaxed text-muted-foreground">
                    {localized(language.level)}
                  </p>
                </li>
              ))}
            </ul>
          </RevealItem>
        </ul>

        <Reveal delay={120} className="lg:col-span-5 lg:pl-6 xl:pl-12">
          {/* Mouse users can click the page itself; keyboard users get the button below. */}
          <a
            href={file}
            download
            hrefLang={locale}
            tabIndex={-1}
            aria-hidden
            className="mx-auto block max-w-sm transition-transform duration-500 ease-out-strong hover:-translate-y-1 lg:max-w-none"
          >
            <ResumePreview locale={locale} />
          </a>

          <div className="mx-auto mt-10 flex max-w-sm flex-col items-start gap-4 lg:max-w-none">
            <p className="text-pretty text-sm leading-relaxed text-muted-foreground md:text-[0.9375rem]">
              {t('resume.downloadDescription')}
            </p>

            <Button asChild size="lg" className="h-auto min-h-12 max-w-full whitespace-normal py-3">
              <a href={file} download hrefLang={locale}>
                <Download aria-hidden className="group-hover/btn:translate-y-0.5" />

                {t(`resume.files.${locale}`)}
              </a>
            </Button>

            <a
              href={RESUME_FILES[otherLocale]}
              download
              hrefLang={otherLocale}
              className="link-underline inline-flex min-h-11 items-center gap-1.5 text-sm text-foreground"
            >
              <Download aria-hidden className="size-3.5" />
              {t('resume.otherFile')}
            </a>
          </div>
        </Reveal>
      </div>
    </Section>
  )
}
