import { useTranslation } from 'react-i18next'

import { RevealItem } from '@/components/layout/Reveal'
import { Section, SectionBody } from '@/components/layout/Section'
import { SectionHeading } from '@/components/layout/SectionHeading'
import { experiences } from '@/data/experience'
import { useLocalizedText } from '@/hooks/useLocalization'
import { cn } from '@/lib/utils'

export function Experience() {
  const { t } = useTranslation()
  const localized = useLocalizedText()

  return (
    <Section id="experience">
      <SectionHeading
        index="02"
        eyebrow={t('experience.eyebrow')}
        title={t('experience.title')}
        description={t('experience.description')}
      />

      <SectionBody>
        <ol className="relative">
          {/* Timeline: static track + a fill that follows the scroll (CSS scroll timeline). */}
          <span aria-hidden className="absolute bottom-0 left-0 top-2 w-px bg-border" />
          <span
            aria-hidden
            className="timeline-fill absolute bottom-0 left-0 top-2 w-px bg-primary"
          />

          {experiences.map((experience, index) => {
            const current = index === 0

            return (
              <RevealItem
                key={experience.id}
                className="relative pb-20 pl-8 last:pb-0 md:pb-28 md:pl-12"
              >
                <span
                  aria-hidden
                  className={cn(
                    'absolute -left-[4.5px] top-2 size-2.5 rounded-full border border-primary',
                    current ? 'bg-primary ring-4 ring-primary/15' : 'bg-background',
                  )}
                />

                <div className="grid gap-5 md:grid-cols-[11rem_1fr] md:gap-10">
                  <div className="label-mono flex flex-col gap-1.5 text-muted-foreground md:pt-1">
                    <span className="text-foreground">{localized(experience.period)}</span>
                    <span>{localized(experience.location)}</span>
                  </div>

                  <div className="min-w-0">
                    <h3 className="font-display text-4xl font-medium leading-none tracking-[-0.04em] text-foreground md:text-5xl">
                      {experience.company}
                    </h3>

                    <p className="mt-3 text-lg text-foreground/80">{localized(experience.role)}</p>

                    {experience.client ? (
                      <p className="mt-5 flex items-center gap-2.5 text-sm font-medium text-accent-text">
                        <span aria-hidden className="size-1.5 shrink-0 rotate-45 bg-primary" />
                        {localized(experience.client)}
                      </p>
                    ) : null}

                    {experience.summary ? (
                      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                        {localized(experience.summary)}
                      </p>
                    ) : null}

                    <ul className="mt-8 flex flex-col border-t border-border">
                      {experience.description.map((line, lineIndex) => {
                        const text = localized(line)

                        return (
                          <li
                            key={text}
                            className="grid grid-cols-[2rem_1fr] gap-2 border-b border-border py-4 text-[0.9375rem] leading-relaxed text-muted-foreground"
                          >
                            <span
                              aria-hidden
                              className="pt-[0.2rem] font-mono text-[0.6875rem] text-accent-text tabular-nums"
                            >
                              {String(lineIndex + 1).padStart(2, '0')}
                            </span>
                            <span className="max-w-[64ch] text-pretty">{text}</span>
                          </li>
                        )
                      })}
                    </ul>

                    <ul
                      className="mt-6 flex flex-wrap gap-1.5"
                      aria-label={t('experience.technologiesLabel')}
                    >
                      {experience.technologies.map((technology) => (
                        <li
                          key={technology}
                          className="rounded-full border border-border px-3 py-1 font-mono text-[0.6875rem] text-foreground/75"
                        >
                          {technology}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </RevealItem>
            )
          })}
        </ol>
      </SectionBody>
    </Section>
  )
}
