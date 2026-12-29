import type { ExpertiseItem } from '@/types/expertise'

export const expertise: ExpertiseItem[] = [
  {
    id: 'frontend',
    icon: 'code',
    title: {
      'pt-BR': 'Desenvolvimento Frontend',
      'en-US': 'Frontend Development',
    },
    description: {
      'pt-BR':
        'Interfaces em React e Next.js com TypeScript, componentes reutilizáveis e layouts responsivos feitos a partir do Figma.',
      'en-US':
        'React and Next.js interfaces in TypeScript, reusable components and responsive layouts built from Figma designs.',
    },
  },
  {
    id: 'backend',
    icon: 'plug',
    title: {
      'pt-BR': 'Backend e Integrações',
      'en-US': 'Backend & Integrations',
    },
    description: {
      'pt-BR':
        'Serviços e middlewares em Node.js, APIs REST e GraphQL e integrações com ERP e meios de pagamento.',
      'en-US':
        'Node.js services and middleware, REST and GraphQL APIs, and integrations with ERP and payment systems.',
    },
  },
  {
    id: 'ecommerce',
    icon: 'shopping-cart',
    title: {
      'pt-BR': 'Headless Commerce',
      'en-US': 'Headless Commerce',
    },
    description: {
      'pt-BR':
        'Apps em VTEX IO para catálogo e checkout, com modelagem de dados no VTEX Master Data, o banco de dados da plataforma.',
      'en-US':
        "VTEX IO apps for catalog and checkout, with data modeling in VTEX Master Data, the platform's database.",
    },
  },
  {
    id: 'performance',
    icon: 'gauge',
    title: {
      'pt-BR': 'Otimização de Performance',
      'en-US': 'Performance Optimization',
    },
    description: {
      'pt-BR':
        'Core Web Vitals (as métricas de velocidade do Google: LCP, CLS, INP), consultas GraphQL mais enxutas, lazy loading e bundles menores.',
      'en-US':
        "Core Web Vitals (Google's speed metrics: LCP, CLS, INP), leaner GraphQL queries, lazy loading and smaller bundles.",
    },
  },
  {
    id: 'production',
    icon: 'bug',
    title: {
      'pt-BR': 'Produção e Colaboração',
      'en-US': 'Production & Collaboration',
    },
    description: {
      'pt-BR':
        'Investigação e solução de incidentes em produção e code review, junto com Produto, UX/UI, QA e Backend.',
      'en-US':
        'Diagnosing and resolving production incidents and reviewing code, partnering with Product, UX/UI, QA and Backend.',
    },
  },
  {
    id: 'security',
    icon: 'shield',
    title: {
      'pt-BR': 'Segurança',
      'en-US': 'Security',
    },
    description: {
      'pt-BR':
        'Prevenção de exposição de dados sensíveis e integrações seguras de API em lojas e serviços.',
      'en-US':
        'Preventing sensitive data exposure and building secure API integrations across storefronts and services.',
    },
  },
]
