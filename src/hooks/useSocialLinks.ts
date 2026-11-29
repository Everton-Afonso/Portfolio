import { Mail } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import type * as React from 'react'

import { GitHubIcon } from '@/components/icons/GitHubIcon'
import { LinkedInIcon } from '@/components/icons/LinkedInIcon'
import { CONTACT, isConfigured } from '@/lib/constants'

export type SocialId = 'github' | 'linkedin' | 'email'

export interface SocialLink {
  id: SocialId
  label: string
  href: string
  Icon: React.ComponentType<React.SVGProps<SVGSVGElement>>
}

/** Returns only the social links that have a configured value. */
export function useSocialLinks(): SocialLink[] {
  const { t } = useTranslation()

  const links: SocialLink[] = [
    { id: 'linkedin', label: 'LinkedIn', href: CONTACT.linkedin, Icon: LinkedInIcon },
    { id: 'github', label: 'GitHub', href: CONTACT.github, Icon: GitHubIcon },
    {
      id: 'email',
      label: t('social.email'),
      href: isConfigured(CONTACT.email) ? `mailto:${CONTACT.email}` : '',
      Icon: Mail,
    },
  ]

  return links.filter((link) => isConfigured(link.href))
}
