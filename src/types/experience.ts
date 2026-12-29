import type { LocalizedText } from '@/types/locale'

export interface Experience {
  id: string
  company: string
  role: LocalizedText
  period: LocalizedText
  location: LocalizedText
  /** Optional client the work was dedicated to (e.g. agency → client project). */
  client?: LocalizedText
  /** Short company context shown above the responsibilities. */
  summary?: LocalizedText
  description: LocalizedText[]
  /** Further work at the same company, listed under its own label. */
  earlier?: LocalizedText[]
  technologies: string[]
}
