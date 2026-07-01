import { Reveal } from './Reveal'

export function Markets() {
  return (
    <section id="markets" className="section section--pad markets">
      <div className="container">
        <Reveal className="markets__head">
          <div className="eyebrow">Markets</div>
          <h2 className="h2">One OS. Two markets.</h2>
        </Reveal>

        <div className="market-grid">
          <Reveal className="market market--light">
            <h3 className="market__title">Commercial Smart Storage</h3>
            <div className="market__tags">
              {['Temples', 'Gyms', 'Play arenas', 'Apartments'].map((t) => (
                <span className="tag" key={t}>{t}</span>
              ))}
            </div>
            <p className="market__body">
              Apartment living and e-commerce last-mile are creating new demand for secure,
              staff-free storage — and no credible full-stack OS exists at scale in this space
              today.
            </p>
          </Reveal>

          <Reveal className="market market--dark" delay={0.08}>
            <h3 className="market__title">Institutional Access Control</h3>
            <div className="market__tags">
              {['Police stations', 'Courts', 'Govt. record rooms'].map((t) => (
                <span className="tag" key={t}>{t}</span>
              ))}
            </div>
            <p className="market__body">
              India's DPDP Act is forcing institutional data infrastructure to modernise. With
              19,000+ police stations and 700+ courts, there is an active need for privacy-safe,
              on-device access control with a verifiable audit trail.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
