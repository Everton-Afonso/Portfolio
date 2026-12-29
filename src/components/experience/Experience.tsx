import { useEffect, useRef } from 'react'
import { useTranslation } from 'react-i18next'

import { Reveal, RevealItem } from '@/components/layout/Reveal'
import { Section, SectionBody } from '@/components/layout/Section'
import { SectionHeading } from '@/components/layout/SectionHeading'
import { SplitText } from '@/components/layout/SplitText'
import { experiences } from '@/data/experience'
import { useLocalizedText } from '@/hooks/useLocalization'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import { cn } from '@/lib/utils'
import type { LocalizedText } from '@/types/locale'

/** Fraction of the viewport height where the timeline "reads" the page. */
const READ_LINE = 0.6

/**
 * Timeline with a sticky meta column (index, period, location) on desktop.
 * The orange fill grows with the scroll across the list, and each node lights
 * up once the fill reaches it. Reduced motion: the rail is full and every node
 * is lit from the start.
 */
export function Experience() {
  const { t } = useTranslation()
  const localized = useLocalizedText()
  const reduce = useReducedMotion()
  const listRef = useRef<HTMLDivElement>(null)
  const fillRef = useRef<HTMLSpanElement>(null)

  // One rAF-throttled pass per scroll: the fill grows to the read line and the
  // nodes it has passed light up (two items, so measuring is cheap).
  useEffect(() => {
    const list = listRef.current
    const fill = fillRef.current
    if (!list || !fill) return

    const items = Array.from(list.querySelectorAll<HTMLElement>('.xp-item'))
    let frame = 0

    const update = () => {
      frame = 0
      const line = window.innerHeight * READ_LINE
      const rect = list.getBoundingClientRect()
      const progress = Math.min(1, Math.max(0, (line - rect.top) / rect.height))
      fill.style.transform = `scaleY(${reduce ? 1 : progress})`

      for (const item of items) {
        item.classList.toggle('is-active', reduce || item.getBoundingClientRect().top < line)
      }
    }

    const onChange = () => {
      if (!frame) frame = window.requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', onChange, { passive: true })
    window.addEventListener('resize', onChange)

    return () => {
      window.cancelAnimationFrame(frame)
      window.removeEventListener('scroll', onChange)
      window.removeEventListener('resize', onChange)
    }
  }, [reduce])

  return (
    <Section id="experience">
      <SectionHeading
        eyebrow={t('experience.eyebrow')}
        title={t('experience.title')}
        description={t('experience.description')}
      />

      <SectionBody>
        {/* Rails live beside the list: an <ol> may only hold <li> children. */}
        <div ref={listRef} className="relative">
          <span aria-hidden className="absolute bottom-0 left-0 top-2 w-px bg-border" />

          <span
            ref={fillRef}
            aria-hidden
            className="absolute bottom-0 left-0 top-2 w-px origin-top scale-y-0 bg-primary"
          />

          <ol>
            {experiences.map((experience) => (
              <li
                key={experience.id}
                className="xp-item group/xp relative pb-20 pl-8 last:pb-0 md:pb-28 md:pl-12"
              >
                <span
                  aria-hidden
                  className="absolute -left-[4.5px] top-2 size-2.5 rounded-full border border-primary bg-background transition-[background-color,box-shadow,transform] duration-500 ease-out-strong group-[.is-active]/xp:scale-125 group-[.is-active]/xp:bg-primary group-[.is-active]/xp:shadow-[0_0_0_5px_hsl(var(--primary)/0.15)]"
                />

                <div className="grid gap-6 md:grid-cols-[minmax(0,11rem)_minmax(0,1fr)] md:gap-10">
                  <div className="md:sticky md:top-28 md:self-start">
                    <Reveal className="label-mono flex flex-col gap-1.5 text-muted-foreground">
                      <span className="text-foreground">{localized(experience.period)}</span>

                      <span>{localized(experience.location)}</span>
                    </Reveal>
                  </div>

                  <div className="min-w-0">
                    <h3 className="font-display text-[clamp(min(2.25rem,9vw),5vw,3.75rem)] font-medium leading-none tracking-[-0.04em] text-foreground">
                      <SplitText text={experience.company} />
                    </h3>

                    <Reveal delay={100}>
                      <p className="mt-3 text-lg text-foreground/80">
                        {localized(experience.role)}
                      </p>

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
                    </Reveal>

                    <BulletList lines={experience.description} />

                    {experience.earlier?.length ? (
                      <div className="mt-8">
                        <p className="label-mono text-muted-foreground">
                          {t('experience.earlierLabel')}
                        </p>
                        <BulletList lines={experience.earlier} className="mt-3" />
                      </div>
                    ) : null}

                    <ul
                      className="mt-6 flex flex-wrap gap-1.5"
                      aria-label={t('experience.technologiesLabel')}
                    >
                      {experience.technologies.map((technology) => (
                        <li
                          key={technology}
                          className="rounded-full border border-border px-3 py-1 font-mono text-xs text-foreground/75 transition-colors duration-300 hover:border-primary/60 hover:text-foreground"
                        >
                          {technology}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </SectionBody>
    </Section>
  )
}

function BulletList({ lines, className }: { lines: LocalizedText[]; className?: string }) {
  const localized = useLocalizedText()

  return (
    <ul className={cn('flex flex-col', className ?? 'mt-8')}>
      {lines.map((line, index) => {
        const text = localized(line)

        return (
          <RevealItem
            key={text}
            delay={index * 60}
            className="grid grid-cols-[2rem_minmax(0,1fr)] items-start gap-2 border-b border-border py-4 text-[0.9375rem] leading-relaxed text-muted-foreground first:border-t"
          >
            <span aria-hidden className="mt-[0.8em] h-0.5 w-3 bg-primary" />
            <span className="max-w-[64ch] text-pretty">{text}</span>
          </RevealItem>
        )
      })}
    </ul>
  )
}
