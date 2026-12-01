import { motion, useReducedMotion, useSpring } from 'motion/react'
import { useRef, type PointerEvent, type ReactNode } from 'react'

import { SPRING_MAGNETIC } from '@/lib/motion'
import { cn } from '@/lib/utils'

interface MagneticProps {
  children: ReactNode
  /** Fraction of the pointer offset the element follows (0–1). */
  strength?: number
  className?: string
}

/**
 * Pulls its child toward the pointer while hovered and springs back on leave.
 * Springs keep it interruptible; mouse only (touch gets press feedback instead).
 */
export function Magnetic({ children, strength = 0.3, className }: MagneticProps) {
  const ref = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const x = useSpring(0, SPRING_MAGNETIC)
  const y = useSpring(0, SPRING_MAGNETIC)

  if (reduce) return <div className={cn('inline-block', className)}>{children}</div>

  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== 'mouse' || !ref.current) return
    const rect = ref.current.getBoundingClientRect()
    x.set((event.clientX - (rect.left + rect.width / 2)) * strength)
    y.set((event.clientY - (rect.top + rect.height / 2)) * strength)
  }

  const reset = () => {
    x.set(0)
    y.set(0)
  }

  return (
    <motion.div
      ref={ref}
      style={{ x, y }}
      onPointerMove={onPointerMove}
      onPointerLeave={reset}
      className={cn('inline-block', className)}
    >
      {children}
    </motion.div>
  )
}
