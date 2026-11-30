import { useTranslation } from 'react-i18next'

import { Reveal } from '@/components/layout/Reveal'
import { Section } from '@/components/layout/Section'
import { SectionHeading } from '@/components/layout/SectionHeading'
import { experiences } from '@/data/experience'
import { useLocalizedText } from '@/hooks/useLocalization'

/**
 * Editorial timeline: each role is a row split by hairlines. On desktop the
 * company column is sticky, so it stays in view while the longer description
 * scrolls past — spatial context without any motion.
 */
export function Experience() {
  const { t } = useTranslation()
  const localized = useLocalizedText()

  return (
    <Section id="experience">
      <div className="mx-auto w-full max-w-[1400px] px-4 md:px-8">
        <SectionHeading
          index={2}
          eyebrow={t('experience.eyebrow')}
          title={t('experience.title')}
          description={t('experience.description')}
        />

        <ol className="border-b border-foreground/15">
          {experiences.map((experience, index) => (
            <li
              key={experience.id}
              className="grid gap-8 border-t border-foreground/15 py-10 md:py-14 lg:grid-cols-12 lg:gap-10"
            >
              <Reveal className="lg:col-span-4">
                <div className="lg:sticky lg:top-24">
                  <p className="label tabular">
                    {String(experiences.length - index).padStart(2, '0')} ·{' '}
                    {localized(experience.period)}
                  </p>

                  <h3 className="mt-4 font-display text-display-lg font-medium text-foreground">
                    {experience.company}
                  </h3>

                  <p className="mt-3 text-base text-foreground">{localized(experience.role)}</p>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {localized(experience.location)}
                  </p>

                  {index === 0 ? (
                    <span className="label mt-5 inline-flex items-center gap-2 rounded-full border border-foreground/15 px-3 py-1.5 text-foreground">
                      <span aria-hidden className="size-1.5 rounded-full bg-success" />
                      {t('experience.current')}
                    </span>
                  ) : null}
                </div>
              </Reveal>

              <Reveal delay={100} className="lg:col-span-7 lg:col-start-6">
                {experience.client ? (
                  <p className="font-serif text-2xl italic leading-snug text-foreground md:text-[1.75rem]">
                    {localized(experience.client)}
                  </p>
                ) : null}

                {experience.summary ? (
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                    {localized(experience.summary)}
                  </p>
                ) : null}

                <ul className="mt-8 flex flex-col">
                  {experience.description.map((line) => {
                    const text = localized(line)

                    return (
                      <li
                        key={text}
                        className="grid grid-cols-[1.25rem_1fr] gap-2 border-t border-foreground/10 py-3.5 text-[15px] leading-relaxed text-muted-foreground first:border-t-0 first:pt-0 md:text-base"
                      >
                        <span aria-hidden className="mt-[0.7em] h-px w-2.5 bg-primary" />
                        {text}
                      </li>
                    )
                  })}
                </ul>

                <ul
                  className="mt-8 flex flex-wrap gap-x-1.5 gap-y-2"
                  aria-label={t('experience.technologiesLabel')}
                >
                  {experience.technologies.map((technology) => (
                    <li
                      key={technology}
                      className="rounded-full border border-foreground/15 px-3 py-1 font-mono text-[11px] text-foreground/80"
                    >
                      {technology}
                    </li>
                  ))}
                </ul>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </Section>
  )
}
