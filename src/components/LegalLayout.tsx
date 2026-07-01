import type { ReactNode } from 'react'

interface LegalLayoutProps {
  title: string
  effectiveDate: string
  children: ReactNode
}

/** Shared chrome (top bar + footer) for the Terms and Privacy pages. */
export function LegalLayout({ title, effectiveDate, children }: LegalLayoutProps) {
  return (
    <>
      <nav className="nav is-scrolled">
        <div className="nav__inner">
          <a href="index.html" className="nav__logo" aria-label="Canman home">
            <img src="assets/canman-logo.png" alt="Canman" />
          </a>
          <a href="mailto:alert@canman.co" className="nav__cta">
            Get in touch
          </a>
        </div>
      </nav>

      <main className="legal">
        <div className="legal__inner">
          <a href="index.html" className="legal__back">← Back to home</a>
          <h1 className="legal__title">{title}</h1>
          <p className="legal__date">Effective date: {effectiveDate}</p>
          <div className="legal__body">{children}</div>
        </div>
      </main>

      <footer className="legal-foot">
        <div className="legal-foot__inner">
          <div className="legal-foot__brand">
            Canman Technologies Pvt. Ltd. · Bengaluru · Karnataka · India
          </div>
          <div className="legal-foot__links">
            <a href="index.html" className="legal-foot__link">Home</a>
            <a href="terms.html" className="legal-foot__link">Terms of Service</a>
            <a href="privacy.html" className="legal-foot__link">Privacy Policy</a>
            <a href="mailto:alert@canman.co" className="legal-foot__link">alert@canman.co</a>
          </div>
        </div>
        <div className="legal-foot__copy">
          © 2026 Canman Technologies Pvt. Ltd. — Built in India, for the world.
        </div>
      </footer>
    </>
  )
}
