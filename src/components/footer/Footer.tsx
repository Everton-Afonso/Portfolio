import { useRef } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { useTranslation } from 'react-i18next'

import { Reveal } from '@/components/layout/Reveal'
import { SocialLinks } from '@/components/layout/SocialLinks'
import { SplitText } from '@/components/layout/SplitText'
import { useLocale } from '@/hooks/useLocalization'
import { useLocalTime } from '@/hooks/useLocalTime'
import { gsap, MQ, useGSAP } from '@/lib/gsap'
import { CONTACT, SITE, isConfigured } from '@/lib/constants'
import { CopyEmailButton } from '../ui/CopyEmailButton'

/** Closing act of the page: an inverted block with the ways to get in touch. */
export function Footer() {
  const { t } = useTranslation()
  const [locale] = useLocale()
  const time = useLocalTime(locale)
  const year = new Date().getFullYear()
  const ref = useRef<HTMLElement>(null)
  const hasEmail = isConfigured(CONTACT.email)

  const wordmark = SITE.name.split(' ')[0] ?? ''

  // Giant wordmark: letters rise into place one after another, scrubbed by the
  // scroll, so the page "lands" on the name as you reach the bottom.
  useGSAP(
    () => {
      const mm = gsap.matchMedia()

      mm.add(MQ.motion, () => {
        gsap.from('.wordmark-char', {
          yPercent: 100,
          rotate: 6,
          ease: 'none',
          stagger: 0.08,
          scrollTrigger: { trigger: ref.current, start: 'top 70%', end: 'bottom bottom', scrub: 0.8 },
        })
      })
    },
    { scope: ref },
  )

  const line = t('footer.titleLine1')
  const lineWords = line.split(/\s+/).filter(Boolean).length

  return (
    <footer
      id="contact"
      ref={ref}
      className="theme-ink relative scroll-mt-16 overflow-hidden [&_:focus-visible]:ring-offset-background"
    >
      <div className="shell pt-24 md:pt-36">
        <h2 className="mt-8 text-balance font-display text-hero font-medium md:mt-10">
          <SplitText text={line} />{' '}
          <SplitText
            text={t('footer.titleHighlight')}
            startIndex={lineWords}
            className="font-serif font-normal italic tracking-[-0.02em] text-accent-text"
          />
        </h2>

        <div className="mt-14 flex flex-col gap-12 md:mt-20 lg:flex-row lg:items-end lg:justify-between">
          <Reveal className="flex min-w-0 flex-col gap-6">
            <p className="max-w-[44ch] text-pretty text-base leading-relaxed text-muted-foreground md:text-lg">
              {t('footer.description')}
            </p>

            {hasEmail ? (
              <div className="flex flex-wrap items-center gap-x-5 gap-y-4">
                <a
                  href={`mailto:${CONTACT.email}`}
                  aria-label={`${t('footer.emailLabel')} ${CONTACT.email}`}
                  className="group inline-flex min-w-0 max-w-full items-center gap-3 font-display text-2xl font-medium tracking-[-0.03em] sm:text-4xl md:text-5xl"
                >
                  <span data-copy-source className="link-underline truncate">
                    {CONTACT.email}
                  </span>
                </a>

                <div className="flex items-center gap-2">
                  <CopyEmailButton email={CONTACT.email} />

                  {/* Same destination as the address above: a pointer shortcut only. */}
                  <a
                    href={`mailto:${CONTACT.email}`}
                    tabIndex={-1}
                    aria-hidden
                    className="group flex size-12 items-center justify-center rounded-full bg-primary text-primary-foreground transition-transform duration-200 active:scale-[0.94] md:size-14"
                  >
                    <ArrowUpRight
                      aria-hidden
                      className="size-5 transition-transform duration-500 ease-out-strong group-hover:rotate-45"
                    />
                  </a>
                </div>
              </div>
            ) : null}
          </Reveal>

          <Reveal delay={120}>
            <SocialLinks variant="text" hideEmail={hasEmail} />
          </Reveal>
        </div>

        <div className="label-mono mt-24 flex flex-col-reverse gap-3 border-t border-border pt-6 text-muted-foreground md:mt-32 md:flex-row md:items-center md:justify-between">
          <p className="text-balance">
            © {year} {SITE.name}. {t('footer.rights')}
          </p>

          <p className="tabular-nums">
            {t('hero.location')} · {time} GMT−3
          </p>
        </div>
      </div>

      <p
        aria-hidden
        className="pointer-events-none mt-6 flex select-none justify-center overflow-hidden whitespace-nowrap font-display text-[20vw] font-semibold leading-[0.8] tracking-[-0.07em]"
      >
        {wordmark.split('').map((char, index) => (
          <span
            key={index}
            className="wordmark-char inline-block origin-bottom-left bg-gradient-to-b from-foreground/[0.14] to-foreground/0 bg-clip-text text-transparent"
          >
            {char}
          </span>
        ))}
      </p>
    </footer>
  )
}
