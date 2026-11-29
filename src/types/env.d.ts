/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_SITE_URL?: string
  /** Optional override for the contact e-mail (defaults to the resume address). */
  readonly VITE_CONTACT_EMAIL?: string
  /** Optional overrides for the social links (default to the resume profiles). */
  readonly VITE_GITHUB_URL?: string
  readonly VITE_LINKEDIN_URL?: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
