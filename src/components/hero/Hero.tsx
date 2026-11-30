import { ArrowDown, Download } from 'lucide-react'
import { useTranslation } from 'react-i18next'

import { HeroStats } from '@/components/hero/HeroStats'
import { Reveal } from '@/components/layout/Reveal'
import { Rule } from '@/components/layout/Rule'
import { Section } from '@/components/layout/Section'
import { SplitText } from '@/components/layout/SplitText'
import { Button } from '@/components/ui/button'
import { useLocale } from '@/hooks/useLocalization'
import { useLocalTime } from '@/hooks/useLocalTime'
import { RESUME_FILES } from '@/lib/constants'

export function Hero() {
  const { t } = useTranslation()
  const [locale] = useLocale()
  const time = useLocalTime(locale)

  const line = t('hero.titleLine1')
  const highlight = t('hero.titleHighlight')
  const lineWords = line.split(/\s+/).filter(Boolean).length

  return (
    <Section id="home" className="pb-20 pt-10 md:pb-28 md:pt-16 lg:pt-20">
      {/* Meta row */}
      <div className="label-mono flex animate-fade-in flex-wrap items-center justify-between gap-x-6 gap-y-3 text-muted-foreground">
        <span className="inline-flex items-center gap-2.5 text-foreground">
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
      </div>

      {/* Re-keyed per locale so the headline replays when the language changes. */}
      <h1
        key={locale}
        className="mt-12 text-balance font-display text-hero font-medium text-foreground md:mt-16"
      >
        <SplitText text={line} delay={150} />{' '}
        <SplitText
          text={highlight}
          startIndex={lineWords}
          delay={150}
          className="font-serif font-normal italic tracking-[-0.02em] text-accent-text"
        />
      </h1>

      <div className="mt-14 md:mt-20">
        <Rule />

        <div className="grid gap-8 pt-8 lg:grid-cols-12 lg:gap-8">
          <Reveal delay={350} className="lg:col-span-6 xl:col-span-5">
            <p className="max-w-[50ch] text-pretty text-base leading-relaxed text-muted-foreground md:text-lg">
              {t('hero.description')}
            </p>
          </Reveal>

          <Reveal
            delay={450}
            className="flex flex-wrap items-start gap-3 lg:col-span-6 lg:justify-end xl:col-span-7"
          >
            <Button asChild size="lg">
              <a href="#experience">
                {t('hero.primaryCta')}
                <ArrowDown aria-hidden className="group-hover/btn:translate-y-0.5" />
              </a>
            </Button>

            <Button asChild variant="outline" size="lg">
              <a href={RESUME_FILES[locale]} download>
                <Download aria-hidden className="group-hover/btn:translate-y-0.5" />
                {t('hero.secondaryCta')}
              </a>
            </Button>
          </Reveal>
        </div>
      </div>

      <div className="mt-20 md:mt-28">
        <HeroStats />
      </div>
    </Section>
  )
}
