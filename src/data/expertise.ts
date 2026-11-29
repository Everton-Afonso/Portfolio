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
        'Interfaces em React e Next.js com TypeScript, componentes reutilizáveis e layouts responsivos fiéis ao Figma.',
      'en-US':
        'React and Next.js interfaces with TypeScript, reusable components and responsive layouts true to Figma.',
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
        'Soluções em VTEX IO para catálogo e checkout, com modelagem de dados no VTEX Master Data.',
      'en-US':
        'VTEX IO solutions for catalog and checkout, with data modeling in VTEX Master Data.',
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
        'Core Web Vitals (LCP, CLS, INP), consultas GraphQL mais enxutas, lazy loading e redução de bundle — com ganho de 20% no carregamento das páginas.',
      'en-US':
        'Core Web Vitals (LCP, CLS, INP), leaner GraphQL queries, lazy loading and bundle reduction — delivering a 20% page load improvement.',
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
        'Investigação e resolução de incidentes em produção e code reviews, em parceria com Produto, UX/UI, QA e Backend.',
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
