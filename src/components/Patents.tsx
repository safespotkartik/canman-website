import { Reveal } from './Reveal'

const BULLETS = [
  'Competitors cannot replicate the full-stack architecture.',
  'IP secured across every layer — hardware to application.',
  'Next frontier: Edge-AI, on-device biometrics.',
]

const LAYER_TAGS = ['Hardware', 'Firmware', 'Communication', 'IoT config', 'Application']

export function Patents() {
  return (
    <section id="patents" className="section section--pad patents">
      <div className="container patents__grid">
        <Reveal className="patents__left">
          <div className="eyebrow">Intellectual property</div>
          <h2 className="h2">Five granted patents. A moat across the whole stack.</h2>
          <p className="lead">
            Our IP spans all five layers of the platform — not a single product feature. That
            makes the architecture genuinely hard to replicate.
          </p>
          <div className="patents__bullets">
            {BULLETS.map((b) => (
              <div className="bullet" key={b}>
                <span className="bullet__arrow" aria-hidden="true">→</span>
                <span className="bullet__text">{b}</span>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal className="patents__right">
          <div className="patent-card">
            <div className="patent-card__label">Total granted patents</div>
            <div className="patent-card__num">5</div>
            <div className="patent-card__tags">
              {LAYER_TAGS.map((t) => (
                <span className="patent-tag" key={t}>{t}</span>
              ))}
            </div>
          </div>
          <div className="patent-foot">
            <span className="patent-foot__id">L1 → L5</span>
            <span className="patent-foot__text">
              One patent per layer — the architecture is protected end to end.
            </span>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
