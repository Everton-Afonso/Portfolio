import type { Transition } from 'motion/react'

/**
 * Motion tokens — mirror the CSS custom properties in globals.css.
 * Curves from emilkowalski/skills: strong ease-out for enter/exit,
 * ease-in-out for on-screen movement.
 */
export const EASE_OUT = [0.23, 1, 0.32, 1] as const
export const EASE_IN_OUT = [0.77, 0, 0.175, 1] as const

/** Default UI spring: critically damped, no bounce (Apple: damping 1, response ~0.4). */
export const SPRING_UI: Transition = { type: 'spring', bounce: 0, duration: 0.4 }

/** Soft follower for decorative pointer tracking — trails, never overshoots. */
export const SPRING_FOLLOW = { stiffness: 120, damping: 28, mass: 1 }

/** Snappy spring for magnetic / tilt interactions: interruptible, settles quickly. */
export const SPRING_MAGNETIC = { stiffness: 220, damping: 18, mass: 0.5 }
