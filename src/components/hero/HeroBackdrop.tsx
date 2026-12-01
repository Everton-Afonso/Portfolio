import { motion, useMotionTemplate, useReducedMotion, useSpring } from 'motion/react'
import { useEffect, useState, type RefObject } from 'react'

import { SPRING_FOLLOW } from '@/lib/motion'

interface HeroBackdropProps {
  targetRef: RefObject<HTMLElement | null>
}

/**
 * Decorative hero background: a faint dot grid plus a warm glow that trails
 * the pointer on a soft spring, lighting up the dots around it. Touch devices
 * and reduced motion get a slow idle drift instead of tracking.
 */
export function HeroBackdrop({ targetRef }: HeroBackdropProps) {
  const reduce = useReducedMotion()
  const [finePointer] = useState(
    () =>
      typeof window !== 'undefined' &&
      window.matchMedia('(hover: hover) and (pointer: fine)').matches,
  )
  const tracking = finePointer && !reduce

  const x = useSpring(0, SPRING_FOLLOW)
  const y = useSpring(0, SPRING_FOLLOW)
  const spotlight = useMotionTemplate`radial-gradient(220px circle at ${x}px ${y}px, #000 0%, transparent 100%)`

  useEffect(() => {
    const element = targetRef.current
    if (!element || !tracking) return

    const rect = element.getBoundingClientRect()
    x.jump(rect.width * 0.72)
    y.jump(rect.height * 0.3)

    const onMove = (event: PointerEvent) => {
      const bounds = element.getBoundingClientRect()
      x.set(event.clientX - bounds.left)
      y.set(event.clientY - bounds.top)
    }

    element.addEventListener('pointermove', onMove)

    return () => element.removeEventListener('pointermove', onMove)
  }, [targetRef, tracking, x, y])

  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      <div className="dot-grid absolute inset-0" />

      {tracking ? (
        <>
          {/* Orange dots, revealed only inside the spotlight. */}
          <motion.div
            className="absolute inset-0 [background-image:radial-gradient(hsl(var(--primary))_1.2px,transparent_1.2px)] [background-size:22px_22px]"
            style={{ maskImage: spotlight, WebkitMaskImage: spotlight }}
          />
          <motion.div
            style={{ x, y }}
            className="absolute left-0 top-0 -ml-[22rem] -mt-[22rem] size-[44rem] rounded-full bg-[radial-gradient(circle,hsl(var(--primary)/0.2)_0%,hsl(var(--primary)/0.06)_38%,transparent_65%)]"
          />
        </>
      ) : (
        <div className="idle-float absolute -right-40 -top-40 size-[40rem] rounded-full bg-[radial-gradient(circle,hsl(var(--primary)/0.18)_0%,transparent_65%)]" />
      )}
    </div>
  )
}
