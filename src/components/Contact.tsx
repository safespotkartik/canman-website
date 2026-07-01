import { Reveal } from './Reveal'

const FOOTER_LINKS = [
  { href: '#platform', label: 'Platform' },
  { href: '#products', label: 'Products' },
  { href: '#patents', label: 'Patents' },
  { href: '#markets', label: 'Markets' },
]

export function Contact() {
  return (
    <section id="contact" className="section contact">
      <img className="contact__float" src="assets/canman-favicon.png" alt="" aria-hidden="true" />
      <div className="contact__inner">
        <Reveal className="contact__head">
          <div className="eyebrow eyebrow--light">Get in touch</div>
          <h2 className="contact__title">Let's build India's secure-storage layer.</h2>
          <p className="contact__sub">
            Deploying at a venue, modernising an institution, or partnering on the platform —
            we'd like to hear from you.
          </p>
          <a href="mailto:alert@canman.co" className="contact__cta">
            alert@canman.co <span aria-hidden="true">→</span>
          </a>
        </Reveal>

        <div className="footer">
          <div>
            <div className="footer__logo">
              <img src="assets/canman-logo.png" alt="Canman" />
            </div>
            <div className="footer__addr">
              Canman Technologies Pvt. Ltd.
              <br />
              Bengaluru · Karnataka · India
            </div>
          </div>
          <div className="footer__links">
            {FOOTER_LINKS.map((l) => (
              <a key={l.href} href={l.href} className="footer__link">
                {l.label}
              </a>
            ))}
            <a href="https://www.canman.co" className="footer__www">www.canman.co</a>
          </div>
        </div>

        <div className="footer__legal">
          <a href="terms.html" className="footer__link">Terms of Service</a>
          <a href="privacy.html" className="footer__link">Privacy Policy</a>
        </div>

        <div className="copyright">
          © 2026 Canman Technologies Pvt. Ltd. — Built in India, for the world.
        </div>
      </div>
    </section>
  )
}
