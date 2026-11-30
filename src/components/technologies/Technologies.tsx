import { useTranslation } from 'react-i18next'

import { Reveal } from '@/components/layout/Reveal'
import { Section } from '@/components/layout/Section'
import { SectionHeading } from '@/components/layout/SectionHeading'
import { technologies } from '@/data/technologies'
import { staggerDelay } from '@/lib/motion'
import type { TechnologyCategory } from '@/types/technology'

const CATEGORY_ORDER: readonly TechnologyCategory[] = [
  'frontend',
  'backend',
  'ecommerce',
  'database',
  'tooling',
]

/**
 * The stack as a typographic index grouped by category, instead of a wall of
 * identical tiles. The five columns enter together as one short wave.
 */
export function Technologies() {
  const { t } = useTranslation()

  const groups = CATEGORY_ORDER.map((category) => ({
    category,
    items: technologies.filter((technology) => technology.category === category),
  })).filter((group) => group.items.length > 0)

  return (
    <Section id="skills">
      <div className="mx-auto w-full max-w-[1400px] px-4 md:px-8">
        <SectionHeading
          index={4}
          eyebrow={t('technologies.eyebrow')}
          title={t('technologies.title')}
          description={t('technologies.description')}
        />

        <div className="grid grid-cols-2 gap-x-6 gap-y-12 md:grid-cols-3 lg:grid-cols-5 lg:gap-x-10">
          {groups.map(({ category, items }, index) => (
            <Reveal
              key={category}
              delay={staggerDelay(index, groups.length, 200)}
              className="flex flex-col"
            >
              <p className="label flex items-baseline justify-between border-b border-foreground/15 pb-3 text-foreground">
                {t(`technologies.categories.${category}`)}
                <span className="tabular text-muted-foreground">
                  {String(items.length).padStart(2, '0')}
                </span>
              </p>

              <ul className="mt-4 flex flex-col gap-2.5">
                {items.map((technology) => (
                  <li
                    key={technology.id}
                    className="text-lg font-medium tracking-[-0.015em] text-foreground md:text-xl"
                  >
                    {technology.name}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  )
}
