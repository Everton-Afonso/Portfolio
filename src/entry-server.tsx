import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'

import '@/i18n'

import App from './App.tsx'

/** Renders the page to HTML at build time (see scripts/prerender.mjs). */
export function render(): string {
  return renderToString(
    <StrictMode>
      <App />
    </StrictMode>,
  )
}
