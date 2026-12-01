import { useTranslation } from 'react-i18next'

import { SectionHeading } from '@/components/layout/SectionHeading'
import { VelocityMarquee } from '@/components/motion/VelocityMarquee'
import { technologies } from '@/data/technologies'
import type { Technology, TechnologyCategory } from '@/types/technology'

const ROW_ONE: TechnologyCategory[] = ['frontend', 'backend']

const rowOne = technologies.filter((technology) => ROW_ONE.includes(technology.category))
const rowTwo = technologies.filter((technology) => !ROW_ONE.includes(technology.category))

/** Groups the stack by category for the accessible list, keeping data order. */
const GROUPS = technologies.reduce<[TechnologyCategory, Technology[]][]>((groups, technology) => {
  const group = groups.find(([category]) => category === technology.category)

  if (group) group[1].push(technology)
  else groups.push([technology.category, [technology]])

  return groups
}, [])

export function Technologies() {
  const { t } = useTranslation()

  return (
    <section id="skills" className="section overflow-hidden pb-6 md:pb-10">
      <div className="shell">
        <SectionHeading
          eyebrow={t('technologies.eyebrow')}
          title={t('technologies.title')}
          description={t('technologies.description')}
        />
      </div>

      {/* Two rows drifting in opposite directions; they speed up and flip with your scroll. */}
      <div className="flex flex-col gap-4 md:gap-5">
        <VelocityMarquee baseVelocity={-1.4}>
          {rowOne.map((technology) => (
            <TechChip key={technology.id} technology={technology} />
          ))}
        </VelocityMarquee>
        <VelocityMarquee baseVelocity={1.4}>
          {rowTwo.map((technology) => (
            <TechChip key={technology.id} technology={technology} />
          ))}
        </VelocityMarquee>
      </div>

      {/* The marquees are decorative; this is the same information for assistive tech. */}
      <ul className="sr-only">
        {GROUPS.map(([category, items]) => (
          <li key={category}>
            {t(`technologies.categories.${category}`)}:{' '}
            {items.map((technology) => technology.name).join(', ')}
          </li>
        ))}
      </ul>
    </section>
  )
}

function TechChip({ technology }: { technology: Technology }) {
  const { t } = useTranslation()

  return (
    <div className="group mx-2 flex items-center gap-4 rounded-full border border-border bg-card py-[6px] pl-[6px] pr-7 transition-[border-color,transform] duration-300 ease-out-strong hover:border-foreground/30 md:mx-2.5 md:pr-8">
      <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-foreground font-mono text-xs font-medium text-background transition-colors duration-300 group-hover:bg-primary group-hover:text-primary-foreground md:size-14">
        {technology.mark}
      </span>
      <span className="flex flex-col gap-1">
        <span className="whitespace-nowrap font-display text-base font-medium leading-none tracking-[-0.03em] text-foreground">
          {technology.name}
        </span>

        <span className="label-mono whitespace-nowrap text-muted-foreground">
          {t(`technologies.categories.${technology.category}`)}
        </span>
      </span>
    </div>
  )
}
