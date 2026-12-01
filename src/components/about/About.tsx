import { AnimatePresence, motion } from 'motion/react'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'

import { Reveal } from '@/components/layout/Reveal'
import { Section, SectionBody } from '@/components/layout/Section'
import { SectionHeading } from '@/components/layout/SectionHeading'
import { ScrollRevealText } from '@/components/motion/ScrollRevealText'
import { profileFacts } from '@/data/profile'
import { useLocalizedText } from '@/hooks/useLocalization'
import { SPRING_UI } from '@/lib/motion'

export function About() {
  const { t } = useTranslation()

  return (
    <Section id="about">
      <SectionHeading eyebrow={t('about.eyebrow')} title={t('about.title')} />

      <SectionBody>
        <ScrollRevealText
          text={t('about.paragraph1')}
          className="text-pretty font-display text-[clamp(1.25rem,2.5vw,2rem)] font-medium leading-[1.22] tracking-[-0.03em] text-foreground text-justify"
        />

        <div className="mt-16 grid gap-14 md:mt-28 md:grid-cols-2 md:gap-10">
          <Reveal>
            <p className="max-w-[50ch] text-pretty text-base leading-relaxed text-muted-foreground text-justify md:text-lg">
              {t('about.paragraph2')}
            </p>
          </Reveal>

          <Reveal delay={120}>
            <p className="label-mono text-muted-foreground">{t('about.factsTitle')}</p>
            
            <FactsList />
          </Reveal>
        </div>
      </SectionBody>
    </Section>
  )
}

/**
 * Facts as hairline rows. A single highlight glides between rows on hover
 * (shared layout animation) instead of each row flashing its own background.
 */
function FactsList() {
  const { t } = useTranslation()
  const localized = useLocalizedText()
  const [hovered, setHovered] = useState<string | null>(null)

  return (
    <dl className="mt-5 border-b border-border" onPointerLeave={() => setHovered(null)}>
      {profileFacts.map(({ id, value }) => (
        <div
          key={id}
          onPointerEnter={(event) => event.pointerType === 'mouse' && setHovered(id)}
          className="relative isolate -mx-3 grid grid-cols-[7.5rem_1fr] items-baseline gap-4 border-t border-border px-3 py-4"
        >
          <AnimatePresence>
            {hovered === id ? (
              <motion.span
                layoutId="fact-highlight"
                aria-hidden
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={SPRING_UI}
                className="absolute inset-0 -z-10 rounded-xl bg-surface"
              />
            ) : null}
          </AnimatePresence>
          <dt className="label-mono text-muted-foreground">{t(`about.facts.${id}`)}</dt>
          <dd className="text-[0.9375rem] leading-relaxed text-foreground">{localized(value)}</dd>
        </div>
      ))}
    </dl>
  )
}
