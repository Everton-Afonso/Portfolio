import { ArrowDownRight, ArrowUpRight } from 'lucide-react'
import type * as React from 'react'
import { useTranslation } from 'react-i18next'

import { Button } from '@/components/ui/button'
import { useLocale } from '@/hooks/useLocalization'
import { useLocalTime } from '@/hooks/useLocalTime'
import { RESUME_FILES } from '@/lib/constants'
import { staggerDelay } from '@/lib/motion'
import { cn } from '@/lib/utils'

const METRICS = ['years', 'stores', 'performance', 'current'] as const

/*
  Load choreography (seen once per visit → marketing budget):

  | Element        | Role       | Starts   | Duration | Motion                 |
  | Meta row       | Decoration | 0ms      | 900ms    | fade only              |
  | Headline words | Lead       | 80–460ms | 1000ms   | rise out of line mask  |
  | Description    | Support    | 420ms    | 800ms    | fade + 12px rise       |
  | CTAs           | Support    | 500ms    | 800ms    | fade + 12px rise       |
  | Metrics        | Support    | 620ms    | 900ms    | fade only              |

  Word delays shrink as the line goes on (non-uniform), so it reads as a wave.
  Nothing blocks interaction: every element is clickable while it animates.
*/
function delay(ms: number): React.CSSProperties {
  return { '--d': `${ms}ms` } as React.CSSProperties
}

export function Hero() {
  const { t } = useTranslation()
  const [locale] = useLocale()
  const time = useLocalTime('America/Sao_Paulo', locale)

  const words = t('hero.titleLine1').split(' ')
  const highlight = t('hero.titleHighlight')
  const wordCount = words.length + 1

  return (
    <section
      id="home"
      className="relative flex flex-col pb-10 pt-8 md:pt-14 lg:min-h-[min(calc(100svh-4rem),58rem)]"
    >
      <div className="mx-auto flex w-full max-w-[1400px] flex-1 flex-col px-4 md:px-8">
        {/* Meta row */}
        <div
          className="enter-fade flex flex-wrap items-center justify-between gap-x-6 gap-y-2"
          style={delay(0)}
        >
          <span className="label inline-flex items-center gap-2.5 text-foreground">
            <span aria-hidden className="relative flex size-2">
              <span className="absolute inset-[-3px] rounded-full bg-success/20" />
              <span className="relative size-2 rounded-full bg-success" />
            </span>
            {t('hero.badge')}
          </span>

          <span className="label tabular">
            {t('hero.location')} — {time} BRT
          </span>
        </div>

        {/* Headline */}
        <h1 className="mt-16 max-w-[15ch] font-display text-display-2xl font-medium text-foreground md:mt-24 lg:mt-auto lg:pt-20">
          {words.map((word, index) => (
            <span key={`${word}-${index}`}>
              <span className="mask-word">
                <span style={delay(staggerDelay(index, wordCount, 380, 80))}>{word}</span>
              </span>{' '}
            </span>
          ))}
          <span className="mask-word">
            <span
              className="pr-[0.05em] font-serif font-normal italic tracking-[-0.02em] text-primary"
              style={delay(staggerDelay(wordCount - 1, wordCount, 380, 80))}
            >
              {highlight}
            </span>
          </span>
        </h1>

        {/* Supporting copy + actions */}
        <div className="mt-10 grid gap-8 md:mt-14 lg:grid-cols-12 lg:items-end lg:gap-10">
          <p
            className="enter max-w-xl text-base leading-relaxed text-muted-foreground md:text-lg lg:col-span-6"
            style={delay(420)}
          >
            {t('hero.description')}
          </p>

          <div
            className="enter flex flex-wrap items-center gap-3 lg:col-span-5 lg:col-start-8 lg:justify-end"
            style={delay(500)}
          >
            <Button asChild size="lg">
              <a href="#experience">
                {t('hero.primaryCta')}
                <ArrowDownRight className="nudge nudge-down" aria-hidden />
              </a>
            </Button>

            <Button asChild variant="outline" size="lg">
              <a href={RESUME_FILES[locale]} download>
                {t('hero.secondaryCta')}
                <ArrowUpRight className="nudge nudge-diag" aria-hidden />
              </a>
            </Button>
          </div>
        </div>

        {/* Metrics */}
        <dl
          className="enter-fade mt-14 grid grid-cols-2 border-t border-foreground/15 md:mt-20 lg:grid-cols-4"
          style={delay(620)}
        >
          {METRICS.map((id, index) => (
            <div
              key={id}
              className={cn(
                'flex flex-col-reverse gap-1.5 border-foreground/15 py-5 lg:pb-0 lg:pr-6',
                index % 2 === 1 && 'border-l pl-4 lg:pl-6',
                index >= 2 && 'max-lg:border-t',
                index === 2 && 'lg:border-l lg:pl-6',
              )}
            >
              <dt className="text-sm leading-snug text-muted-foreground">
                {t(`hero.metrics.${id}.label`)}
              </dt>
              <dd className="tabular font-display text-display-md font-medium text-foreground">
                {t(`hero.metrics.${id}.value`)}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
