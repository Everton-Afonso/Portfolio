import {
  motion,
  useAnimationFrame,
  useInView,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from 'motion/react'
import { useRef, type ReactNode } from 'react'

import { cn } from '@/lib/utils'

/** Wraps `value` into the [min, max) range. */
function wrap(min: number, max: number, value: number): number {
  const range = max - min
  return ((((value - min) % range) + range) % range) + min
}

const COPIES = 4

interface VelocityMarqueeProps {
  children: ReactNode
  /** Base drift in % of one copy per second. Negative = leftwards. */
  baseVelocity?: number
  className?: string
}

/**
 * Infinite row that drifts on its own and reacts to the page scroll: faster
 * when you scroll fast, flipping direction with the scroll direction.
 * Only runs while on screen; static under reduced motion.
 */
export function VelocityMarquee({ children, baseVelocity = -2, className }: VelocityMarqueeProps) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { margin: '100px' })
  const reduce = useReducedMotion()

  const baseX = useMotionValue(0)
  const { scrollY } = useScroll()
  const scrollVelocity = useVelocity(scrollY)
  const smoothVelocity = useSpring(scrollVelocity, { damping: 50, stiffness: 400 })
  const velocityFactor = useTransform(smoothVelocity, [0, 1000], [0, 4], { clamp: false })
  const x = useTransform(baseX, (value) => `${wrap(-100 / COPIES, 0, value)}%`)
  const direction = useRef(1)

  useAnimationFrame((_, delta) => {
    if (reduce || !inView) return

    let moveBy = direction.current * baseVelocity * (delta / 1000)
    const factor = velocityFactor.get()

    if (factor < 0) direction.current = -1
    else if (factor > 0) direction.current = 1

    moveBy += direction.current * moveBy * factor
    baseX.set(baseX.get() + moveBy / COPIES)
  })

  return (
    <div ref={ref} aria-hidden className={cn('marquee-mask overflow-hidden', className)}>
      <motion.div style={{ x }} className="flex w-max">
        {Array.from({ length: COPIES }, (_, index) => (
          <div key={index} className="flex shrink-0">
            {children}
          </div>
        ))}
      </motion.div>
    </div>
  )
}
