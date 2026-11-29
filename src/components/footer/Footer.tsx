import { useTranslation } from 'react-i18next'

import { SITE } from '@/lib/constants'
import { SocialLinks } from '../layout/SocialLinks'

export function Footer() {
  const { t } = useTranslation()
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-border section-surface">
      <div className="border-t border-border flex flex-col-reverse justify-center mx-auto w-full max-w-[1400px] items-center gap-4 px-8 py-4 md:justify-between md:flex-row">
        <div className="flex flex-col items-center justify-between gap-2 text-xs text-muted-foreground">
          <p className="lg:text-sm text-xs">
            © {year} {SITE.name}. {t('footer.rights')}
          </p>
        </div>

        <div className="flex items-center gap-4">
          <span className="text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
            {t('hero.connect')}
          </span>

          <span aria-hidden className="h-px w-10 bg-border" />

          <SocialLinks />
        </div>
      </div>
    </footer>
  )
}
