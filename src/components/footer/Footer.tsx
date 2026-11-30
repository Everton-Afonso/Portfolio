import { ArrowUpRight } from 'lucide-react'
import { useTranslation } from 'react-i18next'

import { Reveal } from '@/components/layout/Reveal'
import { SocialLinks } from '@/components/layout/SocialLinks'
import { SplitText } from '@/components/layout/SplitText'
import { useLocale } from '@/hooks/useLocalization'
import { useLocalTime } from '@/hooks/useLocalTime'
import { CONTACT, SITE, isConfigured } from '@/lib/constants'

/** Closing act of the page: an inverted block with the ways to get in touch. */
export function Footer() {
  const { t } = useTranslation()
  const [locale] = useLocale()
  const time = useLocalTime(locale)
  const year = new Date().getFullYear()

  const line = t('footer.titleLine1')
  const lineWords = line.split(/\s+/).filter(Boolean).length

  return (
    <footer className="bg-foreground text-background [&_:focus-visible]:ring-offset-foreground">
      <div className="shell pb-8 pt-24 md:pt-36">
        <Reveal className="label-mono flex items-baseline gap-3 text-background/50">
          <span className="text-primary">(06)</span>
          <span>{t('hero.connect')}</span>
        </Reveal>

        <h2 className="mt-8 text-balance font-display text-hero font-medium md:mt-10">
          <SplitText text={line} />{' '}
          <SplitText
            text={t('footer.titleHighlight')}
            startIndex={lineWords}
            className="font-serif font-normal italic tracking-[-0.02em] text-primary"
          />
        </h2>

        <div className="mt-14 flex flex-col gap-12 md:mt-20 md:flex-row md:items-end md:justify-between">
          <Reveal className="flex min-w-0 flex-col gap-5">
            <p className="max-w-[44ch] text-pretty text-base leading-relaxed text-background/60 md:text-lg">
              {t('footer.description')}
            </p>

            {isConfigured(CONTACT.email) ? (
              <a
                href={`mailto:${CONTACT.email}`}
                aria-label={`${t('footer.emailLabel')} ${CONTACT.email}`}
                className="group inline-flex max-w-full items-center gap-3 font-display text-xl font-medium tracking-[-0.03em] sm:text-3xl md:text-4xl"
              >
                <span className="link-underline truncate">{CONTACT.email}</span>
                <span
                  aria-hidden
                  className="flex size-10 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground transition-transform duration-500 ease-out-strong group-hover:rotate-45 md:size-12"
                >
                  <ArrowUpRight className="size-5" />
                </span>
              </a>
            ) : null}
          </Reveal>

          <Reveal delay={120}>
            <SocialLinks variant="text" hideEmail={isConfigured(CONTACT.email)} />
          </Reveal>
        </div>

        <div className="label-mono mt-24 flex flex-col-reverse gap-3 border-t border-background/15 pt-6 text-background/50 md:mt-32 md:flex-row md:items-center md:justify-between">
          <p>
            © {year} {SITE.name}. {t('footer.rights')}
          </p>
          <p className="tabular-nums">
            {t('hero.location')} · {time} GMT−3
          </p>
        </div>
      </div>
    </footer>
  )
}
