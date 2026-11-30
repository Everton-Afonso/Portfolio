import { ArrowUp, ArrowUpRight, Check, Copy } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'

import { Reveal } from '@/components/layout/Reveal'
import { SocialLinks } from '@/components/layout/SocialLinks'
import { useLocale } from '@/hooks/useLocalization'
import { useLocalTime } from '@/hooks/useLocalTime'
import { CONTACT, SITE } from '@/lib/constants'
import { cn } from '@/lib/utils'

/**
 * Copy button whose label morphs between two states. Both labels are stacked
 * in the same grid cell and crossfade with a 2px blur, so the eye reads one
 * object changing instead of two swapping places.
 */
function CopyEmailButton() {
  const { t } = useTranslation()
  const [copied, setCopied] = useState(false)
  const timer = useRef(0)

  useEffect(() => () => window.clearTimeout(timer.current), [])

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT.email)
      setCopied(true)
      window.clearTimeout(timer.current)
      timer.current = window.setTimeout(() => setCopied(false), 1800)
    } catch {
      window.location.href = `mailto:${CONTACT.email}`
    }
  }

  const state =
    'col-start-1 row-start-1 inline-flex items-center gap-1.5 transition-[opacity,filter,transform] duration-250 ease-out motion-reduce:transform-none'

  return (
    <button
      type="button"
      onClick={copy}
      className="inline-grid h-9 items-center rounded-full border border-foreground/20 px-4 text-sm text-foreground transition-[transform,border-color] duration-160 ease-out hover:border-foreground/50 active:scale-[0.97]"
    >
      <span aria-hidden={copied} className={cn(state, copied && 'scale-95 opacity-0 blur-[2px]')}>
        <Copy className="size-3.5" aria-hidden />
        {t('footer.copy')}
      </span>
      <span aria-hidden={!copied} className={cn(state, !copied && 'scale-95 opacity-0 blur-[2px]')}>
        <Check className="size-3.5 text-accent-text" aria-hidden />
        {t('footer.copied')}
      </span>
      <span className="sr-only" aria-live="polite">
        {copied ? t('footer.copied') : ''}
      </span>
    </button>
  )
}

export function Footer() {
  const { t } = useTranslation()
  const [locale] = useLocale()
  const time = useLocalTime('America/Sao_Paulo', locale)
  const year = new Date().getFullYear()

  return (
    <footer id="contact" className="theme-ink overflow-hidden">
      <div className="mx-auto w-full max-w-[1400px] px-4 pt-24 md:px-8 md:pt-36">
        <Reveal>
          <p className="label inline-flex items-center gap-2 text-foreground">
            <span aria-hidden className="size-1.5 rounded-full bg-primary" />
            {t('footer.eyebrow')}
          </p>

          <h2 className="mt-8 max-w-[16ch] font-display text-display-xl font-medium text-balance">
            {t('footer.title')}{' '}
            <span className="font-serif font-normal italic tracking-[-0.02em] text-primary">
              {t('footer.titleAccent')}
            </span>
          </h2>
        </Reveal>

        <Reveal
          delay={100}
          className="mt-12 flex flex-col gap-8 md:mt-16 lg:flex-row lg:items-end lg:justify-between"
        >
          <div className="flex flex-col gap-5">
            <a
              href={`mailto:${CONTACT.email}`}
              className="group inline-flex w-fit items-center gap-3 font-display text-[clamp(1.375rem,3.4vw,2.75rem)] font-medium tracking-[-0.03em]"
            >
              <span className="link-underline" data-static="true">
                {CONTACT.email}
              </span>
              <ArrowUpRight
                className="nudge nudge-diag size-[0.8em] text-accent-text"
                aria-hidden
              />
            </a>

            <div className="flex flex-wrap items-center gap-3">
              <CopyEmailButton />
              <SocialLinks />
            </div>
          </div>

          <dl className="grid grid-cols-2 gap-x-10 gap-y-1 text-sm lg:text-right">
            <dt className="label">{t('footer.basedIn')}</dt>
            <dt className="label">{t('footer.localTime')}</dt>
            <dd className="text-foreground">{t('hero.location')}</dd>
            <dd className="tabular text-foreground">{time} BRT</dd>
          </dl>
        </Reveal>

        <div className="mt-24 flex flex-col-reverse gap-4 border-t border-foreground/15 py-6 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between md:mt-32">
          <p>
            © {year} {SITE.name}. {t('footer.rights')}
          </p>

          <a href="#home" className="group inline-flex w-fit items-center gap-2 text-foreground">
            <span className="link-underline">{t('navigation.backToTop')}</span>
            <ArrowUp
              className="size-3.5 transition-transform duration-250 ease-out motion-reduce:transform-none [@media(hover:hover)]:group-hover:-translate-y-0.5"
              aria-hidden
            />
          </a>
        </div>
      </div>

      {/* Oversized wordmark, cropped by the page edge. Purely decorative. */}
      <p
        aria-hidden
        className="pointer-events-none mx-auto -mb-[0.16em] max-w-[1400px] select-none whitespace-nowrap px-4 text-center font-display text-wordmark font-medium text-foreground/[0.07] md:px-8"
      >
        {SITE.name}
      </p>
    </footer>
  )
}
