import { ArrowUpRight, Menu } from 'lucide-react'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'

import { SocialLinks } from '@/components/layout/SocialLinks'
import { LanguageSwitcher } from '@/components/navigation/LanguageSwitcher'
import { Button } from '@/components/ui/button'
import { Sheet, SheetClose, SheetContent, SheetTitle, SheetTrigger } from '@/components/ui/sheet'
import { CONTACT, NAV_ITEMS } from '@/lib/constants'
import { cn } from '@/lib/utils'

interface MobileMenuProps {
  activeId: string
}

export function MobileMenu({ activeId }: MobileMenuProps) {
  const { t } = useTranslation()
  const [open, setOpen] = useState(false)

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <button
          type="button"
          aria-label={t('navigation.openMenu')}
          className="inline-flex size-10 items-center justify-center rounded-full border border-foreground/15 text-foreground transition-[transform,border-color] duration-160 ease-out hover:border-foreground/40 active:scale-[0.94] lg:hidden"
        >
          <Menu className="size-5" aria-hidden />
        </button>
      </SheetTrigger>

      <SheetContent className="gap-8 bg-background p-6" closeLabel={t('navigation.closeMenu')}>
        <SheetTitle className="sr-only">{t('navigation.menu')}</SheetTitle>

        <nav aria-label={t('navigation.menu')}>
          <ul className="flex flex-col border-t border-foreground/15 max-lg:mt-10">
            {NAV_ITEMS.map(({ id, labelKey }, index) => {
              const active = activeId === id

              return (
                <li key={id}>
                  <SheetClose asChild>
                    <a
                      href={`#${id}`}
                      aria-current={active ? 'true' : undefined}
                      className={cn(
                        'flex items-baseline gap-4 border-b border-foreground/15 py-4 text-2xl font-medium tracking-[-0.03em] transition-colors duration-160 ease-out',
                        active ? 'text-foreground' : 'text-muted-foreground hover:text-foreground',
                      )}
                    >
                      <span aria-hidden className="label tabular w-6">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      {t(labelKey)}
                      {active ? (
                        <span
                          aria-hidden
                          className="ml-auto size-2 self-center rounded-full bg-primary"
                        />
                      ) : null}
                    </a>
                  </SheetClose>
                </li>
              )
            })}
          </ul>
        </nav>

        <div className="mt-auto flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <LanguageSwitcher />
            <SocialLinks />
          </div>
          <SheetClose asChild>
            <Button asChild className="w-full">
              <a href={`mailto:${CONTACT.email}`}>
                {t('navigation.hire')}
                <ArrowUpRight aria-hidden />
              </a>
            </Button>
          </SheetClose>
        </div>
      </SheetContent>
    </Sheet>
  )
}
