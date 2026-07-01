import { Reveal } from './Reveal'

const LAYERS = [
  {
    id: 'L5',
    name: 'Application',
    desc: 'Rapidly deployable apps on one shared stack — footwear, bag, multi-utility and institutional. Edge-AI authentication is the next intelligence layer.',
    tag: 'Use-case apps',
  },
  {
    id: 'L4',
    name: 'IoT Configuration',
    desc: 'Unified onboarding for any hardware, with device-specific auth and certificate lifecycle. Multi-vendor, multi-form-factor — one platform.',
    tag: 'Cert lifecycle',
  },
  {
    id: 'L3',
    name: 'Communication',
    desc: 'A custom protocol built on standard rails — we own the data layer. End-to-end encryption, authentication, and full telemetry across every device.',
    tag: 'End-to-end secure',
  },
  {
    id: 'L2',
    name: 'Firmware',
    desc: 'Deterministic actuation with every event hardware-verified, real-time state monitoring and fail-safe fallback — operating under power or network loss.',
    tag: 'Fail-safe control',
  },
  {
    id: 'L1',
    name: 'Hardware — Proprietary PCB',
    desc: 'A custom multi-lock control board designed from scratch, not off-the-shelf. Modular and scalable across every site.',
    tag: 'Scalable design',
    invert: true,
  },
]

export function Platform() {
  return (
    <section id="platform" className="section section--pad platform">
      <div className="container">
        <Reveal>
          <div className="eyebrow eyebrow--light">Proprietary 5-layer stack</div>
          <h2 className="h2">We didn't build a locker. We built the OS.</h2>
          <p className="platform__lead">
            One operating system, owned end to end — hardware through application. Each layer is
            engineered in-house, so any secure-storage use case ships on the same foundation.
          </p>
        </Reveal>

        <div className="layers">
          {LAYERS.map((l, i) => (
            <Reveal
              key={l.id}
              className={`layer${l.invert ? ' layer--invert' : ''}`}
              delay={i * 0.04}
            >
              <div className="layer__id">{l.id}</div>
              <div className="layer__name">{l.name}</div>
              <div className="layer__desc">{l.desc}</div>
              <div className="layer__tag">{l.tag}</div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
