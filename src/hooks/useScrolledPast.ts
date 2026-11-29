import { useEffect, useState } from 'react'

/**
 * Returns true once the user has scrolled past `ratio` of the scrollable page
 * height (0.5 = halfway). Uses a passive listener throttled with rAF.
 */
export function useScrolledPast(ratio = 0.5): boolean {
  const [past, setPast] = useState(false)

  useEffect(() => {
    let frame = 0

    const update = () => {
      frame = 0
      const scrollable = document.documentElement.scrollHeight - window.innerHeight
      setPast(scrollable > 0 && window.scrollY >= scrollable * ratio)
    }

    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)

    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (frame) window.cancelAnimationFrame(frame)
    }
  }, [ratio])

  return past
}
