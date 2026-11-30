import {
  Bug,
  Code,
  Gauge,
  Plug,
  ShieldCheck,
  ShoppingCart,
  Users,
  type LucideIcon,
} from 'lucide-react'
import { useTranslation } from 'react-i18next'

import { RevealItem } from '@/components/layout/Reveal'
import { Section } from '@/components/layout/Section'
import { SectionHeading } from '@/components/layout/SectionHeading'
import { expertise } from '@/data/expertise'
import { useLocalizedText } from '@/hooks/useLocalization'
import type { ExpertiseIcon } from '@/types/expertise'

const ICONS: Record<ExpertiseIcon, LucideIcon> = {
  code: Code,
  'shopping-cart': ShoppingCart,
  plug: Plug,
  gauge: Gauge,
  bug: Bug,
  users: Users,
  shield: ShieldCheck,
}

export function Expertise() {
  const { t } = useTranslation()
  const localized = useLocalizedText()

  return (
    <Section id="expertise" surface>
      <SectionHeading
        index="03"
        eyebrow={t('expertise.eyebrow')}
        title={t('expertise.title')}
        description={t('expertise.description')}
      />

      {/* Breaks out of the indented column on purpose: a full-width spec sheet. */}
      <ul className="grid gap-x-8 sm:grid-cols-2 lg:grid-cols-3">
        {expertise.map((item, index) => {
          const Icon = ICONS[item.icon]

          return (
            <RevealItem
              key={item.id}
              delay={(index % 3) * 90}
              className="group relative flex flex-col border-t border-border pb-12 pt-6 md:pb-16"
            >
              <span
                aria-hidden
                className="absolute inset-x-0 -top-px h-px origin-left scale-x-0 bg-foreground transition-transform duration-700 ease-out-strong group-hover:scale-x-100"
              />

              <div className="flex items-center justify-between">
                <span className="font-mono text-xs text-muted-foreground tabular-nums transition-colors duration-300 group-hover:text-accent-text">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <Icon
                  aria-hidden
                  className="size-5 text-muted-foreground transition-[color,transform] duration-500 ease-out-strong group-hover:-rotate-6 group-hover:text-accent-text"
                />
              </div>

              <h3 className="mt-10 font-display text-2xl font-medium tracking-[-0.03em] text-foreground md:mt-14">
                {localized(item.title)}
              </h3>

              <p className="mt-3 max-w-[40ch] text-pretty text-[0.9375rem] leading-relaxed text-muted-foreground">
                {localized(item.description)}
              </p>
            </RevealItem>
          )
        })}
      </ul>
    </Section>
  )
}
