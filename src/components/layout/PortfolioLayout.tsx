import { useTranslation } from 'react-i18next'
import type * as React from 'react'

import { Footer } from '@/components/footer/Footer'
import { BackToTopButton } from '@/components/navigation/BackToTopButton'
import { DesktopHeader } from '@/components/navigation/DesktopHeader'
import { MobileHeader } from '@/components/navigation/MobileHeader'
import { useActiveSection } from '@/hooks/useActiveSection'
import { NAV_IDS } from '@/lib/constants'

interface PortfolioLayoutProps {
  children: React.ReactNode
}

/**
 * Shared page shell: sticky top bar (DesktopHeader from `lg`, MobileHeader
 * with drawer below it), main content, footer and back-to-top button.
 */
export function PortfolioLayout({ children }: PortfolioLayoutProps) {
  const { t } = useTranslation()
  const activeId = useActiveSection(NAV_IDS)

  return (
    <div className="min-h-screen bg-background">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-foreground focus:px-4 focus:py-2 focus:text-sm focus:text-background"
      >
        {t('common.skipToContent')}
      </a>

      <MobileHeader activeId={activeId} className="nav:hidden" />

      <div>
        <DesktopHeader activeId={activeId} />

        <main id="main" className="mx-auto w-full">
          {children}
        </main>

        <Footer />
      </div>

      <BackToTopButton />
    </div>
  )
}
