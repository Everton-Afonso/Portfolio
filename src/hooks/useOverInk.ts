import { useEffect, useState } from 'react'

/**
 * True while the band `probe` px from the top of the viewport (where the
 * sticky header sits) lies over a `.theme-ink` section, so the header can
 * switch to the dark tokens instead of laying a pale veil over dark content.
 */
export function useOverInk(probe = 32): boolean {
  const [overInk, setOverInk] = useState(false)

  useEffect(() => {
    let frame = 0

    const update = () => {
      frame = 0
      const sections = document.querySelectorAll<HTMLElement>('main .theme-ink, footer.theme-ink')
      const next = Array.from(sections).some((section) => {
        const { top, bottom } = section.getBoundingClientRect()
        return top <= probe && bottom > probe
      })
      setOverInk(next)
    }

    const onChange = () => {
      if (!frame) frame = window.requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', onChange, { passive: true })
    window.addEventListener('resize', onChange)

    return () => {
      window.cancelAnimationFrame(frame)
      window.removeEventListener('scroll', onChange)
      window.removeEventListener('resize', onChange)
    }
  }, [probe])

  return overInk
}
