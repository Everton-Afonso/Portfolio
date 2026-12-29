import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

/**
 * Single place where GSAP plugins are registered. Import `gsap`,
 * `ScrollTrigger` and `useGSAP` from here so registration always runs first.
 */
gsap.registerPlugin(useGSAP, ScrollTrigger)

/** Same curves as the CSS tokens, expressed as GSAP eases. */
gsap.defaults({ ease: 'expo.out', duration: 0.9 })

/** Media queries shared by every `gsap.matchMedia()` setup. */
export const MQ = {
  motion: '(prefers-reduced-motion: no-preference)',
  reduce: '(prefers-reduced-motion: reduce)',
  desktop: '(min-width: 1024px) and (prefers-reduced-motion: no-preference)',
} as const

export { gsap, ScrollTrigger, useGSAP }
