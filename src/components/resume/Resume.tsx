import { ArrowDown } from 'lucide-react'
import { useTranslation } from 'react-i18next'

import { Reveal, RevealItem } from '@/components/layout/Reveal'
import { Section, SectionBody } from '@/components/layout/Section'
import { SectionHeading } from '@/components/layout/SectionHeading'
import { education, profileLanguages } from '@/data/profile'
import { useLocale, useLocalizedText } from '@/hooks/useLocalization'
import { RESUME_FILES } from '@/lib/constants'

export function Resume() {
  const { t } = useTranslation()
  const [locale] = useLocale()
  const localized = useLocalizedText()

  return (
    <Section id="resume">
      <SectionHeading
        index="05"
        eyebrow={t('resume.eyebrow')}
        title={t('resume.title')}
        description={t('resume.description')}
      />

      <SectionBody>
        <ul className="border-b border-border">
          <RevealItem className="grid gap-4 border-t border-border py-8 md:grid-cols-[11rem_1fr] md:gap-10">
            <h3 className="label-mono text-muted-foreground md:pt-2">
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
            className="grid gap-4 border-t border-border py-8 md:grid-cols-[11rem_1fr] md:gap-10"
          >
            <h3 className="label-mono text-muted-foreground md:pt-2">
              {t('resume.sections.languages')}
            </h3>

            <ul className="grid gap-6 sm:grid-cols-2 sm:gap-8">
              {profileLanguages.map((language) => (
                <li key={language.id} className="flex flex-col gap-1.5">
                  <p className="font-display text-2xl font-medium tracking-[-0.03em] text-foreground md:text-3xl">
                    {localized(language.name)}
                  </p>
                  <p className="max-w-[44ch] text-pretty text-[0.9375rem] leading-relaxed text-muted-foreground">
                    {localized(language.level)}
                  </p>
                </li>
              ))}
            </ul>
          </RevealItem>
        </ul>

        <Reveal delay={120} className="mt-14 md:mt-20">
          <a
            href={RESUME_FILES[locale]}
            download
            hrefLang={locale}
            className="group relative isolate flex items-center justify-between gap-6 overflow-hidden rounded-2xl border border-foreground/15 px-6 py-8 transition-[border-color,transform] duration-300 ease-out-strong active:scale-[0.99] focus-visible:ring-offset-4 md:px-10 md:py-12"
          >
            {/* Ink fill rises on hover/focus — transform only, no layout work. */}
            <span
              aria-hidden
              className="absolute inset-0 -z-10 origin-bottom scale-y-0 bg-foreground transition-transform duration-500 ease-out-strong group-hover:scale-y-100 group-focus-visible:scale-y-100"
            />

            <span className="flex min-w-0 flex-col gap-3">
              <span className="label-mono text-muted-foreground transition-colors duration-300 group-hover:text-background/60 group-focus-visible:text-background/60">
                {t('resume.download')} · PDF · {locale}
              </span>
              <span className="font-display text-3xl font-medium leading-none tracking-[-0.04em] text-foreground transition-colors duration-300 group-hover:text-background group-focus-visible:text-background md:text-5xl">
                {t(`resume.files.${locale}`)}
              </span>
              <span className="max-w-[56ch] text-pretty text-sm leading-relaxed text-muted-foreground transition-colors duration-300 group-hover:text-background/70 group-focus-visible:text-background/70 md:text-[0.9375rem]">
                {t('resume.downloadDescription')}
              </span>
            </span>

            <span
              aria-hidden
              className="flex size-14 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground transition-transform duration-500 ease-out-strong group-hover:scale-110 md:size-20"
            >
              <ArrowDown className="size-6 transition-transform duration-500 ease-out-strong group-hover:translate-y-1 md:size-7" />
            </span>
          </a>
        </Reveal>
      </SectionBody>
    </Section>
  )
}
