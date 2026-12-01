import { MotionConfig } from 'motion/react'

import { PortfolioLayout } from '@/components/layout/PortfolioLayout'
import { useDocumentMeta } from '@/hooks/useDocumentMeta'
import { Home } from '@/pages/Home'

function App() {
  useDocumentMeta()

  return (
    // `reducedMotion="user"`: Motion drops transform/layout animations (keeps
    // opacity) for people who ask the OS for less motion.
    <MotionConfig reducedMotion="user">
      <PortfolioLayout>
        <Home />
      </PortfolioLayout>
    </MotionConfig>
  )
}

export default App
