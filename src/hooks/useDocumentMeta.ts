import { useEffect } from 'react'
import { useTranslation } from 'react-i18next'

import { SITE } from '@/lib/constants'

/** Sets `content` on a <meta> found by attribute, creating it when missing. */
function setMeta(attribute: 'name' | 'property', key: string, content: string): void {
  let meta = document.querySelector<HTMLMetaElement>(`meta[${attribute}="${key}"]`)

  if (!meta) {
    meta = document.createElement('meta')
    meta.setAttribute(attribute, key)
    document.head.appendChild(meta)
  }

  meta.setAttribute('content', content)
}

/**
 * Keeps <title>, description, social cards, canonical and html lang in sync
 * with the active language.
 */
export function useDocumentMeta(): void {
  const { t, i18n } = useTranslation()

  useEffect(() => {
    const title = t('seo.title')
    const description = t('seo.description')
    const english = i18n.language === 'en-US'

    document.title = title
    setMeta('name', 'description', description)
    setMeta('property', 'og:title', title)
    setMeta('property', 'og:description', description)
    setMeta('property', 'og:locale', english ? 'en_US' : 'pt_BR')
    setMeta('property', 'og:locale:alternate', english ? 'pt_BR' : 'en_US')
    setMeta('property', 'og:image:alt', t('seo.imageAlt'))
    setMeta('name', 'twitter:title', title)
    setMeta('name', 'twitter:description', description)

    if (SITE.url.trim().length > 0) {
      let canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]')

      if (!canonical) {
        canonical = document.createElement('link')
        canonical.setAttribute('rel', 'canonical')
        document.head.appendChild(canonical)
      }

      canonical.setAttribute('href', SITE.url)
    }

    document.documentElement.lang = i18n.language
  }, [t, i18n.language])
}
