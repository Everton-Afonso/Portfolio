import { useEffect, useState } from 'react'

/**
 * Returns true once the page has been scrolled more than `offset` pixels.
 * Shared by the desktop and mobile headers.
 */
export function useScrolled(offset = 8): boolean {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > offset)

    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })

    return () => window.removeEventListener('scroll', onScroll)
  }, [offset])

  return scrolled
}
