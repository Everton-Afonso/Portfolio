import { motion, useMotionTemplate, useReducedMotion, useSpring, useTransform } from 'motion/react'
import { useRef, type PointerEvent, type ReactNode } from 'react'

import { SPRING_MAGNETIC } from '@/lib/motion'
import { cn } from '@/lib/utils'

interface TiltCardProps {
  children: ReactNode
  /** Max rotation in degrees. */
  max?: number
  className?: string
}

/**
 * 3D card that leans toward the pointer with a moving glare. Springs keep it
 * interruptible; mouse only; flat under reduced motion.
 */
export function TiltCard({ children, max = 9, className }: TiltCardProps) {
  const ref = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()

  // Pointer position normalised to -0.5…0.5
  const px = useSpring(0, SPRING_MAGNETIC)
  const py = useSpring(0, SPRING_MAGNETIC)

  const rotateX = useTransform(py, [-0.5, 0.5], [max, -max])
  const rotateY = useTransform(px, [-0.5, 0.5], [-max, max])
  const glareX = useTransform(px, [-0.5, 0.5], [0, 100])
  const glareY = useTransform(py, [-0.5, 0.5], [0, 100])
  const glare = useMotionTemplate`radial-gradient(circle at ${glareX}% ${glareY}%, rgb(255 255 255 / 0.35), transparent 55%)`

  if (reduce) return <div className={className}>{children}</div>

  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== 'mouse' || !ref.current) return
    const rect = ref.current.getBoundingClientRect()
    px.set((event.clientX - rect.left) / rect.width - 0.5)
    py.set((event.clientY - rect.top) / rect.height - 0.5)
  }

  const reset = () => {
    px.set(0)
    py.set(0)
  }

  return (
    <div className={cn('[perspective:1200px]', className)}>
      <motion.div
        ref={ref}
        onPointerMove={onPointerMove}
        onPointerLeave={reset}
        style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
        className="group/tilt relative"
      >
        {children}
        <motion.span
          aria-hidden
          style={{ backgroundImage: glare }}
          className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 mix-blend-soft-light transition-opacity duration-300 group-hover/tilt:opacity-100"
        />
      </motion.div>
    </div>
  )
}
