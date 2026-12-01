import { ArrowDown, Download } from 'lucide-react'
import { useTranslation } from 'react-i18next'

import { Reveal, RevealItem } from '@/components/layout/Reveal'
import { Section } from '@/components/layout/Section'
import { SectionHeading } from '@/components/layout/SectionHeading'
import { TiltCard } from '@/components/motion/TiltCard'
import { ResumePreview } from '@/components/resume/ResumePreview'
import { Button } from '@/components/ui/button'
import { education, profileLanguages } from '@/data/profile'
import { useLocale, useLocalizedText } from '@/hooks/useLocalization'
import { RESUME_FILES } from '@/lib/constants'

export function Resume() {
  const { t } = useTranslation()
  const [locale] = useLocale()
  const localized = useLocalizedText()
  const file = RESUME_FILES[locale]

  return (
    <Section id="resume">
      <SectionHeading
        eyebrow={t('resume.eyebrow')}
        title={t('resume.title')}
        description={t('resume.description')}
      />

      <div className="grid gap-16 lg:grid-cols-12 lg:gap-8">
        {/* Same hairline rhythm as the experience timeline. */}
        <ul className="border-b border-border lg:col-span-7 lg:self-start">
          <RevealItem className="grid gap-4 border-t border-border py-8 md:grid-cols-[11rem_1fr] md:gap-10">
            <h3 className="label-mono text-muted-foreground text-sm md:pt-2">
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
            <h3 className="label-mono text-muted-foreground text-sm md:pt-2">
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
          <div className="relative mx-auto max-w-sm lg:max-w-none">
            {/* Mouse users can click the page itself; keyboard users get the button below. */}
            <a href={file} download hrefLang={locale} tabIndex={-1} aria-hidden className="block">
              <TiltCard className="rounded-[1.5rem]">
                <ResumePreview locale={locale} />
              </TiltCard>
            </a>

            <DownloadSeal label={`${t('resume.download')} · PDF · `} />
          </div>

          <div className="mx-auto mt-10 flex max-w-sm flex-col items-start gap-4 lg:max-w-none">
            <p className="text-pretty text-sm leading-relaxed text-muted-foreground md:text-[0.9375rem]">
              {t('resume.downloadDescription')}
            </p>

            <Button asChild size="lg">
              <a href={file} download hrefLang={locale}>
                <Download aria-hidden className="group-hover/btn:translate-y-0.5" />

                {t(`resume.files.${locale}`)}
              </a>
            </Button>
          </div>
        </Reveal>
      </div>
    </Section>
  )
}

/** Slowly spinning circular label stuck to the corner of the preview. */
function DownloadSeal({ label }: { label: string }) {
  const text = label.repeat(2)

  return (
    <div
      aria-hidden
      className="pointer-events-none absolute -right-4 -top-6 flex size-28 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-card md:-right-8 md:size-32"
    >
      <svg viewBox="0 0 100 100" className="spin-slow absolute inset-0 size-full">
        <defs>
          <path id="seal-path" d="M50,50 m-37,0 a37,37 0 1,1 74,0 a37,37 0 1,1 -74,0" />
        </defs>
        <text className="fill-current font-mono text-[8.6px] uppercase tracking-[0.18em]">
          <textPath href="#seal-path" textLength="232">
            {text}
          </textPath>
        </text>
      </svg>
      <ArrowDown className="size-6" />
    </div>
  )
}
