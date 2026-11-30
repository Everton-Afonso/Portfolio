import { useTranslation } from 'react-i18next'

import { RevealItem } from '@/components/layout/Reveal'
import { Section } from '@/components/layout/Section'
import { SectionHeading } from '@/components/layout/SectionHeading'
import { expertise } from '@/data/expertise'
import { useLocalizedText } from '@/hooks/useLocalization'

/**
 * Inverted section that breaks the page rhythm. Capabilities are an indexed
 * list instead of a card grid. Each row enters on its own as it scrolls into
 * view, so the "stagger" comes from scroll position, not artificial delays.
 *
 * Hover (pointer devices only) is deliberately small: the index turns orange
 * and the title moves 6px — a hint, not a performance.
 */
export function Expertise() {
  const { t } = useTranslation()
  const localized = useLocalizedText()

  return (
    <Section id="expertise" className="theme-ink">
      <div className="mx-auto w-full max-w-[1400px] px-4 md:px-8">
        <SectionHeading
          index={3}
          eyebrow={t('expertise.eyebrow')}
          title={t('expertise.title')}
          description={t('expertise.description')}
        />

        <ul className="border-b border-foreground/15">
          {expertise.map((item, index) => (
            <RevealItem
              key={item.id}
              className="group grid gap-3 border-t border-foreground/15 py-7 md:grid-cols-12 md:gap-10 md:py-9"
            >
              <span
                aria-hidden
                className="label tabular transition-colors duration-250 ease-out md:col-span-1 md:pt-2 [@media(hover:hover)]:group-hover:text-accent-text"
              >
                {String(index + 1).padStart(2, '0')}
              </span>

              <h3 className="font-display text-display-md font-medium text-foreground transition-transform duration-250 ease-out md:col-span-5 motion-reduce:transform-none [@media(hover:hover)_and_(pointer:fine)]:group-hover:translate-x-1.5">
                {localized(item.title)}
              </h3>

              <p className="max-w-xl text-base leading-relaxed text-muted-foreground md:col-span-5 md:col-start-8 md:pt-1.5">
                {localized(item.description)}
              </p>
            </RevealItem>
          ))}
        </ul>
      </div>
    </Section>
  )
}
