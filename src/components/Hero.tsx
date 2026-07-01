import { Reveal } from './Reveal'

const STATS = [
  { num: '5', label: 'Granted patents', accent: false },
  { num: '7+', label: 'Years in operation', accent: false },
  { num: '5', label: 'OS layers owned', accent: false },
  { num: '2', label: 'Markets served', accent: true },
]

export function Hero() {
  return (
    <section id="top" className="section hero">
      <img className="hero__float" src="assets/canman-favicon.png" alt="" aria-hidden="true" />
      <div className="hero__inner">
        <Reveal className="eyebrow" as="div">
          A full-stack DeepTech operating system
        </Reveal>
        <Reveal as="h1" className="hero__title" delay={0.06}>
          Smart storage,
          <br />
          <span className="accent">silicon up.</span>
        </Reveal>
        <Reveal as="p" className="hero__sub" delay={0.12}>
          A proprietary 5-layer operating system for secure smart storage and institutional
          access control — owned from the printed circuit board to the application. Built in
          India, for the world.
        </Reveal>
        <Reveal className="hero__ctas" delay={0.18}>
          <a href="#platform" className="btn btn-primary">
            Explore the platform <span aria-hidden="true">→</span>
          </a>
          <a href="mailto:alert@canman.co" className="btn btn-secondary">
            Talk to us
          </a>
        </Reveal>

        <Reveal className="stats" delay={0.24}>
          {STATS.map((s) => (
            <div className="stat" key={s.label}>
              <div className={`stat__num${s.accent ? ' stat__num--accent' : ''}`}>{s.num}</div>
              <div className="stat__label">{s.label}</div>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  )
}
