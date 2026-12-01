import type { LocalizedText } from '@/types/locale'

export type ProfileFactId = 'experience' | 'current' | 'location' | 'availability'

export interface ProfileFact {
  id: ProfileFactId
  value: LocalizedText
}

export interface ProfileLanguage {
  id: string
  name: LocalizedText
  level: LocalizedText
}

export interface ProfileEducation {
  id: string
  degree: LocalizedText
  institution: LocalizedText
  period: string
}

export interface ProfileStat {
  id: string
  value: number
  /** Rendered right after the number, e.g. "+" or "%". */
  suffix?: string
  label: LocalizedText
}
