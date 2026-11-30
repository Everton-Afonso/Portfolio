import { ArrowUpRight, Menu } from 'lucide-react'
import { useState } from 'react'
import type * as React from 'react'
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
          className="inline-flex size-10 items-center justify-center rounded-full border border-foreground/15 text-foreground transition-[background-color,transform] duration-200 hover:bg-muted active:scale-[0.94] lg:hidden"
        >
          <Menu className="size-5" aria-hidden />
        </button>
      </SheetTrigger>

      <SheetContent className="gap-8 p-6" closeLabel={t('navigation.closeMenu')}>
        <SheetTitle className="label-mono font-normal text-muted-foreground">
          {t('navigation.menu')}
        </SheetTitle>

        <nav aria-label={t('navigation.menu')}>
          <ul className="flex flex-col">
            {NAV_ITEMS.map(({ id, labelKey }, index) => {
              const active = activeId === id

              return (
                <li
                  key={id}
                  className="menu-item border-b border-border"
                  style={{ '--i': index } as React.CSSProperties}
                >
                  <SheetClose asChild>
                    <a
                      href={`#${id}`}
                      aria-current={active ? 'true' : undefined}
                      className={cn(
                        'group flex items-baseline gap-4 py-3.5 font-display text-3xl font-medium tracking-[-0.04em] transition-colors duration-200',
                        active ? 'text-foreground' : 'text-foreground/55 hover:text-foreground',
                      )}
                    >
                      <span
                        aria-hidden
                        className={cn(
                          'font-mono text-[0.6875rem] font-normal tracking-normal tabular-nums',
                          active ? 'text-accent-text' : 'text-muted-foreground',
                        )}
                      >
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

        <div
          className="menu-item mt-auto flex flex-col gap-4 pt-6"
          style={{ '--i': NAV_ITEMS.length } as React.CSSProperties}
        >
          <div className="flex items-center justify-between">
            <LanguageSwitcher />
            <SocialLinks />
          </div>
          <SheetClose asChild>
            <Button asChild size="lg" className="w-full">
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
