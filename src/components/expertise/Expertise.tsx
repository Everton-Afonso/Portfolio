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

const pad = (value: number) => String(value).padStart(2, '0')

/** Six areas as a hairline grid: every one readable at a glance, no pinning. */
export function Expertise() {
  const { t } = useTranslation()
  const localized = useLocalizedText()

  return (
    <Section id="expertise" ink>
      <SectionHeading
        eyebrow={t('expertise.eyebrow')}
        title={t('expertise.title')}
        description={t('expertise.description')}
      />

      <ul className="grid grid-cols-1 gap-px overflow-hidden rounded-[1.5rem] border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
        {expertise.map((item, index) => {
          const Icon = ICONS[item.icon]

          return (
            <RevealItem
              key={item.id}
              delay={(index % 3) * 80}
              className="flex min-w-0 flex-col bg-background p-6 sm:p-8"
            >
              <div className="flex items-center justify-between gap-4">
                <span className="label-mono text-accent-text">{pad(index + 1)}</span>
                <Icon aria-hidden className="size-5 text-muted-foreground" />
              </div>

              <h3 className="mt-10 text-balance font-display text-2xl font-medium leading-tight tracking-[-0.03em] text-foreground md:mt-14 md:text-3xl">
                {localized(item.title)}
              </h3>

              <p className="mt-3 max-w-[44ch] text-pretty text-[0.9375rem] leading-relaxed text-muted-foreground">
                {localized(item.description)}
              </p>
            </RevealItem>
          )
        })}
      </ul>
    </Section>
  )
}
