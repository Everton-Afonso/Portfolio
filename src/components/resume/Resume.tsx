import { Download, FileText, GraduationCap, Languages } from 'lucide-react'
import { useTranslation } from 'react-i18next'

import { Reveal } from '@/components/layout/Reveal'
import { Section } from '@/components/layout/Section'
import { SectionHeading } from '@/components/layout/SectionHeading'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'
import { education, profileLanguages } from '@/data/profile'
import { useLocale, useLocalizedText } from '@/hooks/useLocalization'
import { RESUME_FILES } from '@/lib/constants'

export function Resume() {
  const { t } = useTranslation()
  const [locale] = useLocale()
  const localized = useLocalizedText()

  return (
    <Section id="resume" surface>
      <div className="mx-auto w-full max-w-[1400px] px-4">
        <SectionHeading
          eyebrow={t('resume.eyebrow')}
          title={t('resume.title')}
          description={t('resume.description')}
        />

        <div className="grid gap-6 lg:grid-cols-[0.75fr_1.25fr] lg:gap-8">
          <Reveal>
            <div className="flex h-full flex-col gap-5 rounded-2xl border border-border bg-card p-6 shadow-card">
              <span className="flex size-12 items-center justify-center rounded-xl bg-primary-soft text-accent-text">
                <FileText className="size-6" aria-hidden />
              </span>

              <div className="flex flex-col gap-2">
                <h3 className="font-display text-xl font-extrabold text-foreground">
                  {t('resume.download')}
                </h3>

                <p className="text-sm leading-relaxed text-muted-foreground text-justify">
                  {t('resume.downloadDescription')}
                </p>
              </div>

              <div className="mt-auto flex flex-col gap-3">
                <Button asChild size="lg" className="w-full">
                  <a href={RESUME_FILES[locale]} download hrefLang={locale}>
                    <Download aria-hidden />

                    {t(`resume.files.${locale}`)}
                  </a>
                </Button>
              </div>
            </div>
          </Reveal>

          <Reveal delay={100}>
            <div className="grid h-full gap-8 rounded-2xl border border-border bg-card p-6 sm:grid-cols-2 md:p-8">
              <section aria-labelledby="resume-education" className="flex flex-col gap-2">
                <h3
                  id="resume-education"
                  className="inline-flex items-center gap-2 font-display text-base font-extrabold uppercase tracking-wider text-foreground"
                >
                  <GraduationCap className="size-4 text-accent-text" aria-hidden />

                  {t('resume.sections.education')}
                </h3>

                <Separator />

                <ul className="flex flex-col gap-3 pt-2">
                  {education.map((item) => (
                    <li key={item.id} className="flex flex-col gap-0.5">
                      <p className="font-display text-sm font-bold text-foreground">
                        {localized(item.degree)}
                      </p>

                      <p className="text-sm text-muted-foreground">{localized(item.institution)}</p>

                      <p className="font-mono text-xs text-muted-foreground">{item.period}</p>
                    </li>
                  ))}
                </ul>
              </section>

              <section aria-labelledby="resume-languages" className="flex flex-col gap-2">
                <h3
                  id="resume-languages"
                  className="inline-flex items-center gap-2 font-display text-base font-extrabold uppercase tracking-wider text-foreground"
                >
                  <Languages className="size-4 text-accent-text" aria-hidden />

                  {t('resume.sections.languages')}
                </h3>

                <Separator />
                
                <ul className="flex flex-col gap-3 pt-2">
                  {profileLanguages.map((language) => (
                    <li key={language.id} className="flex flex-col gap-0.5">
                      <p className="font-display text-sm font-bold text-foreground">
                        {localized(language.name)}
                      </p>
                      
                      <p className="text-sm text-muted-foreground">{localized(language.level)}</p>
                    </li>
                  ))}
                </ul>
              </section>
            </div>
          </Reveal>
        </div>
      </div>
    </Section>
  )
}
