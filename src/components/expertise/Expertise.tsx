import { useScroll } from 'motion/react'
import { useRef } from 'react'
import { useTranslation } from 'react-i18next'

import { Section } from '@/components/layout/Section'
import { SectionHeading } from '@/components/layout/SectionHeading'
import { expertise } from '@/data/expertise'
import { StackCard } from './StackCard'

/**
 * Stacked sticky cards: each card pins a little lower than the previous one
 * and the ones underneath recede (scale down) as the stack grows. Scrubbed by
 * scroll, so it's fully reversible; flat under reduced motion.
 */
export function Expertise() {
  const { t } = useTranslation()
  const containerRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  })

  return (
    <Section id="expertise" ink>
      <SectionHeading
        eyebrow={t('expertise.eyebrow')}
        title={t('expertise.title')}
        description={t('expertise.description')}
      />

      <div ref={containerRef} className="relative [--stack-top:5rem] md:[--stack-top:6.5rem]">
        {expertise.map((item, index) => (
          <StackCard
            key={item.id}
            item={item}
            index={index}
            total={expertise.length}
            progress={scrollYProgress}
          />
        ))}
      </div>
    </Section>
  )
}
