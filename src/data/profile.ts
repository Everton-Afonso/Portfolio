import type { ProfileEducation, ProfileFact, ProfileLanguage } from '@/types/profile'

/**
 * Quick facts shown in the "About" section (from the resume header and
 * "Availability" section).
 */
export const profileFacts: readonly ProfileFact[] = [
  {
    id: 'experience',
    value: {
      'pt-BR': '5+ anos · mais de 25 lojas de e-commerce',
      'en-US': '5+ years · 25+ e-commerce storefronts',
    },
  },
  {
    id: 'current',
    value: {
      'pt-BR': 'Cadastra · Samsung Argentina (5 contas VTEX)',
      'en-US': 'Cadastra · Samsung Argentina (5 VTEX accounts)',
    },
  },
  {
    id: 'location',
    value: {
      'pt-BR': 'Machado, MG · Remoto',
      'en-US': 'Brazil · Remote',
    },
  },
  {
    id: 'availability',
    value: {
      'pt-BR': 'Trabalho remoto em tempo integral',
      'en-US': 'Full-time remote from Brazil, with overlap with U.S. business hours',
    },
  },
]

export const profileLanguages: readonly ProfileLanguage[] = [
  {
    id: 'pt-BR',
    name: { 'pt-BR': 'Português', 'en-US': 'Portuguese' },
    level: { 'pt-BR': 'Nativo', 'en-US': 'Native' },
  },
  {
    id: 'en-US',
    name: { 'pt-BR': 'Inglês', 'en-US': 'English' },
    level: {
      'pt-BR': 'Intermediário. Leitura técnica e escrita no dia a dia; conversação em desenvolvimento',
      'en-US':
        'Intermediate. Comfortable with technical reading and written communication; spoken English actively improving',
    },
  },
]

export const education: readonly ProfileEducation[] = [
  {
    id: 'ifsuldeminas',
    degree: {
      'pt-BR': 'Bacharelado em Sistemas de Informação',
      'en-US': 'Bachelor of Science in Information Systems',
    },
    institution: {
      'pt-BR': 'Instituto Federal do Sul de Minas Gerais (IFSULDEMINAS), Campus Machado',
      'en-US': 'Federal Institute of Southern Minas Gerais (IFSULDEMINAS), Campus Machado',
    },
    period: '2017 – 2021',
  },
]
