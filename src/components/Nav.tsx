import { useNavShadow } from '../hooks/useNavShadow'

const LINKS = [
  { href: '#platform', label: 'Platform' },
  { href: '#products', label: 'Products' },
  { href: '#patents', label: 'Patents' },
  { href: '#markets', label: 'Markets' },
]

export function Nav() {
  const scrolled = useNavShadow()

  return (
    <nav className={`nav${scrolled ? ' is-scrolled' : ''}`}>
      <div className="nav__inner">
        <a href="#top" className="nav__logo" aria-label="Canman home">
          <img src="assets/canman-logo.png" alt="Canman" />
        </a>
        <div className="nav__links">
          {LINKS.map((l) => (
            <a key={l.href} href={l.href} className="nav__link">
              {l.label}
            </a>
          ))}
        </div>
        <a href="mailto:alert@canman.co" className="nav__cta">
          Get in touch
        </a>
      </div>
    </nav>
  )
}
