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
        'sticky top-0 z-40 w-full border-b transition-[background-color,border-color] duration-250 ease-out',
        scrolled
          ? 'border-foreground/10 bg-background/80 backdrop-blur-xl backdrop-saturate-150'
          : 'border-transparent bg-background/0',
        className,
      )}
    >
      <div className="mx-auto flex h-16 w-full max-w-[1400px] items-center justify-between gap-4 px-4 md:px-8">
        <a href="#home" className="text-[15px] font-semibold tracking-[-0.02em] text-foreground">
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

              <ArrowUpRight className="nudge nudge-diag" aria-hidden />
            </a>
          </Button>

          <MobileMenu activeId={activeId} />
        </div>
      </div>
    </header>
  )
}
