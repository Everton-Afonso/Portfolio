import { useTranslation } from 'react-i18next'

import { RevealItem } from '@/components/layout/Reveal'
import { Section, SectionBody } from '@/components/layout/Section'
import { SectionHeading } from '@/components/layout/SectionHeading'
import { technologies } from '@/data/technologies'
import type { Technology, TechnologyCategory } from '@/types/technology'

/** Groups the stack by category, keeping the order the data defines. */
const GROUPS = technologies.reduce<[TechnologyCategory, Technology[]][]>((groups, technology) => {
  const group = groups.find(([category]) => category === technology.category)

  if (group) group[1].push(technology)
  else groups.push([technology.category, [technology]])

  return groups
}, [])

export function Technologies() {
  const { t } = useTranslation()

  return (
    <Section id="skills">
      <SectionHeading
        index="04"
        eyebrow={t('technologies.eyebrow')}
        title={t('technologies.title')}
        description={t('technologies.description')}
      />

      <SectionBody>
        <ul className="border-b border-border">
          {GROUPS.map(([category, items], index) => (
            <RevealItem
              key={category}
              delay={index * 70}
              className="grid gap-4 border-t border-border py-7 md:grid-cols-[11rem_1fr] md:gap-10 md:py-9"
            >
              <p className="label-mono flex items-baseline gap-2 text-muted-foreground md:pt-2">
                <span>{t(`technologies.categories.${category}`)}</span>
                <span className="text-accent-text tabular-nums">
                  ({String(items.length).padStart(2, '0')})
                </span>
              </p>

              <ul className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                {items.map((technology, itemIndex) => (
                  <li
                    key={technology.id}
                    className="font-display text-3xl font-medium leading-tight tracking-[-0.035em] text-foreground md:text-4xl"
                  >
                    {technology.name}
                    {itemIndex < items.length - 1 ? (
                      <span aria-hidden className="ml-3 font-serif font-normal text-border">
                        /
                      </span>
                    ) : null}
                  </li>
                ))}
              </ul>
            </RevealItem>
          ))}
        </ul>
      </SectionBody>
    </Section>
  )
}
