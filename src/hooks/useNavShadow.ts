import { useEffect, useState } from 'react'

/** Adds a shadow to the sticky nav once the page is scrolled past 6px. */
export function useNavShadow(threshold = 6): boolean {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > threshold)
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [threshold])

  return scrolled
}
