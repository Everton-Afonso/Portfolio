import { Briefcase, Building2, CalendarDays, MapPin } from 'lucide-react'
import { useTranslation } from 'react-i18next'

import { RevealItem } from '@/components/layout/Reveal'
import { Section } from '@/components/layout/Section'
import { SectionHeading } from '@/components/layout/SectionHeading'
import { experiences } from '@/data/experience'
import { useLocalizedText } from '@/hooks/useLocalization'
import { cn } from '@/lib/utils'

export function Experience() {
  const { t } = useTranslation()
  const localized = useLocalizedText()

  return (
    <Section id="experience" className="mx-auto w-full max-w-[1400px] px-4">
      <SectionHeading
        eyebrow={t('experience.eyebrow')}
        title={t('experience.title')}
        description={t('experience.description')}
      />

      <ol className="relative flex max-w-3xl flex-col gap-10 md:gap-12">
        <span aria-hidden className="absolute bottom-2 left-[7px] top-2 w-px bg-border" />

        {experiences.map((experience, index) => {
          const role = localized(experience.role)
          const period = localized(experience.period)

          return (
            <RevealItem key={experience.id} delay={index * 100} className="relative pl-8 md:pl-10">
              <span
                aria-hidden
                className={cn(
                  'absolute left-0 top-1.5 size-3.5 rounded-full border-2 border-primary bg-card',
                  index === 0 && 'bg-primary',
                )}
              />

              <div className="flex flex-col gap-1">
                <h3 className="font-display text-xl font-extrabold text-foreground md:text-2xl">
                  {experience.company}
                </h3>

                <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm">
                  <span className="inline-flex items-center gap-1.5 font-medium text-foreground/80">
                    <Briefcase className="size-3.5 text-accent-text" aria-hidden />
                    {role}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-muted-foreground">
                    <CalendarDays className="size-3.5" aria-hidden />
                    {period}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-muted-foreground">
                    <MapPin className="size-3.5" aria-hidden />
                    {localized(experience.location)}
                  </span>
                </div>

                {experience.client ? (
                  <p className="mt-2 inline-flex w-fit items-center gap-1.5 rounded-full border border-primary/25 bg-primary-soft px-3 py-1 text-xs font-semibold text-accent-text">
                    <Building2 className="size-3.5" aria-hidden />
                    {localized(experience.client)}
                  </p>
                ) : null}

                {experience.summary ? (
                  <p className="mt-3 text-sm italic leading-relaxed text-muted-foreground">
                    {localized(experience.summary)}
                  </p>
                ) : null}
              </div>

              <ul className="mt-4 flex flex-col gap-2">
                {experience.description.map((line) => {
                  const text = localized(line)

                  return (
                    <li
                      key={text}
                      className="flex gap-3 text-sm leading-relaxed text-muted-foreground text-justify md:text-base"
                    >
                      <span
                        aria-hidden
                        className="mt-2 size-1 shrink-0 rounded-full bg-primary/70"
                      />
                      {text}
                    </li>
                  )
                })}
              </ul>

              <ul
                className="mt-4 flex flex-wrap gap-1.5"
                aria-label={t('experience.technologiesLabel')}
              >
                {experience.technologies.map((technology) => (
                  <li
                    key={technology}
                    className="rounded-md border border-border bg-card px-2 py-1 font-mono text-[11px] text-foreground/80"
                  >
                    {technology}
                  </li>
                ))}
              </ul>
            </RevealItem>
          )
        })}
      </ol>
    </Section>
  )
}
