import type { Locale } from '@/types/locale'

export const SITE = {
  name: 'Everton Afonso',
  role: 'Full Stack Developer',
  url: import.meta.env.VITE_SITE_URL ?? '',
} as const

export const CONTACT = {
  // Same public address printed on the resume; can be overridden per environment.
  email: import.meta.env.VITE_CONTACT_EMAIL?.trim() || 'evertonafonso0@gmail.com',
  // Profiles linked on the resume; can be overridden per environment.
  github: import.meta.env.VITE_GITHUB_URL?.trim() || 'https://github.com/Everton-Afonso',
  linkedin:
    import.meta.env.VITE_LINKEDIN_URL?.trim() || 'https://www.linkedin.com/in/evertonotavioafonso',
} as const

export const RESUME_FILES: Record<Locale, string> = {
  'pt-BR': '/resume/Everton-Otavio-Afonso-pt.pdf',
  'en-US': '/resume/Everton-Otavio-Afonso-en.pdf',
}

export const LOCALES: readonly Locale[] = ['pt-BR', 'en-US']

export const DEFAULT_LOCALE: Locale = 'pt-BR'

export interface NavLink {
  id: string
  labelKey: string
}

export const NAV_ITEMS: readonly NavLink[] = [
  { id: 'home', labelKey: 'navigation.home' },
  { id: 'about', labelKey: 'navigation.about' },
  { id: 'experience', labelKey: 'navigation.experience' },
  { id: 'expertise', labelKey: 'navigation.expertise' },
  { id: 'skills', labelKey: 'navigation.skills' },
  { id: 'resume', labelKey: 'navigation.resume' },
]

export const NAV_IDS: string[] = NAV_ITEMS.map((item) => item.id)

export function isConfigured(value: string): boolean {
  return value.trim().length > 0
}
