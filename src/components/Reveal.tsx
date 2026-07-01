import { useEffect, useRef, useState, type ElementType, type ReactNode } from 'react'

interface RevealProps {
  children: ReactNode
  /** Stagger delay in seconds, applied to the reveal transition. */
  delay?: number
  /** Element to render as. Defaults to a div. */
  as?: ElementType
  className?: string
}

/**
 * Wraps content with a scroll-triggered reveal (fade + rise). Mirrors the
 * IntersectionObserver behaviour from the design reference: reveal once on
 * enter (threshold 0.1, rootMargin bottom -7%), with a hard-reveal safety net
 * so content is never stuck hidden if the observer never fires.
 */
export function Reveal({ children, delay = 0, as, className }: RevealProps) {
  const Tag = (as ?? 'div') as ElementType
  const ref = useRef<HTMLElement>(null)
  const [revealed, setRevealed] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    if (!('IntersectionObserver' in window)) {
      setRevealed(true)
      return
    }

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            setRevealed(true)
            io.unobserve(e.target)
          }
        })
      },
      { threshold: 0.1, rootMargin: '0px 0px -7% 0px' },
    )
    io.observe(el)

    // Safety net: hard-reveal after 1.8s in case the observer never fires.
    const fallback = window.setTimeout(() => setRevealed(true), 1800)

    return () => {
      io.disconnect()
      window.clearTimeout(fallback)
    }
  }, [])

  return (
    <Tag
      ref={ref}
      data-reveal
      className={[revealed ? 'is-revealed' : '', className].filter(Boolean).join(' ')}
      style={delay ? { transitionDelay: `${delay}s` } : undefined}
    >
      {children}
    </Tag>
  )
}
