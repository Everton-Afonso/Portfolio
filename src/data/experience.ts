import type { Experience } from '@/types/experience'

/**
 * Mirrors the "Experience" section of the PT-BR and EN-US resumes.
 */
export const experiences: Experience[] = [
  {
    id: 'cadastra',
    company: 'Cadastra',
    role: {
      'pt-BR': 'Desenvolvedor Full Stack',
      'en-US': 'Full Stack Developer',
    },
    period: {
      'pt-BR': 'Maio 2024 – Atual',
      'en-US': 'May 2024 – Present',
    },
    location: {
      'pt-BR': 'Remoto',
      'en-US': 'Remote',
    },
    client: {
      'pt-BR': 'Cliente: Samsung SDS — operação internacional de e-commerce',
      'en-US': 'Client: Samsung SDS — international e-commerce operation',
    },
    summary: {
      'pt-BR': 'Atual: Samsung Argentina, 5 contas VTEX (performance e segurança).',
      'en-US': 'Current: Samsung Argentina, 5 VTEX accounts (performance and security).',
    },
    description: [
      {
        'pt-BR':
          'Melhorei em 20% o carregamento das páginas (LCP e CLS), refatorando páginas críticas da loja e otimizando consultas GraphQL para eliminar buscas de dados desnecessárias.',
        'en-US':
          'Improved page load performance by 20% (LCP, CLS) by refactoring critical storefront pages and optimizing GraphQL queries to cut unnecessary data fetching.',
      },
      {
        'pt-BR':
          'Desenvolvo uma arquitetura centralizada de apps compartilhados entre as 5 contas, reduzindo duplicação de código e simplificando manutenção e deploy.',
        'en-US':
          'Building a centralized architecture for apps shared across the 5 accounts, reducing duplicated code and simplifying maintenance and deployment.',
      },
      {
        'pt-BR':
          'Conduzo a migração da Edition VTEX da Samsung Argentina de uma Edition de vendor para a Edition nativa da VTEX, validando a mudança em uma conta de testes antes da produção.',
        'en-US':
          "Leading the migration of Samsung Argentina's VTEX Edition from a vendor-specific edition to the native VTEX edition, validating the change on a sandbox account before production.",
      },
      {
        'pt-BR':
          'Implementei melhorias de segurança para evitar exposição de dados sensíveis nas lojas e integrações.',
        'en-US':
          'Implemented security improvements to prevent sensitive data exposure across storefronts and integrations.',
      },
      {
        'pt-BR':
          'Em contas anteriores, entreguei correções de bugs, melhorias de performance e novas funcionalidades em 15 a 20 lojas de e-commerce, criando várias funcionalidades do zero.',
        'en-US':
          'On previous accounts, delivered bug fixes, performance improvements and new features across 15–20 e-commerce storefronts, building several features from scratch.',
      },
      {
        'pt-BR':
          'Desenvolvi serviços, middlewares e endpoints em VTEX IO para checkout e catálogo, integrando sistemas de ERP e pagamento.',
        'en-US':
          'Developed services, middleware and endpoints on VTEX IO for checkout and catalog, integrating ERP and payment systems.',
      },
      {
        'pt-BR':
          'Investiguei e resolvi incidentes em produção com os times de Produto, UX/UI, QA e Backend.',
        'en-US':
          'Diagnosed and resolved production incidents with Product, UX/UI, QA and Backend teams.',
      },
    ],
    technologies: [
      'React',
      'Next.js',
      'Node.js',
      'TypeScript',
      'GraphQL',
      'VTEX IO',
      'Core Web Vitals',
    ],
  },
  {
    id: 'corebiz',
    company: 'CoreBiz',
    role: {
      'pt-BR': 'Desenvolvedor Front-end',
      'en-US': 'Frontend Developer',
    },
    period: {
      'pt-BR': 'Outubro 2021 – Maio 2024',
      'en-US': 'October 2021 – May 2024',
    },
    location: {
      'pt-BR': 'Remoto',
      'en-US': 'Remote',
    },
    summary: {
      'pt-BR': 'Agência especializada em e-commerce VTEX na América Latina.',
      'en-US': 'VTEX-specialized e-commerce agency serving Latin American retailers.',
    },
    description: [
      {
        'pt-BR':
          'Entreguei funcionalidades, correções e melhorias contínuas em mais de 10 lojas VTEX IO de grande porte.',
        'en-US':
          'Delivered features, bug fixes and performance improvements for over 10 large-scale online stores on VTEX IO.',
      },
      {
        'pt-BR':
          'Criei componentes React reutilizáveis compartilhados entre as lojas dos clientes.',
        'en-US': 'Built reusable React components shared across client storefronts.',
      },
      {
        'pt-BR':
          'Melhorei a performance do front-end com refatoração de componentes, lazy loading e redução de bundle.',
        'en-US':
          'Improved frontend performance through component refactoring, lazy loading and bundle reduction.',
      },
      {
        'pt-BR':
          'Implementei landing pages e interfaces responsivas a partir de layouts no Figma, integrando APIs REST e GraphQL.',
        'en-US':
          'Delivered landing pages and responsive interfaces from Figma designs, integrating REST and GraphQL APIs.',
      },
    ],
    technologies: ['React', 'TypeScript', 'JavaScript', 'GraphQL', 'SASS', 'VTEX IO'],
  },
]
