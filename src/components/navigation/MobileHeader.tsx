import { ArrowUpRight } from 'lucide-react'
import { useTranslation } from 'react-i18next'

import { SocialLinks } from '@/components/layout/SocialLinks'
import { LanguageSwitcher } from '@/components/navigation/LanguageSwitcher'
import { MobileMenu } from '@/components/navigation/MobileMenu'
import { Button } from '@/components/ui/button'
import { CONTACT, SITE } from '@/lib/constants'
import { useScrolled } from '@/hooks/useScrolled'
import { cn } from '@/lib/utils'

interface HeaderProps {
  activeId: string
  className?: string
}

export function MobileHeader({ activeId, className }: HeaderProps) {
  const { t } = useTranslation()
  const scrolled = useScrolled()

  return (
    <header
      className={cn(
        'sticky top-0 z-40 w-full transition-all duration-300',
        scrolled
          ? 'border-b border-border bg-background/85 shadow-soft backdrop-blur-md'
          : 'border-b border-transparent bg-background/60 backdrop-blur-sm',
        className,
      )}
    >
      <div className="container flex h-16 items-center justify-between gap-4 md:h-20 max-w-[1400px] px-4">
        <a
          href="#home"
          className="font-display text-base font-extrabold tracking-tight text-foreground md:text-lg"
        >
          {SITE.name.split(' ')[0]}
          <span className="text-primary" aria-hidden>
            .
          </span>
          Dev
        </a>

        <div className="flex items-center gap-2 md:gap-3">
          <div className="hidden md:flex">
            <SocialLinks />
          </div>

          <LanguageSwitcher />

          <Button asChild size="sm" className="hidden sm:inline-flex">
            <a href={`mailto:${CONTACT.email}`}>
              {t('navigation.hire')}

              <ArrowUpRight aria-hidden />
            </a>
          </Button>

          <MobileMenu activeId={activeId} />
        </div>
      </div>
    </header>
  )
}
