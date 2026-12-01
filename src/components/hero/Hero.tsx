import { ArrowDown, Download } from 'lucide-react'
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { useRef } from 'react'
import { useTranslation } from 'react-i18next'

import { HeroBackdrop } from '@/components/hero/HeroBackdrop'
import { HeroStats } from '@/components/hero/HeroStats'
import { RotatingWord } from '@/components/motion/RotatingWord'
import { Button } from '@/components/ui/button'
import { useLocale } from '@/hooks/useLocalization'
import { useLocalTime } from '@/hooks/useLocalTime'
import { RESUME_FILES } from '@/lib/constants'
import { EASE_OUT } from '@/lib/motion'

/** Mask around each word: room for descenders and italic overhang. */
const WORD_MASK =
  'inline-block overflow-hidden align-top px-[0.06em] -mx-[0.06em] pb-[0.12em] -mb-[0.12em]'

/** Non-uniform stagger: gaps shrink as the line goes on. */
const wordDelay = (index: number) => 0.15 + 0.5 * (1 - Math.pow(0.86, index))

/**
 * Choreography (lead → support → decoration):
 * headline words rise first (lead), description and CTAs follow (support),
 * stats roll in last; the backdrop simply fades (decoration).
 */
export function Hero() {
  const { t } = useTranslation()
  const [locale] = useLocale()
  const time = useLocalTime(locale)
  const reduce = useReducedMotion()
  const ref = useRef<HTMLElement>(null)

  // Headline drifts up and dims as the hero scrolls away (scrubbed, transform + opacity).
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const titleY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : -120])
  const titleOpacity = useTransform(scrollYProgress, [0, 0.7], [1, reduce ? 1 : 0.2])

  const words = t('hero.titleLine1').split(/\s+/).filter(Boolean)
  const rotating = t('hero.rotatingWords', { returnObjects: true }) as string[]

  const support = (delay: number) => ({
    initial: { opacity: 0, y: 12 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6, ease: EASE_OUT, delay },
  })

  return (
    <section ref={ref} id="home" className="relative isolate overflow-hidden">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.2, ease: EASE_OUT }}
      >
        <HeroBackdrop targetRef={ref} />
      </motion.div>

      <div className="shell pb-20 pt-8 md:pb-28 md:pt-12">
        <motion.div
          {...support(0.05)}
          className="label-mono flex flex-wrap items-center justify-between gap-x-6 gap-y-3 text-muted-foreground"
        >
          <span className="inline-flex items-center gap-2.5 rounded-full border border-border bg-background/70 px-3 py-1.5 text-foreground backdrop-blur-sm">
            <span className="relative flex size-2" aria-hidden>
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-primary opacity-60 [animation-duration:2.4s]" />
              <span className="relative inline-flex size-2 rounded-full bg-primary" />
            </span>
            {t('hero.badge')}
          </span>

          <span className="inline-flex items-center gap-2">
            {t('hero.location')}
            <span aria-hidden className="h-px w-4 bg-border" />
            <span className="sr-only">{t('hero.localTime')}:</span>
            <time className="tabular-nums text-foreground">{time}</time>
            <span>GMT−3</span>
          </span>
        </motion.div>

        {/* Re-keyed per locale so the headline replays when the language changes. */}
        <motion.h1
          key={locale}
          style={{ y: titleY, opacity: titleOpacity }}
          className="mt-16 font-display text-hero font-medium text-foreground md:mt-24"
        >
          <span className="block">
            {words.map((word, index) => (
              <span key={`${word}-${index}`}>
                <span className={WORD_MASK}>
                  <motion.span
                    className="inline-block"
                    initial={{ y: '110%' }}
                    animate={{ y: '0%' }}
                    transition={{ duration: 1, ease: EASE_OUT, delay: wordDelay(index) }}
                  >
                    {word}
                  </motion.span>
                </span>{' '}
              </span>
            ))}
          </span>

          <span className="block font-serif font-normal italic tracking-[-0.02em] text-accent-text">
            <span className={WORD_MASK}>
              <motion.span
                className="inline-block"
                initial={{ y: '110%' }}
                animate={{ y: '0%' }}
                transition={{ duration: 1, ease: EASE_OUT, delay: wordDelay(words.length) }}
              >
                <RotatingWord words={rotating} />
              </motion.span>
            </span>
          </span>
        </motion.h1>

        <div className="mt-12 grid items-end gap-8 md:mt-16 lg:grid-cols-12 lg:gap-8">
          <motion.p
            {...support(0.75)}
            className="max-w-[50ch] text-pretty text-base leading-relaxed text-muted-foreground text-justify md:text-lg lg:col-span-6 xl:col-span-5"
          >
            {t('hero.description')}
          </motion.p>

          <motion.div
            {...support(0.85)}
            className="flex flex-wrap items-center gap-3 lg:col-span-6 lg:justify-end xl:col-span-7"
          >
            <Button asChild size="lg">
              <a href="#experience">
                {t('hero.primaryCta')}

                <ArrowDown aria-hidden className="group-hover/btn:translate-y-0.5" />
              </a>
            </Button>

            <Button
              asChild
              variant="outline"
              size="lg"
              className="bg-background/60 backdrop-blur-sm"
            >
              <a href={RESUME_FILES[locale]} download>
                <Download aria-hidden className="group-hover/btn:translate-y-0.5" />

                {t('hero.secondaryCta')}
              </a>
            </Button>
          </motion.div>
        </div>

        <div className="mt-16 md:mt-24">
          <HeroStats delay={1} />
        </div>
      </div>
    </section>
  )
}
