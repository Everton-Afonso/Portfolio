import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'

import { currentLocale } from '@/i18n'
import { DEFAULT_LOCALE } from '@/lib/constants'
import '@/styles/globals.css'

import App from './App.tsx'

const container = document.getElementById('root')

if (!container) {
  throw new Error('Root container #root not found')
}

const app = (
  <StrictMode>
    <App />
  </StrictMode>
)

// The build prerenders the page in the default language. Hydrate that HTML when
// it matches; a visitor who saved the other language gets a fresh render.
if (container.hasChildNodes() && currentLocale() === DEFAULT_LOCALE) {
  hydrateRoot(container, app)
} else {
  container.textContent = ''
  createRoot(container).render(app)
}
