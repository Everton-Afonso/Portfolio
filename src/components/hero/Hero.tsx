import { ArrowDown, Download } from 'lucide-react'
import { Fragment, useRef, type CSSProperties } from 'react'
import { useTranslation } from 'react-i18next'

import { HeroBackdrop } from '@/components/hero/HeroBackdrop'
import { HeroStats } from '@/components/hero/HeroStats'
import { RotatingWord } from '@/components/motion/RotatingWord'
import { Button } from '@/components/ui/button'
import { useLocale } from '@/hooks/useLocalization'
import { useLocalTime } from '@/hooks/useLocalTime'
import { RESUME_FILES } from '@/lib/constants'

/** Non-uniform stagger: gaps shrink as the line goes on. */
const wordDelay = (index: number) => Math.round(150 + 500 * (1 - Math.pow(0.86, index)))

const delay = (ms: number) => ({ '--d': `${ms}ms` }) as CSSProperties

/**
 * Choreography (lead → support): headline words rise out of a mask, then the
 * description, actions and numbers fade up. All of it is CSS, so it plays from
 * the prerendered HTML without waiting for JavaScript.
 */
export function Hero() {
  const { t } = useTranslation()
  const [locale] = useLocale()
  const time = useLocalTime(locale)
  const ref = useRef<HTMLElement>(null)

  const words = t('hero.titleLine1').split(/\s+/).filter(Boolean)
  const rotating = t('hero.rotatingWords', { returnObjects: true }) as string[]

  return (
    <section ref={ref} id="home" className="relative isolate overflow-hidden">
      <HeroBackdrop targetRef={ref} />

      <div className="shell pb-16 pt-8 md:pb-20 md:pt-10">
        <div
          style={delay(50)}
          className="hero-in label-mono flex flex-wrap items-center justify-between gap-x-6 gap-y-3 text-muted-foreground"
        >
          <span className="inline-flex max-w-full items-center gap-2.5 rounded-[1.25rem] border border-border bg-background/70 px-3 py-1.5 text-foreground sm:rounded-full">
            <span aria-hidden className="size-2 shrink-0 rounded-full bg-primary" />
            {/* Name and role each stay whole; on narrow screens they stack. */}
            <span>
              {t('hero.badge')
                .split(' · ')
                .map((part, index) => (
                  <Fragment key={part}>
                    {index > 0 ? ' · ' : null}
                    <span className="[@media(min-width:22em)]:whitespace-nowrap">{part}</span>
                  </Fragment>
                ))}
            </span>
          </span>

          <span className="inline-flex flex-wrap items-center gap-2">
            {t('hero.location')}
            <span aria-hidden className="h-px w-4 bg-border" />
            <span className="sr-only">{t('hero.localTime')}:</span>
            <time className="tabular-nums text-foreground">{time}</time>
            <span>GMT−3</span>
          </span>
        </div>

        {/* Re-keyed per locale so the headline replays when the language changes. */}
        <h1
          key={locale}
          className="mt-12 min-w-0 max-w-[18ch] text-balance break-words font-display text-hero font-medium text-foreground md:mt-16"
        >
          <span className="block">
            {words.map((word, index) => (
              <span key={`${word}-${index}`}>
                <span className="hero-word">
                  <span style={delay(wordDelay(index))}>{word}</span>
                </span>{' '}
              </span>
            ))}
          </span>

          <span className="block font-serif font-normal italic tracking-[-0.02em] text-accent-text">
            <span className="hero-word">
              <span style={delay(wordDelay(words.length))}>
                <RotatingWord words={rotating} />
              </span>
            </span>
          </span>
        </h1>

        <p
          style={delay(750)}
          className="hero-in mt-8 max-w-[52ch] text-pretty text-base leading-relaxed text-muted-foreground md:mt-10 md:text-lg"
        >
          {t('hero.description')}
        </p>

        <div style={delay(850)} className="hero-in mt-8 flex flex-wrap items-center gap-3">
          <Button asChild size="lg" className="w-full sm:w-auto">
            <a href="#experience">
              {t('hero.primaryCta')}

              <ArrowDown aria-hidden className="group-hover/btn:translate-y-0.5" />
            </a>
          </Button>

          <Button asChild variant="outline" size="lg" className="w-full bg-background/60 sm:w-auto">
            <a href={RESUME_FILES[locale]} download hrefLang={locale}>
              <Download aria-hidden className="group-hover/btn:translate-y-0.5" />

              {t('hero.secondaryCta')}
            </a>
          </Button>
        </div>

        <div className="mt-14 md:mt-16">
          <HeroStats delay={950} />
        </div>
      </div>
    </section>
  )
}
