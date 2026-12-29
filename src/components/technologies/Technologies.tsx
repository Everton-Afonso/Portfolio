import { useTranslation } from 'react-i18next'

import { RevealItem } from '@/components/layout/Reveal'
import { Section } from '@/components/layout/Section'
import { SectionHeading } from '@/components/layout/SectionHeading'
import { technologies } from '@/data/technologies'
import type { Technology, TechnologyCategory } from '@/types/technology'

/** Groups the stack by category, keeping data order. */
const GROUPS = technologies.reduce<[TechnologyCategory, Technology[]][]>((groups, technology) => {
  const group = groups.find(([category]) => category === technology.category)

  if (group) group[1].push(technology)
  else groups.push([technology.category, [technology]])

  return groups
}, [])

/** The whole stack at once, one hairline row per category (same rhythm as the résumé). */
export function Technologies() {
  const { t } = useTranslation()

  return (
    <Section id="skills">
      <SectionHeading
        eyebrow={t('technologies.eyebrow')}
        title={t('technologies.title')}
        description={t('technologies.description')}
      />

      <ul className="border-b border-border">
        {GROUPS.map(([category, items], index) => (
          <RevealItem
            key={category}
            delay={index * 60}
            className="grid gap-4 border-t border-border py-6 md:grid-cols-[minmax(0,11rem)_minmax(0,1fr)] md:gap-10 lg:grid-cols-12 lg:gap-8"
          >
            <h3 className="label-mono text-sm text-muted-foreground md:pt-2.5 lg:col-span-3">
              {t(`technologies.categories.${category}`)}
            </h3>

            <ul className="flex flex-wrap gap-2 lg:col-span-9">
              {items.map((technology) => (
                <li
                  key={technology.id}
                  className="rounded-full border border-border bg-card px-4 py-2 font-display text-base font-medium tracking-[-0.02em] text-foreground md:text-lg"
                >
                  {technology.name}
                </li>
              ))}
            </ul>
          </RevealItem>
        ))}
      </ul>
    </Section>
  )
}
