import type { Technology } from '@/types/technology'

/**
 * Mirrors the "Technical skills" section of the resume.
 */
export const technologies: Technology[] = [
  { id: 'react', name: 'React', mark: 'Re', category: 'frontend' },
  { id: 'nextjs', name: 'Next.js', mark: 'Nx', category: 'frontend' },
  { id: 'typescript', name: 'TypeScript', mark: 'TS', category: 'frontend' },
  { id: 'javascript', name: 'JavaScript', mark: 'JS', category: 'frontend' },
  { id: 'html-css', name: 'HTML5 / CSS3', mark: 'H5', category: 'frontend' },
  { id: 'sass', name: 'SCSS / SASS', mark: 'Sa', category: 'frontend' },
  { id: 'nodejs', name: 'Node.js', mark: 'Nd', category: 'backend' },
  { id: 'graphql', name: 'GraphQL', mark: 'GQ', category: 'backend' },
  { id: 'rest', name: 'REST APIs', mark: 'API', category: 'backend' },
  { id: 'vtex', name: 'VTEX IO', mark: 'VX', category: 'ecommerce' },
  { id: 'vtex-master-data', name: 'VTEX Master Data', mark: 'MD', category: 'ecommerce' },
  { id: 'headless', name: 'Headless Commerce', mark: 'HC', category: 'ecommerce' },
  { id: 'postgresql', name: 'PostgreSQL', mark: 'PG', category: 'database' },
  { id: 'git', name: 'Git', mark: 'Git', category: 'tooling' },
]
