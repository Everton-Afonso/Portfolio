import type { Technology } from '@/types/technology'

/**
 * Mirrors the "Technical skills" section of the resume.
 */
export const technologies: Technology[] = [
  { id: 'react', name: 'React', category: 'frontend' },
  { id: 'nextjs', name: 'Next.js', category: 'frontend' },
  { id: 'typescript', name: 'TypeScript', category: 'frontend' },
  { id: 'javascript', name: 'JavaScript', category: 'frontend' },
  { id: 'html-css', name: 'HTML5 / CSS3', category: 'frontend' },
  { id: 'sass', name: 'SCSS / SASS', category: 'frontend' },
  { id: 'nodejs', name: 'Node.js', category: 'backend' },
  { id: 'graphql', name: 'GraphQL', category: 'backend' },
  { id: 'rest', name: 'REST APIs', category: 'backend' },
  { id: 'vtex', name: 'VTEX IO', category: 'ecommerce' },
  { id: 'vtex-master-data', name: 'VTEX Master Data', category: 'ecommerce' },
  { id: 'headless', name: 'Headless Commerce', category: 'ecommerce' },
  { id: 'postgresql', name: 'PostgreSQL', category: 'database' },
  { id: 'git', name: 'Git', category: 'tooling' },
]
