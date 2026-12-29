import { ArrowDown, Mail } from 'lucide-react'
import { useTranslation } from 'react-i18next'

import { ScrollProgress } from '@/components/layout/ScrollProgress'
import { SocialLinks } from '@/components/layout/SocialLinks'
import { BrandMark } from '@/components/navigation/BrandMark'
import { MobileMenu } from '@/components/navigation/MobileMenu'
import { Button } from '@/components/ui/button'
import { useOverInk } from '@/hooks/useOverInk'
import { useScrolled } from '@/hooks/useScrolled'
import { cn } from '@/lib/utils'

interface HeaderProps {
  activeId: string
  className?: string
}

export function MobileHeader({ activeId, className }: HeaderProps) {
  const { t } = useTranslation()
  const scrolled = useScrolled()
  const overInk = useOverInk()

  return (
    <header
      className={cn(
        'sticky top-0 z-40 w-full border-b transition-[background-color,border-color] duration-300',
        overInk && 'theme-ink',
        scrolled
          ? 'border-border bg-background/85 backdrop-blur-md'
          : 'border-transparent bg-background/60 backdrop-blur-sm',
        className,
      )}
    >
      <div className="shell flex h-16 items-center justify-between gap-4">
        <BrandMark />

        <div className="flex items-center gap-2 md:gap-3">
          <div className="hidden md:flex">
            <SocialLinks />
          </div>

          <Button asChild size="sm" className="hidden sm:inline-flex">
            <a href="#contact">
              {t('navigation.hire')}
              <ArrowDown aria-hidden className="group-hover/btn:translate-y-0.5" />
            </a>
          </Button>

          {/* Below sm there's no room for the label: same action, icon only. */}
          <Button asChild size="icon" className="size-11 sm:hidden [@media(max-width:16em)]:hidden">
            <a href="#contact" aria-label={t('navigation.hire')}>
              <Mail aria-hidden />
            </a>
          </Button>

          <MobileMenu activeId={activeId} />
        </div>
      </div>

      <ScrollProgress />
    </header>
  )
}
